export interface EnvFile {
  name: string;
  content: string;
  isReadOnly?: boolean;
}

export interface TerminalLine {
  id: string;
  type: 'command' | 'success' | 'error' | 'info';
  content: string;
  timestamp: Date;
}

export enum CommandType {
  SWITCH = 'switch',
  HELP = 'help',
  LIST = 'list',
  CLEAR = 'clear',
  UNKNOWN = 'unknown'
}
