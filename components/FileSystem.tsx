import React from 'react';
import { EnvFile } from '../types';
import { FileText, Lock, FileCode } from 'lucide-react';

interface FileSystemProps {
  files: EnvFile[];
  activeFileName: string;
  onSelectFile: (fileName: string) => void;
}

export const FileSystem: React.FC<FileSystemProps> = ({ files, activeFileName, onSelectFile }) => {
  return (
    <div className="bg-slate-900 border-r border-slate-800 w-64 flex-shrink-0 flex flex-col h-full">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Project Files</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {files.map((file) => (
          <button
            key={file.name}
            onClick={() => onSelectFile(file.name)}
            className={`w-full flex items-center px-3 py-2 rounded-md text-sm transition-colors ${
              activeFileName === file.name
                ? 'bg-blue-600/20 text-blue-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {file.name === '.env' ? (
              <FileCode className="w-4 h-4 mr-3 text-emerald-500" />
            ) : (
              <FileText className="w-4 h-4 mr-3" />
            )}
            <span className="flex-1 text-left truncate font-mono">{file.name}</span>
            {file.name === '.env' && <Lock className="w-3 h-3 text-slate-600" />}
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
        <p>Simulation Mode</p>
        <p>v1.0.0</p>
      </div>
    </div>
  );
};
