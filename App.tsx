
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { TOOLS } from './constants';
import { TextTool, ToolOptions, TextStats, UserSettings } from './types';
import Sidebar from './components/Sidebar';
import OptionsPanel from './components/OptionsPanel';
import { processText, getTextStats } from './services/textProcessor';
import { performAiTransformation } from './services/geminiService';

const MAX_HISTORY = 50;
const STORAGE_KEY = 'text_tools_ai_state';

const App: React.FC = () => {
  // Persistence Loading with early validation
  const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

  const [inputText, setInputText] = useState<string>(savedState.text || '');
  const [originalText, setOriginalText] = useState<string>(savedState.text || '');
  const [history, setHistory] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [activeTool, setActiveTool] = useState<TextTool>(TOOLS[0]);
  const [recentToolIds, setRecentToolIds] = useState<string[]>(savedState.recentTools || []);
  
  const [settings, setSettings] = useState<UserSettings>({
    theme: savedState.settings?.theme || 'light',
    fontSize: savedState.settings?.fontSize || 14,
    splitView: savedState.settings?.splitView || false
  });

  const [options, setOptions] = useState<ToolOptions>({
    find: '', replace: '', prefix: '', suffix: '',
    isRegex: false, isCaseSensitive: false, aiPrompt: '', count: 10
  });

  const [stats, setStats] = useState<TextStats>({ lines: 0, words: 0, chars: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Persistence Saving
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      text: inputText,
      settings,
      recentTools: recentToolIds
    }));
  }, [inputText, settings, recentToolIds]);

  // Theme Application: CRITICAL for class-based Tailwind dark mode
  useEffect(() => {
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  useEffect(() => {
    setStats(getTextStats(inputText));
  }, [inputText]);

  const updateText = useCallback((newText: string) => {
    setHistory(prev => [inputText, ...prev].slice(0, MAX_HISTORY));
    setRedoStack([]);
    setInputText(newText);
    // Track original for diffing if we aren't already splitting
    if (!settings.splitView) {
      setOriginalText(inputText);
    }
  }, [inputText, settings.splitView]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const [last, ...rest] = history;
    setRedoStack(prev => [inputText, ...prev]);
    setHistory(rest);
    setInputText(last);
  }, [history, inputText]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0) return;
    const [next, ...rest] = redoStack;
    setHistory(prev => [inputText, ...prev]);
    setRedoStack(rest);
    setInputText(next);
  }, [redoStack, inputText]);

  const handleDownload = () => {
    const blob = new Blob([inputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `text-tools-${activeTool.id}-${new Date().getTime()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const trackRecentTool = (id: string) => {
    setRecentToolIds(prev => {
      const filtered = prev.filter(tid => tid !== id);
      return [id, ...filtered].slice(0, 5);
    });
  };

  const handleApplyTool = useCallback(async () => {
    setIsProcessing(true);
    setError(null);
    trackRecentTool(activeTool.id);

    try {
      const isAiTool = activeTool.id === 'smart-ai';
      const isComplexFormatter = ['format-js', 'format-html', 'format-css', 'format-scss', 'format-markdown'].includes(activeTool.id);
      
      let result = '';
      if (isAiTool) {
        if (!options.aiPrompt) {
          setError("Please enter an instruction for the AI.");
          setIsProcessing(false);
          return;
        }
        result = await performAiTransformation(inputText, options.aiPrompt);
      } else if (isComplexFormatter) {
        const formatType = activeTool.id.replace('format-', '');
        const prompt = `Format this ${formatType.toUpperCase()} code beautifully with proper indentation and spacing. Only return the formatted code.`;
        result = await performAiTransformation(inputText, prompt);
      } else {
        result = processText(inputText, activeTool.id, options);
      }
      
      updateText(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsProcessing(false);
    }
  }, [inputText, activeTool, options, updateText]);

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const toggleSplitView = () => {
    if (!settings.splitView) {
      // About to open split view, set original to current state
      setOriginalText(inputText);
    }
    setSettings(s => ({ ...s, splitView: !s.splitView }));
  };

  const adjustFontSize = (delta: number) => setSettings(s => ({ ...s, fontSize: Math.max(10, Math.min(32, s.fontSize + delta)) }));

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Sidebar 
        activeToolId={activeTool.id} 
        onSelectTool={(tool) => { setActiveTool(tool); setError(null); }} 
        recentToolIds={recentToolIds}
      />

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950 z-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{activeTool.icon}</span>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">{activeTool.name}</h2>
            </div>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <button 
                onClick={toggleTheme} 
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-lg"
                title={`Switch to ${settings.theme === 'light' ? 'Dark' : 'Light'} Mode`}
              >
                {settings.theme === 'light' ? '🌙' : '☀️'}
              </button>
              <button 
                onClick={toggleSplitView} 
                className={`p-2 rounded-lg transition-colors text-lg ${settings.splitView ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                title="Toggle Comparison View"
              >🌓</button>
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                <button onClick={() => adjustFontSize(-1)} className="px-2 py-0.5 hover:bg-white dark:hover:bg-slate-700 rounded transition-all text-xs font-bold">A-</button>
                <span className="px-2 text-[10px] font-bold text-slate-400 select-none">{settings.fontSize}px</span>
                <button onClick={() => adjustFontSize(1)} className="px-2 py-0.5 hover:bg-white dark:hover:bg-slate-700 rounded transition-all text-xs font-bold">A+</button>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button 
                  onClick={handleUndo} 
                  disabled={history.length === 0}
                  className="px-3 py-1.5 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm rounded-md disabled:opacity-30 transition-all text-xs font-bold"
                  title="Undo (Ctrl+Z)"
                >↩</button>
                <button 
                  onClick={handleRedo} 
                  disabled={redoStack.length === 0}
                  className="px-3 py-1.5 hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm rounded-md disabled:opacity-30 transition-all text-xs font-bold"
                  title="Redo (Ctrl+Shift+Z)"
                >↪</button>
             </div>
             <button 
               onClick={handleDownload}
               disabled={!inputText}
               className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
             >💾 Save</button>
             <button 
               onClick={() => setInputText('')}
               className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
             >✨ Clear</button>
          </div>
        </header>

        <OptionsPanel toolId={activeTool.id} options={options} setOptions={setOptions} />

        {error && (
          <div className="mx-6 mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-bold">&times;</button>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 p-6 relative flex flex-col min-h-0">
          <div className={`flex-1 flex gap-4 ${settings.splitView ? 'flex-row' : 'flex-col'}`}>
            
            {/* Original View (Only in Split Mode) */}
            {settings.splitView && (
              <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-inner relative">
                <div className="px-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Original State
                </div>
                <textarea
                  readOnly
                  className="flex-1 p-6 bg-transparent outline-none resize-none font-mono leading-relaxed text-slate-400 dark:text-slate-500 w-full h-full"
                  style={{ fontSize: `${settings.fontSize}px` }}
                  value={originalText}
                />
              </div>
            )}

            {/* Current/Result Editor */}
            <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-inner relative group">
              {settings.splitView && (
                 <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/20 border-b border-indigo-100 dark:border-indigo-900/50 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                    Transformed Result
                 </div>
              )}
              <textarea
                className="flex-1 p-6 bg-transparent outline-none resize-none font-mono leading-relaxed text-slate-700 dark:text-slate-200 w-full h-full placeholder:text-slate-300 dark:placeholder:text-slate-700"
                style={{ fontSize: `${settings.fontSize}px` }}
                placeholder="Paste or type your text here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                spellCheck={false}
                disabled={isProcessing}
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-white/70 dark:bg-slate-950/80 backdrop-blur-[2px] flex items-center justify-center z-20">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold animate-pulse">Running Magic...</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                Lines: <span className="text-slate-700 dark:text-slate-300">{stats.lines.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Words: <span className="text-slate-700 dark:text-slate-300">{stats.words.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                Chars: <span className="text-slate-700 dark:text-slate-300">{stats.chars.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigator.clipboard.writeText(inputText)}
                disabled={!inputText}
                className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-all disabled:opacity-50"
              >📄 Copy Result</button>
              <button
                onClick={handleApplyTool}
                disabled={isProcessing || (activeTool.category !== 'Generation' && !inputText)}
                className="px-8 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-200 dark:shadow-indigo-950/30 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {activeTool.id.includes('format') ? '🎨' : activeTool.icon} Run Transformation
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
