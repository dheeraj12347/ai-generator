"use client";
import { useState } from 'react';
import { ComponentRegistry } from '@/components/Registry';

export default function RyzeApp() {
  const [prompt, setPrompt] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const renderComponent = (comp: any, index: number): React.ReactNode => {
    const Component = (ComponentRegistry as any)[comp.type];
    if (!Component) return null;

    const children = comp.children && Array.isArray(comp.children)
      ? comp.children.map((child: any, i: number) => renderComponent(child, i))
      : null;

    return (
      <Component key={`${comp.type}-${index}`} {...comp.props}>
        {children}
      </Component>
    );
  };

  const generateUI = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, history }),
      });
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      setHistory([...history, data]);
      setPrompt(""); 
    } catch (err) {
      console.error("UI Error:", err);
      alert("Failed to generate UI. Please check your API configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleRollback = () => {
    if (history.length > 0) setHistory(history.slice(0, -1));
  };

  const current = history[history.length - 1] || { 
    ui: [], 
    explanation: "Engine initialized. Awaiting architectural blueprints..." 
  };

  return (
    <div className="flex h-screen bg-[#F1F5F9] overflow-hidden font-sans text-slate-900">
      
      {/* Sidebar: Control Center */}
      <aside className="w-85 border-r bg-white p-8 flex flex-col shadow-[10px_0_40px_rgba(0,0,0,0.02)] z-30">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">
            R
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter leading-none text-slate-900">STUDIO</h1>
            <p className="text-[9px] font-bold text-blue-600 uppercase tracking-widest mt-1">AI UI AGENT</p>
          </div>
        </div>

        <div className="flex-1 overflow-auto mb-6">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Agent Reasoning</p>
          <div className="bg-slate-50/50 backdrop-blur-sm p-5 rounded-[1.5rem] border border-slate-100 text-xs text-slate-600 leading-relaxed shadow-inner italic">
            {current.explanation}
          </div>
        </div>

        <div className="space-y-4">
          <textarea 
            className="w-full border-2 border-slate-100 rounded-[1.5rem] p-5 text-sm h-40 outline-none focus:ring-8 focus:ring-blue-500/5 focus:border-blue-500 transition-all resize-none shadow-sm" 
            placeholder="Describe your vision..." 
            value={prompt} 
            onChange={(e) => setPrompt(e.target.value)} 
          />
          <button 
            onClick={generateUI} 
            disabled={loading} 
            className="w-full bg-slate-900 text-white py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-xl active:scale-[0.96]"
          >
            {loading ? "Synthesizing..." : "Render Interface"}
          </button>
          <button 
            onClick={handleRollback} 
            className="w-full text-[9px] text-slate-400 hover:text-red-500 transition-colors uppercase tracking-[0.3em] font-black"
          >
            ← Previous Iteration
          </button>
        </div>
      </aside>

      {/* Main View: Blueprint Canvas & Debug Terminal */}
      <main className="flex-1 flex flex-col relative">
        
        {/* The Blueprint Canvas (Reduced Padding for Subtle Delivery) */}
        <div className="flex-1 p-8 overflow-auto bg-[#F8FAFC] relative flex flex-col items-center">
          
          {/* Subtle Studio Grid */}
          <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none" 
               style={{ 
                 backgroundImage: `linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)`,
                 backgroundSize: '32px 32px' 
               }}>
          </div>
          
          <div className="max-w-6xl w-full relative z-10 flex flex-col items-start gap-8 pb-16">
            {current.ui.length > 0 ? (
              current.ui.map((comp: any, i: number) => renderComponent(comp, i))
            ) : (
              <div className="w-full h-[60vh] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[3rem] bg-white/40 backdrop-blur-md">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
                  <div className="w-6 h-6 border-4 border-blue-500/20 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
                <p className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-400">Blueprint Active</p>
              </div>
            )}
          </div>
        </div>

        {/* Debug Terminal */}
        <div className="h-72 bg-[#0B0F1A] p-8 font-mono text-[11px] overflow-auto shadow-2xl border-t border-slate-800 z-20">
          <div className="flex justify-between items-center mb-6 border-b border-slate-800/50 pb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]/20 border border-[#FF5F56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/20 border border-[#FFBD2E]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27C93F]/20 border border-[#27C93F]"></div>
            </div>
            <div className="flex items-center gap-4">
               <span className="text-slate-500 uppercase font-black tracking-[0.2em] text-[9px]">Deterministic Schema</span>
               <span className="text-blue-400 font-bold">BUILD v{history.length}</span>
            </div>
          </div>
          <pre className="text-blue-200/80 leading-relaxed selection:bg-blue-500/40">
            {JSON.stringify(current.ui, null, 2)}
          </pre>
        </div>
      </main>
    </div>
  );
}
