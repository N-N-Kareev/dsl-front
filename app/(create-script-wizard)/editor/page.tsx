'use client';

import * as React from 'react';
import { useState, useCallback, useEffect, useRef } from 'react';
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider
} from '@grapesjs/react';
import type { Editor, EditorConfig, Component } from 'grapesjs';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CustomModal from '../components/CustomModal';
import CustomAssetManager from '../components/CustomAssetManager';
import Topbar from '../components/Topbar';
import RightSidebar from '../components/RightSidebar';
import LeftSidebar from '../components/LeftSidebar';
import { registerComponents, components } from '../data/elements';
import 'grapesjs/dist/css/grapes.min.css';
import 'grapesjs-plugin-forms';
import 'grapesjs-tabs';
import { useRouter, useSearchParams } from 'next/navigation';
import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';
import { uploadWidgetTemplateFileRequest } from '@/src/requests/uploadWidgetTemplateFileRequest';
import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { AppDispatch, RootState } from '../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { widgetTemplateDraftUpdate } from '@/src/store/counter/widgetTemplateDraftSlice';
import { getWidgetTemplateFilesRequest } from '@/src/requests/getWidgetTemplateFilesRequest';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { sanitizePath } from '@/src/helpers/basePrefix';

const MAIN_BORDER_COLOR = 'border-gray-700';

const theme = createTheme({
  palette: { mode: 'dark' }
});

const customTemplates: Template[] = [
  {
    name: 'Home Page',
    component: `
    `,
    styles: `
      body {
        background-color: #3D3AB81A;
        border: 1px solid #3D3AB899;
      }
    `
  },
  {
    name: 'About Page',
    component: `
      <div class="container mx-auto p-4">
        <h1 class="text-3xl font-bold text-white">About Us</h1>
        <p class="text-gray-300">Learn more about our company.</p>
      </div>
    `,
    styles: `
      body {
        background-color: #3D3AB81A;
        border: 1px solid #3D3AB899;
      }
    `
  }
];

const bodyStyleSectors = [
  {
    id: 'general',
    name: 'General',
    open: true,
    properties: [
      {
        name: 'Background Color',
        property: 'background-color',
        type: 'color',
        defaults: '#3D3AB81A'
      },
      {
        name: 'Margin',
        property: 'margin',
        type: 'composite',
        properties: [
          {
            name: 'Top',
            property: 'margin-top',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Right',
            property: 'margin-right',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Bottom',
            property: 'margin-bottom',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Left',
            property: 'margin-left',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          }
        ]
      },
      {
        name: 'Padding',
        property: 'padding',
        type: 'composite',
        properties: [
          {
            name: 'Top',
            property: 'padding-top',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Right',
            property: 'padding-right',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Bottom',
            property: 'padding-bottom',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          },
          {
            name: 'Left',
            property: 'padding-left',
            type: 'number',
            units: ['px', '%', 'rem'],
            defaults: '0'
          }
        ]
      }
    ]
  },
  {
    id: 'typography',
    name: 'Typography',
    open: false,
    properties: [
      {
        name: 'Font Family',
        property: 'font-family',
        type: 'select',
        defaults: 'Roboto, sans-serif',
        options: [
          { value: 'Roboto, sans-serif', label: 'Roboto' },
          { value: 'Arial, sans-serif', label: 'Arial' },
          { value: 'Helvetica, sans-serif', label: 'Helvetica' },
          { value: 'Times New Roman, serif', label: 'Times New Roman' },
          { value: 'Georgia, serif', label: 'Georgia' }
        ]
      },
      {
        name: 'Font Size',
        property: 'font-size',
        type: 'number',
        units: ['px', 'rem', 'em'],
        defaults: '16'
      },
      { name: 'Color', property: 'color', type: 'color', defaults: '#ffffff' }
    ]
  },
  {
    id: 'layout',
    name: 'Layout',
    open: false,
    properties: [
      {
        name: 'Display',
        property: 'display',
        type: 'select',
        defaults: 'block',
        options: [
          { value: 'flex', label: 'Flex' },
          { value: 'grid', label: 'Grid' }
        ]
      },
      {
        name: 'Main Axis Alignment',
        property: 'justify-content',
        type: 'select',
        defaults: 'flex-start',
        options: [
          { value: 'flex-start', label: 'Start' },
          { value: 'center', label: 'Center' },
          { value: 'flex-end', label: 'End' },
          { value: 'space-between', label: 'Space Between' },
          { value: 'space-around', label: 'Space Around' }
        ]
      },
      {
        name: 'Cross Axis Alignment',
        property: 'align-items',
        type: 'select',
        defaults: 'stretch',
        options: [
          { value: 'flex-start', label: 'Start' },
          { value: 'center', label: 'Center' },
          { value: 'flex-end', label: 'End' },
          { value: 'stretch', label: 'Stretch' }
        ]
      },
      {
        name: 'Gap',
        property: 'gap',
        type: 'number',
        units: ['px'],
        defaults: '0'
      }
    ]
  }
];

const gjsOptions: EditorConfig = {
  height: '100vh',
  storageManager: true,
  undoManager: { trackSelection: true },
  selectorManager: { componentFirst: true },
  projectData: {
    assets: [],
    pages: customTemplates.map((template) => ({
      name: template.name,
      component: template.component,
      styles: template.styles
    }))
  },
  plugins: ['gjs-plugin-resizable', 'grapesjs-tabs'],
  pluginsOpts: {
    'gjs-plugin-resizable': {
      resizable: {
        tl: 1,
        tr: 1,
        bl: 1,
        br: 1,
        cr: 1,
        cl: 1,
        minDim: 50,
        onEnd: (e: any, opts: any) => {
          const { el, width, height } = opts;
          if (el) {
            const comp = (window as any).editor
              ?.getWrapper()
              .find((c) => c.getEl() === el)[0];
            if (comp) {
              comp.addStyle({
                width: `${width}px`,
                height: `${height}px`
              });
              console.log(`Размеры сохранены: ${width}x${height}`);
            }
          }
        }
      }
    },
    'grapesjs-tabs': {
      tabsClasses: ['tabs'], // CSS-классы для контейнера вкладок
      tabClasses: ['tab'], // CSS-классы для отдельных вкладок
      panelClasses: ['panel'], // CSS-классы для панелей содержимого
      // Дополнительные опции (опционально):
      multiSelect: true, // Разрешить множественный выбор вкладок (по умолчанию false)
      direction: 'horizontal', // Направление: 'horizontal' или 'vertical' (по умолчанию horizontal)
      blockId: 'tabs', // ID блока в панели блоков (по умолчанию 'tabs')
      label: 'Tabs', // Название блока в панели (по умолчанию 'Tabs')
      content: {
        // Начальное содержимое блока (опционально, можно кастомизировать)
        type: 'tabs',
        components: [
          // { type: 'tab', title: 'Tab 1', components: [...] },
          // { type: 'tab', title: 'Tab 2', components: [...] }
        ]
      }
    }
  },
  container: '#gjs',
  fromElement: true,
  dragMode: 'translate',
  canvas: {
    styles: [],
    scripts: ['https://cdn.jsdelivr.net/npm/chart.js'],
    frameStyle: `
      body {
        background-color: #3D3AB81A;
        border: 1px solid #3D3AB899;
      }
      .gjs-hovered {
        outline: 2px solid red !important; /* Красная обводка компонента */
        outline-offset: 2px;
        transition: outline 0.2s ease-in-out;
      }
      .gjs-hovered > .gjs-gap-highlight:not(:last-child)::after {
        content: '';
        position: absolute;
        background: rgba(255, 0, 0, 0.3); /* Полупрозрачная красная заливка для gap */
        z-index: 9999;
        transition: all 0.2s ease-in-out;
      }
      .gjs-hovered[style*="flex-direction: row"] > .gjs-gap-highlight:not(:last-child)::after {
        top: 0;
        bottom: 0;
        left: 100%;
        width: var(--gjs-gap, 0);
      }
      .gjs-hovered[style*="flex-direction: column"] > .gjs-gap-highlight:not(:last-child)::after {
        left: 0;
        right: 0;
        top: 100%;
        height: var(--gjs-gap, 0);
      }
      .gjs-hovered[style*="display: grid"] > .gjs-gap-highlight:not(:last-child)::after {
        top: 0;
        bottom: 0;
        left: 100%;
        width: var(--gjs-column-gap, 0);
      }
      .gjs-hovered[style*="display: grid"] > .gjs-gap-highlight:not(:last-child)::before {
        content: '';
        position: absolute;
        background: rgba(255, 0, 0, 0.3); /* Полупрозрачная красная заливка для row-gap в grid */
        z-index: 9999;
        transition: all 0.2s ease-in-out;
        left: 0;
        right: 0;
        top: 100%;
        height: var(--gjs-row-gap, 0);
      }
    `
  }
};

export default function EditorPage() {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [departmentId, setDepartmentId] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const searchParams = useSearchParams();
  const [name, setName] = useState<string>(`Test GrapesJSWidget ${Date.now()}`);
  const [description, setDescription] = useState<string>('');
  const [widgetTemplateId, setWidgetTemplateId] = useState<string>('');
  const [widgetTemplateDraftId, setWidgetTemplateDraftId] =
    useState<string>('');
  const router = useRouter();
  const [isDraftReady, setIsDraftReady] = useState(false);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles
  );
  const groups = useSelector((state: State) => state.groups);

  const updateStyleManagerSectors = useCallback(
    (selectedComponent: Component | null) => {
      const editor = (window as any).editor as Editor;
      if (!editor) return;

      const sm = editor.StyleManager;

      // Очищаем старые сектора
      sm.getSectors().reset();

      if (!selectedComponent) return;

      let sectorsToAdd = [];

      if (selectedComponent.is('wrapper')) {
        // Для body используем bodyStyleSectors
        sectorsToAdd = bodyStyleSectors;
      } else {
        const componentType = selectedComponent.get('type');
        const config = components.find((c) => c.type === componentType);
        if (config?.styleConfig?.sectors?.length) {
          sectorsToAdd = config.styleConfig.sectors;
        }
      }

      sectorsToAdd.forEach((s) => {
        sm.addSector(s.id, {
          name: s.name,
          open: s.open ?? false,
          properties: s.properties,
          custom: true
        });
      });

      sm.render();
    },
    []
  );

  const onEditor = useCallback(
    (editor: Editor) => {
      (window as any).editor = editor;

      registerComponents(editor);
      //Передача компонентов в Redux:
      console.log('Registered components:', components);

      const collectScriptsAndTraits = (
        component: Component,
        result: { scripts: string[]; traits: Record<string, any> }
      ) => {
        const componentType = component.get('type') || component.get('tagName');
        const script = component.get('script');
        if (script) {
          result.scripts.push(`
            // Script for component ${componentType} (ID: ${component.getId()})
            (function() {
              const props = ${
                JSON.stringify(
                  component
                    .get('script-props')
                    ?.reduce((acc: any, key: string) => {
                      const trait = component.getTrait(key);
                      acc[key] = trait?.get('value');
                      return acc;
                    }, {}),
                  null,
                  2
                ) || '{}'
              };
              try {
                (${typeof script === 'function' ? script.toString() : script})(props);
              } catch (e) {
                console.error('Error executing script for component ${componentType} (ID: ${component.getId()})', e);
              }
            })();
          `);
        } else {
          console.log(
            `No script found for component ${componentType} (ID: ${component.getId()})`
          );
        }

        const traits = component.get('traits');
        if (traits && traits.length) {
          const traitData: Record<string, any> = {};
          traits.forEach((trait: any) => {
            const traitName = trait.get('name');
            const traitValue = trait.get('value');
            if (traitValue !== undefined) {
              traitData[traitName] = traitValue;
            }
          });
          if (Object.keys(traitData).length) {
            result.traits[component.getId()] = {
              type: componentType,
              traits: traitData
            };
          }
        }

        component.get('components')?.forEach((child: Component) => {
          collectScriptsAndTraits(child, result);
        });
      };

      const collectStyles = (component: Component, styles: string[]) => {
        const componentType = component.get('type') || component.get('tagName');
        const componentStyles = component.get('styles');
        if (componentStyles) {
          styles.push(componentStyles);
        } else {
          console.log(
            `No styles found for component ${componentType} (ID: ${component.getId()})`
          );
        }
        component.get('components')?.forEach((child: Component) => {
          collectStyles(child, styles);
        });
      };

      editor.Commands.add('export-code', {
        run: (editor, sender, options = {}) => {
          const html = editor.getHtml();
          let css = editor.getCss({ avoidProtected: true }) || '';

          const componentStyles: string[] = [];
          editor.getComponents().forEach((comp: Component) => {
            collectStyles(comp, componentStyles);
          });
          css += componentStyles.length
            ? '\n' + componentStyles.join('\n')
            : '';

          const result = {
            scripts: [] as string[],
            traits: {} as Record<string, any>
          };
          editor.getComponents().forEach((comp: Component) => {
            collectScriptsAndTraits(comp, result);
          });
          const js = `
            document.addEventListener('DOMContentLoaded', function() {
              const editor = { Commands: {}, Modal: { open: console.log } }; // Заглушка для editor
              const componentTraits = ${JSON.stringify(result.traits, null, 2)};
              Object.keys(componentTraits).forEach(id => {
                const comp = document.querySelector('#' + id);
                if (comp) {
                  Object.entries(componentTraits[id].traits).forEach(([key, value]) => {
                    comp.dataset[key] = JSON.stringify(value);
                  });
                }
              });
              ${result.scripts.length ? result.scripts.join('\n') : '// No scripts found'}
            });
          `;
          console.log('Collected scripts:', result.scripts);
          console.log('Collected traits:', result.traits);
          console.log(
            'Components on canvas:',
            editor.getComponents().map((c: Component) => ({
              id: c.getId(),
              type: c.get('type') || c.get('tagName')
            }))
          );
          const htmlFileContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Page</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    ${css}
  </style>
</head>
<body>
  ${html}
  <script>
    ${js}
  </script>
</body>
</html>
          `;

          const cssFileContent = css;
          const jsFileContent = js;
          const createDownloadFile = (
            content: string,
            filename: string,
            mimeType: string
          ) => {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          };
          createDownloadFile(htmlFileContent, 'index.html', 'text/html');
          createDownloadFile(cssFileContent, 'styles.css', 'text/css');
          createDownloadFile(
            jsFileContent,
            'script.js',
            'application/javascript'
          );

          editor.Modal.open({
            title: 'Экспорт завершён',
            content:
              'Файлы index.html, styles.css и script.js успешно экспортированы!'
          });

          console.log('Exported files:', {
            html: htmlFileContent,
            css: cssFileContent,
            js: jsFileContent
          });
        }
      });

      editor.on('component:selected', (component: Component) => {
        if (component) {
          updateStyleManagerSectors(component);
          setSelectedTab(0);
        }
      });

      editor.on('component:add', (component: Component) => {
        if (editor.getSelected() === component) {
          updateStyleManagerSectors(component);
          setSelectedTab(0);
        }
      });

      editor.on('component:deselected', () => {
        updateStyleManagerSectors(null);
        setSelectedTab(1);
      });

      editor.on(
        'style:property:update',
        ({ property, value }: { property: string; value: string }) => {
          const selected = editor.getSelected();
          if (selected) {
            selected.addStyle({ [property]: value });
            console.log(`Style updated: ${property} = ${value}`);
          }
        }
      );
      editor.on('page:select', () => {
        const mainComponent = editor.Pages.getSelected()?.getMainComponent();
        const rules = editor.Css.getRules({
          component: mainComponent,
          json: true
        });
        editor.Css.remove(rules);
      });

      editor.on('canvas:frame:load', ({ window }) => {
        const canvasBody = window.document.body;
        if (canvasBody) {
          canvasBody.style.backgroundColor = '#3D3AB81A';
          canvasBody.style.border = '1px solid #3D3AB899';
          console.log('Canvas styles applied to new iframe');
        }
      });

      editor.on('load', () => {
        editor.Panels.addPanel({
          id: 'basic-actions',
          el: '.gjs-pn-buttons',
          buttons: [
            {
              id: 'visibility',
              active: true,
              label: '👁',
              command: 'sw-visibility'
            },
            {
              id: 'undo',
              label: '↺',
              command: 'core:undo'
            },
            {
              id: 'redo',
              label: '↻',
              command: 'core:redo'
            },
            {
              id: 'export',
              label: '📤',
              command: 'export-code'
            }
          ]
        });
        const canvasBody = editor.Canvas.getBody();
        if (canvasBody) {
          canvasBody.style.backgroundColor = '#3D3AB81A';
          canvasBody.style.border = '1px solid #3D3AB899';
          console.log('Canvas background re-applied after load');
        }
        editor.refresh();
      });
    },
    [updateStyleManagerSectors]
  );

  useEffect(() => {
    const depId = searchParams.get('departmentId');

    if (depId) {
      setDepartmentId(depId);
      store.dispatch(createWidgetTemplateDraft(depId));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    console.log('📦 widgetTemplateDraft state:', widgetTemplateDraft);

    if (
      widgetTemplateDraft.draftId &&
      widgetTemplateDraft.draftId !== widgetTemplateDraftId
    ) {
      console.log('✅ New draft created:', widgetTemplateDraft.draftId);
      setWidgetTemplateDraftId(widgetTemplateDraft.draftId);
      setIsDraftReady(true);

      // Загружаем файлы черновика
      store.dispatch(getWidgetTemplateFiles(widgetTemplateDraft.draftId));
    }
  }, [widgetTemplateDraft, widgetTemplateDraftId, dispatch]);

  useEffect(() => {
    if (widgetTemplateFiles) {
      console.log('🔄 REDUX STATE UPDATE - Files:', {
        total: widgetTemplateFiles.length,
        details: widgetTemplateFiles.map((f) => ({
          name: f.name,
          type: f.contentType,
          id: f.id,
          size: f.contentLength
        })),
        timestamp: new Date().toISOString()
      });

      // Проверяем полноту файлов
      const fileTypes = widgetTemplateFiles.map((f) => f.contentType);
      const missingTypes = ['text/html', 'text/css', 'text/javascript'].filter(
        (type) => !fileTypes.includes(type)
      );

      if (missingTypes.length > 0) {
        console.warn('📋 Missing file types:', missingTypes);
      } else {
        console.log('✅ All required file types present');
      }
    }
  }, [widgetTemplateFiles]);

  useEffect(() => {
    console.log('📦 widgetTemplateDraft state:', widgetTemplateDraft);

    if (
      widgetTemplateDraft.draftId &&
      widgetTemplateDraft.draftId !== widgetTemplateDraftId
    ) {
      console.log('✅ New draft created:', {
        draftId: widgetTemplateDraft.draftId,
        sourceId: widgetTemplateDraft.sourceId,
        hasSourceId: !!widgetTemplateDraft.sourceId,
        widgetTemplateId: widgetTemplateId,
        fullDraft: widgetTemplateDraft
      });

      setWidgetTemplateDraftId(widgetTemplateDraft.draftId);
      setIsDraftReady(true);

      store.dispatch(
        getWidgetTemplateFiles(
          widgetTemplateDraft.draftId,
          widgetTemplateDraft.sourceId
        )
      );
    }
  }, [widgetTemplateDraft, widgetTemplateDraftId, widgetTemplateId, dispatch]);

  const collectCSSVariables = (
    component: Component,
    variables: Set<string>
  ) => {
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
  };

  const generateCSSVariablesBlock = (
    variables: Set<string>,
    editor: Editor
  ): string => {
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

    // Добавляем переменные из компонентов с значениями по умолчанию
    variables.forEach((variable) => {
      const defaultValue =
        defaultVariables[variable as keyof typeof defaultVariables] ||
        `/* TODO: Define value for ${variable} */`;
      cssVariables += `  ${variable}: ${defaultValue};\n`;
    });

    cssVariables += '}\n\n';
    return cssVariables;
  };

  const normalizeHTML = (html: string): string => {
    if (html.includes('<!DOCTYPE') && html.includes('<head>')) {
      return html;
    }

    let bodyContent = html;
    if (html.includes('<body>')) {
      const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
      if (bodyMatch) {
        bodyContent = bodyMatch[1];
      }
    }

    return `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Widget Template</title>
        <link rel="stylesheet" href="index.css">
      </head>
      <body>
        ${bodyContent}
      </body>
      <script src="index.js"></script>
      </html>`;
  };

  const getEditorCode = useCallback(() => {
    const editor = (window as any).editor;
    if (!editor) {
      console.warn('❌ Editor not found in window');
      return { html: '', css: '', js: '' };
    }

    try {
      // Получаем HTML с красивым форматированием
      const html = editor.getHtml();

      // Нормализуем HTML - добавляем DOCTYPE, head с ссылкой на CSS
      const normalizedHtml = normalizeHTML(html);

      // Получаем CSS с отключенной минификацией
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

      // Генерируем блок CSS переменных
      const variablesBlock = generateCSSVariablesBlock(cssVariables, editor);

      // Объединяем CSS переменные с основными стилями
      const fullCss = variablesBlock + css;

      console.log('🎨 CSS Variables found:', Array.from(cssVariables));
      console.log('📏 CSS Variables block length:', variablesBlock.length);

      // Собираем JavaScript вручную
      let js = '';

      // Улучшенная функция сбора скриптов
      const collectScriptsAndTraits = (
        component: Component,
        result: { scripts: string[]; traits: Record<string, any> }
      ) => {
        const componentType = component.get('type') || component.get('tagName');
        const script = component.get('script');

        if (script) {
          console.log(
            `🔍 Found script for component: ${componentType}`,
            script
          );

          const scriptProps = component.get('script-props') || [];
          const traitData: Record<string, any> = {};

          scriptProps.forEach((key: string) => {
            const trait = component.getTrait(key);
            if (trait) {
              traitData[key] = trait.get('value');
            }
          });

          // Формируем скрипт с правильным выполнением
          const scriptContent = `
// Script for component: ${componentType} (ID: ${component.getId()})
(function() {
  const props = ${JSON.stringify(traitData, null, 2)};
  const componentElement = document.getElementById('${component.getId()}');
  
  if (componentElement) {
    try {
      ${typeof script === 'function' ? script.toString() : script}
    } catch (error) {
      console.error('Error in component ${componentType} script:', error);
    }
  }
})();
        `.trim();

          result.scripts.push(scriptContent);
        }

        // Рекурсивно обрабатываем дочерние компоненты
        const children = component.get('components');
        if (children && children.length > 0) {
          children.forEach((child: Component) => {
            collectScriptsAndTraits(child, result);
          });
        }
      };

      const result = {
        scripts: [] as string[],
        traits: {} as Record<string, any>
      };

      // Собираем скрипты со всех компонентов
      const allComponents = editor.getComponents();
      console.log(`📦 Total components to scan: ${allComponents.length}`);

      allComponents.forEach((comp: Component, index: number) => {
        console.log(`🔍 Scanning component ${index + 1}:`, {
          type: comp.get('type'),
          id: comp.getId(),
          hasScript: !!comp.get('script'),
          hasChildren: comp.get('components')?.length || 0
        });
        collectScriptsAndTraits(comp, result);
      });

      // Формируем итоговый JS
      if (result.scripts.length > 0) {
        js = `// Widget Template Scripts
document.addEventListener('DOMContentLoaded', function() {
  console.log('Widget Template initialized');
  
  ${result.scripts.join('\n\n  ')}
});
      `;
      } else {
        js = `// No scripts found in components
document.addEventListener('DOMContentLoaded', function() {
  console.log('Widget Template loaded - no scripts');
});
      `;
      }

      console.log('📝 Content analysis:', {
        htmlLength: normalizedHtml.length,
        cssLength: fullCss.length,
        jsLength: js.length,
        scriptsFound: result.scripts.length,
        cssVariablesFound: cssVariables.size,
        variables: Array.from(cssVariables),
        hasCSSLink: normalizedHtml.includes('index.css')
      });

      return { html: normalizedHtml, css: fullCss, js };
    } catch (error) {
      console.error('❌ Error getting editor code:', error);
      return { html: '', css: '', js: '' };
    }
  }, []);

  const formatCSS = (css: string): string => {
    if (!css || css.trim() === '') return css;

    try {
      let formatted = '';
      let indentLevel = 0;
      let inRule = false;
      let inComment = false;

      // Разбиваем CSS на строки и обрабатываем каждую
      const lines = css.split('}');

      lines.forEach((line, index) => {
        line = line.trim();
        if (!line) return;

        // Обработка комментариев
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

        // Если строка содержит открывающую скобку
        if (line.includes('{')) {
          const parts = line.split('{');
          const selector = parts[0].trim();
          const properties = parts[1] ? parts[1].trim() : '';

          formatted += '  '.repeat(indentLevel) + selector + ' {\n';
          indentLevel++;

          if (properties) {
            // Разбиваем свойства по точке с запятой
            const props = properties.split(';').filter((prop) => prop.trim());
            props.forEach((prop) => {
              if (prop.trim()) {
                formatted += '  '.repeat(indentLevel) + prop.trim() + ';\n';
              }
            });
          }
        } else {
          // Это свойства без селектора (может быть в середине правила)
          const properties = line.split(';').filter((prop) => prop.trim());
          properties.forEach((prop) => {
            if (prop.trim()) {
              formatted += '  '.repeat(indentLevel) + prop.trim() + ';\n';
            }
          });
        }

        // Закрываем правило если это конец блока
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
  };

  // Улучшенная функция форматирования HTML
  const formatHTML = (html: string): string => {
    if (!html || html.trim() === '') return html;

    try {
      let formatted = '';
      let indentLevel = 0;
      const tags = html.match(/<[^>]+>|[^<]+/g) || [];

      tags.forEach((tag) => {
        tag = tag.trim();
        if (!tag) return;

        if (tag.startsWith('</')) {
          // Закрывающий тег
          indentLevel = Math.max(0, indentLevel - 1);
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        } else if (
          tag.startsWith('<') &&
          !tag.endsWith('/>') &&
          !tag.includes('</')
        ) {
          // Открывающий тег
          formatted += '  '.repeat(indentLevel) + tag + '\n';
          if (!tag.includes('/>') && !tag.startsWith('<!')) {
            indentLevel++;
          }
        } else if (tag.startsWith('<!')) {
          // Комментарий
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        } else if (tag.includes('</')) {
          // Тег с содержимым
          const parts = tag.split('</');
          const openTag = parts[0];
          const closeTag = '</' + parts[1];
          formatted += '  '.repeat(indentLevel) + openTag + '\n';
          formatted += '  '.repeat(indentLevel) + closeTag + '\n';
        } else {
          // Текст
          formatted += '  '.repeat(indentLevel) + tag + '\n';
        }
      });

      return formatted.trim();
    } catch (error) {
      console.warn('Failed to format HTML, returning original:', error);
      return html;
    }
  };

  // Улучшенная функция форматирования JS
  const formatJS = (js: string): string => {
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

          // Определяем уровень отступа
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
  };

  // Обновленная функция formatCode
  const formatCode = (code: string, type: 'html' | 'css' | 'js'): string => {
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
  };

  const handleCreateWidgetTemplate = useCallback(async () => {
    if (!departmentId || !name?.trim() || !widgetTemplateDraftId) {
      console.warn('🚫 Missing required fields:', {
        departmentId,
        name,
        widgetTemplateDraftId
      });
      store.dispatch(
        openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
      );
      return;
    }

    setIsSaving(true);

    try {
      // ШАГ 1: Получаем код из редактора
      const { html, css, js } = getEditorCode();

      if (!html || html.length < 100) {
        throw new Error('No meaningful HTML content to save');
      }

      // ШАГ 2: Форматируем код
      const formattedHtml = formatCode(html, 'html');
      const formattedCss = formatCode(css, 'css');
      const formattedJs = formatCode(js, 'js');

      console.log('📝 Formatted content lengths:', {
        html: formattedHtml.length,
        css: formattedCss.length,
        js: formattedJs.length
      });

      const groupId =
        widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';

      console.log('🔍 Save parameters:', {
        draftId: widgetTemplateDraftId,
        sourceId: widgetTemplateDraft.sourceId,
        name: name.trim(),
        description: (description || '').trim(),
        departmentId,
        groupId
      });

      // ШАГ 3: Проверяем наличие файлов
      if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) {
        throw new Error('No files found in Redux state');
      }

      console.log(
        '📁 Files to upload:',
        widgetTemplateFiles.map((file) => ({
          name: file.name,
          contentType: file.contentType,
          path: file.path
        }))
      );

      // ШАГ 4: Загружаем файлы с форматированным контентом
      const uploadPromises = widgetTemplateFiles.map(async (file) => {
        let content = '';
        let fileType = '';

        if (file.contentType === 'text/html') {
          content = formattedHtml;
          fileType = 'HTML';
        } else if (file.contentType === 'text/javascript') {
          content = formattedJs;
          fileType = 'JS';
        } else if (file.contentType === 'text/css') {
          content = formattedCss;
          fileType = 'CSS';
        } else {
          console.log(
            `⏭ Skipping unsupported file: ${file.name} (${file.contentType})`
          );
          return true;
        }

        console.log(`📤 Uploading ${fileType} file "${file.name}":`, {
          contentLength: content.length,
          draftId: widgetTemplateDraftId,
          sourceId: widgetTemplateDraft.sourceId
        });

        try {
          const effectiveSourceId =
            widgetTemplateDraft.sourceId || widgetTemplateDraftId;

          await uploadWidgetTemplateFileRequest(
            content,
            widgetTemplateDraftId,
            file.contentType,
            file.name,
            file.path,
            effectiveSourceId
          );
          console.log(
            `✅ ${fileType} file "${file.name}" uploaded successfully`
          );
          return true;
        } catch (error) {
          console.error(`❌ Failed to upload ${file.name}:`, error);
          throw error;
        }
      });

      await Promise.all(uploadPromises);

      // ШАГ 5: Обновляем и публикуем черновик
      const updateResult = await store.dispatch(
        updateWidgetTemplateDraft(
          widgetTemplateDraftId,
          name.trim(),
          (description || '').trim(),
          departmentId,
          groupId,
          true
        )
      );

      console.log('✅ Draft updated and published successfully:', updateResult);

      // Финальное логирование
      console.log('✅ Widget template creation completed:', {
        htmlLength: formattedHtml.length,
        cssLength: formattedCss.length,
        jsLength: formattedJs.length,
        filesUploaded: uploadPromises.length,
        publishedDraftId: updateResult.draftId
      });

      // Успешное сообщение
      const successMessage = `Widget template успешно создан и опубликован!`;

      if ((window as any).editor) {
        (window as any).editor.Modal.open({
          title: 'Успех',
          content: successMessage
        });
      }

      console.log(`🔄 Redirecting to /widgets?departmentId=${departmentId}`);
      router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
    } catch (error) {
      console.error('❌ Widget template creation failed:', error);
      if ((window as any).editor) {
        (window as any).editor.Modal.open({
          title: 'Ошибка',
          content: `Ошибка при создании widget template: ${error.message}`
        });
      }
    } finally {
      setIsSaving(false);
    }
  }, [
    departmentId,
    widgetTemplateDraftId,
    widgetTemplateDraft,
    widgetTemplateFiles,
    name,
    description,
    getEditorCode,
    dispatch,
    groups
  ]);

  return (
    <ThemeProvider theme={theme}>
      <div
        id='gjs'
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden'
        }}
      >
        <GjsEditor
          className='gjs-custom-editor'
          grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
          grapesjsCss='https://unpkg.com/grapesjs@0.21.8/dist/css/grapes.min.css'
          options={gjsOptions}
          onEditor={onEditor}
        >
          <Topbar
            onCreateWidgetTemplate={handleCreateWidgetTemplate}
            departmentId={departmentId}
            className='min-h-[48px]'
            isSaving={isSaving}
          />
          <div className={`flex flex-grow ${MAIN_BORDER_COLOR}`}>
            <LeftSidebar
              className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
            />
            <div className='gjs-column-m flex flex-col flex-grow'>
              <Canvas className='flex-grow gjs-custom-editor-canvas' />
            </div>
            <RightSidebar
              className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
              activeTab={selectedTab}
              onTabChange={setSelectedTab}
            />
          </div>
          <ModalProvider>
            {({ open, title, content, close }) => (
              <CustomModal
                open={open}
                title={title as React.ReactNode}
                children={content as React.ReactNode}
                close={close}
              />
            )}
          </ModalProvider>
          <AssetsProvider>
            {({ assets, select, close, Container }) => (
              <Container>
                <CustomAssetManager
                  assets={assets.map((asset) =>
                    typeof asset === 'string'
                      ? asset
                      : (asset as any).getSrc?.() || ''
                  )}
                  select={select}
                  close={close}
                />
              </Container>
            )}
          </AssetsProvider>
        </GjsEditor>
      </div>
    </ThemeProvider>
  );
}
