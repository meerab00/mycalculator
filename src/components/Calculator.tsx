import React, { useState, useEffect, useRef } from 'react';
import * as math from 'mathjs';
import { 
  Delete, 
  RotateCcw, 
  BrainCircuit, 
  History, 
  ChevronRight, 
  X,
  Info,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { solveWithAI } from '../services/aiService';
import { cn } from '../lib/utils';
import Markdown from 'react-markdown';

interface Calculation {
  expression: string;
  result: string;
  timestamp: number;
}

export default function Calculator() {
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const displayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (displayRef.current) {
      displayRef.current.scrollLeft = displayRef.current.scrollWidth;
    }
  }, [display]);

  const handleInput = (value: string) => {
    setError(null);
    setDisplay(prev => prev + value);
  };

  const clearDisplay = () => {
    setDisplay('');
    setResult(null);
    setError(null);
  };

  const deleteLast = () => {
    setDisplay(prev => prev.slice(0, -1));
  };

  const calculate = () => {
    if (!display) return;
    try {
      const evaluated = math.evaluate(display);
      const formattedResult = math.format(evaluated, { precision: 14 });
      setResult(formattedResult);
      
      const newCalc: Calculation = {
        expression: display,
        result: formattedResult,
        timestamp: Date.now()
      };
      setHistory(prev => [newCalc, ...prev].slice(0, 20));
    } catch (err) {
      setError('Invalid Expression');
    }
  };

  const handleAiSolve = async () => {
    if (!display && !aiResponse) return;
    setIsAiLoading(true);
    setError(null);
    try {
      const response = await solveWithAI(display || "Explain the concept of derivatives");
      setAiResponse(response);
    } catch (err) {
      setError('AI failed to respond');
    } finally {
      setIsAiLoading(false);
    }
  };

  const buttons = [
    { label: 'sin', action: () => handleInput('sin('), type: 'func' },
    { label: 'cos', action: () => handleInput('cos('), type: 'func' },
    { label: 'tan', action: () => handleInput('tan('), type: 'func' },
    { label: 'deg', action: () => handleInput('deg'), type: 'func' },
    
    { label: 'log', action: () => handleInput('log10('), type: 'func' },
    { label: 'ln', action: () => handleInput('log('), type: 'func' },
    { label: '√', action: () => handleInput('sqrt('), type: 'func' },
    { label: '^', action: () => handleInput('^'), type: 'operator' },

    { label: '(', action: () => handleInput('('), type: 'operator' },
    { label: ')', action: () => handleInput(')'), type: 'operator' },
    { label: 'π', action: () => handleInput('pi'), type: 'num' },
    { label: 'e', action: () => handleInput('e'), type: 'num' },

    { label: '7', action: () => handleInput('7'), type: 'num' },
    { label: '8', action: () => handleInput('8'), type: 'num' },
    { label: '9', action: () => handleInput('9'), type: 'num' },
    { label: '÷', action: () => handleInput('/'), type: 'operator' },

    { label: '4', action: () => handleInput('4'), type: 'num' },
    { label: '5', action: () => handleInput('5'), type: 'num' },
    { label: '6', action: () => handleInput('6'), type: 'num' },
    { label: '×', action: () => handleInput('*'), type: 'operator' },

    { label: '1', action: () => handleInput('1'), type: 'num' },
    { label: '2', action: () => handleInput('2'), type: 'num' },
    { label: '3', action: () => handleInput('3'), type: 'num' },
    { label: '−', action: () => handleInput('-'), type: 'operator' },

    { label: '0', action: () => handleInput('0'), type: 'num' },
    { label: '.', action: () => handleInput('.'), type: 'num' },
    { label: 'EXP', action: () => handleInput('e'), type: 'func' },
    { label: '+', action: () => handleInput('+'), type: 'operator' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black overflow-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Calculator Body */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 bg-[#151619] rounded-3xl p-6 shadow-2xl border border-white/5 flex flex-col gap-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">AI Scientific Unit v1.0</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowHistory(!showHistory)}
                className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 transition-colors"
              >
                <History size={18} />
              </button>
            </div>
          </div>

          {/* Display Area */}
          <div className="bg-[#1a1b1e] rounded-2xl p-6 border border-white/5 flex flex-col gap-2 min-h-[140px] justify-end relative overflow-hidden">
            <div className="absolute top-2 right-4 flex gap-1">
              <div className="w-1 h-1 rounded-full bg-white/10" />
              <div className="w-1 h-1 rounded-full bg-white/10" />
              <div className="w-1 h-1 rounded-full bg-white/10" />
            </div>
            
            <div 
              ref={displayRef}
              className="text-right text-zinc-500 font-mono text-lg overflow-x-auto whitespace-nowrap scrollbar-hide"
            >
              {display || '0'}
            </div>
            
            <div className="text-right text-4xl font-mono text-white break-all">
              {error ? (
                <span className="text-red-500 text-xl">{error}</span>
              ) : (
                result || '0'
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-4 gap-3">
            <button 
              onClick={clearDisplay}
              className="col-span-1 h-14 rounded-xl bg-red-500/10 text-red-500 font-medium hover:bg-red-500/20 transition-colors flex items-center justify-center"
            >
              <RotateCcw size={20} />
            </button>
            <button 
              onClick={deleteLast}
              className="col-span-1 h-14 rounded-xl bg-zinc-800/50 text-zinc-300 font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center"
            >
              <Delete size={20} />
            </button>
            <button 
              onClick={handleAiSolve}
              disabled={isAiLoading}
              className={cn(
                "col-span-2 h-14 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
                isAiLoading 
                  ? "bg-emerald-500/20 text-emerald-500 cursor-wait" 
                  : "bg-emerald-500 text-black hover:bg-emerald-400"
              )}
            >
              {isAiLoading ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <BrainCircuit size={20} />
                </motion.div>
              ) : (
                <>
                  <BrainCircuit size={20} />
                  <span>AI SOLVE</span>
                </>
              )}
            </button>

            {buttons.map((btn, i) => (
              <button
                key={i}
                onClick={btn.action}
                className={cn(
                  "h-14 rounded-xl font-mono text-lg transition-all border border-transparent",
                  btn.type === 'num' && "bg-zinc-800/30 text-white hover:bg-zinc-800",
                  btn.type === 'operator' && "bg-zinc-800/60 text-emerald-500 hover:bg-zinc-800",
                  btn.type === 'func' && "bg-zinc-900 text-zinc-400 text-sm hover:text-white hover:bg-zinc-800"
                )}
              >
                {btn.label}
              </button>
            ))}

            <button 
              onClick={calculate}
              className="col-span-4 h-16 rounded-xl bg-emerald-500 text-black font-bold text-2xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              =
            </button>
          </div>
        </motion.div>

        {/* AI Insight / History Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-full">
          <AnimatePresence mode="wait">
            {aiResponse ? (
              <motion.div
                key="ai-panel"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#151619] rounded-3xl p-6 border border-emerald-500/20 shadow-2xl flex flex-col gap-4 max-h-[600px]"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2 text-emerald-500">
                    <Sparkles size={20} />
                    <span className="font-semibold uppercase tracking-wider text-sm">AI Insight</span>
                  </div>
                  <button 
                    onClick={() => setAiResponse(null)}
                    className="p-1 rounded-full hover:bg-white/5 text-zinc-500"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
                  <div className="prose prose-invert prose-sm max-w-none markdown-body">
                    <Markdown>{aiResponse}</Markdown>
                  </div>
                </div>
              </motion.div>
            ) : showHistory ? (
              <motion.div
                key="history-panel"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#151619] rounded-3xl p-6 border border-white/5 shadow-2xl flex flex-col gap-4 max-h-[600px]"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <History size={20} />
                    <span className="font-semibold uppercase tracking-wider text-sm">History</span>
                  </div>
                  <button 
                    onClick={() => setShowHistory(false)}
                    className="p-1 rounded-full hover:bg-white/5 text-zinc-500"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="overflow-y-auto pr-2 flex flex-col gap-3 scrollbar-thin scrollbar-thumb-zinc-800">
                  {history.length === 0 ? (
                    <div className="text-center py-12 text-zinc-600 italic">No calculations yet</div>
                  ) : (
                    history.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setDisplay(item.expression);
                          setResult(item.result);
                        }}
                        className="text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <div className="text-xs text-zinc-500 font-mono mb-1">{item.expression}</div>
                        <div className="text-lg text-white font-mono flex items-center justify-between">
                          <span>{item.result}</span>
                          <ChevronRight size={16} className="text-zinc-700 group-hover:text-emerald-500 transition-colors" />
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-panel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-[#151619]/50 rounded-3xl p-8 border border-white/5 border-dashed flex flex-col items-center justify-center text-center gap-4 h-[400px]"
              >
                <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-700">
                  <Info size={32} />
                </div>
                <div>
                  <h3 className="text-zinc-400 font-medium mb-1">Ready for Input</h3>
                  <p className="text-zinc-600 text-sm max-w-[200px]">
                    Enter a calculation or ask the AI to explain a concept.
                  </p>
                </div>
                <button 
                  onClick={() => handleAiSolve()}
                  className="mt-4 text-xs text-emerald-500/60 hover:text-emerald-500 transition-colors font-mono"
                >
                  TRY: "Explain Euler's Identity"
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
