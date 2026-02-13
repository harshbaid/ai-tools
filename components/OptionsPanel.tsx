
import React from 'react';
import { ToolOptions } from '../types';

interface OptionsPanelProps {
  toolId: string;
  options: ToolOptions;
  setOptions: (options: ToolOptions) => void;
}

const OptionsPanel: React.FC<OptionsPanelProps> = ({ toolId, options, setOptions }) => {
  const updateOption = (key: keyof ToolOptions, value: any) => {
    setOptions({ ...options, [key]: value });
  };

  const containerClasses = "p-4 bg-indigo-50 dark:bg-slate-900 border-b border-indigo-100 dark:border-slate-800 transition-colors";
  const labelClasses = "block text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase mb-1";
  const inputClasses = "w-full px-3 py-2 border border-indigo-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500";
  const checkboxLabelClasses = "flex items-center gap-2 text-sm text-indigo-800 dark:text-slate-300 cursor-pointer select-none";

  if (toolId === 'gen-sequence') {
    return (
      <div className={`flex flex-col sm:flex-row gap-4 items-end ${containerClasses}`}>
        <div className="flex-1 w-full">
          <label className={labelClasses}>Start From</label>
          <input
            type="number"
            className={inputClasses}
            value={options.startNumber ?? 1}
            onChange={(e) => updateOption('startNumber', parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="flex-1 w-full">
          <label className={labelClasses}>End At</label>
          <input
            type="number"
            className={inputClasses}
            value={options.endNumber ?? 10}
            onChange={(e) => updateOption('endNumber', parseInt(e.target.value) || 0)}
          />
        </div>
      </div>
    );
  }

  if (toolId === 'remove-char') {
    return (
      <div className={containerClasses}>
        <label className={labelClasses}>Character to Remove</label>
        <input
          type="text"
          maxLength={1}
          className={inputClasses}
          placeholder="e.g. , or ; or $"
          value={options.removeChar || ''}
          onChange={(e) => updateOption('removeChar', e.target.value)}
        />
      </div>
    );
  }

  if (toolId === 'gen-uuid' || toolId === 'gen-password') {
    return (
      <div className={containerClasses}>
        <label className={labelClasses}>How many to generate?</label>
        <input
          type="number"
          className={inputClasses}
          min="1"
          max="5000"
          value={options.count || 10}
          onChange={(e) => updateOption('count', parseInt(e.target.value) || 1)}
        />
      </div>
    );
  }

  if (toolId === 'add-prefix-suffix') {
    return (
      <div className={`flex flex-col sm:flex-row gap-4 items-end ${containerClasses}`}>
        <div className="flex-1 w-full">
          <label className={labelClasses}>Prefix</label>
          <input
            type="text"
            className={inputClasses}
            placeholder="e.g. Item: "
            value={options.prefix || ''}
            onChange={(e) => updateOption('prefix', e.target.value)}
          />
        </div>
        <div className="flex-1 w-full">
          <label className={labelClasses}>Suffix</label>
          <input
            type="text"
            className={inputClasses}
            placeholder="e.g. (ID)"
            value={options.suffix || ''}
            onChange={(e) => updateOption('suffix', e.target.value)}
          />
        </div>
      </div>
    );
  }

  if (toolId === 'find-replace') {
    return (
      <div className={`flex flex-col gap-4 ${containerClasses}`}>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className={labelClasses}>Find</label>
            <input
              type="text"
              className={inputClasses}
              placeholder="Search term..."
              value={options.find || ''}
              onChange={(e) => updateOption('find', e.target.value)}
            />
          </div>
          <div className="flex-1 w-full">
            <label className={labelClasses}>Replace With</label>
            <input
              type="text"
              className={inputClasses}
              placeholder="Replacement..."
              value={options.replace || ''}
              onChange={(e) => updateOption('replace', e.target.value)}
            />
          </div>
        </div>
        <div className="flex gap-4">
          <label className={checkboxLabelClasses}>
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-indigo-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 bg-white dark:bg-slate-800"
              checked={options.isRegex}
              onChange={(e) => updateOption('isRegex', e.target.checked)}
            />
            Regular Expression
          </label>
          <label className={checkboxLabelClasses}>
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-indigo-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 bg-white dark:bg-slate-800"
              checked={options.isCaseSensitive}
              onChange={(e) => updateOption('isCaseSensitive', e.target.checked)}
            />
            Case Sensitive
          </label>
        </div>
      </div>
    );
  }

  if (toolId === 'filter-lines-containing') {
    return (
      <div className={containerClasses}>
        <label className={labelClasses}>Keep lines containing</label>
        <input
          type="text"
          className={inputClasses}
          placeholder="Filter string..."
          value={options.filterText || ''}
          onChange={(e) => updateOption('filterText', e.target.value)}
        />
      </div>
    );
  }

  if (toolId === 'smart-ai') {
    return (
      <div className={containerClasses}>
        <label className={labelClasses}>Transformation Goal</label>
        <textarea
          className={`${inputClasses} min-h-[80px]`}
          placeholder="e.g. Extract all dates from this text, or Convert this CSV to a bulleted list..."
          value={options.aiPrompt || ''}
          onChange={(e) => updateOption('aiPrompt', e.target.value)}
        />
        <p className="text-[10px] text-indigo-400 dark:text-indigo-500 mt-2 flex items-center gap-1">
          <span className="text-xs">💡</span> Note: Processing large amounts of text may take a few moments.
        </p>
      </div>
    );
  }

  return null;
};

export default OptionsPanel;
