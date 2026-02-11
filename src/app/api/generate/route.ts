import { NextResponse } from 'next/server';
import Groq from "groq-sdk";
import { ComponentRegistry } from '@/components/Registry';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const { prompt, history = [] } = await req.json();
    const allowed = Object.keys(ComponentRegistry).join(', ');

    const systemInstruction = `
      You are an AI UI Agent for Ryze AI.
      Your goal is to convert natural language into working UI code using a fixed, deterministic component library.

      AGENT ARCHITECTURE:
      1. PLANNER: Interpret user intent and choose layout structure.
      2. GENERATOR: Produce valid React-compatible JSON using ONLY allowed components.
      3. EXPLAINER: Justify why specific components and props were chosen.

      COMPONENT LIBRARY & PROPS:
      - Allowed Components: ${allowed}.
      - "Card": Use the "description" prop for the primary numeric value or metric.
      - "Card": Place "Button" or other labels inside the "children" array.
      - "Button": Use the "label" prop for button text.
      - "Sidebar": Use the "links" prop as an array of strings.

      CRITICAL UI NESTING RULES:
      - For complex layouts, use "LayoutContainer" as the root.
      - Put "Sidebar" and "MainContent" inside the "children" of "LayoutContainer".
      - Put "Navbar", "Grid", or "Table" inside "MainContent".
      - Put "Card" inside the "children" of "Grid".

      CONSTRAINTS (STRICT ADHERENCE):
      - No inline styles, no AI-generated CSS, and no arbitrary Tailwind classes.
      - Do not create new components.
      - Support incremental edits: Preserve existing code unless explicitly asked to change it.

      OUTPUT FORMAT:
      Return ONLY a valid JSON object. No markdown, no backticks.
      Schema: 
      { 
        "ui": [
          { 
            "type": "ComponentName", 
            "props": { "propName": "value" }, 
            "children": [] 
          }
        ], 
        "explanation": "string" 
      }
    `;

    // Supporting incremental edits by passing previous history to maintain context
    const messages = [
      { role: "system", content: systemInstruction },
      ...history.flatMap((h: any) => [
        { role: "user", content: "Current UI State" },
        { role: "assistant", content: JSON.stringify(h) }
      ]),
      { role: "user", content: prompt }
    ];

    const completion = await groq.chat.completions.create({
      messages: messages as any,
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }, 
    });

    const responseContent = completion.choices[0]?.message?.content;
    const parsedData = JSON.parse(responseContent || "{}");

    // Safety check: Validate that the AI only used allowed components 
    const componentWhitelist = Object.keys(ComponentRegistry);
    const validate = (items: any[]) => {
        items.forEach(item => {
            if (!componentWhitelist.includes(item.type)) {
                item.type = "Card"; // Fallback to safe component
                item.props = { title: "Error", description: "Unsupported Component Requested" };
            }
            if (item.children) validate(item.children);
        });
    };
    if (parsedData.ui) validate(parsedData.ui);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Groq API Error:", error);
    return NextResponse.json({ 
      ui: [], 
      explanation: "Error: Failed to generate UI due to a processing error." 
    }, { status: 500 });
  }
}
