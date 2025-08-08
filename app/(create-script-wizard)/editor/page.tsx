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
import { useDispatch } from 'react-redux';
import { setGrapeComponents } from '@/src/store/slices/grapeComponents.clice';

const MAIN_BORDER_COLOR = 'border-gray-700';

const theme = createTheme({
  palette: { mode: 'dark' }
});

interface Template {
  name: string;
  component: string;
}

const customTemplates: Template[] = [
  {
    name: 'Home Page',
    component: `
      <div class="container mx-auto p-4">
        <h1 class="text-3xl font-bold text-white">Welcome to My Site</h1>
        <p class="text-gray-300">This is a custom home page template.</p>
      </div>
    `
  },
  {
    name: 'About Page',
    component: `
      <div class="container mx-auto p-4">
        <h1 class="text-3xl font-bold text-white">About Us</h1>
        <p class="text-gray-300">Learn more about our company.</p>
      </div>
    `
  }
];

const gjsOptions: EditorConfig = {
  height: '100vh',
  storageManager: false,
  undoManager: { trackSelection: false },
  selectorManager: { componentFirst: true },
  projectData: {
    assets: [],
    pages: customTemplates.map((template) => ({
      name: template.name,
      component: template.component
    }))
  },
  plugins: ['gjs-plugin-resizable'],
  container: '#gjs',
  fromElement: true,
  dragMode: 'absolute'
};

export default function EditorPage() {
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const dispatch = useDispatch();

  const updateStyleManagerSectors = useCallback(
    (selectedComponent: Component | null) => {
      const editor = (window as any).editor as Editor;
      if (!editor) return;

      editor.StyleManager.getSectors().reset();

      if (!selectedComponent) return;

      const componentType = selectedComponent.get('type');
      const config = components.find((c) => c.type === componentType);

      if (
        config &&
        config.styleConfig?.sectors &&
        config.styleConfig?.sectors.length > 0
      ) {
        config.styleConfig.sectors.forEach((sector) => {
          editor.StyleManager.addSector(sector.id, {
            name: sector.name,
            open: sector.open ?? false,
            properties: sector.properties
          });
        });
      }
    },
    []
  );

  const onEditor = useCallback(
    (editor: Editor) => {
      (window as any).editor = editor;

      registerComponents(editor);
      //Передача компонентов в Redux:
      dispatch(setGrapeComponents(components));

      // Рекурсивная функция для сбора скриптов и трейтов
      const collectScriptsAndTraits = (
        component: Component,
        result: { scripts: string[]; traits: Record<string, any> }
      ) => {
        const componentType = component.get('type') || component.get('tagName');
        const script = component.get('script');
        if (script) {
          console.log(
            `Found script for component ${componentType} (ID: ${component.getId()}):`,
            script
          );
          result.scripts.push(`
            // Script for component ${componentType} (ID: ${component.getId()})
            (function() {
              ${typeof script === 'function' ? script.toString() : script}
            })();
          `);
        } else {
          console.log(
            `No script found for component ${componentType} (ID: ${component.getId()})`
          );
        }

        // Собираем трейты
        const traits = component.get('traits');
        if (traits && traits.length) {
          const traitData: Record<string, any> = {};
          traits.forEach((trait: any) => {
            const traitName = trait.get('name');
            const traitValue = trait.get('value');
            if (traitValue !== undefined) {
              traitData[traitName] = traitValue;
              console.log(
                `Found trait for component ${componentType} (ID: ${component.getId()}): ${traitName}=${JSON.stringify(traitValue)}`
              );
            }
          });
          if (Object.keys(traitData).length) {
            result.traits[component.getId()] = {
              type: componentType,
              traits: traitData
            };
          }
        }

        component.get('components').forEach((child: Component) => {
          collectScriptsAndTraits(child, result);
        });
      };

      // Рекурсивная функция для сбора стилей
      const collectStyles = (component: Component, styles: string[]) => {
        const componentType = component.get('type') || component.get('tagName');
        const componentStyles = component.get('styles');
        if (componentStyles) {
          console.log(
            `Found styles for component ${componentType} (ID: ${component.getId()}):`,
            componentStyles
          );
          styles.push(componentStyles);
        } else {
          console.log(
            `No styles found for component ${componentType} (ID: ${component.getId()})`
          );
        }
        component.get('components').forEach((child: Component) => {
          collectStyles(child, styles);
        });
      };

      // Добавляем команду экспорта
      editor.Commands.add('export-code', {
        run: (editor, sender, options = {}) => {
          // Получаем HTML из редактора
          const html = editor.getHtml();

          // Получаем CSS из редактора
          let css = editor.getCss({ avoidProtected: true }) || '';

          // Собираем стили из компонентов
          const componentStyles: string[] = [];
          editor.getComponents().forEach((comp: Component) => {
            collectStyles(comp, componentStyles);
          });
          css += componentStyles.length
            ? '\n' + componentStyles.join('\n')
            : '';

          // Собираем скрипты и трейты из всех компонентов
          const result = {
            scripts: [] as string[],
            traits: {} as Record<string, any>
          };
          editor.getComponents().forEach((comp: Component) => {
            collectScriptsAndTraits(comp, result);
          });

          // Формируем JavaScript-код
          const js = `
            // Инициализация компонентов
            document.addEventListener('DOMContentLoaded', function() {
              const editor = { Commands: {}, Modal: { open: console.log } }; // Заглушка для editor
              const componentTraits = ${JSON.stringify(result.traits, null, 2)};
              // Применение трейтов к компонентам
              Object.keys(componentTraits).forEach(id => {
                const comp = document.querySelector('#' + id);
                if (comp) {
                  Object.entries(componentTraits[id].traits).forEach(([key, value]) => {
                    comp.dataset[key] = JSON.stringify(value);
                  });
                  // Вызов скрипта компонента, если он есть
                  const script = comp.closest('[data-component-id]')?.dataset.script;
                  if (script) {
                    try {
                      eval(script);
                    } catch (e) {
                      console.error('Error executing script for component ' + id, e);
                    }
                  }
                }
              });
              ${result.scripts.length ? result.scripts.join('\n') : '// No scripts found'}
            });
          `;

          // Логируем содержимое для отладки
          console.log('Collected scripts:', result.scripts);
          console.log('Collected traits:', result.traits);
          console.log(
            'Components on canvas:',
            editor.getComponents().map((c: Component) => ({
              id: c.getId(),
              type: c.get('type') || c.get('tagName')
            }))
          );

          // Создаём содержимое файлов
          const htmlFileContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Page</title>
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

          // Создаём файлы для скачивания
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

          // Скачиваем файлы
          createDownloadFile(htmlFileContent, 'index.html', 'text/html');
          createDownloadFile(cssFileContent, 'styles.css', 'text/css');
          createDownloadFile(
            jsFileContent,
            'script.js',
            'application/javascript'
          );

          // Показываем модальное окно через CustomModal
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
        // Повторно устанавливаем фон после полной загрузки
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
// 'use client';

// import * as React from 'react';
// import { useState, useCallback } from 'react';
// import GjsEditor, {
//   AssetsProvider,
//   Canvas,
//   ModalProvider
// } from '@grapesjs/react';
// import type { Editor, EditorConfig, Component } from 'grapesjs';
// import { ThemeProvider, createTheme } from '@mui/material/styles';
// import CustomModal from '../components/CustomModal';
// import CustomAssetManager from '../components/CustomAssetManager';
// import Topbar from '../components/Topbar';
// import RightSidebar from '../components/RightSidebar';
// import LeftSidebar from '../components/LeftSidebar';
// import { registerComponents, components } from '../data/elements';
// import 'grapesjs/dist/css/grapes.min.css';

// const MAIN_BORDER_COLOR = 'border-gray-700';

// const theme = createTheme({
//   palette: { mode: 'dark' }
// });

// interface Template {
//   name: string;
//   component: string;
// }

// const customTemplates: Template[] = [
//   {
//     name: 'Home Page',
//     component: `
//       <div class="container mx-auto p-4">
//         <h1 class="text-3xl font-bold text-white">Welcome to My Site</h1>
//         <p class="text-gray-300">This is a custom home page template.</p>
//       </div>
//     `
//   },
//   {
//     name: 'About Page',
//     component: `
//       <div class="container mx-auto p-4">
//         <h1 class="text-3xl font-bold text-white">About Us</h1>
//         <p class="text-gray-300">Learn more about our company.</p>
//       </div>
//     `
//   }
// ];

// const gjsOptions: EditorConfig = {
//   height: '100vh',
//   storageManager: false,
//   undoManager: { trackSelection: false },
//   selectorManager: { componentFirst: true },
//   projectData: {
//     assets: [],
//     pages: customTemplates.map((template) => ({
//       name: template.name,
//       component: template.component
//     }))
//   },
//   plugins: ['gjs-plugin-resizable'],
//   container: '#gjs',
//   fromElement: true,
//   dragMode: 'absolute'
// };

// export default function EditorPage() {
//   const [selectedTab, setSelectedTab] = useState<number>(1);

//   const updateStyleManagerSectors = useCallback(
//     (selectedComponent: Component | null) => {
//       const editor = (window as any).editor as Editor;
//       if (!editor) return;

//       editor.StyleManager.getSectors().reset();

//       if (!selectedComponent) return;

//       const componentType = selectedComponent.get('type');
//       const config = components.find((c) => c.type === componentType);

//       if (
//         config &&
//         config.styleConfig?.sectors &&
//         config.styleConfig?.sectors.length > 0
//       ) {
//         config.styleConfig.sectors.forEach((sector) => {
//           editor.StyleManager.addSector(sector.id, {
//             name: sector.name,
//             open: sector.open ?? false,
//             properties: sector.properties
//           });
//         });
//       }
//     },
//     []
//   );

//   const onEditor = useCallback(
//     (editor: Editor) => {
//       (window as any).editor = editor;

//       registerComponents(editor);

//       editor.on('component:selected', (component: Component) => {
//         if (component) {
//           updateStyleManagerSectors(component);
//           setSelectedTab(0);
//         }
//       });

//       editor.on('component:add', (component: Component) => {
//         if (editor.getSelected() === component) {
//           updateStyleManagerSectors(component);
//           setSelectedTab(0);
//         }
//       });

//       editor.on('component:deselected', () => {
//         updateStyleManagerSectors(null);
//         setSelectedTab(1);
//       });

//       editor.on(
//         'style:property:update',
//         ({ property, value }: { property: string; value: string }) => {
//           const selected = editor.getSelected();
//           if (selected) {
//             selected.addStyle({ [property]: value });
//             console.log(`Style updated: ${property} = ${value}`);
//           }
//         }
//       );

//       editor.on('load', () => {
//         editor.Panels.addPanel({
//           id: 'basic-actions',
//           el: '.gjs-pn-buttons',
//           buttons: [
//             {
//               id: 'visibility',
//               active: true,
//               label: '👁',
//               command: 'sw-visibility'
//             },
//             {
//               id: 'undo',
//               label: '↺',
//               command: 'core:undo'
//             },
//             {
//               id: 'redo',
//               label: '↻',
//               command: 'core:redo'
//             }
//           ]
//         });
//         // Повторно устанавливаем фон после полной загрузки
//         const canvasBody = editor.Canvas.getBody();
//         if (canvasBody) {
//           canvasBody.style.backgroundColor = '#3D3AB81A';
//           canvasBody.style.border = '1px solid #3D3AB899'; // Добавляем границу
//           console.log('Canvas background re-applied after load');
//         }
//         editor.refresh();
//       });
//     },
//     [updateStyleManagerSectors]
//   );

//   return (
//     <ThemeProvider theme={theme}>
//       <div
//         id='gjs'
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           height: '100vh',
//           overflow: 'hidden'
//         }}
//       >
//         <GjsEditor
//           className='gjs-custom-editor'
//           grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
//           options={gjsOptions}
//           onEditor={onEditor}
//         >
//           <Topbar className='min-h-[48px]' />
//           <div className={`flex flex-grow ${MAIN_BORDER_COLOR}`}>
//             <LeftSidebar
//               className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
//             />
//             <div className='gjs-column-m flex flex-col flex-grow'>
//               <Canvas className='flex-grow gjs-custom-editor-canvas' />
//             </div>
//             <RightSidebar
//               className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
//               activeTab={selectedTab}
//               onTabChange={setSelectedTab}
//             />
//           </div>
//           <ModalProvider>
//             {({ open, title, content, close }) => (
//               <CustomModal
//                 open={open}
//                 title={title as React.ReactNode}
//                 children={content as React.ReactNode}
//                 close={close}
//               />
//             )}
//           </ModalProvider>
//           <AssetsProvider>
//             {({ assets, select, close, Container }) => (
//               <Container>
//                 <CustomAssetManager
//                   assets={assets.map((asset) =>
//                     typeof asset === 'string'
//                       ? asset
//                       : (asset as any).getSrc?.() || ''
//                   )}
//                   select={select}
//                   close={close}
//                 />
//               </Container>
//             )}
//           </AssetsProvider>
//         </GjsEditor>
//       </div>
//     </ThemeProvider>
//   );
// }
