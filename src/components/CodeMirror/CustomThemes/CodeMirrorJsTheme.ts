import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

export const jsCodeTheme = createTheme({
  theme: 'dark',
  settings: {
    background: 'transparent',
    backgroundImage: '',
    foreground: '#75baff',
    caret: '#5d00ff',
    selection: '#036dd626',
    selectionMatch: '#036dd626',
    lineHighlight: '#8a91991a',
    gutterBackground: 'transparent',
    gutterForeground: '#FFFFFF26'
  },
  styles: [
    { tag: t.comment, color: '#787b8099' },
    { tag: t.variableName, color: '#FFF' },
    { tag: [t.string, t.special(t.brace)], color: '#FF6A3E' },
    { tag: t.keyword, color: '#4170FF' },
    { tag: t.operator, color: '#FFF' },
    { tag: t.propertyName, color: '#FFF' }
  ]
});
