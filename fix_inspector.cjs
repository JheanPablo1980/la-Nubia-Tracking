const fs = require('fs');
let code = fs.readFileSync('src/components/MobileInspectorSheet.tsx', 'utf8');

// Container
code = code.replace(/className="fixed inset-x-0 bottom-0 z-\[360\] max-w-2xl mx-auto bg-slate-900 border-t-2 border-x border-slate-700 rounded-t-3xl shadow-2xl text-white/g, 'className="fixed inset-x-0 bottom-0 z-[360] max-w-2xl mx-auto stitch-bottom-sheet');
code = code.replace(/bg-slate-950\/60/g, 'bg-slate-900/40');

// Top nav bar
code = code.replace(/border-slate-800 pb-2\.5/g, 'border-slate-100 pb-2.5');
code = code.replace(/bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/g, 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200');
code = code.replace(/bg-slate-950 text-slate-600 border-slate-900/g, 'bg-slate-50 text-slate-300 border-slate-100');
code = code.replace(/text-slate-400 px-1/g, 'text-slate-500 px-1');
code = code.replace(/bg-slate-700 rounded-full/g, 'bg-slate-200 rounded-full');

// Buttons (Ficha Completa, Volver)
code = code.replace(/bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500\/30/g, 'bg-sky-50 hover:bg-sky-100 text-sky-700 border-sky-200');
code = code.replace(/bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700/g, 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200');
code = code.replace(/text-slate-400" \/>\n              <span>Volver/g, 'text-slate-500" />\n              <span>Volver');

// Identity banner
code = code.replace(/bg-slate-950\/80 p-3 rounded-2xl border border-slate-800/g, 'stitch-surface-panel p-3');
code = code.replace(/text-white tracking-wide truncate/g, 'text-slate-900 tracking-wide truncate');
code = code.replace(/text-slate-400 truncate mt-0\.5/g, 'text-slate-500 truncate mt-0.5');

// Progress %
code = code.replace(/text-white"\>\n              \{currentPercent\}%/g, 'text-slate-900">\n              {currentPercent}%');
code = code.replace(/bg-emerald-950 text-emerald-300 border border-emerald-800/g, 'stitch-badge stitch-badge-success');
code = code.replace(/bg-amber-950 text-amber-300 border border-amber-800/g, 'stitch-badge stitch-badge-warning');
code = code.replace(/bg-rose-950 text-rose-300 border border-rose-800/g, 'stitch-badge stitch-badge-danger');

// Pending banner
code = code.replace(/bg-gradient-to-r from-rose-950\/80 to-amber-950\/80 border border-rose-700\/60 text-amber-200/g, 'bg-rose-50 border-rose-200 text-rose-800');

// Labels
code = code.replace(/text-slate-400 uppercase tracking-wider/g, 'text-slate-500 uppercase tracking-wider');

// Status Buttons
code = code.replace(/bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-900\/40 ring-2 ring-rose-400\/50/g, 'bg-rose-50 text-rose-700 border-rose-300 shadow-sm ring-2 ring-rose-400/50');
code = code.replace(/bg-slate-950 text-slate-400 border-slate-800 hover:border-rose-900\/60 hover:text-rose-300/g, 'bg-white text-slate-500 border-slate-200 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50');

code = code.replace(/bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-900\/40 ring-2 ring-amber-400\/50/g, 'bg-amber-50 text-amber-800 border-amber-300 shadow-sm ring-2 ring-amber-400/50');
code = code.replace(/bg-slate-950 text-slate-400 border-slate-800 hover:border-amber-900\/60 hover:text-amber-300/g, 'bg-white text-slate-500 border-slate-200 hover:border-amber-300 hover:text-amber-600 hover:bg-amber-50');

code = code.replace(/bg-emerald-600 text-white border-emerald-300 shadow-lg shadow-emerald-900\/40 ring-2 ring-emerald-400\/50/g, 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-sm ring-2 ring-emerald-400/50');
code = code.replace(/bg-slate-950 text-slate-400 border-slate-800 hover:border-emerald-900\/60 hover:text-emerald-300/g, 'bg-white text-slate-500 border-slate-200 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50');

// Progress adjustment
code = code.replace(/text-slate-300 flex items-center justify-between/g, 'text-slate-700 flex items-center justify-between');
code = code.replace(/bg-slate-800 hover:bg-slate-700 text-slate-200/g, 'bg-white hover:bg-slate-50 text-slate-700');
code = code.replace(/border-slate-700/g, 'border-slate-200');
code = code.replace(/w-full bg-slate-800/g, 'w-full bg-slate-100');

// Pills
code = code.replace(/bg-sky-500 text-slate-950 border-sky-300 shadow-md ring-1 ring-white/g, 'bg-slate-900 text-white border-slate-900 shadow-md');
code = code.replace(/bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800/g, 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200');

// Photos
code = code.replace(/bg-slate-800 hover:bg-slate-700 text-slate-200/g, 'bg-white hover:bg-slate-50 text-slate-700');
code = code.replace(/text-[10px] text-slate-500 font-mono/g, 'text-[10px] text-slate-400 font-mono');
code = code.replace(/bg-slate-950\/40 rounded-xl border border-slate-800 text-center text-xs text-slate-500/g, 'bg-slate-50 rounded-xl border border-slate-200 text-center text-xs text-slate-500');

// Quick tags
code = code.replace(/bg-slate-950 hover:bg-purple-950 text-slate-300 hover:text-purple-200 border border-slate-800 hover:border-purple-700\/60/g, 'bg-white hover:bg-purple-50 text-slate-600 hover:text-purple-700 border border-slate-200 hover:border-purple-200');
code = code.replace(/bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300/g, 'bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700');

fs.writeFileSync('src/components/MobileInspectorSheet.tsx', code);
