'use client';

import * as React from 'react';
import { useState, useCallback } from 'react';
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

// const bodyStyleSectors = [
//   {
//     id: 'general',
//     name: 'General',
//     open: true,
//     properties: [
//       {
//         name: 'Background Color',
//         property: 'background-color',
//         type: 'color',
//         defaults: 'transparent'
//       },
//       {
//         name: 'Margin',
//         property: 'margin',
//         type: 'composite',
//         properties: [
//           {
//             name: 'Top',
//             property: 'margin-top',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Right',
//             property: 'margin-right',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Bottom',
//             property: 'margin-bottom',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Left',
//             property: 'margin-left',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           }
//         ]
//       },
//       {
//         name: 'Padding',
//         property: 'padding',
//         type: 'composite',
//         properties: [
//           {
//             name: 'Top',
//             property: 'padding-top',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Right',
//             property: 'padding-right',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Bottom',
//             property: 'padding-bottom',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           },
//           {
//             name: 'Left',
//             property: 'padding-left',
//             type: 'number',
//             units: ['px', '%', 'rem'],
//             default: '0'
//           }
//         ]
//       }
//     ]
//   },
//   {
//     id: 'typography',
//     name: 'Typography',
//     open: false,
//     properties: [
//       {
//         name: 'Font Family',
//         property: 'font-family',
//         type: 'select',
//         defaults: 'Roboto, sans-serif',
//         options: [
//           { value: 'Roboto, sans-serif', label: 'Roboto' },
//           { value: 'Arial, sans-serif', label: 'Arial' },
//           { value: 'Helvetica, sans-serif', label: 'Helvetica' },
//           { value: 'Times New Roman, serif', label: 'Times New Roman' },
//           { value: 'Georgia, serif', label: 'Georgia' }
//         ]
//       },
//       {
//         name: 'Font Size',
//         property: 'font-size',
//         type: 'number',
//         units: ['px', 'rem', 'em'],
//         default: '16'
//       },
//       {
//         name: 'Color',
//         property: 'color',
//         type: 'color',
//         defaults: '#ffffff'
//       }
//     ]
//   },
//   {
//     id: 'layout',
//     name: 'Layout',
//     open: false,
//     properties: [
//       {
//         name: 'Display',
//         property: 'display',
//         type: 'select',
//         defaults: 'block',
//         options: [
//           { value: 'flex', label: 'Flex' },
//           { value: 'grid', label: 'Grid' }
//         ]
//       },
//       {
//         id: 'body-justify-content',
//         name: 'Main Axis Alignment',
//         property: 'justify-content',
//         type: 'select',
//         defaults: 'flex-start',
//         options: [
//           {
//             value: 'flex-start',
//             label: 'Start',
//             icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M2 22V2H4V22H2ZM13 17V7H16V17H13ZM7 17V7H10V17H7Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'center',
//             label: 'Center',
//             icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'flex-end',
//             label: 'End',
//             icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'space-between',
//             label: 'Space Between',
//             icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'space-around',
//             label: 'Space Around',
//             icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
//             </svg>`
//           }
//         ]
//       },
//       {
//         id: 'body-aligment-items',
//         name: 'Cross Axis Alignment',
//         property: 'align-items',
//         type: 'select',
//         defaults: 'stretch',
//         options: [
//           {
//             value: 'flex-start',
//             label: 'Start',
//             icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
//               <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
//               <path d="M9 2L9 7V12H6L6 7V2H9ZM13 2L13 7V12H10V7L10 2H13Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'center',
//             label: 'Center',
//             icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M20 19H0L0 17H20V19Z" fill="white"/>
//               <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
//               <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'flex-end',
//             label: 'End',
//             icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
//               <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
//               <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
//             </svg>`
//           },
//           {
//             value: 'stretch',
//             label: 'Stretch',
//             icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
//               <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
//               <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
//             </svg>`
//           }
//         ]
//       },
//       {
//         name: 'Gap',
//         property: 'gap',
//         type: 'number',
//         units: ['px'],
//         default: '0'
//       }
//     ]
//   }
// ];

// 1️⃣ Исправленные сектора для body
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
      // Опции для tabs-плагина
      // Основные опции (по умолчанию подходят для большинства случаев)
      tabsClasses: ['tabs'], // CSS-классы для контейнера вкладок
      tabClasses: ['tab'], // CSS-классы для отдельных вкладок
      panelClasses: ['panel'] // CSS-классы для панелей содержимого
      // Дополнительные опции (опционально):
      // multiSelect: true,     // Разрешить множественный выбор вкладок (по умолчанию false)
      // direction: 'horizontal', // Направление: 'horizontal' или 'vertical' (по умолчанию horizontal)
      // blockId: 'tabs',       // ID блока в панели блоков (по умолчанию 'tabs')
      // label: 'Tabs',         // Название блока в панели (по умолчанию 'Tabs')
      // content: {             // Начальное содержимое блока (опционально, можно кастомизировать)
      //   type: 'tabs',
      //   components: [
      //     { type: 'tab', title: 'Tab 1', components: [...] },
      //     { type: 'tab', title: 'Tab 2', components: [...] }
      //   ]
      // }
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
  const [selectedTab, setSelectedTab] = useState<number>(1);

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

      // Исправление экспорта скриптов
      const collectScriptsAndTraits = (
        component: Component,
        result: { scripts: string[]; traits: Record<string, any> }
      ) => {
        const componentType = component.get('type') || component.get('tagName');
        const script = component.get('script');
        if (script) {
          // Оборачиваем скрипт в IIFE с передачей props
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
          <Topbar className='min-h-[48px]' />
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
