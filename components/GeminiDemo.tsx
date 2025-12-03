import React, { useState, useRef, useEffect } from 'react';
import { generateGeminiResponse } from '../services/geminiService';
import { Icons } from '../constants';

const GeminiDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const responseEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResponse(''); // Clear previous response
    
    try {
      const result = await generateGeminiResponse(prompt);
      setResponse(result || 'No response received from the model.');
    } catch (err: any) {
      setError("Failed to fetch response. Please check if your API Key is valid and the environment is set up correctly.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (responseEndRef.current) {
      responseEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response]);

  return (
    <div className="mt-8 border border-indigo-500/30 bg-slate-900/50 rounded-xl p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
          {Icons.Zap}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Live Gemini Playground</h3>
          <p className="text-slate-400 text-sm">Test your API integration right here. Powered by <span className="text-indigo-400 font-mono">gemini-2.5-flash</span>.</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Output Area */}
        <div className={`min-h-[150px] max-h-[300px] overflow-y-auto rounded-lg border border-slate-700 bg-slate-950 p-4 transition-all ${response || loading ? 'opacity-100' : 'opacity-70'}`}>
          {!response && !loading && !error && (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2">
              <span className="text-4xl opacity-20">✨</span>
              <p>Enter a prompt below to see the magic.</p>
            </div>
          )}
          
          {loading && (
             <div className="flex items-center gap-2 text-indigo-400 animate-pulse">
               <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
               <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
               <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
               <span className="text-sm font-mono ml-2">Thinking...</span>
             </div>
          )}

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 p-3 rounded border border-red-900/50">
              Error: {error}
            </div>
          )}

          {response && (
             <div className="prose prose-invert prose-sm max-w-none">
               <div className="whitespace-pre-wrap text-slate-200 leading-relaxed font-light">{response}</div>
             </div>
          )}
          <div ref={responseEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g., Write a Python script to sort a list..."
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg py-3 px-4 pr-12 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder-slate-500"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-md transition-all shadow-lg shadow-indigo-500/20"
          >
            {Icons.Zap}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GeminiDemo;
