'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Box,
  IconButton,
  Tooltip,
  Select,
  MenuItem,
  Divider,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import StrikethroughSIcon from '@mui/icons-material/StrikethroughS';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import FormatColorTextIcon from '@mui/icons-material/FormatColorText';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import FormatIndentDecreaseIcon from '@mui/icons-material/FormatIndentDecrease';
import FormatIndentIncreaseIcon from '@mui/icons-material/FormatIndentIncrease';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import SubscriptIcon from '@mui/icons-material/Subscript';
import SuperscriptIcon from '@mui/icons-material/Superscript';
import LinkIcon from '@mui/icons-material/Link';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import TableChartIcon from '@mui/icons-material/TableChart';
import FormatClearIcon from '@mui/icons-material/FormatClear';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import ContentPasteGoIcon from '@mui/icons-material/ContentPasteGo';
import CheckIcon from '@mui/icons-material/Check';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string | number;
}

// Helper to convert Markdown tables, tab-separated text, or multi-space tabular text to HTML table
function parseMarkdownOrTextTable(text: string): string | null {
  if (!text) return null;
  const lines = text.trim().split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return null;

  const hasPipes = lines.some(l => l.includes('|'));
  const hasTabs = lines.some(l => l.includes('\t'));
  const hasMultiSpaces = lines.some(l => /\s{2,}/.test(l.trim()));

  if (!hasPipes && !hasTabs && !hasMultiSpaces) return null;

  let rows: string[][] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    // Skip Markdown delimiter lines like |---|---|
    if (/^\|?\s*:?-+:?\s*(\|?\s*:?-+:?\s*)*\|?$/.test(trimmed)) {
      continue;
    }

    let cells: string[] = [];
    if (hasPipes && trimmed.includes('|')) {
      cells = trimmed
        .split('|')
        .map(c => c.trim())
        .filter((c, idx, arr) => !(idx === 0 || idx === arr.length - 1) || c !== '');
    } else if (hasTabs && trimmed.includes('\t')) {
      cells = trimmed.split('\t').map(c => c.trim());
    } else if (hasMultiSpaces) {
      cells = trimmed.split(/\s{2,}/).map(c => c.trim());
    }

    if (cells.length >= 2) {
      rows.push(cells);
    }
  }

  if (rows.length < 2) return null;

  const maxCols = Math.max(...rows.map(r => r.length));

  let html = '<table style="width: max-content; max-width: 100%; border-collapse: collapse; margin: 20px 0; border: 3px solid #121212; box-shadow: 4px 4px 0px #121212;">';
  
  // Header row
  html += '<thead><tr style="background-color: #F0C020;">';
  for (let c = 0; c < maxCols; c++) {
    const headerText = rows[0][c] || `Column ${c + 1}`;
    html += `<th style="border: 2px solid #121212; padding: 12px 16px; font-weight: 800; text-align: left; color: #121212;">${headerText}</th>`;
  }
  html += '</tr></thead>';

  // Body rows
  html += '<tbody>';
  for (let i = 1; i < rows.length; i++) {
    const bg = i % 2 === 0 ? 'background-color: #F9F9F9;' : 'background-color: #FFFFFF;';
    html += `<tr style="${bg}">`;
    for (let c = 0; c < maxCols; c++) {
      const cellText = rows[i][c] || '';
      html += `<td style="border: 1px solid #CCCCCC; border-bottom: 2px solid #121212; padding: 10px 16px; font-size: 0.95rem; color: #121212;">${cellText}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table><p><br></p>';

  return html;
}

// Clean messy Microsoft Word, Google Docs, and web HTML
function cleanPastedHtml(html: string): string {
  if (!html) return '';
  let clean = html;

  const bodyMatch = clean.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    clean = bodyMatch[1];
  }

  clean = clean
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<meta[\s\S]*?>/gi, '')
    .replace(/<link[\s\S]*?>/gi, '')
    .replace(/<xml[\s\S]*?<\/xml>/gi, '')
    .replace(/<\?xml[\s\S]*?>/gi, '')
    .replace(/ class="MsoNormal[^"]*"/gi, '')
    .replace(/ class="mso[^"]*"/gi, '')
    .replace(/ style="[^"]*mso-[^"]*"/gi, '')
    .replace(/<o:p>[\s\S]*?<\/o:p>/gi, '')
    .replace(/<\/?span[^>]*>/gi, '')
    .replace(/<font[^>]*>([\s\S]*?)<\/font>/gi, '$1');

  if (/<table[\s\S]*?>/i.test(clean)) {
    clean = clean.replace(
      /<table([^>]*)>/gi,
      '<table$1 style="width: 100%; border-collapse: collapse; margin: 16px 0; border: 2px solid #121212;">'
    );
    clean = clean.replace(
      /<th([^>]*)>/gi,
      '<th$1 style="border: 2px solid #121212; padding: 10px 14px; background: #F0C020; color: #121212; font-weight: 800; text-align: left;">'
    );
    clean = clean.replace(
      /<td([^>]*)>/gi,
      '<td$1 style="border: 1px solid #CCCCCC; padding: 8px 14px; color: #121212;">'
    );
  }

  return clean;
}

// Formats inline markdown like bold, italic, code, links
function formatInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.*?)__/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/_(.*?)_/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background: #f1f1f1; padding: 2px 6px; border-radius: 4px; font-family: monospace;">$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: #0070F3; text-decoration: underline;">$1</a>');
}

// Converts plain markdown from ChatGPT, Notion, or text files into structured HTML
function convertMarkdownOrTextToHtml(text: string): string {
  if (!text) return '';

  if (/<(p|h[1-6]|ul|ol|li|div|table|blockquote|pre)[^>]*>/i.test(text)) {
    return cleanPastedHtml(text);
  }

  const parsedTable = parseMarkdownOrTextTable(text);
  if (parsedTable) {
    return parsedTable;
  }

  const lines = text.split(/\r?\n/);
  const result: string[] = [];
  let inUl = false;
  let inOl = false;
  let inCode = false;
  let codeBuffer: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      if (inCode) {
        result.push(`<pre style="background: #1E232F; color: #00E676; padding: 14px; border-radius: 6px; overflow-x: auto;"><code>${codeBuffer.join('\n')}</code></pre>`);
        codeBuffer = [];
        inCode = false;
      } else {
        if (inUl) { result.push('</ul>'); inUl = false; }
        if (inOl) { result.push('</ol>'); inOl = false; }
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBuffer.push(rawLine.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
      continue;
    }

    if (!trimmed) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (inOl) { result.push('</ol>'); inOl = false; }
      continue;
    }

    if (/^#\s+/.test(trimmed)) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (inOl) { result.push('</ol>'); inOl = false; }
      result.push(`<h1>${formatInlineMarkdown(trimmed.replace(/^#\s+/, ''))}</h1>`);
      continue;
    }

    if (/^##\s+/.test(trimmed)) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (inOl) { result.push('</ol>'); inOl = false; }
      result.push(`<h2>${formatInlineMarkdown(trimmed.replace(/^##\s+/, ''))}</h2>`);
      continue;
    }

    if (/^###\s+/.test(trimmed)) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (inOl) { result.push('</ol>'); inOl = false; }
      result.push(`<h3>${formatInlineMarkdown(trimmed.replace(/^###\s+/, ''))}</h3>`);
      continue;
    }

    if (/^>\s+/.test(trimmed)) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (inOl) { result.push('</ol>'); inOl = false; }
      result.push(`<blockquote>${formatInlineMarkdown(trimmed.replace(/^>\s+/, ''))}</blockquote>`);
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      if (inOl) { result.push('</ol>'); inOl = false; }
      if (!inUl) { result.push('<ul>'); inUl = true; }
      result.push(`<li>${formatInlineMarkdown(trimmed.replace(/^[-*•]\s+/, ''))}</li>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      if (inUl) { result.push('</ul>'); inUl = false; }
      if (!inOl) { result.push('<ol>'); inOl = true; }
      result.push(`<li>${formatInlineMarkdown(trimmed.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }

    if (inUl) { result.push('</ul>'); inUl = false; }
    if (inOl) { result.push('</ol>'); inOl = false; }
    result.push(`<p>${formatInlineMarkdown(trimmed)}</p>`);
  }

  if (inUl) result.push('</ul>');
  if (inOl) result.push('</ol>');
  if (inCode) result.push(`<pre style="background: #1E232F; color: #00E676; padding: 14px; border-radius: 6px; overflow-x: auto;"><code>${codeBuffer.join('\n')}</code></pre>`);

  return result.join('\n');
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Compose your epic...',
  minHeight = 350,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const isUpdatingRef = useRef<boolean>(false);

  // Formatting state
  const [fontFamily, setFontFamily] = useState('Sans Serif');
  const [formatBlock, setFormatBlock] = useState('p');

  // Dialogs
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');

  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  // Copy & Paste states
  const [copied, setCopied] = useState(false);
  const [pasteModalOpen, setPasteModalOpen] = useState(false);
  const [pasteInputText, setPasteInputText] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Calculate Plain Text, Word Count, Character Count
  const getPlainText = (html: string) => {
    if (!html) return '';
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  };

  const plainText = getPlainText(value);
  const characterCount = plainText.length;
  const wordCount = plainText.trim() ? plainText.trim().split(/\s+/).length : 0;

  // Sync initial content
  useEffect(() => {
    if (editorRef.current && !isUpdatingRef.current) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || '';
      }
    }
  }, [value]);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      isUpdatingRef.current = true;
      const html = editorRef.current.innerHTML;
      onChange(html === '<br>' ? '' : html);
      setTimeout(() => {
        isUpdatingRef.current = false;
      }, 50);
    }
  }, [onChange]);

  const execCmd = (command: string, arg: string | undefined = undefined) => {
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      editorRef.current.focus();
      handleInput();
    }
  };

  const handleCopyAll = async () => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    const text = editorRef.current.innerText || plainText;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        if (typeof ClipboardItem !== 'undefined') {
          const blobHtml = new Blob([html], { type: 'text/html' });
          const blobText = new Blob([text], { type: 'text/plain' });
          await navigator.clipboard.write([
            new ClipboardItem({
              'text/html': blobHtml,
              'text/plain': blobText,
            }),
          ]);
        } else {
          await navigator.clipboard.writeText(text);
        }
        setCopied(true);
        setToastMsg('Article copied to clipboard (Rich HTML + Text)!');
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {
      // Fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setToastMsg('Article text copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setToastMsg('Failed to copy to clipboard.');
    }
  };

  const handlePasteButtonClick = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          if (item.types.includes('text/html')) {
            const blob = await item.getType('text/html');
            const html = await blob.text();
            const cleaned = cleanPastedHtml(html);
            execCmd('insertHTML', cleaned);
            setToastMsg('Pasted formatted content from clipboard!');
            return;
          }
          if (item.types.includes('text/plain')) {
            const blob = await item.getType('text/plain');
            const text = await blob.text();
            const converted = convertMarkdownOrTextToHtml(text);
            execCmd('insertHTML', converted);
            setToastMsg('Pasted & formatted from clipboard!');
            return;
          }
        }
      } else if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          const converted = convertMarkdownOrTextToHtml(text);
          execCmd('insertHTML', converted);
          setToastMsg('Pasted & formatted from clipboard!');
          return;
        }
      }
    } catch (err) {
      console.warn('Direct clipboard read blocked by browser, opening modal:', err);
    }
    // If browser blocks clipboard API or empty, open paste modal
    setPasteInputText('');
    setPasteModalOpen(true);
  };

  const handleModalInsert = (mode: 'rich' | 'plain') => {
    if (!pasteInputText.trim()) return;
    if (mode === 'rich') {
      const formatted = convertMarkdownOrTextToHtml(pasteInputText);
      execCmd('insertHTML', formatted);
      setToastMsg('Inserted formatted content into editor!');
    } else {
      const paragraphs = pasteInputText
        .split(/\r?\n\r?\n/)
        .map((p) => `<p>${p.replace(/\r?\n/g, '<br>').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
        .join('');
      execCmd('insertHTML', paragraphs);
      setToastMsg('Inserted clean plain text into editor!');
    }
    setPasteInputText('');
    setPasteModalOpen(false);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const text = e.clipboardData.getData('text/plain');
    const htmlText = e.clipboardData.getData('text/html');

    // 1. If pasting rich HTML (from Google Docs, MS Word, Web pages)
    if (htmlText) {
      e.preventDefault();
      const cleaned = cleanPastedHtml(htmlText);
      execCmd('insertHTML', cleaned);
      return;
    }

    // 2. If pasting plain text, auto-detect markdown, headings, tables, or lists
    if (text) {
      e.preventDefault();
      const formatted = convertMarkdownOrTextToHtml(text);
      execCmd('insertHTML', formatted);
      return;
    }
  };

  const handleFontChange = (font: string) => {
    setFontFamily(font);
    execCmd('fontName', font);
  };

  const handleFormatChange = (tag: string) => {
    setFormatBlock(tag);
    if (tag === 'p') {
      execCmd('formatBlock', '<p>');
    } else if (tag === 'h1') {
      execCmd('formatBlock', '<h1>');
    } else if (tag === 'h2') {
      execCmd('formatBlock', '<h2>');
    } else if (tag === 'h3') {
      execCmd('formatBlock', '<h3>');
    } else if (tag === 'blockquote') {
      execCmd('formatBlock', '<blockquote>');
    }
  };

  const handleInsertLink = () => {
    if (!linkUrl) return;
    const formattedUrl = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
    execCmd('createLink', formattedUrl);
    setLinkUrl('');
    setLinkModalOpen(false);
  };

  const handleInsertImage = () => {
    if (!imageUrl) return;
    const cleanAlt = imageAlt.trim() || 'Blog illustration & visual asset';
    const html = `<img src="${imageUrl}" alt="${cleanAlt.replace(/"/g, '&quot;')}" />`;
    execCmd('insertHTML', html);
    setImageUrl('');
    setImageAlt('');
    setImageModalOpen(false);
  };

  const handleInsertCode = () => {
    execCmd('formatBlock', '<pre>');
  };

  const handleInsertTable = () => {
    const rows = Math.max(1, Math.min(20, tableRows));
    const cols = Math.max(1, Math.min(10, tableCols));

    let html = '<table style="width: max-content; max-width: 100%; border-collapse: collapse; margin: 20px 0; border: 3px solid #121212; box-shadow: 4px 4px 0px #121212;"><thead><tr style="background-color: #F0C020;">';
    
    for (let c = 1; c <= cols; c++) {
      html += `<th style="border: 2px solid #121212; padding: 12px 16px; font-weight: 800; text-align: left; color: #121212;">Header ${c}</th>`;
    }
    html += '</tr></thead><tbody>';

    for (let r = 1; r <= rows; r++) {
      const bg = r % 2 === 0 ? 'background-color: #F9F9F9;' : 'background-color: #FFFFFF;';
      html += `<tr style="${bg}">`;
      for (let c = 1; c <= cols; c++) {
        html += `<td style="border: 1px solid #CCCCCC; border-bottom: 2px solid #121212; padding: 10px 16px; font-size: 0.95rem; color: #121212;">Cell ${r}-${c}</td>`;
      }
      html += '</tr>';
    }
    html += '</tbody></table><p><br></p>';

    execCmd('insertHTML', html);
    setTableModalOpen(false);
  };

  return (
    <Box
      sx={{
        border: '1px solid #D0D0D0',
        borderRadius: '6px',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      {/* TOOLBAR */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 0.5,
          p: 1,
          backgroundColor: '#FAFAFA',
          borderBottom: '1px solid #E0E0E0',
          '& .MuiIconButton-root': {
            p: 0.75,
            borderRadius: '4px',
            color: '#444444',
            '&:hover': { backgroundColor: '#EEEEEE', color: '#121212' },
          },
        }}
      >
        {/* Font Family Selector */}
        <Select
          size="small"
          value={fontFamily}
          onChange={(e) => handleFontChange(e.target.value)}
          sx={{
            height: 32,
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#333333',
            backgroundColor: '#FFFFFF',
            '& .MuiSelect-select': { py: 0.5, px: 1.5 },
          }}
        >
          <MenuItem value="Sans Serif">Sans Serif</MenuItem>
          <MenuItem value="Serif">Serif</MenuItem>
          <MenuItem value="Monospace">Monospace</MenuItem>
          <MenuItem value="Outfit">Outfit</MenuItem>
          <MenuItem value="Inter">Inter</MenuItem>
        </Select>

        {/* Format Selector */}
        <Select
          size="small"
          value={formatBlock}
          onChange={(e) => handleFormatChange(e.target.value)}
          sx={{
            height: 32,
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#333333',
            backgroundColor: '#FFFFFF',
            '& .MuiSelect-select': { py: 0.5, px: 1.5 },
          }}
        >
          <MenuItem value="p">Normal</MenuItem>
          <MenuItem value="h1">Heading 1</MenuItem>
          <MenuItem value="h2">Heading 2</MenuItem>
          <MenuItem value="h3">Heading 3</MenuItem>
          <MenuItem value="blockquote">Blockquote</MenuItem>
        </Select>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Inline Formatting */}
        <Tooltip title="Bold (Ctrl+B)">
          <IconButton size="small" onClick={() => execCmd('bold')}>
            <FormatBoldIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Italic (Ctrl+I)">
          <IconButton size="small" onClick={() => execCmd('italic')}>
            <FormatItalicIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Underline (Ctrl+U)">
          <IconButton size="small" onClick={() => execCmd('underline')}>
            <FormatUnderlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Strikethrough">
          <IconButton size="small" onClick={() => execCmd('strikeThrough')}>
            <StrikethroughSIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Blockquote">
          <IconButton size="small" onClick={() => execCmd('formatBlock', '<blockquote>')}>
            <FormatQuoteIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Colors */}
        <Tooltip title="Text Color (Red)">
          <IconButton size="small" onClick={() => execCmd('foreColor', '#D02020')}>
            <FormatColorTextIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Background Highlight (Yellow)">
          <IconButton size="small" onClick={() => execCmd('hiliteColor', '#FFF59D')}>
            <FormatColorFillIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Lists */}
        <Tooltip title="Bulleted List">
          <IconButton size="small" onClick={() => execCmd('insertUnorderedList')}>
            <FormatListBulletedIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Numbered List">
          <IconButton size="small" onClick={() => execCmd('insertOrderedList')}>
            <FormatListNumberedIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Decrease Indent">
          <IconButton size="small" onClick={() => execCmd('outdent')}>
            <FormatIndentDecreaseIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Increase Indent">
          <IconButton size="small" onClick={() => execCmd('indent')}>
            <FormatIndentIncreaseIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* Alignments */}
        <Tooltip title="Align Left">
          <IconButton size="small" onClick={() => execCmd('justifyLeft')}>
            <FormatAlignLeftIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Align Center">
          <IconButton size="small" onClick={() => execCmd('justifyCenter')}>
            <FormatAlignCenterIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Align Right">
          <IconButton size="small" onClick={() => execCmd('justifyRight')}>
            <FormatAlignRightIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Subscript / Superscript */}
        <Tooltip title="Subscript">
          <IconButton size="small" onClick={() => execCmd('subscript')}>
            <SubscriptIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Superscript">
          <IconButton size="small" onClick={() => execCmd('superscript')}>
            <SuperscriptIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Inserts & Clear */}
        <Tooltip title="Insert Link">
          <IconButton size="small" onClick={() => setLinkModalOpen(true)}>
            <LinkIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Insert Image URL">
          <IconButton size="small" onClick={() => setImageModalOpen(true)}>
            <ImageIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Insert Table">
          <IconButton size="small" onClick={() => setTableModalOpen(true)}>
            <TableChartIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Insert Code Block">
          <IconButton size="small" onClick={handleInsertCode}>
            <CodeIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Clear Formatting">
          <IconButton size="small" onClick={() => execCmd('removeFormat')}>
            <FormatClearIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 24, my: 'auto' }} />

        {/* Dedicated Copy & Paste Action Group */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, ml: { xs: 0, sm: 'auto' } }}>
          <Tooltip title={copied ? 'Copied Entire Article!' : 'Copy Entire Article (Formatted HTML + Text)'}>
            <Button
              size="small"
              onClick={handleCopyAll}
              startIcon={copied ? <CheckIcon sx={{ fontSize: 16, color: '#00E676' }} /> : <ContentCopyIcon sx={{ fontSize: 16 }} />}
              sx={{
                fontSize: '0.75rem',
                fontWeight: 900,
                color: copied ? '#00E676' : '#121212',
                backgroundColor: copied ? 'rgba(0, 230, 118, 0.15)' : '#F0F0F0',
                border: copied ? '1.5px solid #00E676' : '1px solid #D0D0D0',
                px: 1.4,
                py: 0.4,
                borderRadius: '4px',
                '&:hover': { backgroundColor: copied ? 'rgba(0, 230, 118, 0.25)' : '#E0E0E0' },
              }}
            >
              {copied ? 'COPIED!' : 'COPY ALL'}
            </Button>
          </Tooltip>

          <Tooltip title="Paste from Clipboard (Word, Docs, ChatGPT formatted)">
            <Button
              size="small"
              onClick={handlePasteButtonClick}
              startIcon={<ContentPasteIcon sx={{ fontSize: 16 }} />}
              sx={{
                fontSize: '0.75rem',
                fontWeight: 900,
                color: '#121212',
                backgroundColor: '#F0C020',
                border: '1.5px solid #121212',
                boxShadow: '2px 2px 0px #121212',
                px: 1.4,
                py: 0.4,
                borderRadius: '4px',
                '&:hover': { backgroundColor: '#e0b010' },
              }}
            >
              PASTE
            </Button>
          </Tooltip>

          <Tooltip title="Open Paste Tool (Paste ChatGPT / Word / Plain Text)">
            <IconButton
              size="small"
              onClick={() => {
                setPasteInputText('');
                setPasteModalOpen(true);
              }}
              sx={{
                border: '1px solid #D0D0D0',
                borderRadius: '4px',
                p: 0.6,
                '&:hover': { backgroundColor: '#EAEAEA' },
              }}
            >
              <ContentPasteGoIcon fontSize="small" sx={{ color: '#121212' }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* EDITABLE CONTENT AREA */}
      <Box
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onPaste={handlePaste}
        suppressContentEditableWarning
        sx={{
          minHeight: minHeight,
          maxHeight: 650,
          overflowY: 'auto',
          p: 3,
          color: '#121212',
          fontSize: '1rem',
          lineHeight: 1.7,
          fontFamily: fontFamily === 'Sans Serif' ? 'Inter, sans-serif' : fontFamily,
          outline: 'none',
          backgroundColor: '#FFFFFF',
          position: 'relative',
          '&:empty:before': {
            content: `"${placeholder}"`,
            color: '#AAAAAA',
            fontStyle: 'italic',
            pointerEvents: 'none',
          },
          '& h1': { fontSize: '2rem', fontWeight: 800, color: '#121212', my: 2 },
          '& h2': { fontSize: '1.6rem', fontWeight: 800, color: '#D02020', my: 1.5 },
          '& h3': { fontSize: '1.3rem', fontWeight: 700, color: '#1040C0', my: 1 },
          '& blockquote': {
            borderLeft: '4px solid #F0C020',
            pl: 2,
            my: 2,
            fontStyle: 'italic',
            color: '#555555',
            backgroundColor: '#FFFDE7',
            py: 1,
          },
          '& pre': {
            backgroundColor: '#1E1E1E',
            color: '#00E5FF',
            p: 2,
            borderRadius: '4px',
            fontFamily: 'monospace',
            overflowX: 'auto',
            my: 2,
          },
          '& table': {
            width: 'max-content !important',
            maxWidth: '100% !important',
            borderCollapse: 'collapse',
            my: 2.5,
            border: '3px solid #121212',
            boxShadow: '4px 4px 0px #121212',
            backgroundColor: '#ffffff',
            display: 'table',
          },
          '& th': {
            backgroundColor: '#F0C020',
            color: '#121212',
            fontWeight: 800,
            fontSize: '0.95rem',
            padding: '12px 16px',
            border: '2px solid #121212',
            textAlign: 'left',
          },
          '& td': {
            padding: '10px 16px',
            border: '1px solid #CCCCCC',
            borderBottom: '2px solid #121212',
            fontSize: '0.95rem',
            color: '#121212',
            fontWeight: 500,
          },
          '& tr:nth-of-type(even)': {
            backgroundColor: '#F9F9F9',
          },
          '& a': { color: '#1040C0', textDecoration: 'underline' },
          '& img': { maxWidth: '100%', borderRadius: '4px', my: 2 },
          '& ul, & ol': { pl: 3, my: 1.5 },
        }}
      />

      {/* FOOTER COUNTER BAR */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          p: 1,
          px: 1.5,
          backgroundColor: '#FAFAFA',
          borderTop: '1px solid #E0E0E0',
        }}
      >
        <Box
          sx={{
            border: '1px solid #D0D0D0',
            borderRadius: '4px',
            px: 1.5,
            py: 0.25,
            backgroundColor: '#FFFFFF',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: '#666666',
          }}
        >
          {wordCount} words | {characterCount} characters
        </Box>
      </Box>

      {/* Link Dialog */}
      <Dialog open={linkModalOpen} onClose={() => setLinkModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Insert Link</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="URL (e.g. https://codeminerals.com)"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLinkModalOpen(false)}>Cancel</Button>
          <Button onClick={handleInsertLink} variant="contained">
            Insert Link
          </Button>
        </DialogActions>
      </Dialog>

      {/* Image Dialog */}
      <Dialog open={imageModalOpen} onClose={() => setImageModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Insert Image URL</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            autoFocus
            fullWidth
            label="Image URL (e.g. https://images.unsplash.com/...)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <TextField
            fullWidth
            label="Alt Text / Image Description (SEO & Accessibility)"
            placeholder="e.g. AI Workflow Automation Architecture Diagram"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setImageModalOpen(false)}>Cancel</Button>
          <Button onClick={handleInsertImage} variant="contained">
            Insert Image
          </Button>
        </DialogActions>
      </Dialog>

      {/* Table Dialog */}
      <Dialog open={tableModalOpen} onClose={() => setTableModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Insert Custom Table</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            type="number"
            fullWidth
            label="Rows Count"
            value={tableRows}
            onChange={(e) => setTableRows(parseInt(e.target.value) || 1)}
            slotProps={{ htmlInput: { min: 1, max: 20 } }}
          />
          <TextField
            type="number"
            fullWidth
            label="Columns Count"
            value={tableCols}
            onChange={(e) => setTableCols(parseInt(e.target.value) || 1)}
            slotProps={{ htmlInput: { min: 1, max: 10 } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTableModalOpen(false)}>Cancel</Button>
          <Button onClick={handleInsertTable} variant="contained">
            Insert Table
          </Button>
        </DialogActions>
      </Dialog>

      {/* Smart Paste Dialog */}
      <Dialog open={pasteModalOpen} onClose={() => setPasteModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1 }}>
          <AutoAwesomeIcon sx={{ color: '#F0C020' }} />
          Paste Content (Word, Docs, ChatGPT or Web)
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <Box sx={{ fontSize: '0.85rem', color: '#666666' }}>
            Paste your text below. You can insert it with <strong>Smart Formatting</strong> (auto-converts Headings, Bold, Lists, Links &amp; Tables) or as <strong>Clean Plain Text</strong>.
          </Box>
          <TextField
            autoFocus
            multiline
            rows={8}
            fullWidth
            placeholder="Paste your content here (Ctrl+V)..."
            value={pasteInputText}
            onChange={(e) => setPasteInputText(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
              },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1, flexWrap: 'wrap' }}>
          <Button onClick={() => setPasteModalOpen(false)} sx={{ color: '#666666' }}>
            Cancel
          </Button>
          <Button
            onClick={() => handleModalInsert('plain')}
            variant="outlined"
            disabled={!pasteInputText.trim()}
            sx={{ fontWeight: 700 }}
          >
            Insert Plain Text
          </Button>
          <Button
            onClick={() => handleModalInsert('rich')}
            variant="contained"
            disabled={!pasteInputText.trim()}
            startIcon={<AutoAwesomeIcon />}
            sx={{
              fontWeight: 800,
              backgroundColor: '#F0C020',
              color: '#121212',
              '&:hover': { backgroundColor: '#e0b010' },
            }}
          >
            Insert Formatted (Smart)
          </Button>
        </DialogActions>
      </Dialog>

      {/* Action Toast Snackbar */}
      <Snackbar
        open={Boolean(toastMsg)}
        autoHideDuration={3000}
        onClose={() => setToastMsg(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToastMsg(null)}
          severity="success"
          sx={{ width: '100%', fontWeight: 700, backgroundColor: '#121212', color: '#ffffff', border: '1.5px solid #00E676' }}
        >
          {toastMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
