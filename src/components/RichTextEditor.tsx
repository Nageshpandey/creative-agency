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
import FormatClearIcon from '@mui/icons-material/FormatClear';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string | number;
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

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const text = e.clipboardData.getData('text/plain');
    // If pasted text contains HTML tags, render them as rich HTML elements
    if (text && /<[a-z][\s\S]*>/i.test(text)) {
      e.preventDefault();
      document.execCommand('insertHTML', false, text);
      handleInput();
    }
  };

  const execCmd = (command: string, arg: string | undefined = undefined) => {
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      editorRef.current.focus();
      handleInput();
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
    execCmd('insertImage', imageUrl);
    setImageUrl('');
    setImageModalOpen(false);
  };

  const handleInsertCode = () => {
    execCmd('formatBlock', '<pre>');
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
      {/* TOOLBAR MATCHING SCREENSHOT */}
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

        {/* Format Selector (Heading / Paragraph) */}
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
          '& a': { color: '#1040C0', textDecoration: 'underline' },
          '& img': { maxWidth: '100%', borderRadius: '4px', my: 2 },
          '& ul, & ol': { pl: 3, my: 1.5 },
        }}
      />

      {/* FOOTER COUNTER BAR MATCHING SCREENSHOT */}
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
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Image URL (e.g. https://images.unsplash.com/...)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setImageModalOpen(false)}>Cancel</Button>
          <Button onClick={handleInsertImage} variant="contained">
            Insert Image
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
