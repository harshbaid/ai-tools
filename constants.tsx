
import { ToolCategory, TextTool } from './types';

export const TOOLS: TextTool[] = [
  // AI
  { id: 'smart-ai', name: 'AI Mechanic', description: 'Use Gemini AI to transform text using natural language.', category: ToolCategory.AI, icon: '✨' },
  
  // Extraction
  { id: 'extract-emails', name: 'Extract Emails', description: 'Finds and lists all email addresses found in the text.', category: ToolCategory.EXTRACTION, icon: '📧' },
  { id: 'extract-urls', name: 'Extract URLs', description: 'Finds and lists all website URLs in the text.', category: ToolCategory.EXTRACTION, icon: '🔗' },
  { id: 'extract-ips', name: 'Extract IP Addresses', description: 'Finds and lists all IPv4 addresses.', category: ToolCategory.EXTRACTION, icon: '💻' },

  // Generation
  { id: 'gen-uuid', name: 'Generate UUIDs', description: 'Generate a list of unique version 4 UUIDs.', category: ToolCategory.GENERATION, icon: '🆔' },
  { id: 'gen-password', name: 'Random Passwords', description: 'Generate secure random alphanumeric strings.', category: ToolCategory.GENERATION, icon: '🔑' },
  { id: 'gen-sequence', name: 'Number Sequence', description: 'Generate a sequence of numbers (e.g. 1 to 100).', category: ToolCategory.GENERATION, icon: '🔢' },
  { id: 'gen-lorem', name: 'Lorem Ipsum', description: 'Generate placeholder text.', category: ToolCategory.GENERATION, icon: '📜' },

  // Obfuscation
  { id: 'to-binary', name: 'Text to Binary', description: 'Converts text into 0s and 1s.', category: ToolCategory.OBFUSCATION, icon: '0️⃣' },
  { id: 'from-binary', name: 'Binary to Text', description: 'Converts binary back to readable text.', category: ToolCategory.OBFUSCATION, icon: '🔡' },
  { id: 'to-hex', name: 'Text to Hex', description: 'Converts text into Hexadecimal format.', category: ToolCategory.OBFUSCATION, icon: '♯' },
  { id: 'from-hex', name: 'Hex to Text', description: 'Converts Hex strings back to text.', category: ToolCategory.OBFUSCATION, icon: '🔡' },
  { id: 'rot13', name: 'Rot13', description: 'Applies a simple Caesar cipher (Rotates by 13).', category: ToolCategory.OBFUSCATION, icon: '🔄' },

  // Developer / Security
  { id: 'base64-encode', name: 'Base64 Encode', description: 'Encodes text to Base64 format.', category: ToolCategory.DEVELOPER, icon: '📦' },
  { id: 'base64-decode', name: 'Base64 Decode', description: 'Decodes Base64 encoded text.', category: ToolCategory.DEVELOPER, icon: '🔓' },
  { id: 'sort-length', name: 'Sort by Length', description: 'Sorts lines by character count.', category: ToolCategory.DEVELOPER, icon: '📏' },
  { id: 'sort-numeric', name: 'Sort Numerically', description: 'Sorts lines based on numeric values.', category: ToolCategory.DEVELOPER, icon: '🔢' },
  { id: 'reverse-text', name: 'Reverse Text', description: 'Flips the entire text block backwards.', category: ToolCategory.DEVELOPER, icon: '◀️' },

  // Case
  { id: 'case-upper', name: 'UPPERCASE', description: 'Converts all text to uppercase.', category: ToolCategory.CASE, icon: '🔼' },
  { id: 'case-lower', name: 'lowercase', description: 'Converts all text to lowercase.', category: ToolCategory.CASE, icon: '🔽' },
  { id: 'case-title', name: 'Title Case', description: 'Capitalizes the first letter of each word.', category: ToolCategory.CASE, icon: '💅' },
  { id: 'case-sentence', name: 'Sentence case', description: 'Capitalizes the first letter of each sentence.', category: ToolCategory.CASE, icon: '📝' },
  { id: 'case-camel', name: 'camelCase', description: 'Converts to camelCase (for code variables).', category: ToolCategory.CASE, icon: '🐪' },
  { id: 'case-snake', name: 'snake_case', description: 'Converts to snake_case (with underscores).', category: ToolCategory.CASE, icon: '🐍' },

  // Lines
  { id: 'remove-duplicates', name: 'Remove Duplicate Lines', description: 'Removes all duplicate lines from the text.', category: ToolCategory.LINES, icon: '📋' },
  { id: 'remove-empty-lines', name: 'Remove Empty Lines', description: 'Removes all blank or empty lines.', category: ToolCategory.LINES, icon: '🗑️' },
  { id: 'sort-alphabetical', name: 'Sort Alphabetically', description: 'Sorts lines from A-Z.', category: ToolCategory.LINES, icon: '🔤' },
  { id: 'shuffle-lines', name: 'Shuffle Lines', description: 'Randomizes the order of lines.', category: ToolCategory.LINES, icon: '🎲' },
  { id: 'add-line-numbers', name: 'Add Line Numbers', description: 'Prefix each line with its sequence number.', category: ToolCategory.LINES, icon: '🔢' },
  { id: 'filter-lines-containing', name: 'Remove Lines Containing...', description: 'Keep only lines that contain a specific string.', category: ToolCategory.LINES, icon: '🎯' },

  // Encoding/Decoding
  { id: 'url-encode', name: 'URL Encode', description: 'Encodes text for use in a URL.', category: ToolCategory.ENCODING, icon: '🌐' },
  { id: 'url-decode', name: 'URL Decode', description: 'Decodes a URL-encoded string.', category: ToolCategory.ENCODING, icon: '🔓' },
  { id: 'html-encode', name: 'HTML Encode', description: 'Escapes HTML special characters.', category: ToolCategory.ENCODING, icon: '🔣' },
  { id: 'html-decode', name: 'HTML Decode', description: 'Unescapes HTML special characters.', category: ToolCategory.ENCODING, icon: '📄' },

  // Formatting
  { id: 'format-json', name: 'Format JSON', description: 'Prettifies JSON with indentation.', category: ToolCategory.FORMATTING, icon: '📦' },
  { id: 'format-js', name: 'Format JavaScript', description: 'AI-powered JS code formatter.', category: ToolCategory.FORMATTING, icon: '📜' },
  { id: 'format-html', name: 'Format HTML', description: 'AI-powered HTML code formatter.', category: ToolCategory.FORMATTING, icon: '<html>' },
  { id: 'format-markdown', name: 'Format Markdown', description: 'AI-powered Markdown prettifier.', category: ToolCategory.FORMATTING, icon: '📝' },

  // Cleaning
  { id: 'remove-extra-spaces', name: 'Remove Extra Spaces', description: 'Collapses multiple spaces into one.', category: ToolCategory.CLEANING, icon: '🧹' },
  { id: 'remove-char', name: 'Remove Character', description: 'Strips out all occurrences of a specific character.', category: ToolCategory.CLEANING, icon: '✂️' },
  { id: 'remove-html', name: 'Strip HTML Tags', description: 'Removes all HTML tags from the text.', category: ToolCategory.CLEANING, icon: '🌐' },
  { id: 'remove-punctuation', name: 'Remove Punctuation', description: 'Strips all punctuation characters.', category: ToolCategory.CLEANING, icon: '🚫' },
];
