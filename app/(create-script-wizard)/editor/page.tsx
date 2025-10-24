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
import { useDispatch, useSelector } from 'react-redux';
import 'grapesjs-plugin-forms';
import 'grapesjs-tabs';
import { useRouter, useSearchParams } from 'next/navigation';

import { registerComponents, components } from '../data/elements';
import CustomModal from '../components/CustomModal';
import CustomAssetManager from '../components/CustomAssetManager';
import Topbar from '../components/Topbar';
import RightSidebar from '../components/RightSidebar';
import LeftSidebar from '../components/LeftSidebar';
import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';
import { uploadWidgetTemplateFileRequest } from '@/src/requests/uploadWidgetTemplateFileRequest';
import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { AppDispatch } from '../store/store';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { sanitizePath } from '@/src/helpers/basePrefix';

import 'grapesjs/dist/css/grapes.min.css';
import { createComponentDraft } from '@/src/requests/Components/createComponentDraft';
import { getComponents } from '@/src/store/actions/Component/getComponents';
import { Button } from '@mui/material';

const MAIN_BORDER_COLOR = 'border-gray-700';

const theme = createTheme({
  palette: { mode: 'dark' }
});

const customTemplates: any[] = [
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
  height: '100%',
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
              .find((c: { getEl: () => any }) => c.getEl() === el)[0];
            if (comp) {
              comp.addStyle({
                width: `${width}px`,
                height: `${height}px`
              });
            }
          }
        }
      }
    },
    'grapesjs-tabs': {
      tabsClasses: ['tabs'],
      tabClasses: ['tab'],
      panelClasses: ['panel'],
      multiSelect: true,
      direction: 'horizontal',
      blockId: 'tabs',
      label: 'Tabs',
      content: {
        type: 'tabs',
        components: []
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
  const [isTitleModalOpen, setIsTitleModalOpen] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [tempDescription, setTempDescription] = useState(description);
  const [widgetTemplateDraftId, setWidgetTemplateDraftId] =
    useState<string>('');
  const draftStateRef = useRef({
    widgetTemplateDraftId: '',
    isDraftReady: false
  });
  const componentCreationInProgress = useRef<Set<string>>(new Set());

  const router = useRouter();
  const [isDraftReady, setIsDraftReady] = useState(false);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles
  );
  const groups = useSelector((state: State) => state.groups);

  const handleOpenTitleModal = () => {
    setTempName(name);
    setTempDescription(description);
    setIsTitleModalOpen(true);
  };

  const handleSaveTitleData = () => {
    setName(tempName);
    setDescription(tempDescription);
    setIsTitleModalOpen(false);
  };

  const handleCloseTitleModal = () => {
    setIsTitleModalOpen(false);
  };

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
      const createdComponents = new Set<string>();
      const pendingComponents = new Set<string>();

      const eventHandlers = {
        componentAdd: null as any,
        componentClone: null as any,
        blockDragStop: null as any,
        componentUpdateType: null as any
      };

      const createComponentsRecursively = async (element: Component) => {
        const elementId = element.getId();

        if (elementId && shouldCreateComponent(element)) {
          await createComponentFromElement(element);
        }

        const children = element.get('components');
        if (children && children.length > 0) {
          for (const child of children) {
            await createComponentsRecursively(child);
          }
        }
      };

      const createComponentFromElement = async (element: Component) => {
        const {
          widgetTemplateDraftId: currentDraftId,
          isDraftReady: currentIsDraftReady
        } = draftStateRef.current;

        const elementId = element.getId();
        if (!elementId) {
          console.log('⚠️ Component has no ID, skipping');
          return;
        }

        if (
          pendingComponents.has(elementId) ||
          componentCreationInProgress.current.has(elementId)
        ) {
          console.log(
            '⏩ Component creation already in progress for:',
            elementId
          );
          return;
        }

        if (createdComponents.has(elementId)) {
          console.log('⏩ Component already created:', elementId);
          return;
        }

        // Проверяем готовность черновика
        if (!currentDraftId || !currentIsDraftReady) {
          console.warn('❌ Draft not ready for component creation');
          return;
        }

        // Добавляем в набор обрабатываемых компонентовx
        pendingComponents.add(elementId);
        componentCreationInProgress.current.add(elementId);

        try {
          console.log('🔄 Starting component creation process', {
            elementType: element.get('type'),
            elementId: elementId,
            draftId: currentDraftId
          });

          const elementType =
            element.get('type') || element.get('tagName') || 'component';
          const timestamp = Date.now();
          const randomSuffix = Math.random().toString(36).substring(2, 8);
          const uniqueName = `${elementType}_${timestamp}_${randomSuffix}`
            .replace(/-/g, '_')
            .replace(/\b\w/g, (l) => l.toUpperCase());

          const componentData: any = {
            name: uniqueName,
            description: `Auto-generated ${elementType} component (ID: ${elementId})`,
            selector: `#${elementId}`,
            cssClass: element.get('attributes')?.class || '',
            data: JSON.stringify(
              {
                type: elementType,
                elementId: elementId,
                attributes: element.get('attributes') || {},
                traits:
                  element.get('traits')?.reduce((acc: any, trait: any) => {
                    acc[trait.get('name')] = trait.get('value');
                    return acc;
                  }, {}) || {}
              },
              null,
              2
            ),
            generators: [
              {
                eventType: 'CLICK',
                action: 'SERVER_EVENT',
                selector: `#${elementId}`
              }
            ]
          };

          const success = await createComponentDraft(
            currentDraftId,
            componentData
          );

          if (success) {
            await store.dispatch(getComponents(currentDraftId));
            console.log('✅ Component created successfully:', uniqueName);

            // Помечаем компонент как созданный
            createdComponents.add(elementId);

            editor.Modal.open({
              title: 'Component Created',
              content: `Component "${uniqueName}" was successfully created.`,
              attributes: { style: 'max-width: 400px;' }
            });
          } else {
            throw new Error('API returned false - component creation failed');
          }
        } catch (error: any) {
          console.error('❌ Failed to create component:', error);

          if (
            error.message?.includes('duplicate_component_name') ||
            (error.response &&
              error.response.data &&
              error.response.data.error === 'duplicate_component_name')
          ) {
            console.warn(
              '⚠️ Component name conflict, retrying with new name...'
            );
            setTimeout(async () => {
              await createComponentFromElement(element);
            }, 500);
            return;
          }

          editor.Modal.open({
            title: 'Error Creating Component',
            content: `Failed to create component: ${error.message || 'Unknown error'}`,
            attributes: { style: 'max-width: 400px;' }
          });
        } finally {
          // Очищаем наборы
          pendingComponents.delete(elementId);
          setTimeout(() => {
            componentCreationInProgress.current.delete(elementId);
          }, 1000);
        }
      };

      const shouldCreateComponent = (element: Component): boolean => {
        const type = element.get('type') || element.get('tagName');
        if (!type) return false;

        const specialTypes = [
          'button',
          'input',
          'form',
          'select',
          'textarea',
          'image',
          'video',
          'chart',
          'table',
          'list',
          'card',
          'modal',
          'accordion',
          'tabs',
          'navbar',
          'custom-button',
          'image-icon',
          'label-text',
          'column',
          'row-column',
          'table row',
          'column-subcolumn',
          'grid',
          'grid-cell',
          'row'
        ];

        return specialTypes.includes(type);
      };

      // ЕДИНЫЙ обработчик для создания компонентов (рекурсивный)
      const handleComponentCreation = async (component: Component) => {
        const elementId = component.getId();
        if (!elementId) return;

        // Ждем немного чтобы компонент стабилизировался в DOM
        setTimeout(async () => {
          const currentComponent = editor
            .getComponents()
            .find((c: Component) => c.getId() === elementId);

          if (currentComponent) {
            // Рекурсивно создаем компоненты для всех вложенных элементов
            await createComponentsRecursively(currentComponent);
          }
        }, 1500); // Увеличиваем задержку для сложных структур
      };

      // Удаляем старые обработчики если они есть
      if (eventHandlers.componentAdd) {
        editor.off('component:add', eventHandlers.componentAdd);
      }
      if (eventHandlers.componentClone) {
        editor.off('component:clone', eventHandlers.componentClone);
      }
      if (eventHandlers.blockDragStop) {
        editor.off('block:drag:stop', eventHandlers.blockDragStop);
      }
      if (eventHandlers.componentUpdateType) {
        editor.off('component:update:type', eventHandlers.componentUpdateType);
      }

      // Создаем новые обработчики и сохраняем ссылки
      eventHandlers.componentAdd = (component: Component) => {
        console.log(
          '➕ Component added:',
          component.get('type'),
          component.getId()
        );
        handleComponentCreation(component);
      };

      eventHandlers.componentClone = (clonedComponent: Component) => {
        console.log(
          '📋 Component cloned:',
          clonedComponent.get('type'),
          clonedComponent.getId()
        );
        handleComponentCreation(clonedComponent);
      };

      eventHandlers.blockDragStop = (block: any) => {
        console.log('🎯 Block drag stopped:', block?.get('label'));
        const selected = editor.getSelected();
        if (selected) {
          handleComponentCreation(selected);
        }
      };

      // Устанавливаем обработчики
      editor.on('component:add', eventHandlers.componentAdd);
      editor.on('component:clone', eventHandlers.componentClone);
      editor.on('block:drag:stop', eventHandlers.blockDragStop);

      // Обработчик для специальных компонентов (кнопки, формы и т.д.)
      editor.on(
        'component:update:type',
        async (component: Component, previousType: string) => {
          // Если компонент изменил тип на специальный, создаем запись
          const newType = component.get('type');
          const specialTypes = [
            'button',
            'input',
            'form',
            'select',
            'textarea',
            'image',
            'video',
            'chart',
            'table',
            'list',
            'card',
            'modal',
            'accordion',
            'tabs',
            'navbar',
            'custom-button',
            'image-icon',
            'label-text',
            'column',
            'row-column',
            'table row',
            'column-subcolumn',
            'grid',
            'grid-cell',
            'row'
          ];

          if (specialTypes.includes(newType)) {
            setTimeout(async () => {
              await createComponentsRecursively(component);
            }, 100);
          }
        }
      );

      // Добавляем обработчик для вложенных компонентов
      editor.on('component:add', (parentComponent: Component) => {
        // Когда добавляется новый компонент, проверяем его детей
        setTimeout(async () => {
          await createComponentsRecursively(parentComponent);
        }, 2000);
      });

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
          }
        }
      );
      editor.on('page:select', () => {
        const mainComponent = editor.Pages.getSelected()?.getMainComponent();

        if (mainComponent) {
          const allRules = editor.Css.getRules();

          const componentRules = allRules.filter((rule) => {
            try {
              const selectors = rule.getSelectors();
              return selectors.some((selector: any) => {
                try {
                  return (
                    selector.get('active') &&
                    mainComponent.find(
                      `[data-gjs-type="${selector.get('name')}"]`
                    ).length > 0
                  );
                } catch {
                  return false;
                }
              });
            } catch {
              return false;
            }
          });

          componentRules.forEach((rule) => {
            try {
              editor.Css.remove(rule);
            } catch (error) {
              console.warn('Failed to remove CSS rule:', error);
            }
          });

          console.log(`Removed ${componentRules.length} rules for component`);
        }
      });

      editor.on('canvas:frame:load', ({ window }) => {
        const canvasBody = window.document.body;
        if (canvasBody) {
          canvasBody.style.backgroundColor = '#3D3AB81A';
          canvasBody.style.border = '1px solid #3D3AB899';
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
        }
        editor.refresh();
      });
    },
    [updateStyleManagerSectors, isDraftReady, widgetTemplateDraftId, dispatch]
  );

  useEffect(() => {
    return () => {
      // Очищаем при размонтировании компонента
      componentCreationInProgress.current.clear();
    };
  }, []);

  useEffect(() => {
    draftStateRef.current = {
      widgetTemplateDraftId,
      isDraftReady
    };
    console.log('🔄 Draft state ref updated:', draftStateRef.current);
  }, [widgetTemplateDraftId, isDraftReady]);

  useEffect(() => {
    console.log('📦 Widget template draft state changed:', {
      draftId: widgetTemplateDraft.draftId,
      isDraftReady,
      widgetTemplateDraftId,
      status: widgetTemplateDraft.status
    });

    if (
      widgetTemplateDraft.draftId &&
      widgetTemplateDraft.draftId !== widgetTemplateDraftId
    ) {
      console.log('🆕 New draft ID detected:', widgetTemplateDraft.draftId);
      setWidgetTemplateDraftId(widgetTemplateDraft.draftId);

      // Сразу устанавливаем готовность, если есть ID
      setIsDraftReady(true);
      console.log('✅ Draft marked as ready:', widgetTemplateDraft.draftId);

      // Загружаем файлы черновика
      store.dispatch(
        getWidgetTemplateFiles(
          widgetTemplateDraft.draftId,
          widgetTemplateDraft.sourceId
        )
      );
    }
  }, [widgetTemplateDraft, widgetTemplateDraftId, dispatch]);

  useEffect(() => {
    const depId = searchParams.get('departmentId');

    if (depId) {
      setDepartmentId(depId);
      console.log('🚀 Creating widget template draft for department:', depId);
      store.dispatch(createWidgetTemplateDraft(depId));

      // Добавляем небольшую задержку перед инициализацией редактора
      const timer = setTimeout(() => {
        if ((window as any).editor) {
          console.log('🎨 Editor initialized after draft creation');
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (widgetTemplateFiles) {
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
    <title>${name}</title>
    <link rel="stylesheet" href="index.css">
    <script defer src="https://cdn.jsdelivr.net/npm/wz-library@1.0.0/dist/wz.min.js"></script>
  </head>
  <body>
    ${bodyContent}
  </body>
  <script defer src="index.js"></script>
  </html>`;
  };

  const getEditorCode = useCallback(() => {
    const editor = (window as any).editor;
    if (!editor) {
      console.warn('❌ Editor not found in window');
      return { html: '', css: '', js: '' };
    }

    try {
      const html = editor.getHtml();
      console.log('🔄 Raw HTML from editor:', html?.substring(0, 200) + '...');

      const normalizedHtml = normalizeHTML(html);
      console.log('🔄 Normalized HTML length:', normalizedHtml.length);

      const css =
        editor.getCss({
          avoidProtected: true,
          json: false,
          clearStyles: false
        }) || '';
      console.log('🔄 CSS length:', css.length);

      const cssVariables = new Set<string>();
      editor.getComponents().forEach((comp: Component) => {
        collectCSSVariables(comp, cssVariables);
      });

      const variablesBlock = generateCSSVariablesBlock(cssVariables, editor);
      const fullCss = variablesBlock + css;

      // Собираем уникальные типы компонентов с канваса
      const componentTypes = new Set<string>();
      const componentMappings = new Map<string, string>(); // Для связи componentId с columnName
      const collectComponentTypes = (comp: Component) => {
        const type = comp.get('type') || comp.get('tagName') || 'default';
        componentTypes.add(type.toLowerCase());
        const componentId = comp.getAttributes()['data-component-id'];
        if (componentId) {
          // Привязываем componentId к columnName (предполагаем, что маппинг будет привязан позже)
          componentMappings.set(componentId, componentId); // Временная заглушка
        }
        comp.get('components')?.forEach((child: Component) => {
          collectComponentTypes(child);
        });
      };
      editor.getComponents().forEach((comp: Component) => {
        collectComponentTypes(comp);
      });

      // Генерируем рендереры только для типов с канваса
      const renderersCode = [];
      if (
        componentTypes.has('text') ||
        componentTypes.has('span') ||
        componentTypes.has('label')
      ) {
        renderersCode.push(`
    text: function(componentName, data, targetElement) {
      console.log(\`[widget] Rendering text component: \${componentName}\`, data);
      if (data && data.length > 0 && data[0].length > 0) {
        targetElement.textContent = data[0][0];
      } else if (targetElement.dataset.text) {
        targetElement.textContent = targetElement.dataset.text; // Fallback на data-text
      }
    }`);
      }
      if (
        componentTypes.has('image') ||
        componentTypes.has('img') ||
        componentTypes.has('avatar')
      ) {
        renderersCode.push(`
    image: function(componentName, data, targetElement) {
      console.log(\`[widget] Rendering image component: \${componentName}\`, data);
      if (data && data.length > 0 && data[0].length > 0) {
        targetElement.src = data[0][0];
        targetElement.alt = componentName;
      }
    }`);
      }
      if (componentTypes.has('button') || componentTypes.has('custom-button')) {
        renderersCode.push(`
    button: function(componentName, data, targetElement) {
      console.log(\`[widget] Rendering button component: \${componentName}\`, data);
      const label = targetElement.querySelector('.button-label');
      if (label && data && data.length > 0 && data[0].length > 0) {
        label.textContent = data[0][0];
      } else if (label && label.dataset.text) {
        label.textContent = label.dataset.text; // Fallback на data-text
      }
    }`);
      }
      renderersCode.push(`
    default: function(componentName, data, targetElement) {
      console.log(\`[widget] Default render for: \${componentName}\`, data);
      if (data && data.length > 0 && data[0].length > 0) {
        targetElement.textContent = data[0][0];
      }
    }`);

      // Собираем информацию о компонентах для кастомизации
      let customRenderers = '';
      editor.getComponents().forEach((comp: Component) => {
        const type = comp.get('type') || comp.get('tagName');
        const id = comp.getId();
        const selector = comp.get('selector') || `#${id}`;
        const componentId = comp.getAttributes()['data-component-id'] || 'none';
        const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
        customRenderers += `
    // Component: ${type} (ID: ${id}, Selector: ${selector}, ComponentId: ${componentId}, Traits: ${JSON.stringify(traits)})`;
      });

      const js = `// Universal Widget JS with WZ Integration (Canvas-based Renderers + Mappings + Filters)
window.addEventListener("DOMContentLoaded", function() {
  console.log("[widget] DOMContentLoaded, universal widget running");

  let widgetComponents = [];
  let componentData = {};
  const componentRenderers = {};
  const componentMappings = new Map(); // componentId -> columnName

  // ======= РЕНДЕРЕРЫ (ТОЛЬКО ДЛЯ КОМПОНЕНТОВ С КАНВАСА) =======
  const renderers = {
${renderersCode.join(',\n')}
${customRenderers}
  };

  // ======= ОПРЕДЕЛЕНИЕ ТИПА КОМПОНЕНТА =======
  function detectComponentType(componentName, selector) {
    const lowerName = componentName.toLowerCase();
    const lowerSelector = selector.toLowerCase();
    if (lowerName.includes('image') || lowerName.includes('avatar') || lowerSelector.includes('img')) return 'image';
    if (lowerName.includes('button') || lowerSelector.includes('btn') || lowerSelector.includes('button')) return 'button';
    if (lowerName.includes('text') || lowerName.includes('label') || lowerSelector.includes('span')) return 'text';
    return 'default';
  }

  // ======= ДИНАМИЧЕСКИЙ РЕНДЕР КОМПОНЕНТА =======
  function renderComponent(componentName, data) {
    console.log(\`[widget] Rendering component: \${componentName}\`, data);
    const component = widgetComponents.find(c => c.name === componentName);
    if (!component || !component.selector) {
      console.warn(\`[widget] Component \${componentName} not found or no selector\`);
      return;
    }
    const targetElement = document.querySelector(component.selector);
    if (!targetElement) {
      console.warn(\`[widget] Target element not found for selector: \${component.selector}\`);
      return;
    }
    const componentType = detectComponentType(componentName, component.selector);
    const renderer = renderers[componentType] || renderers.default;
    try {
      renderer(componentName, data, targetElement);
      console.log(\`[widget] Successfully rendered \${componentName} as \${componentType}\`);
    } catch (error) {
      console.error(\`[widget] Error rendering component \${componentName}:\`, error);
    }
  }

  // ======= ОБРАБОТКА ДАННЫХ КОМПОНЕНТА =======
  function handleComponentData(componentName, content) {
    console.log(\`[widget] Data received for component: \${componentName}\`, content);
    componentData[componentName] = content;
    renderComponent(componentName, content);
    if (window.onComponentData) {
      window.onComponentData(componentName, content, componentData);
    }
  }

  // ======= ИНИЦИАЛИЗАЦИЯ WZ =======
  if (!window.WZ) {
    console.error("[widget] WZ.js не подключен!");
    return;
  }

  WZ.bindComponents(function (components) {
    widgetComponents = components;
    console.log("[widget] Components connected:", components);
    components.forEach(component => {
      if (component.selector) {
        const componentType = detectComponentType(component.name, component.selector);
        componentRenderers[component.name] = componentType;
        console.log(\`[widget] Component \${component.name} detected as \${componentType}\`);
      }
    });

    // Запрашиваем маппинги для виджета
    WZ.getWidgetMappings(result => {
      console.log("[widget] Mappings received:", result.mappings);
      result.mappings.forEach(mapping => {
        const component = components.find(c => c.id === mapping.componentId);
        if (component) {
          componentMappings.set(mapping.componentId, mapping.columnName);
          console.log(\`[widget] Mapping \${mapping.componentId} -> \${mapping.columnName}\`);
          WZ.getMappingData(component.name, function (data) {
            console.log(\`[widget] Data for \${component.name} (\${mapping.columnName}):\`, data);
            handleComponentData(component.name, data.content);
          });
        }
      });
    });
  });

  // ======= ФИЛЬТРЫ (ДЛЯ МАППИНГОВ И BUTTON-LIKE КОМПОНЕНТОВ) =======
  const blocks = document.querySelector(".blocks");
  const collapseButton = document.querySelector(".collapse");
  if (blocks) {
    const mappings = [];
    const componentsMap = new Map();
    const dataMap = new Map();
    const filtersMap = new Map();

    if (collapseButton) {
      collapseButton.addEventListener("click", () => {
        blocks.classList.toggle("collapsed");
        collapseButton.classList.toggle("rotated");
      });
    }

    WZ.getWidget((widget) => {
      const titleElement = document.querySelector(".title");
      if (titleElement) titleElement.innerText = widget.name;
    });

    WZ.getComponents(components => {
      components.forEach(component => {
        componentsMap.set(component.id, component);
      });

      WZ.getWidgetMappings(result => {
        blocks.innerHTML = '';
        mappings.push(...result.mappings);

        mappings.forEach(mapping => {
          const subtitle = document.createElement("div");
          subtitle.classList.add("subtitle");
          WZ.getStorage(mapping.storageId, (storage) => {
            subtitle.innerText = storage.name + ': ' + mapping.columnName;
          });

          const subtitleWrapper = document.createElement("div");
          subtitleWrapper.classList.add("subtitleWrapper");
          subtitleWrapper.appendChild(subtitle);

          const buttonsWrapper = document.createElement("div");
          buttonsWrapper.classList.add("buttonsWrapper");

          const block = document.createElement("div");
          block.classList.add("block");
          block.appendChild(subtitleWrapper);
          block.appendChild(buttonsWrapper);

          blocks.appendChild(block);

          getData(mapping.id, componentsMap.get(mapping.componentId), mapping.columnName, buttonsWrapper);
        });
      });
    });

    function getData(mappingId, component, columnName, buttonsWrapper) {
      WZ.getMappingData(component.name, function(response) {
        let dataSet = new Set(response[0].content.map((v) => v[0]));
        dataSet.forEach((value) => dataMap.set(String(value), value));
        buildUi(mappingId, dataSet.keys(), columnName, buttonsWrapper);
      });
    }

    function buildUi(mappingId, data, columnName, buttonsWrapper) {
      data.forEach((dt) => {
        const button = document.createElement("div"); // Изменено на div для стилизации как chip
        button.classList.add("filterButton");
        button.textContent = String(dt);
        buttonsWrapper.appendChild(button);

        button.addEventListener("click", () => {
          if (button.classList.contains("active")) {
            button.classList.remove("active");
          } else {
            button.classList.add("active");
          }
          let filterValues = Array.prototype.slice.call(document.querySelectorAll(".filterButton"))
            .filter(btn => btn.parentNode === button.parentNode && btn.classList.contains("active"))
            .map(btn => dataMap.get(btn.innerText));
          filtersMap.set(mappingId, {
            "columnName": columnName,
            "values": filterValues
          });
          WZ.sendFilterMappingData([...filtersMap.values()]);
        });
      });
    }
  }

  // ======= ОБРАБОТКА СОБЫТИЙ WZ =======
  WZ.addEventListener("*", function (event) {
    let eventData;
    try {
      eventData = JSON.parse(event.data);
      console.log("[widget] WZ event received:", eventData);
    } catch (error) {
      console.error("[widget] Failed to parse WZ event data:", error);
      return;
    }
    if (eventData.type === "FILTER_MAPPING_DATA") {
      const compName = eventData.componentName;
      WZ.getMappingDataByFilter(compName, { filters: eventData.filters }, function (data) {
        console.log(\`[widget] Filtered data for \${compName}:\`, data);
        handleComponentData(compName, data.content);
      });
    }
  });

  // ======= API ДЛЯ КАСТОМИЗАЦИИ =======
  window.widgetAPI = {
    getComponentData: function() {
      return componentData;
    },
    getComponent: function(componentName) {
      return componentData[componentName];
    },
    rerenderComponent: function(componentName) {
      const data = componentData[componentName];
      if (data) {
        renderComponent(componentName, data);
      }
    },
    addRenderer: function(componentType, renderFunction) {
      renderers[componentType] = renderFunction;
      console.log(\`[widget] Custom renderer added for type: \${componentType}\`);
    }
  };

  console.log("[widget] Universal WZ integration initialized");
});
      `;

      console.log('✅ Generated code successfully:', {
        htmlLength: normalizedHtml.length,
        cssLength: fullCss.length,
        jsLength: js.length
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
  };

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
  };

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
      store.dispatch(
        openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
      );
      return;
    }

    setIsSaving(true);

    try {
      const { html, css, js } = getEditorCode();

      if (!html || html.length < 100) {
        throw new Error('No meaningful HTML content to save');
      }

      const formattedHtml = formatCode(html, 'html');
      const formattedCss = formatCode(css, 'css');
      const formattedJs = formatCode(js, 'js');

      const groupId =
        widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';

      if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) {
        throw new Error('No files found in Redux state');
      }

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
          return true;
        }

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
          return true;
        } catch (error) {
          console.error(`❌ Failed to upload ${file.name}:`, error);
          throw error;
        }
      });

      await Promise.all(uploadPromises);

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

      const successMessage = `Widget template успешно создан и опубликован!`;

      if ((window as any).editor) {
        (window as any).editor.Modal.open({
          title: 'Успех',
          content: successMessage
        });
      }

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
            onOpenTitleModal={handleOpenTitleModal}
            departmentId={departmentId}
            isSaving={isSaving}
            widgetName={name}
            widgetDescription={description}
            className='min-h-[48px]'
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
                close={close}
              >
                {content as React.ReactNode}
              </CustomModal>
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
        <CustomModal
          open={isTitleModalOpen}
          title='Edit Widget Template'
          close={handleCloseTitleModal}
        >
          <div style={{ padding: '20px', minWidth: '400px' }}>
            <div style={{ marginBottom: '16px' }}>
              <label
                htmlFor='widget-name'
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#fff'
                }}
              >
                Title *
              </label>
              <input
                id='widget-name'
                type='text'
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder='Enter widget template title'
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid #555',
                  backgroundColor: '#333',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                htmlFor='widget-description'
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#fff'
                }}
              >
                Description
              </label>
              <textarea
                id='widget-description'
                value={tempDescription}
                onChange={(e) => setTempDescription(e.target.value)}
                placeholder='Enter widget template description'
                rows={3}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid #555',
                  backgroundColor: '#333',
                  color: '#fff',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '8px'
              }}
            >
              <Button
                onClick={handleCloseTitleModal}
                sx={{
                  color: '#fff',
                  border: '1px solid #555',
                  textTransform: 'none'
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveTitleData}
                variant='contained'
                disabled={!tempName.trim()}
                sx={{
                  backgroundColor: '#4170FF',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#3155CC'
                  }
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </CustomModal>
      </div>
    </ThemeProvider>
  );
}
