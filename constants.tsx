import React from 'react';
import { Module } from './types';

// Icons
export const Icons = {
  Terminal: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
  ),
  Cloud: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c0-1.7-1.3-3-3-3h-1.1c-.1-2.9-2.4-5.2-5.3-5.2-1.9 0-3.6 1-4.5 2.6-1.9.4-3.3 2.1-3.3 4.1 0 2.2 1.8 4 4 4h9.2c2.2 0 4-1.8 4-4z"></path></svg>
  ),
  Code: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
  ),
  Cpu: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
  ),
  Check: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
  ),
  Zap: (
     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
  )
};

export const modules: Module[] = [
  {
    id: 'wsl',
    title: 'WSL + Ubuntu Setup',
    icon: Icons.Terminal,
    description: "Establish the bedrock of your AI engineering environment on Windows using the Windows Subsystem for Linux.",
    steps: [
      {
        id: 'wsl-1',
        title: 'Install WSL Command',
        content: "Open PowerShell as Administrator. This single command will install the necessary components, enable the WSL 2 feature, and download the latest Ubuntu distribution.",
        command: {
          language: 'powershell',
          code: 'wsl --install'
        }
      },
      {
        id: 'wsl-2',
        title: 'Restart & Initialize',
        content: "Restart your computer. When it boots up, a terminal window will open automatically to complete the Ubuntu installation. You will be asked to create a UNIX username and password."
      },
      {
        id: 'wsl-3',
        title: 'Update Package Lists',
        content: "Always ensure your Linux environment is up to date before installing tools. Run this inside your new Ubuntu terminal.",
        command: {
          language: 'bash',
          code: 'sudo apt update && sudo apt upgrade -y'
        }
      },
      {
        id: 'wsl-4',
        title: 'Install Essential Build Tools',
        content: "Most AI libraries (like Python's numpy or pandas) often need C++ compilers under the hood.",
        command: {
          language: 'bash',
          code: 'sudo apt install build-essential python3-dev python3-pip python3-venv git -y'
        }
      }
    ]
  },
  {
    id: 'claude-cli',
    title: 'Claude CLI Integration',
    icon: Icons.Cloud,
    description: "Setup Anthropic's Claude directly in your terminal for code analysis and generation.",
    steps: [
      {
        id: 'claude-1',
        title: 'Install Node.js (Prerequisite)',
        content: "Claude CLI requires a modern Node.js environment. We recommend using nvm (Node Version Manager).",
        command: {
          language: 'bash',
          code: 'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash\n# Restart terminal, then:\nnvm install --lts'
        }
      },
      {
        id: 'claude-2',
        title: 'Install @anthropic-ai/claude-code',
        content: "Install the official package globally to access the `claude` command from anywhere.",
        command: {
          language: 'bash',
          code: 'npm install -g @anthropic-ai/claude-code'
        }
      },
      {
        id: 'claude-3',
        title: 'Authentication',
        content: "Run the login command. This will open a browser window for you to authorize the CLI with your Anthropic account.",
        command: {
          language: 'bash',
          code: 'claude login'
        }
      },
      {
        id: 'claude-4',
        title: 'Basic Usage',
        content: "Pipe file contents to Claude or ask it to generate code.",
        command: {
          language: 'bash',
          code: 'claude "Explain the contents of package.json" -f package.json'
        }
      }
    ]
  },
  {
    id: 'gemini-api',
    title: 'Gemini API Integration',
    icon: Icons.Zap,
    description: "Step-by-step guide to integrating Google's Gemini models into your Node.js/TypeScript applications.",
    interactiveComponent: 'GeminiDemo',
    steps: [
      {
        id: 'gem-1',
        title: 'Get API Key',
        content: "Visit Google AI Studio (aistudio.google.com) and generate a new API Key. Store this safely. In production, use environment variables."
      },
      {
        id: 'gem-2',
        title: 'Project Init',
        content: "Create a new directory for your AI project and initialize it.",
        command: {
          language: 'bash',
          code: 'mkdir my-ai-app && cd my-ai-app\nnpm init -y\nnpm install typescript tsx @types/node -D'
        }
      },
      {
        id: 'gem-3',
        title: 'Install SDK',
        content: "Install the official Google GenAI SDK for Node.js.",
        command: {
          language: 'bash',
          code: 'npm install @google/genai dotenv'
        }
      },
      {
        id: 'gem-4',
        title: 'Boilerplate Code',
        content: "Create a file named `index.ts`. Here is the minimal code to get a response.",
        command: {
          language: 'typescript',
          code: `import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function main() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: 'Explain quantum computing in 50 words.',
  });
  console.log(response.text);
}

main();`
        }
      }
    ]
  },
  {
    id: 'workflow',
    title: 'Professional Workflow',
    icon: Icons.Cpu,
    description: "Best practices for daily driving this AI stack effectively.",
    steps: [
      {
        id: 'wf-1',
        title: 'VS Code "Remote - WSL"',
        content: "Do not edit files from Windows! Open VS Code inside WSL by typing `code .` in your Ubuntu terminal. Ensure you have the 'WSL' extension installed in VS Code."
      },
      {
        id: 'wf-2',
        title: 'Git Configuration',
        content: "Configure Git inside WSL, not Windows, to avoid line-ending issues (CRLF vs LF).",
        command: {
          language: 'bash',
          code: 'git config --global core.autocrlf input\ngit config --global user.name "Your Name"\ngit config --global user.email "you@example.com"'
        }
      },
      {
        id: 'wf-3',
        title: 'Using Python venv',
        content: "Always use virtual environments. Never pip install globally in Linux system python.",
        command: {
          language: 'bash',
          code: 'python3 -m venv venv\nsource venv/bin/activate\npip install google-genai anthropic'
        }
      },
      {
        id: 'wf-4',
        title: 'Aliasing Common Tools',
        content: "Add aliases to your `.bashrc` for speed. e.g., `alias g=git` or `alias ai=claude`.",
        command: {
          language: 'bash',
          code: 'echo "alias ll=\'ls -la\'" >> ~/.bashrc\nsource ~/.bashrc'
        }
      }
    ]
  }
];
