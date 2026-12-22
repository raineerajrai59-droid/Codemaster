import Editor, { loader, OnMount } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { useTheme } from '../../context/ThemeContext';
import { Language } from '../../types';

loader.config({ monaco });

let themesRegistered = false;

function registerCodeMasterThemes(m: typeof monaco) {
  if (themesRegistered) return;
  themesRegistered = true;

  m.editor.defineTheme('codemaster-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'A78BFA', fontStyle: 'bold' },
      { token: 'type', foreground: '70D6B0' },
      { token: 'string', foreground: 'F0A36B' },
      { token: 'number', foreground: 'F472B6' },
      { token: 'comment', foreground: '71717A', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'F4F4F5' }
    ],
    colors: {
      'editor.background': '#14161B',
      'editor.foreground': '#F4F4F5',
      'editorLineNumber.foreground': '#52525B',
      'editorLineNumber.activeForeground': '#A1A1AA',
      'editor.lineHighlightBackground': '#1D2026',
      'editor.selectionBackground': '#6488FF33',
      'editorCursor.foreground': '#6488FF',
      'editorGutter.background': '#14161B',
      'editorIndentGuide.background': '#272930'
    }
  });

  m.editor.defineTheme('codemaster-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: '7C3AED', fontStyle: 'bold' },
      { token: 'type', foreground: '0E7490' },
      { token: 'string', foreground: 'C2410C' },
      { token: 'comment', foreground: '6B7280', fontStyle: 'italic' }
    ],
    colors: {
      'editor.background': '#F6F7F9',
      'editor.foreground': '#111827',
      'editorLineNumber.foreground': '#9CA3AF',
      'editorLineNumber.activeForeground': '#374151',
      'editor.lineHighlightBackground': '#EBEEF3',
      'editor.selectionBackground': '#4666E526',
      'editorCursor.foreground': '#4666E5'
    }
  });
}

interface MonacoRunnerProps {
  language: Language;
  value: string;
  onChange: (value: string) => void;
  height?: string;
  readOnly?: boolean;
  editorThemeOverride?: 'dark' | 'light';
}

export function MonacoRunner({
  language,
  value,
  onChange,
  height = '380px',
  readOnly = false,
  editorThemeOverride
}: MonacoRunnerProps) {
  const { theme } = useTheme();
  const effectiveTheme = editorThemeOverride || theme;

  const handleMount: OnMount = (_editor, monacoInstance) => {
    registerCodeMasterThemes(monacoInstance);
    monacoInstance.editor.setTheme(effectiveTheme === 'dark' ? 'codemaster-dark' : 'codemaster-light');
  };

  const isFluidHeight = height === '100%';

  return (
    <div
      className={`rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-code)] ${
        isFluidHeight ? 'h-full min-h-[340px]' : ''
      }`}
    >
      <Editor
        height={height}
        language={language}
        theme={effectiveTheme === 'dark' ? 'codemaster-dark' : 'codemaster-light'}
        value={value}
        onChange={(v) => onChange(v ?? '')}
        beforeMount={(m) => registerCodeMasterThemes(m)}
        onMount={handleMount}
        options={{
          minimap: { enabled: false },
          fontSize: 13.5,
          lineHeight: 22,
          fontFamily: "'JetBrains Mono', monospace",
          fontLigatures: true,
          lineNumbers: 'on',
          glyphMargin: false,
          folding: true,
          autoIndent: 'full',
          formatOnPaste: true,
          formatOnType: true,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          readOnly,
          padding: { top: 14, bottom: 14 },
          renderLineHighlight: 'line'
        }}
      />
    </div>
  );
}
