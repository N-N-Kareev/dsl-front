import { useCallback } from 'react';
import type { Editor, Component } from 'grapesjs';

import {
  generateWidgetJS,
  normalizeHTMLWithCharts,
  collectCanvasComponents,
  hasChartComponents,
  type CanvasComponent
} from '../utils/codeGenerators';

export const useCodeGeneration = () => {
  const collectCSSVariables = useCallback(
    (component: Component, variables: Set<string>) => {
      const styles = component.getStyle();

      Object.values(styles).forEach((styleValue) => {
        if (typeof styleValue === 'string') {
          const varMatches = styleValue.match(/var\(--([^)]+)\)/g);
          if (varMatches) {
            varMatches.forEach((match) => {
              const varName = match.replace(/var\(--([^)]+)\)/, '$1');
              variables.add(varName);
            });
          }

          const declMatches = styleValue.match(/--[^:]+:/g);
          if (declMatches) {
            declMatches.forEach((match) => {
              const varName = match.replace(':', '').trim();
              variables.add(varName);
            });
          }
        }
      });

      component.get('components')?.forEach((child: Component) => {
        collectCSSVariables(child, variables);
      });
    },
    []
  );

  const generateCSSVariablesBlock = useCallback(
    (variables: Set<string>, editor: Editor): string => {
      if (variables.size === 0) return '';

      let cssVariables = ':root {\n';

      const defaultVariables = {
        '--primary-color': '#3D3AB8',
        '--secondary-color': '#6c63ff',
        '--background-color': '#3D3AB81A',
        '--text-color': '#ffffff',
        '--border-color': '#3D3AB899',
        '--border-radius': '4px',
        '--spacing-xs': '4px',
        '--spacing-sm': '8px',
        '--spacing-md': '16px',
        '--spacing-lg': '24px',
        '--spacing-xl': '32px',
        '--font-size-sm': '12px',
        '--font-size-md': '16px',
        '--font-size-lg': '20px',
        '--font-size-xl': '24px'
      };

      variables.forEach((variable) => {
        const defaultValue =
          defaultVariables[variable as keyof typeof defaultVariables] ||
          `/* TODO: Define value for ${variable} */`;
        cssVariables += `  ${variable}: ${defaultValue};\n`;
      });

      cssVariables += '}\n\n';
      return cssVariables;
    },
    []
  );

  const getEditorCode = useCallback(
    (editor: Editor, name: string) => {
      if (!editor) {
        console.warn('❌ Editor not found');
        return { html: '', css: '', js: '' };
      }

      try {
        const html = editor.getHtml();

        if (editor.runCommand) {
          editor.runCommand('save-chart-attributes');
        }

        const css =
          editor.getCss({
            avoidProtected: true,
            json: false,
            clearStyles: false
          }) || '';

        // Собираем CSS переменные
        const cssVariables = new Set<string>();
        editor.getComponents().forEach((comp: Component) => {
          collectCSSVariables(comp, cssVariables);
        });

        const variablesBlock = generateCSSVariablesBlock(cssVariables, editor);
        const fullCss = variablesBlock + css;

        // Собираем компоненты канваса
        const canvasComponents: CanvasComponent[] = [];
        editor.getComponents().forEach((comp: Component) => {
          collectCanvasComponents(comp, canvasComponents);
        });

        // Генерируем JS код
        const { hasAny, hasChart, hasBarChart, hasPieChart } =
          hasChartComponents(canvasComponents);
        const js = generateWidgetJS(
          canvasComponents,
          hasAny,
          hasChart,
          hasBarChart,
          hasPieChart
        );

        // Нормализуем HTML
        const finalHtml = normalizeHTMLWithCharts(html, name, hasAny);

        return { html: finalHtml, css: fullCss, js };
      } catch (error) {
        console.error('Error generating editor code:', error);
        return { html: '', css: '', js: '' };
      }
    },
    [collectCSSVariables, generateCSSVariablesBlock]
  );

  // Функции форматирования кода
  const formatCSS = useCallback((css: string): string => {
    if (!css || css.trim() === '') return css;

    try {
      let formatted = '';
      let indentLevel = 0;
      let inComment = false;

      const lines = css.split('}');

      lines.forEach((line, index) => {
        line = line.trim();
        if (!line) return;

        if (line.includes('/*')) {
          inComment = true;
        }
        if (line.includes('*/')) {
          inComment = false;
        }

        if (inComment) {
          formatted += '  '.repeat(indentLevel) + line + '\n';
          return;
        }

        if (line.includes('{')) {
          const parts = line.split('{');
          const selector = parts[0].trim();
          const properties = parts[1] ? parts[1].trim() : '';

          formatted += '  '.repeat(indentLevel) + selector + ' {\n';
          indentLevel++;

          if (properties) {
            const props = properties.split(';').filter((prop) => prop.trim());
            props.forEach((prop) => {
              if (prop.trim()) {
                formatted += '  '.repeat(indentLevel) + prop.trim() + ';\n';
              }
            });
          }
        } else {
          const properties = line.split(';').filter((prop) => prop.trim());
          properties.forEach((prop) => {
            if (prop.trim()) {
              formatted += '  '.repeat(indentLevel) + prop.trim() + ';\n';
            }
          });
        }

        if (index < lines.length - 1 || line.endsWith('}')) {
          indentLevel = Math.max(0, indentLevel - 1);
          formatted += '  '.repeat(indentLevel) + '}\n\n';
        }
      });

      return formatted.trim();
    } catch (error) {
      console.warn('Failed to format CSS, returning original:', error);
      return css;
    }
  }, []);

  const formatHTML = useCallback((html: string): string => {
    if (!html || html.trim() === '') return html;

    try {
      let formatted = '';
      let indentLevel = 0;
      const tags = html.match(/<[^>]+>|[^<]+/g) || [];

      tags.forEach((tag) => {
        tag = tag.trim();
        if (!tag) return;

        if (tag.startsWith('</')) {
          indentLevel = Math.max(0, indentLevel - 1);
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        } else if (
          tag.startsWith('<') &&
          !tag.endsWith('/>') &&
          !tag.includes('</')
        ) {
          formatted += '  '.repeat(indentLevel) + tag + '\n';
          if (!tag.includes('/>') && !tag.startsWith('<!')) {
            indentLevel++;
          }
        } else if (tag.startsWith('<!')) {
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        } else if (tag.includes('</')) {
          const parts = tag.split('</');
          const openTag = parts[0];
          const closeTag = '</' + parts[1];
          formatted += '  '.repeat(indentLevel) + openTag + '\n';
          formatted += '  '.repeat(indentLevel) + closeTag + '\n';
        } else {
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        }
      });

      return formatted.trim();
    } catch (error) {
      console.warn('Failed to format HTML, returning original:', error);
      return html;
    }
  }, []);

  const formatJS = useCallback((js: string): string => {
    if (!js || js.trim() === '') return js;

    try {
      return js
        .replace(/{/g, ' {\n')
        .replace(/}/g, '\n}\n')
        .replace(/;/g, ';\n')
        .replace(/\n\s*\n/g, '\n')
        .split('\n')
        .map((line) => {
          const trimmed = line.trim();
          if (trimmed === '') return '';

          let indent = 0;
          if (trimmed.startsWith('}') || trimmed.startsWith(')')) {
            indent = -1;
          }

          const currentIndent = Math.max(
            0,
            (line.match(/^(\s*)/)?.[0].length || 0) / 2 + indent
          );
          return '  '.repeat(currentIndent) + trimmed;
        })
        .filter((line) => line !== '')
        .join('\n')
        .trim();
    } catch (error) {
      console.warn('Failed to format JS, returning original:', error);
      return js;
    }
  }, []);

  const formatCode = useCallback(
    (code: string, type: 'html' | 'css' | 'js'): string => {
      if (!code || code.trim() === '') return code;

      try {
        switch (type) {
          case 'html':
            return formatHTML(code);
          case 'css':
            return formatCSS(code);
          case 'js':
            return formatJS(code);
          default:
            return code;
        }
      } catch (error) {
        console.warn(`Failed to format ${type} code:`, error);
        return code;
      }
    },
    [formatHTML, formatCSS, formatJS]
  );

  return {
    getEditorCode,
    collectCSSVariables,
    generateCSSVariablesBlock,
    formatCode,
    formatCSS,
    formatHTML,
    formatJS
  };
};
