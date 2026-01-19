import { useCallback } from 'react';
import type { Editor, Component } from 'grapesjs';
import { defaultVariables } from '../editorConfig';

export const useCodeExport = () => {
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

  // const collectCanvasComponents = useCallback(
  //   (comp: Component, components: any[]) => {
  //     const id = comp.getId();
  //     const type = comp.get('type') || 'component';
  //     const tagName = comp.get('tagName') || 'div';
  //     const selector = comp.get('selector') || `#${id}`;
  //     const componentId = comp.getAttributes()['data-component-id'] || '';
  //     const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
  //     const attributes = comp.getAttributes() || {};
  //     const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
  //     const innerHTML = comp.getInnerHTML();

  //     if (componentId) {
  //       components.push({
  //         id,
  //         type: type.toLowerCase(),
  //         tagName: tagName.toLowerCase(),
  //         selector,
  //         componentId,
  //         traits,
  //         attributes,
  //         classes,
  //         innerHTML
  //       });
  //     }

  //     comp.get('components')?.forEach((child: Component) => {
  //       collectCanvasComponents(child, components);
  //     });
  //   },
  //   []
  // );

  // В useCodeGeneration.ts
  const collectCanvasComponents = useCallback(
    (comp: Component, components: any[]) => {
      const id = comp.getId();
      const type = comp.get('type') || 'component';
      const tagName = comp.get('tagName') || 'div';
      const selector = comp.get('selector') || `#${id}`;
      const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
      const attributes = comp.getAttributes() || {};
      const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
      const innerHTML = comp.getInnerHTML();

      // ✅ Список компонентов для маппинга
      const mappableTypes = [
        'label-text',
        'text-input',
        'button',
        'number',
        'select',
        'email',
        'phone',
        'password',
        'checkbox',
        'checkbox-group',
        'radio',
        'switch',
        'range',
        'chart',
        'pie-chart',
        'bar-chart',
        'table',
        'counter',
        'text-redactor'
      ];

      const isMappable = mappableTypes.includes(type);

      if (isMappable) {
        // ✅ Используем тип компонента вместо уникального ID
        const componentType = type;

        // Добавляем атрибут data-component-type если его нет
        if (!attributes['data-component-type']) {
          comp.addAttributes({
            'data-component-type': componentType
          });
        }

        components.push({
          id,
          type: type.toLowerCase(),
          tagName: tagName.toLowerCase(),
          selector: `[data-component-type="${componentType}"]`,
          componentType: componentType, // ✅ Используем componentType вместо componentId
          traits,
          attributes: {
            ...attributes,
            'data-component-type': componentType // ✅ Добавляем в атрибуты
          },
          classes,
          innerHTML
        });

        console.log('✅ [Hook] Added component with type:', componentType);
      }

      // Рекурсивно обходим дочерние
      comp.get('components')?.forEach((child: Component) => {
        collectCanvasComponents(child, components);
      });
    },
    []
  );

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
    collectCSSVariables,
    generateCSSVariablesBlock,
    collectCanvasComponents,
    formatCode
  };
};
