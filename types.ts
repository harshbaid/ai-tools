
export enum ToolCategory {
  RECENT = 'Recently Used',
  LINES = 'Lines',
  CLEANING = 'Cleaning',
  TEXT = 'Text',
  CASE = 'Case',
  ENCODING = 'Encoding',
  FORMATTING = 'Formatting',
  GENERATION = 'Generation',
  EXTRACTION = 'Extraction',
  OBFUSCATION = 'Obfuscation',
  DEVELOPER = 'Developer',
  AI = 'Smart AI'
}

export interface TextTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
}

export interface ToolOptions {
  find?: string;
  replace?: string;
  prefix?: string;
  suffix?: string;
  isRegex?: boolean;
  isCaseSensitive?: boolean;
  aiPrompt?: string;
  delimiter?: string;
  filterText?: string;
  columnIndex?: number;
  repeatCount?: number;
  count?: number; 
  startNumber?: number;
  endNumber?: number;
  removeChar?: string;
}

export interface TextStats {
  lines: number;
  words: number;
  chars: number;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  fontSize: number;
  splitView: boolean;
}
