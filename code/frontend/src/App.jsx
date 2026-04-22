import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, FastForward, Info, Code, Layout, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [comparing, setComparing] = useState([]);
  const [sorted, setSorted] = useState([]);

  const resetArray = () => {
    const newArray = Array.from({ length: 20 }, () => Math.floor(Math.random() * 80) + 10);
    setArray(newArray);
    setSorted([]);
    setComparing([]);
  };

  useEffect(() => {
    resetArray();
  }, []);

  const bubbleSort = async () => {
    setSorting(true);
    let arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setComparing([j, j + 1]);
        await new Promise(r => setTimeout(r, 100));
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
      setSorted(prev => [...prev, arr.length - i - 1]);
    }
    setSorting(false);
    setComparing([]);
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-400 p-8 font-mono">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20">
            <Layout className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-black text-white tracking-tighter">CODE<span className="text-indigo-500">FLOW</span></h1>
        </div>
        <div className="flex gap-4">
          <button onClick={resetArray} className="flex items-center gap-2 text-xs bg-white/5 px-4 py-2 rounded-md hover:bg-white/10 transition">
            <RotateCcw size={14} /> New Array
          </button>
          <button 
            onClick={bubbleSort} 
            disabled={sorting}
            className="flex items-center gap-2 text-xs bg-indigo-600 text-white px-6 py-2 rounded-md font-bold hover:bg-indigo-500 transition disabled:opacity-50"
          >
            <Play size={14} fill="currentColor" /> {sorting ? "Sorting..." : "Start Bubble Sort"}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 glass-card bg-white/1 border-white/5 p-12 min-h-[500px] flex items-end gap-2 px-8">
          {array.map((value, idx) => (
            <motion.div 
              key={idx}
              initial={{ height: 0 }}
              animate={{ height: `${value}%` }}
              className={`flex-1 rounded-t-lg transition-colors duration-200 ${
                comparing.includes(idx) ? 'bg-indigo-400 shadow-[0_0_20px_rgba(129,140,248,0.5)]' : 
                sorted.includes(idx) ? 'bg-emerald-500' : 'bg-white/10'
              }`}
            ></motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 bg-indigo-500/5 border-indigo-500/20">
            <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Code size={16} /> Complexity Analysis
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs">Time (Worst)</span>
                <span className="text-xs font-bold text-white">O(n²)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Time (Best)</span>
                <span className="text-xs font-bold text-white">O(n)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Space</span>
                <span className="text-xs font-bold text-white">O(1)</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex-1 bg-white/2 border-white/5">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Execution Log</h3>
            <div className="space-y-3 font-mono text-[10px]">
              <div className="text-emerald-500">{">"} Array Initialized.</div>
              {sorting && <div className="text-indigo-400 animate-pulse">{">"} Performing Bubble Sort...</div>}
              {sorted.length > 0 && <div className="text-white">{">"} Element {sorted.length} sorted.</div>}
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-start gap-3">
            <Info size={16} className="text-indigo-400 mt-1 shrink-0" />
            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              Bubble sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-700 uppercase tracking-[0.4em]">
        CodeFlow Visualizer • Vitarn EdTech Suite • 2026
      </footer>
    </div>
  );
}

export default App;
