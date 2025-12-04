import React, { useState, useEffect, useRef } from 'react';
import { TerminalLine } from '../types';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

interface TerminalProps {
  history: TerminalLine[];
  onCommand: (command: string) => void;
}

export const Terminal: React.FC<TerminalProps> = ({ history, onCommand }) => {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onCommand(input);
    setInput('');
  };

  // Keep focus on input
  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div 
      className="flex flex-col h-64 bg-slate-950 border-t border-slate-800 font-mono text-sm"
      onClick={handleContainerClick}
    >
      <div className="flex items-center px-4 py-2 bg-slate-900 border-b border-slate-800">
        <TerminalIcon className="w-4 h-4 mr-2 text-slate-400" />
        <span className="text-slate-400 text-xs uppercase tracking-wider">Terminal</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2 cursor-text">
        {history.map((line) => (
          <div key={line.id} className="break-all">
            {line.type === 'command' && (
              <div className="flex items-center text-slate-400">
                <ChevronRight className="w-4 h-4 mr-1 flex-shrink-0" />
                <span>{line.content}</span>
              </div>
            )}
            {line.type === 'success' && (
              <div className="text-emerald-400 ml-5">
                ➜ {line.content}
              </div>
            )}
            {line.type === 'error' && (
              <div className="text-red-400 ml-5">
                ✖ {line.content}
              </div>
            )}
            {line.type === 'info' && (
              <div className="text-blue-400 ml-5">
                ℹ {line.content}
              </div>
            )}
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center text-slate-200">
          <ChevronRight className="w-4 h-4 mr-1 text-blue-500 flex-shrink-0 animate-pulse" />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 ml-1"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </form>
        <div ref={endRef} />
      </div>
    </div>
  );
};
