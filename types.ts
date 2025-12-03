export interface CommandBlock {
  language: string;
  code: string;
  description?: string;
}

export interface Step {
  id: string;
  title: string;
  content: string;
  command?: CommandBlock;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  steps: Step[];
  interactiveComponent?: 'GeminiDemo'; 
}

export type ModulesData = Module[];
