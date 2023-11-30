import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

export const htmlCodeTheme = createTheme({
  theme: 'dark',
  settings: {
    background: 'rgba(0, 0, 0, 0)',
    backgroundImage: '',
    foreground: '#75baff',
    caret: '#5d00ff',
    selection: '#036dd626',
    selectionMatch: '#036dd626',
    lineHighlight: '#8a91991a',
    gutterBackground: 'rgba(0, 0, 0, 0)',
    gutterForeground: '#FFFFFF26',
  },
  styles: [],
});
