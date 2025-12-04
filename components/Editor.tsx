import React from 'react';
import { EnvFile } from '../types';

interface EditorProps {
  file: EnvFile;
  onChange: (content: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ file, onChange }) => {
  return (
    <div className="flex flex-col h-full bg-slate-950">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <span className="font-mono text-sm text-slate-200">{file.name}</span>
          {file.name === '.env' && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              ACTIVE
            </span>
          )}
        </div>
        <div className="text-xs text-slate-500">
          {file.content.length} chars
        </div>
      </div>
      <div className="flex-1 relative">
        <textarea
          value={file.content}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="absolute inset-0 w-full h-full p-4 bg-slate-950 text-slate-300 font-mono text-sm resize-none focus:outline-none focus:ring-0 leading-relaxed"
          placeholder="# Empty file"
        />
      </div>
    </div>
  );
};
