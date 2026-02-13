
import { ToolOptions } from '../types';

export const processText = (text: string, toolId: string, options: ToolOptions): string => {
  const lines = text.split('\n');

  switch (toolId) {
    case 'sort-numeric':
      return [...lines].sort((a, b) => {
        const numA = parseFloat(a.replace(/[^0-9.-]/g, '')) || 0;
        const numB = parseFloat(b.replace(/[^0-9.-]/g, '')) || 0;
        return numA - numB;
      }).join('\n');

    case 'extract-emails':
      return (text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi) || []).join('\n');

    case 'extract-urls':
      return (text.match(/(https?:\/\/[^\s]+)/gi) || []).join('\n');

    case 'extract-ips':
      return (text.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g) || []).join('\n');

    case 'gen-sequence': {
      const start = options.startNumber || 1;
      const end = options.endNumber || 10;
      const step = start < end ? 1 : -1;
      const sequence = [];
      for (let i = start; start < end ? i <= end : i >= end; i += step) {
        sequence.push(i);
      }
      return sequence.join('\n');
    }

    case 'to-binary':
      return text.split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');

    case 'from-binary':
      return text.split(/\s+/).map(bin => String.fromCharCode(parseInt(bin, 2))).join('');

    case 'to-hex':
      return text.split('').map(char => char.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');

    case 'from-hex':
      return text.split(/\s+/).map(hex => String.fromCharCode(parseInt(hex, 16))).join('');

    case 'rot13':
      return text.replace(/[a-zA-Z]/g, (char) => {
        const charCode = char.charCodeAt(0);
        const base = charCode <= 90 ? 65 : 97;
        return String.fromCharCode(((charCode - base + 13) % 26) + base);
      });

    case 'case-sentence':
      return text.replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());

    case 'case-camel':
      return text.toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
        .replace(/^[A-Z]/, c => c.toLowerCase());

    case 'case-snake':
      return text.toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');

    case 'remove-char': {
      const { removeChar = '' } = options;
      if (!removeChar) return text;
      return text.split(removeChar).join('');
    }

    case 'gen-uuid': {
      const count = options.count || 10;
      return Array.from({ length: count }, () => crypto.randomUUID()).join('\n');
    }

    case 'gen-password': {
      const count = options.count || 10;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
      return Array.from({ length: count }, () => 
        Array.from({ length: 16 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('')
      ).join('\n');
    }

    case 'gen-lorem':
      return "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

    case 'base64-encode':
      try { return btoa(unescape(encodeURIComponent(text))); } catch (e) { return `Error: ${e}`; }

    case 'base64-decode':
      try { return decodeURIComponent(escape(atob(text))); } catch (e) { return `Error: Invalid Base64`; }

    case 'sort-length':
      return [...lines].sort((a, b) => a.length - b.length).join('\n');

    case 'reverse-text':
      return text.split('').reverse().join('');

    case 'remove-duplicates':
      return Array.from(new Set(lines)).join('\n');

    case 'remove-empty-lines':
      return lines.filter(line => line.trim() !== '').join('\n');

    case 'sort-alphabetical':
      return [...lines].sort((a, b) => a.localeCompare(b)).join('\n');

    case 'shuffle-lines': {
      const shuffled = [...lines];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled.join('\n');
    }

    case 'add-line-numbers':
      return lines.map((line, idx) => `${idx + 1}. ${line}`).join('\n');

    case 'filter-lines-containing': {
      const { filterText = '' } = options;
      if (!filterText) return text;
      return lines.filter(line => line.includes(filterText)).join('\n');
    }

    case 'url-encode': return encodeURIComponent(text);
    case 'url-decode': try { return decodeURIComponent(text); } catch (e) { return text; }
    case 'html-encode': { const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }
    case 'html-decode': { const d = document.createElement('div'); d.innerHTML = text; return d.textContent || ''; }

    case 'format-json':
      try { return JSON.stringify(JSON.parse(text), null, 2); } catch (e) { return `Error: Invalid JSON`; }

    case 'case-upper': return text.toUpperCase();
    case 'case-lower': return text.toLowerCase();
    case 'case-title': return text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

    case 'remove-extra-spaces': return text.replace(/\s+/g, ' ').trim();
    case 'remove-html': return text.replace(/<[^>]*>?/gm, '');
    case 'remove-punctuation': return text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
    case 'remove-accents': return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    default: return text;
  }
};

export const getTextStats = (text: string) => {
  if (!text) return { lines: 0, words: 0, chars: 0 };
  const linesArr = text.split('\n');
  return {
    lines: linesArr.length,
    words: text.trim().split(/\s+/).filter(w => w.length > 0).length,
    chars: text.length
  };
};
