
import React, { useState, useMemo, useEffect } from 'react';
import { TOOLS } from '../constants';
import { ToolCategory, TextTool } from '../types';

interface SidebarProps {
  activeToolId: string;
  onSelectTool: (tool: TextTool) => void;
  recentToolIds: string[];
}

const Sidebar: React.FC<SidebarProps> = ({ activeToolId, onSelectTool, recentToolIds }) => {
  const [search, setSearch] = useState('');
  const categories = Object.values(ToolCategory);

  const filteredTools = useMemo(() => {
    if (!search) return TOOLS;
    const s = search.toLowerCase();
    return TOOLS.filter(t => 
      t.name.toLowerCase().includes(s) || 
      t.description.toLowerCase().includes(s) || 
      t.category.toLowerCase().includes(s)
    );
  }, [search]);

  const recentTools = useMemo(() => {
    return recentToolIds
      .map(id => TOOLS.find(t => t.id === id))
      .filter((t): t is TextTool => !!t);
  }, [recentToolIds]);

  return (
    <div className="w-64 bg-slate-100 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full overflow-hidden transition-colors">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
          <span className="text-2xl">⚙️</span>
          Text Tools
        </h1>
      </div>

      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
        <div className="relative group">
          <span className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors">🔍</span>
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:text-slate-200"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Recently Used Section */}
        {recentTools.length > 0 && !search && (
          <div key="recent">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
              Recently Used
            </h3>
            <div className="space-y-1">
              {recentTools.map(tool => (
                <button
                  key={`recent-${tool.id}`}
                  onClick={() => onSelectTool(tool)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-3 ${
                    activeToolId === tool.id
                      ? 'bg-indigo-600 text-white shadow-md font-medium'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="w-5 text-center">{tool.icon}</span>
                  <span className="truncate">{tool.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {categories.filter(c => c !== ToolCategory.RECENT).map(category => {
          const toolsInCategory = filteredTools.filter(t => t.category === category);
          if (toolsInCategory.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
                {category}
              </h3>
              <div className="space-y-1">
                {toolsInCategory.map(tool => (
                  <button
                    key={tool.id}
                    onClick={() => onSelectTool(tool)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-3 ${
                      activeToolId === tool.id
                        ? 'bg-indigo-600 text-white shadow-md font-medium'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="w-5 text-center">{tool.icon}</span>
                    <span className="truncate">{tool.name}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        {filteredTools.length === 0 && (
          <div className="text-center py-8 text-slate-400 italic text-sm">
            No tools found for "{search}"
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="text-[10px] text-slate-400 text-center">
          powered by Gemini AI
        </div>
      </div>
    </div>
  );
};

export default Sidebar;