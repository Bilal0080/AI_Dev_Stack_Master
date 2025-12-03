import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CodeBlock from './components/CodeBlock';
import GeminiDemo from './components/GeminiDemo';
import { modules, Icons } from './constants';
import { Step } from './types';

const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<string>(modules[0].id);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  // Load progress from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ai-dev-progress');
    if (saved) {
      try {
        setCompletedSteps(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('ai-dev-progress', JSON.stringify(completedSteps));
  }, [completedSteps]);

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const activeModule = modules.find(m => m.id === activeModuleId) || modules[0];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 text-slate-200 font-sans">
      <Sidebar 
        activeModuleId={activeModuleId} 
        onSelectModule={setActiveModuleId}
        completedSteps={completedSteps}
      />
      
      <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-12 overflow-y-auto h-screen">
        <header className="mb-10 animate-fade-in-up">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-xs font-mono text-slate-400 mb-4">
              <span>MODULE</span>
              <span className="text-slate-600">/</span>
              <span className="text-indigo-400">{activeModule.id.toUpperCase()}</span>
           </div>
           <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
             {activeModule.title}
           </h1>
           <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
             {activeModule.description}
           </p>
        </header>

        <div className="space-y-8 relative">
          <div className="absolute left-4 top-4 bottom-0 w-0.5 bg-slate-800 -z-10 hidden md:block"></div>

          {activeModule.steps.map((step: Step, index) => {
             const isCompleted = !!completedSteps[step.id];
             return (
               <div key={step.id} className="relative pl-0 md:pl-12 group">
                 {/* Timeline Node (Desktop) */}
                 <div 
                    className={`absolute left-0 top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 hidden md:flex cursor-pointer ${
                      isCompleted 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'bg-slate-900 border-slate-600 text-slate-500 group-hover:border-indigo-500 group-hover:text-indigo-400'
                    }`}
                    onClick={() => toggleStep(step.id)}
                 >
                   {isCompleted ? Icons.Check : <span className="text-xs font-bold">{index + 1}</span>}
                 </div>

                 <div 
                   className={`p-6 rounded-xl border transition-all duration-300 ${
                     isCompleted 
                       ? 'bg-slate-900/30 border-green-900/30' 
                       : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-xl'
                   }`}
                 >
                   <div className="flex items-start justify-between gap-4">
                     <div>
                       <h3 className={`text-xl font-semibold mb-2 flex items-center gap-3 ${isCompleted ? 'text-green-400' : 'text-white'}`}>
                          {step.title}
                          {isCompleted && <span className="inline-block md:hidden text-green-500">{Icons.Check}</span>}
                       </h3>
                       <p className="text-slate-400 leading-relaxed mb-4">
                         {step.content}
                       </p>
                     </div>
                     <button
                        onClick={() => toggleStep(step.id)}
                        className={`shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-colors md:hidden ${
                          isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-slate-600'
                        }`}
                     >
                        {isCompleted && Icons.Check}
                     </button>
                   </div>
                   
                   {step.command && (
                     <div className="mt-4">
                       <CodeBlock language={step.command.language} code={step.command.code} />
                     </div>
                   )}
                   
                   <div className="mt-4 flex items-center justify-end">
                      <button 
                        onClick={() => toggleStep(step.id)}
                        className={`text-sm font-medium px-4 py-2 rounded transition-colors ${
                          isCompleted 
                            ? 'text-slate-500 hover:text-slate-300' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-900/20'
                        }`}
                      >
                        {isCompleted ? 'Mark as Incomplete' : 'Mark Complete'}
                      </button>
                   </div>
                 </div>
               </div>
             );
          })}
        </div>

        {/* Render Interactive Components if Any */}
        {activeModule.interactiveComponent === 'GeminiDemo' && (
          <div className="mt-12 md:pl-12">
            <GeminiDemo />
          </div>
        )}

        <footer className="mt-20 pt-10 border-t border-slate-800 text-center text-slate-600 text-sm md:pl-12">
          <p>© 2024 AI DevStack Master. Built with React & Tailwind.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
