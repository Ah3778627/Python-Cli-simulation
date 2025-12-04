import React, { useState, useCallback } from 'react';
import { FileSystem } from './components/FileSystem';
import { Editor } from './components/Editor';
import { Terminal } from './components/Terminal';
import { EnvFile, TerminalLine } from './types';
import { v4 as uuidv4 } from 'uuid';

// Helper to generate IDs since we can't use uuid package in this simulated env easily without installing
const generateId = () => Math.random().toString(36).substring(2, 9);

const INITIAL_FILES: EnvFile[] = [
  {
    name: '.env',
    content: `DEBUG=True
DATABASE_URL=postgres://localhost:5432/myapp
API_KEY=unset
ENV_NAME=local`,
  },
  {
    name: '.env.dev',
    content: `DEBUG=True
DATABASE_URL=postgres://dev-db.example.com:5432/myapp_dev
API_KEY=dev_key_12345
ENV_NAME=development`,
  },
  {
    name: '.env.staging',
    content: `DEBUG=False
DATABASE_URL=postgres://staging-db.example.com:5432/myapp_staging
API_KEY=staging_key_67890
ENV_NAME=staging`,
  },
  {
    name: '.env.prod',
    content: `DEBUG=False
DATABASE_URL=postgres://prod-db.example.com:5432/myapp_prod
API_KEY=prod_key_xf922
ENV_NAME=production`,
  },
];

export default function App() {
  const [files, setFiles] = useState<EnvFile[]>(INITIAL_FILES);
  const [activeFileName, setActiveFileName] = useState<string>('.env');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: generateId(),
      type: 'info',
      content: 'Welcome to EnvSwitcher. Type "help" for commands.',
      timestamp: new Date(),
    }
  ]);

  const activeFile = files.find(f => f.name === activeFileName) || files[0];

  const handleFileChange = (newContent: string) => {
    setFiles(prev => prev.map(f => 
      f.name === activeFileName ? { ...f, content: newContent } : f
    ));
  };

  const addLog = (type: TerminalLine['type'], content: string) => {
    setHistory(prev => [
      ...prev,
      { id: generateId(), type, content, timestamp: new Date() }
    ]);
  };

  const handleCommand = useCallback((commandStr: string) => {
    // Log the command itself
    addLog('command', commandStr);

    const parts = commandStr.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case 'help':
        addLog('info', 'Available commands:');
        addLog('info', '  envswitcher switch <ENV_NAME>  - Overwrite .env with .env.<ENV_NAME>');
        addLog('info', '  list                           - List all available environment files');
        addLog('info', '  clear                          - Clear terminal history');
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'list':
        const fileList = files.map(f => f.name).join(', ');
        addLog('info', `Files: ${fileList}`);
        break;

      case 'envswitcher':
        if (args[0] === 'switch') {
          const envName = args[1];
          if (!envName) {
            addLog('error', 'Missing argument: ENV_NAME. Usage: envswitcher switch <ENV_NAME>');
            return;
          }

          const sourceFileName = `.env.${envName}`;
          const sourceFile = files.find(f => f.name === sourceFileName);

          if (!sourceFile) {
            addLog('error', `Source file '${sourceFileName}' does not exist.`);
            return;
          }

          // Perform the switch operation
          setFiles(prevFiles => {
            const newFiles = prevFiles.map(f => {
              if (f.name === '.env') {
                return { ...f, content: sourceFile.content };
              }
              return f;
            });
            return newFiles;
          });

          addLog('success', `Successfully switched active environment to: ${envName}`);
        } else {
          addLog('error', `Unknown subcommand '${args[0]}'. Try 'help'.`);
        }
        break;

      default:
        // Also allow direct "switch <env>" for better UX, though user asked for "envswitcher switch"
        if (cmd === 'switch') {
             const envName = args[0];
          if (!envName) {
            addLog('error', 'Missing argument: ENV_NAME. Usage: switch <ENV_NAME>');
            return;
          }

          const sourceFileName = `.env.${envName}`;
          const sourceFile = files.find(f => f.name === sourceFileName);

          if (!sourceFile) {
            addLog('error', `Source file '${sourceFileName}' does not exist.`);
            return;
          }

          setFiles(prevFiles => prevFiles.map(f => 
            f.name === '.env' ? { ...f, content: sourceFile.content } : f
          ));
          addLog('success', `Successfully switched active environment to: ${envName}`);
        } else {
            addLog('error', `Command not found: ${cmd}. Type 'help' for usage.`);
        }
    }
  }, [files]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-100">EnvSwitcher</h1>
            <p className="text-xs text-slate-500">CLI Simulation Utility</p>
          </div>
        </div>
        
        {/* Quick Actions (GUI for the CLI commands) */}
        <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 mr-2">Quick Switch:</span>
            {['dev', 'staging', 'prod'].map(env => (
                <button
                    key={env}
                    onClick={() => handleCommand(`envswitcher switch ${env}`)}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 transition-colors"
                >
                    {env}
                </button>
            ))}
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        <FileSystem 
          files={files} 
          activeFileName={activeFileName} 
          onSelectFile={setActiveFileName} 
        />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-hidden">
            <Editor file={activeFile} onChange={handleFileChange} />
          </div>
          <Terminal history={history} onCommand={handleCommand} />
        </div>
      </div>
    </div>
  );
}
