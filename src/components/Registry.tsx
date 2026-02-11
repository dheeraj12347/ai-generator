import React from 'react';

export const ComponentRegistry = {
  LayoutContainer: ({ children }: any) => (
    <div className="flex w-full gap-6 min-h-[500px] items-start p-2 animate-in fade-in zoom-in-95 duration-700 ease-out">
      {children}
    </div>
  ),

  Sidebar: ({ links }: any) => (
    <div className="w-64 bg-white/60 backdrop-blur-xl border border-white/40 rounded-[2rem] p-6 shadow-xl flex flex-col gap-2 sticky top-6 ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between mb-4 px-2">
        <p className="text-[9px] font-black text-blue-600 uppercase tracking-[0.3em] opacity-80">Navigator</p>
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
      </div>
      {links?.map((link: string, i: number) => (
        <div key={i} className="group px-4 py-3 rounded-xl hover:bg-white hover:shadow-md text-slate-500 hover:text-blue-600 cursor-pointer transition-all duration-300 text-xs font-bold flex items-center justify-between border border-transparent hover:border-slate-100">
          <span className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-blue-500 transition-all"></div>
            {link}
          </span>
          <span className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-[10px]">→</span>
        </div>
      ))}
    </div>
  ),

  MainContent: ({ children }: any) => (
    <div className="flex-1 flex flex-col min-w-0 gap-6">
      {children}
    </div>
  ),

  Navbar: ({ title }: any) => (
    <nav className="relative overflow-hidden bg-slate-900 text-white px-10 py-6 flex justify-between items-center shadow-xl w-full rounded-[2.5rem] border border-white/10">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/10 blur-[60px] pointer-events-none"></div>
      <div className="relative z-10">
        <h1 className="font-black text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
          {title || 'Command Center'}
        </h1>
        <p className="text-[9px] text-blue-400 font-black uppercase tracking-[0.2em] mt-1 flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-blue-500 animate-pulse"></span>
          System Active
        </p>
      </div>
    </nav>
  ),

  Grid: ({ children }: any) => (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 w-full">
      {children}
    </div>
  ),

  Card: ({ title, description, content, children }: any) => (
    <div className="bg-white/80 backdrop-blur-md border border-white rounded-[2.5rem] p-8 shadow-sm w-full flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group ring-1 ring-slate-900/[0.02]">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-blue-600 transition-colors duration-500">
           <svg className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
           </svg>
        </div>
        <div className="px-3 py-1 bg-green-50 rounded-full border border-green-100">
          <span className="text-[8px] font-black text-green-600 uppercase tracking-widest">+24.8%</span>
        </div>
      </div>
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] mb-1">{title || 'Metric'}</h3>
      <div className="text-4xl font-black text-slate-900 tracking-tighter mb-4 tabular-nums">
        {description || content || '0'}
      </div>
      
      {/* NEW: Render nested children like Buttons or status labels */}
      <div className="flex flex-col gap-2 mb-4">
        {children}
      </div>

      <div className="mt-auto h-1 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-blue-600 w-3/4 shadow-[0_0_8px_rgba(37,99,235,0.3)]"></div>
      </div>
    </div>
  ),

  Table: ({ headers, rows, value }: any) => {
    // Check if the agent is trying to use Table as a simple value display
    if (value !== undefined) return <span className="text-4xl font-black">{value}</span>;

    return (
      <div className="overflow-hidden border border-white rounded-[2rem] mb-6 w-full shadow-sm bg-white/80 backdrop-blur-md ring-1 ring-slate-900/5">
        <table className="w-full text-left text-[10px]">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              {headers?.map((h: string, i: number) => (
                <th key={i} className="p-5 font-black text-slate-400 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows?.map((row: any, i: number) => (
              <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                {(Array.isArray(row) ? row : Object.values(row)).map((cell: any, j: number) => (
                  <td key={j} className="p-5 text-slate-600 font-bold">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },

  Button: ({ label, variant = 'primary' }: any) => (
    <button className={`px-8 py-4 rounded-2xl font-black transition-all active:scale-95 text-[10px] uppercase tracking-[0.2em] shadow-lg ${
      variant === 'secondary' 
        ? 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50' 
        : 'bg-slate-900 text-white hover:bg-blue-600 shadow-blue-500/20'
    }`}>
      {label}
    </button>
  )
};
