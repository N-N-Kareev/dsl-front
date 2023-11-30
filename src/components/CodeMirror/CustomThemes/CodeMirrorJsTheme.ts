import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

export const jsCodeTheme = createTheme({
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
  styles: [
    { tag: t.comment, color: '#787b8099' },
    { tag: t.variableName, color: '#FFF' },
    { tag: [t.string, t.special(t.brace)], color: '#FF6A3E' },
    { tag: t.keyword, color: '#4170FF' },
    { tag: t.operator, color: '#FFF' },
    { tag: t.propertyName, color: '#FFF' },
    // { tag: t.number, color: 'red' },
    // { tag: t.bool, color: 'red' },
    // { tag: t.null, color: 'red' },
    // { tag: t.className, color: 'red' },
    // { tag: t.definition(t.typeName), color: 'red' },
    // { tag: t.typeName, color: 'red' },
    // { tag: t.angleBracket, color: 'red' },
    // { tag: t.tagName, color: 'red' },
    // { tag: t.attributeName, color: 'red' },
    // { tag: t.labelName, color: 'red' },
    // { tag: t.macroName, color: 'red' },
    // { tag: t.operatorKeyword, color: 'red' },
  ],
});
