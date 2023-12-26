// import { createTheme } from '@uiw/codemirror-themes';
// import { tags as t } from '@lezer/highlight';

// export const jsCodeTheme = createTheme({
//   theme: 'dark',
//   settings: {
//     background: 'transparent',
//     backgroundImage: '',
//     foreground: '#75baff',
//     caret: '#5d00ff',
//     selection: '#036dd626',
//     selectionMatch: '#036dd626',
//     lineHighlight: '#8a91991a',
//     gutterBackground: 'transparent',
//     gutterForeground: '#FFFFFF26'
//   },
//   styles: [
//     { tag: t.comment, color: '#787b8099' },
//     { tag: t.variableName, color: '#FFF' },
//     { tag: [t.string], color: '#FF6A3E' },
//     { tag: t.keyword, color: '#4170FF' },
//     { tag: t.operator, color: '#FFF' },
//     { tag: t.propertyName, color: '#FFF' },
//     { tag: t.number, color: '#FABF52' },
//     { tag: t.namespace, color: '#5BE1F3' },
//   ]
// });

import {tags as t} from '@lezer/highlight';
import createTheme from './CreateTheme';

// Author: William D. Neumann
export const jsCodeTheme = createTheme({
	variant: 'dark',
	settings: {
	    background: 'transparent',
    foreground: '#75baff',
    caret: '#5d00ff',
    selection: '#036dd626',
    lineHighlight: '#8a91991a',
    gutterBackground: 'transparent',
    gutterForeground: '#FFFFFF26'
	},
	styles: [
		{
			tag: t.comment,
			color: '#787b8099',
		},
		{
			tag: [t.string, t.regexp],
			color: '#FF6A3E',
		},
		{
			tag: t.number,
			color: '#FABF52',
		},
		{
			tag: [t.bool, t.null],
			color: '#8080A0',
		},
		{
			tag: [t.punctuation, t.derefOperator],
			color: '#FFF',
		},
		{
			tag: t.keyword,
			color: '#4170FF',
		},
		{
			tag: t.definitionKeyword,
			color: '#4170FF',
		},
		{
			tag: t.moduleKeyword,
			color: '#4170FF',
		},
		{
			tag: t.operator,
			color: '#FFF',
		},
		{
			tag: [t.variableName, t.self],
			color: '#FFF',
		},
		{
			tag: t.operatorKeyword,
			color: '#4170FF',
		},
		{
			tag: t.controlKeyword,
			color: '#80A0FF',
		},
		{
			tag: t.className,
			color: '#70E080',
		},
		{
			tag: t.function(t.propertyName),
			color: '#5BE1F3',
		},
    // B5B8B1
    {
			tag:  t.propertyName,
			color: '#FFF',
		},
		{
			tag: t.tagName,
			color: '#009090',
		},
		{
			tag: t.modifier,
			color: '#B0FFF0',
		},
		{
			tag: [t.squareBracket, t.attributeName],
			color: '#D0D0FF',
		},
	],
});

