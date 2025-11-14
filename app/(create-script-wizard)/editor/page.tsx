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
import { Button } from '@mui/material';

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
import { createComponentDraft } from '@/src/requests/Components/createComponentDraft';
import { getComponents } from '@/src/store/actions/Component/getComponents';

import 'grapesjs/dist/css/grapes.min.css';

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
  height: '100vh',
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

        if (!currentDraftId || !currentIsDraftReady) {
          console.warn('❌ Draft not ready for component creation');
          return;
        }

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

      const handleComponentCreation = async (component: Component) => {
        const elementId = component.getId();
        if (!elementId) return;

        setTimeout(async () => {
          const currentComponent = editor
            .getComponents()
            .find((c: Component) => c.getId() === elementId);

          if (currentComponent) {
            await createComponentsRecursively(currentComponent);
          }
        }, 1500);
      };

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
        const selected = editor.getSelected();
        if (selected) {
          handleComponentCreation(selected);
        }
      };

      editor.on('component:add', eventHandlers.componentAdd);
      editor.on('component:clone', eventHandlers.componentClone);
      editor.on('block:drag:stop', eventHandlers.blockDragStop);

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

      editor.on('component:add', (parentComponent: Component) => {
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
      // Добавьте команду preview здесь
      // В функции onEditor в EditorPage
      editor.Commands.add('core:preview', {
        run: (editor, sender, options = {}) => {
          console.log('🔄 Starting preview mode...');

          try {
            const html = editor.getHtml();
            const css = editor.getCss();

            // Создаем безопасный HTML
            const safeHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Preview</title>
          <style>
            ${css}
            body { 
              margin: 0; 
              padding: 20px; 
              background: #f5f5f5;
              font-family: system-ui, -apple-system, sans-serif;
            }
            .preview-wrapper {
              max-width: 1200px;
              margin: 0 auto;
              background: white;
              padding: 20px;
              border-radius: 8px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
          </style>
        </head>
        <body>
          <div class="preview-wrapper">
            ${html}
          </div>
          <script>
            // Безопасный скрипт для preview
            console.log('Preview loaded successfully');
          </script>
        </body>
        </html>
      `;

            // Открываем в новом окне без blob для избежания CORS
            const previewWindow = window.open('', '_blank');
            if (previewWindow) {
              previewWindow.document.write(safeHtml);
              previewWindow.document.close();
            } else {
              editor.Modal.open({
                title: 'Preview Error',
                content: 'Please allow popups to view the preview.'
              });
            }
          } catch (error) {
            console.error('Preview error:', error);
            editor.Modal.open({
              title: 'Error',
              content: 'Could not generate preview. Please try again.'
            });
          }
        },

        stop: (editor) => {
          console.log('Preview stopped');
        }
      });

      editor.Commands.add('export-code', {
        run: (editor, sender, options = {}) => {
          // Принудительно сохраняем атрибуты chart перед экспортом
          editor.runCommand('save-chart-attributes');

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
// === УНИВЕРСАЛЬНЫЙ WZ WIDGET JS ===
// Автоматически привязывает маппинги к компонентам по data-component-id
window.addEventListener("DOMContentLoaded", function() {
  console.log("[widget] Universal WZ widget initialized");

  const componentRenderers = {
    text: function(el, data) {
      if (data?.[0]?.[0] != null) el.textContent = data[0][0];
    },
    button: function(el, data) {
      const label = el.querySelector('.button-label') || el;
      if (data?.[0]?.[0] != null) label.textContent = data[0][0];
    },
    image: function(el, data) {
      if (data?.[0]?.[0] != null) {
        el.src = data[0][0];
        el.alt = el.dataset.componentId || 'image';
      }
    },
    default: function(el, data) {
      if (data?.[0]?.[0] != null) el.textContent = data[0][0];
    }
  };

  // Находим все компоненты с data-component-id
  const components = document.querySelectorAll('[data-component-id]');
  const componentMap = new Map(); // componentId → { el, name, mapping }

  components.forEach(el => {
    const componentId = el.dataset.componentId;
    if (!componentId) return;

    componentMap.set(componentId, {
      el,
      name: componentId,
      type: detectType(el)
    });
  });

  function detectType(el) {
    const tag = el.tagName.toLowerCase();
    const classes = el.className.toLowerCase();
    if (tag === 'img' || classes.includes('image') || classes.includes('avatar')) return 'image';
    if (tag === 'button' || classes.includes('button') || classes.includes('btn')) return 'button';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return 'input';
    return 'text';
  }

  // Инициализация WZ
  if (!window.WZ) {
    console.error("[widget] WZ.js not loaded!");
    return;
  }

  WZ.bindComponents(function(components) {
    console.log("[widget] WZ components:", components);

    // Привязываем маппинги
    WZ.getWidgetMappings(result => {
      const mappings = result.mappings || [];
      console.log("[widget] Mappings:", mappings);

      mappings.forEach(mapping => {
        const component = components.find(c => 
          c.name === mapping.componentId || 
          c.id === mapping.componentId ||
          c.selector === mapping.selector
        );

        if (!component) return;

        const target = componentMap.get(component.name) || 
                      componentMap.get(component.id) ||
                      document.querySelector(component.selector);

        if (!target) {
          console.warn(\`[widget] Element not found for \${component.name}\`);
          return;
        }

        // Сохраняем маппинг
        const compData = componentMap.get(component.name) || {};
        compData.mapping = mapping;
        componentMap.set(component.name, { ...compData, el: target });

        // Запрашиваем данные
        WZ.getMappingData(component.name, response => {
          console.log(\`[widget] Data for \${component.name}:\`, response);

          const content = response?.[0]?.content;
          if (!content) return;

          const values = content.map(row => row[0]).filter(Boolean);
          const renderer = componentRenderers[detectType(target.el)] || componentRenderers.default;
          renderer(target.el, content);

          // Сохраняем для фильтров
          window.widgetData = window.widgetData || {};
          window.widgetData[component.name] = values;
        });
      });
    });
  });

  // === ФИЛЬТРЫ (опционально) ===
  WZ.addEventListener("*", function(event) {
    try {
      const data = JSON.parse(event.data);
      if (data.type === "FILTER_MAPPING_DATA") {
        const compName = data.componentName;
        WZ.getMappingDataByFilter(compName, { filters: data.filters }, response => {
          const content = response?.[0]?.content;
          if (!content) return;

          const el = document.querySelector(\`[data-component-id="\${compName}"]\`);
          if (!el) return;

          const renderer = componentRenderers[detectType(el)] || componentRenderers.default;
          renderer(el, content);
        });
      }
    } catch (e) {}
  });

  console.log("[widget] Universal mapping ready for", componentMap.size, "components");
});
`;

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
      editor.Commands.add('save-chart-attributes', {
        run: (editor, sender, options = {}) => {
          console.log('💾 Saving chart attributes before export...');

          // Находим все chart компоненты
          const chartComponents = editor
            .getWrapper()
            .find('[data-component-id="chart"]');
          let savedCount = 0;

          chartComponents.forEach((chartComp) => {
            try {
              // Принудительно сохраняем атрибуты
              const traits = chartComp.getTraits();
              const chartType =
                traits.find((t) => t.getName() === 'chart-type')?.getValue() ||
                'line';
              const title =
                traits.find((t) => t.getName() === 'title')?.getValue() ||
                'My Chart';

              // Обновляем атрибуты
              chartComp.addAttributes({
                'data-chart-type': chartType,
                'data-title': title
              });

              console.log(
                `✅ Saved chart attributes: type=${chartType}, title=${title}`
              );
              savedCount++;
            } catch (error) {
              console.error('❌ Error saving chart attributes:', error);
            }
          });

          console.log(`💾 Saved attributes for ${savedCount} chart components`);
          return savedCount > 0;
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
            },
            {
              id: 'preview', // Новая кнопка предпросмотра
              label: '👀',
              command: 'core:preview',
              context: 'core:preview'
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

  //   const getEditorCode = useCallback(() => {
  //     const editor = (window as any).editor;
  //     if (!editor) {
  //       console.warn('❌ Editor not found in window');
  //       return { html: '', css: '', js: '' };
  //     }

  //     try {
  //       const html = editor.getHtml();

  //       if (editor.runCommand) {
  //         editor.runCommand('save-chart-attributes');
  //       }

  //       console.log('🔄 Raw HTML from editor:', html?.substring(0, 200) + '...');

  //       const css =
  //         editor.getCss({
  //           avoidProtected: true,
  //           json: false,
  //           clearStyles: false
  //         }) || '';
  //       console.log('🔄 CSS length:', css.length);

  //       const cssVariables = new Set<string>();
  //       editor.getComponents().forEach((comp: Component) => {
  //         collectCSSVariables(comp, cssVariables);
  //       });

  //       const variablesBlock = generateCSSVariablesBlock(cssVariables, editor);
  //       const fullCss = variablesBlock + css;

  //       const canvasComponents: Array<{
  //         id: string;
  //         type: string;
  //         tagName: string;
  //         selector: string;
  //         componentId: string;
  //         traits: string[];
  //         attributes: Record<string, any>;
  //         classes: string[];
  //         innerHTML?: string;
  //       }> = [];

  //       const collectCanvasComponents = (comp: Component) => {
  //         const id = comp.getId();
  //         const type = comp.get('type') || 'component';
  //         const tagName = comp.get('tagName') || 'div';
  //         const selector = comp.get('selector') || `#${id}`;
  //         const componentId = comp.getAttributes()['data-component-id'] || '';
  //         const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
  //         const attributes = comp.getAttributes() || {};
  //         const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
  //         const innerHTML = comp.getInnerHTML();

  //         if (componentId) {
  //           canvasComponents.push({
  //             id,
  //             type: type.toLowerCase(),
  //             tagName: tagName.toLowerCase(),
  //             selector,
  //             componentId,
  //             traits,
  //             attributes,
  //             classes,
  //             innerHTML
  //           });
  //         }

  //         comp.get('components')?.forEach((child: Component) => {
  //           collectCanvasComponents(child);
  //         });
  //       };

  //       editor.getComponents().forEach((comp: Component) => {
  //         collectCanvasComponents(comp);
  //       });

  //       console.log('🎯 Canvas components found:', canvasComponents);

  //       const hasChartComponents = canvasComponents.some(
  //         (comp) => comp.componentId === 'chart'
  //       );

  //       const js = `// Universal Widget JS - Dynamic Components from Canvas
  // (function() {
  //   console.log("[widget] Starting universal widget for canvas components");

  //   if (!window.WZ) {
  //     console.error("WZ.js not loaded!");
  //     return;
  //   }

  //   // Canvas components configuration
  //   const canvasComponents = ${JSON.stringify(canvasComponents, null, 2)};

  //   console.log("[widget] Canvas components:", canvasComponents);
  // ${
  //   hasChartComponents
  //     ? `
  //   // Chart.js initialization for chart components
  //   function initCharts() {
  //     const chartContainers = document.querySelectorAll('[data-component-id="chart"]');
  //     console.log(\`[Chart] Found \${chartContainers.length} chart containers\`);

  //     chartContainers.forEach(container => {
  //       const canvas = container.querySelector('canvas');
  //       if (!canvas) {
  //         console.warn('[Chart] Canvas not found in container');
  //         return;
  //       }

  //       // Get chart type from attributes
  //       const chartType = container.getAttribute('data-chart-type') || 'line';
  //       const title = container.getAttribute('data-title') || 'My Chart';
  //       const chartDataAttr = container.getAttribute('data-chart-data');

  //       console.log('[Chart] Chart type:', chartType, 'Title:', title);
  //       console.log('[Chart] Chart data attr:', chartDataAttr);

  //       if (!chartDataAttr) {
  //         console.warn('[Chart] No chart data found');
  //         return;
  //       }

  //       try {
  //         // Decode HTML entities
  //         const decodedData = chartDataAttr
  //           .replace(/&quot;/g, '"')
  //           .replace(/&amp;/g, '&');
  //         const chartData = JSON.parse(decodedData);

  //         console.log('[Chart] Parsed chart data:', chartData);

  //         if (!chartData.length) {
  //           console.log('[Chart] Empty chart data');
  //           return;
  //         }

  //         const labels = chartData[0].points.map(p => p.label);
  //         const datasets = chartData.map(layer => ({
  //           label: layer.name,
  //           data: layer.points.map(p => p.value),
  //           backgroundColor: layer.points.map(p =>
  //             chartType === 'bar-bg' ? (p.color || layer.color) + '80' :
  //             (chartType === 'bar' ? (p.color || layer.color) + '80' : (p.color || layer.color) + '40')
  //           ),
  //           borderColor: layer.color,
  //           borderWidth: chartType === 'line' ? 3 : 2,
  //           fill: chartType === 'line' || chartType === 'bar-bg',
  //           tension: chartType === 'line' ? 0.4 : 0,
  //           pointBackgroundColor: layer.color,
  //           pointBorderColor: '#ffffff',
  //           pointBorderWidth: 2
  //         }));

  //         console.log('[Chart] Labels:', labels);
  //         console.log('[Chart] Datasets:', datasets);

  //         // Handle different chart types
  //         let finalChartType = chartType;
  //         if (chartType === 'table' || chartType === 'main-text') {
  //           finalChartType = 'bar'; // Use bar as fallback for table/main-text
  //           console.log('[Chart] Converting', chartType, 'to bar chart');
  //         }

  //         const config = {
  //           type: finalChartType === 'line' ? 'line' : 'bar',
  //           data: { labels, datasets },
  //           options: {
  //             responsive: true,
  //             maintainAspectRatio: false,
  //             plugins: {
  //               title: {
  //                 display: true,
  //                 text: title,
  //                 color: '#ffffff',
  //                 font: { size: 16, weight: 'bold' }
  //               },
  //               legend: {
  //                 display: chartType !== 'table' && chartType !== 'main-text',
  //                 position: 'top',
  //                 labels: {
  //                   color: '#ffffff',
  //                   pointStyle: 'circle',
  //                   usePointStyle: true,
  //                   padding: 20,
  //                   font: { size: 12 }
  //                 }
  //               }
  //             },
  //             scales: {
  //               x: {
  //                 display: chartType !== 'table',
  //                 ticks: { color: '#ffffff' },
  //                 grid: { color: '#4a5568' }
  //               },
  //               y: {
  //                 display: chartType !== 'table',
  //                 ticks: { color: '#ffffff' },
  //                 grid: { color: '#4a5568' }
  //               }
  //             },
  //             elements: {
  //               line: {
  //                 tension: finalChartType === 'line' ? 0.4 : 0
  //               }
  //             }
  //           }
  //         };

  //         // Destroy existing chart if any
  //         if (canvas.chartInstance) {
  //           canvas.chartInstance.destroy();
  //         }

  //         // Create chart
  //         canvas.chartInstance = new Chart(canvas.getContext('2d'), config);
  //         console.log('[Chart] Chart created successfully! Final type:', finalChartType, 'Original type:', chartType);

  //       } catch (error) {
  //         console.error('[Chart] Error creating chart:', error);
  //       }
  //     });
  //   }

  //   // Initialize charts when everything is ready
  //   function initializeCharts() {
  //     if (typeof Chart === 'undefined') {
  //       console.log('[Chart] Chart.js not loaded yet, waiting...');
  //       setTimeout(initializeCharts, 100);
  //       return;
  //     }

  //     console.log('[Chart] Chart.js loaded, initializing charts...');
  //     setTimeout(initCharts, 100);
  //   }

  //   // Start chart initialization
  //   if (document.readyState === 'loading') {
  //     document.addEventListener('DOMContentLoaded', initializeCharts);
  //   } else {
  //     initializeCharts();
  //   }
  //   `
  //     : `
  //   // No chart components detected
  //   console.log('[Chart] No chart components found, skipping Chart.js initialization');
  //   `
  // }

  //   // Universal component rendering system
  //   const componentSystem = {
  //     // Base renderers for common types
  //     baseRenderers: {
  //       // Text elements
  //       text: function(componentData, targetElement) {
  //         if (componentData.value != null) {
  //           targetElement.textContent = componentData.value;
  //         }
  //       },

  //       // Buttons
  //       button: function(componentData, targetElement) {
  //         const label = targetElement.querySelector('.button-label') || targetElement;
  //         if (componentData.value != null) {
  //           label.textContent = componentData.value;
  //         }
  //       },

  //       // Images
  //       image: function(componentData, targetElement) {
  //         if (componentData.value != null) {
  //           targetElement.src = componentData.value;
  //           if (!targetElement.alt) {
  //             targetElement.alt = componentData.componentId;
  //           }
  //         }
  //       },

  //       // Input elements
  //       input: function(componentData, targetElement) {
  //         if (componentData.value != null) {
  //           targetElement.value = componentData.value;
  //         }
  //       },

  //       // Select elements
  //       select: function(componentData, targetElement) {
  //         if (Array.isArray(componentData.values)) {
  //           targetElement.innerHTML = '';
  //           componentData.values.forEach(function(value, index) {
  //             const option = document.createElement('option');
  //             option.value = value;
  //             option.textContent = value;
  //             if (index === 0) option.selected = true;
  //             targetElement.appendChild(option);
  //           });
  //         } else if (componentData.value != null) {
  //           targetElement.value = componentData.value;
  //         }
  //       },

  //       // Links
  //       link: function(componentData, targetElement) {
  //         if (componentData.value != null) {
  //           targetElement.href = componentData.value;
  //         }
  //         if (componentData.text != null) {
  //           targetElement.textContent = componentData.text;
  //         }
  //       }${
  //         hasChartComponents
  //           ? `,

  //       // Chart component renderer
  //       chart: function(componentData, targetElement) {
  //         console.log('[Chart] Chart component detected, will be initialized separately');
  //       }`
  //           : ''
  //       }
  //     },

  //     // Default universal renderer
  //     defaultRenderer: function(componentData, targetElement) {
  //       console.log("[widget] Default render for:", componentData.componentId, componentData);

  //       const tagName = targetElement.tagName.toLowerCase();
  //       const isInputLike = ['input', 'textarea', 'select'].includes(tagName);
  //       const isMedia = ['img', 'video', 'audio'].includes(tagName);
  //       const isLink = tagName === 'a';

  //       if (isInputLike && componentData.value != null) {
  //         targetElement.value = componentData.value;
  //       } else if (isMedia && componentData.value != null) {
  //         targetElement.src = componentData.value;
  //       } else if (isLink && componentData.value != null) {
  //         targetElement.href = componentData.value;
  //       } else if (componentData.value != null) {
  //         targetElement.textContent = componentData.value;
  //       }
  //     },

  //     // Get appropriate renderer for component
  //     getRenderer: function(canvasComp) {
  //       if (this.baseRenderers[canvasComp.type]) {
  //         return this.baseRenderers[canvasComp.type];
  //       }

  //       if (this.baseRenderers[canvasComp.tagName]) {
  //         return this.baseRenderers[canvasComp.tagName];
  //       }

  //       for (let i = 0; i < canvasComp.classes.length; i++) {
  //         const className = canvasComp.classes[i];
  //         if (this.baseRenderers[className]) {
  //           return this.baseRenderers[className];
  //         }
  //       }

  //       return this.defaultRenderer;
  //     },

  //     // Render single value
  //     renderSingleValue: function(canvasComp, value, targetElement) {
  //       ${
  //         hasChartComponents
  //           ? `
  //       // Skip chart components as they are handled separately
  //       if (canvasComp.componentId === 'chart') {
  //         console.log('[Chart] Skipping standard render for chart component');
  //         return;
  //       }`
  //           : ''
  //       }

  //       const renderer = this.getRenderer(canvasComp);
  //       const componentData = {
  //         componentId: canvasComp.componentId,
  //         value: value,
  //         values: [value],
  //         rowIndex: 0
  //       };

  //       renderer(componentData, targetElement);
  //       console.log("[widget] Rendered", canvasComp.componentId, ":", value);
  //     },

  //     // Render multiple values
  //     renderMultipleValues: function(canvasComp, values, targetElement) {
  //       ${
  //         hasChartComponents
  //           ? `
  //       // Skip chart components as they are handled separately
  //       if (canvasComp.componentId === 'chart') {
  //         console.log('[Chart] Skipping standard render for chart component');
  //         return;
  //       }`
  //           : ''
  //       }

  //       console.log("[widget] Multiple values for", canvasComp.componentId, ":", values);

  //       const renderer = this.getRenderer(canvasComp);

  //       if (canvasComp.tagName === 'select') {
  //         const componentData = {
  //           componentId: canvasComp.componentId,
  //           values: values,
  //           value: values[0]
  //         };
  //         renderer(componentData, targetElement);
  //       } else {
  //         this.createDynamicContainer(canvasComp, values, targetElement);
  //       }
  //     },

  //     // Create container with dynamic elements
  //     createDynamicContainer: function(canvasComp, values, originalElement) {
  //       originalElement.style.display = 'none';

  //       let container = document.getElementById('dynamic-' + canvasComp.componentId + '-container');
  //       if (!container) {
  //         container = document.createElement('div');
  //         container.id = 'dynamic-' + canvasComp.componentId + '-container';
  //         container.className = 'dynamic-container ' + canvasComp.componentId + '-container';
  //         container.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; padding: 8px;';
  //         originalElement.parentNode.insertBefore(container, originalElement.nextSibling);
  //       } else {
  //         container.innerHTML = '';
  //       }

  //       values.forEach(function(value, index) {
  //         const element = originalElement.cloneNode(true);
  //         element.id = canvasComp.componentId + '-' + index;
  //         element.style.display = 'block';
  //         element.style.flex = '0 1 auto';
  //         element.style.opacity = '1';
  //         element.style.visibility = 'visible';

  //         const renderer = componentSystem.getRenderer(canvasComp);
  //         const componentData = {
  //           componentId: canvasComp.componentId,
  //           value: value,
  //           rowIndex: index
  //         };

  //         renderer(componentData, element);

  //         // Add event handlers
  //         if (['button', 'a', 'div', 'span'].includes(canvasComp.tagName)) {
  //           element.addEventListener('click', function() {
  //             console.log("[component click]", canvasComp.componentId + '-' + index, "=", value);

  //             WZ.event.emit('widget.data.update', {
  //               targetWidgetId: 'ALL',
  //               data: {
  //                 componentId: canvasComp.componentId,
  //                 value: value,
  //                 rowIndex: index,
  //                 eventType: 'click'
  //               }
  //             });
  //           });
  //         }

  //         if (canvasComp.tagName === 'input') {
  //           element.addEventListener('change', function(e) {
  //             WZ.event.emit('widget.data.update', {
  //               targetWidgetId: 'ALL',
  //               data: {
  //                 componentId: canvasComp.componentId,
  //                 value: e.target.value,
  //                 rowIndex: index,
  //                 eventType: 'change'
  //               }
  //             });
  //           });
  //         }

  //         container.appendChild(element);
  //       });

  //       console.log("[widget] Created", values.length, "dynamic elements for", canvasComp.componentId);
  //     }
  //   };

  //   // Main initialization logic
  //   function initializeWidget() {
  //     console.log("[widget] Initializing widget...");

  //     // Initialize WZ components
  //     WZ.getComponents(function(components) {
  //       console.log("[widget] WZ components:", components);

  //       WZ.getWidgetMappings(function(result) {
  //         const mappings = result.mappings || [];
  //         console.log("[widget] WZ mappings:", mappings);

  //         canvasComponents.forEach(function(canvasComp) {
  //           ${
  //             hasChartComponents
  //               ? `
  //           // Skip chart components as they are already initialized
  //           if (canvasComp.componentId === 'chart') {
  //             console.log('[Chart] Skipping WZ initialization for chart component');
  //             return;
  //           }`
  //               : ''
  //           }
  //           processCanvasComponent(canvasComp, components, mappings);
  //         });
  //       });
  //     });
  //   }

  //   // Process single canvas component
  //   function processCanvasComponent(canvasComp, wzComponents, mappings) {
  //     console.log("[widget] Processing component:", canvasComp.componentId);

  //     const wzComponent = findWZComponent(canvasComp, wzComponents);
  //     if (!wzComponent) {
  //       console.warn("[widget] WZ component not found for:", canvasComp.componentId);
  //       return;
  //     }

  //     const mapping = findMapping(wzComponent, mappings);
  //     if (!mapping) {
  //       console.warn("[widget] Mapping not found for:", canvasComp.componentId);
  //       return;
  //     }

  //     console.log("[widget] Found mapping for", canvasComp.componentId, ":", mapping);

  //     loadComponentData(canvasComp, wzComponent, mapping);
  //   }

  //   // Find WZ component
  //   function findWZComponent(canvasComp, wzComponents) {
  //     return wzComponents.find(function(wzComp) {
  //       return wzComp.name === canvasComp.componentId ||
  //              wzComp.id === canvasComp.componentId ||
  //              wzComp.selector === canvasComp.selector;
  //     });
  //   }

  //   // Find mapping
  //   function findMapping(wzComponent, mappings) {
  //     return mappings.find(function(m) {
  //       return m.componentId === wzComponent.id ||
  //              m.widgetTemplateMappingId === wzComponent.id;
  //     });
  //   }

  //   // Load component data
  //   function loadComponentData(canvasComp, wzComponent, mapping) {
  //     WZ.getMappingData(wzComponent.name, function(response) {
  //       console.log("[widget] === DATA FOR", canvasComp.componentId, "===");
  //       console.log(JSON.stringify(response, null, 2));

  //       const values = extractValues(response);
  //       console.log("[widget] Extracted values for", canvasComp.componentId, ":", values);

  //       if (values.length === 0) {
  //         console.warn("[widget] No data for:", canvasComp.componentId);
  //         return;
  //       }

  //       const targetElement = document.querySelector(canvasComp.selector);
  //       if (!targetElement) {
  //         console.error("[widget] Element not found:", canvasComp.selector);
  //         return;
  //       }

  //       if (values.length === 1) {
  //         componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
  //       } else {
  //         componentSystem.renderMultipleValues(canvasComp, values, targetElement);
  //       }
  //     });
  //   }

  //   // Extract values from WZ response
  //   function extractValues(response) {
  //     let values = [];
  //     if (Array.isArray(response) && response[0] && response[0].content) {
  //       values = response[0].content.map(function(row) {
  //         return Array.isArray(row) ? row[0] : row;
  //       }).filter(function(value) {
  //         return value != null;
  //       });
  //     }
  //     return values;
  //   }

  //   // Filter event handling
  //   WZ.addEventListener("*", function(event) {
  //     try {
  //       const eventData = JSON.parse(event.data);
  //       console.log("[widget] WZ event received:", eventData);

  //       if (eventData.type === "FILTER_MAPPING_DATA") {
  //         handleFilterEvent(eventData);
  //       }
  //     } catch (error) {
  //       console.error("[widget] Error processing WZ event:", error);
  //     }
  //   });

  //   function handleFilterEvent(eventData) {
  //     const compName = eventData.componentName;

  //     WZ.getMappingDataByFilter(compName, {filters: eventData.filters}, function(data) {
  //       console.log("[widget] Filtered data for", compName, ":", data);

  //       const canvasComp = canvasComponents.find(function(comp) {
  //         return comp.componentId === compName;
  //       });
  //       if (!canvasComp) return;

  //       const targetElement = document.querySelector(canvasComp.selector);
  //       if (!targetElement) return;

  //       const values = extractValues(data);

  //       if (values.length === 1) {
  //         componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
  //       } else {
  //         componentSystem.renderMultipleValues(canvasComp, values, targetElement);
  //       }
  //     });
  //   }

  //   // Universal API
  //   window.widgetAPI = {
  //     updateComponent: function(componentId, value) {
  //       const canvasComp = canvasComponents.find(function(comp) {
  //         return comp.componentId === componentId;
  //       });
  //       if (!canvasComp) {
  //         console.warn("[widget] Component not found:", componentId);
  //         return;
  //       }

  //       const targetElement = document.querySelector(canvasComp.selector);
  //       if (!targetElement) {
  //         console.error("[widget] Element not found:", canvasComp.selector);
  //         return;
  //       }

  //       componentSystem.renderSingleValue(canvasComp, value, targetElement);
  //     },

  //     updateComponents: function(updates) {
  //       updates.forEach(function(update) {
  //         this.updateComponent(update.componentId, update.value);
  //       }.bind(this));
  //     },

  //     getComponents: function() {
  //       return canvasComponents;
  //     },

  //     getComponent: function(componentId) {
  //       return canvasComponents.find(function(comp) {
  //         return comp.componentId === componentId;
  //       });
  //     },

  //     reloadData: function() {
  //       initializeWidget();
  //     },

  //     addRenderer: function(componentType, renderFunction) {
  //       componentSystem.baseRenderers[componentType] = renderFunction;
  //       console.log("[widget] Custom renderer added for:", componentType);
  //     }${
  //       hasChartComponents
  //         ? `,

  //     // Chart-specific API methods
  //     refreshCharts: function() {
  //       initCharts();
  //     }`
  //         : ''
  //     }
  //   };

  //   // Start initialization
  //   initializeWidget();
  //   console.log("[widget] Universal component system initialized");
  // })();`;

  //       // Генерируем HTML с учетом chart компонентов

  //       // const normalizeHTMLWithCharts = (html: string): string => {
  //       //   if (html.includes('<!DOCTYPE') && html.includes('<head>')) {
  //       //     return html;
  //       //   }

  //       //   let bodyContent = html;
  //       //   if (html.includes('<body>')) {
  //       //     const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
  //       //     if (bodyMatch) {
  //       //       bodyContent = bodyMatch[1];
  //       //     }
  //       //   }

  //       //   const chartScript = hasChartComponents
  //       //     ? `
  //       //   <script>
  //       //   // Simple Chart Initialization
  //       //   document.addEventListener('DOMContentLoaded', function() {
  //       //       console.log('Initializing charts...');

  //       //       const chartContainers = document.querySelectorAll('[data-component-id="chart"]');
  //       //       console.log('Found chart containers:', chartContainers.length);

  //       //       chartContainers.forEach(container => {
  //       //           console.log('Processing chart container:', container);

  //       //           const canvas = container.querySelector('canvas');
  //       //           if (!canvas) {
  //       //               console.log('Canvas not found');
  //       //               return;
  //       //           }

  //       //           const chartDataAttr = container.getAttribute('data-chart-data');
  //       //           console.log('Chart data attribute:', chartDataAttr);

  //       //           if (!chartDataAttr) {
  //       //               console.log('No chart data found');
  //       //               return;
  //       //           }

  //       //           try {
  //       //               // Decode HTML entities
  //       //               const decodedData = chartDataAttr
  //       //                   .replace(/&quot;/g, '"')
  //       //                   .replace(/&amp;/g, '&');
  //       //               console.log('Decoded data:', decodedData);

  //       //               const chartData = JSON.parse(decodedData);
  //       //               console.log('Parsed chart data:', chartData);

  //       //               if (!chartData.length) {
  //       //                   console.log('Empty chart data');
  //       //                   return;
  //       //               }

  //       //               const labels = chartData[0].points.map(p => p.label);
  //       //               const datasets = chartData.map(layer => ({
  //       //                   label: layer.name,
  //       //                   data: layer.points.map(p => p.value),
  //       //                   backgroundColor: layer.color + '80',
  //       //                   borderColor: layer.color,
  //       //                   borderWidth: 2,
  //       //                   fill: false
  //       //               }));

  //       //               console.log('Labels:', labels);
  //       //               console.log('Datasets:', datasets);

  //       //               const config = {
  //       //                   type: 'line',
  //       //                   data: {
  //       //                       labels: labels,
  //       //                       datasets: datasets
  //       //                   },
  //       //                   options: {
  //       //                       responsive: true,
  //       //                       maintainAspectRatio: false,
  //       //                       plugins: {
  //       //                           title: {
  //       //                               display: true,
  //       //                               text: 'My Chart',
  //       //                               color: '#ffffff'
  //       //                           },
  //       //                           legend: {
  //       //                               labels: {
  //       //                                   color: '#ffffff'
  //       //                               }
  //       //                           }
  //       //                       },
  //       //                       scales: {
  //       //                           x: {
  //       //                               ticks: { color: '#ffffff' },
  //       //                               grid: { color: '#4a5568' }
  //       //                           },
  //       //                           y: {
  //       //                               ticks: { color: '#ffffff' },
  //       //                               grid: { color: '#4a5568' }
  //       //                           }
  //       //                       }
  //       //                   }
  //       //               };

  //       //               // Create chart
  //       //               new Chart(canvas.getContext('2d'), config);
  //       //               console.log('Chart created successfully!');

  //       //           } catch (error) {
  //       //               console.error('Error creating chart:', error);
  //       //           }
  //       //       });
  //       //   });
  //       //   </script>
  //       //   `
  //       //     : '';

  //       //   return `<!DOCTYPE html>
  //       // <html lang="en">
  //       // <head>
  //       //   <meta charset="UTF-8">
  //       //   <meta name="viewport" content="width=device-width, initial-scale=1.0">
  //       //   <title>${name}</title>
  //       //   <link rel="stylesheet" href="index.css">
  //       // </head>
  //       //   <body>
  //       //     ${bodyContent}
  //       //   </body>
  //       //   <script src="wz.js"></script>
  //       //   <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
  //       //   ${chartScript}
  //       //   <script src="index.js"></script>
  //       // </html>`;
  //       // };

  //       const normalizeHTMLWithCharts = (html: string): string => {
  //         if (html.includes('<!DOCTYPE') && html.includes('<head>')) {
  //           return html;
  //         }

  //         let bodyContent = html;
  //         if (html.includes('<body>')) {
  //           const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
  //           if (bodyMatch) {
  //             bodyContent = bodyMatch[1];
  //           }
  //         }

  //         // Минимальный и безопасный chart script
  //         const chartScript = hasChartComponents
  //           ? `<script>
  // (function() {
  //   document.addEventListener('DOMContentLoaded', function() {
  //     const chartContainers = document.querySelectorAll('[data-component-id="chart"]');

  //     chartContainers.forEach(container => {
  //       const canvas = container.querySelector('canvas');
  //       if (!canvas) return;

  //       const chartType = container.getAttribute('data-chart-type') || 'line';
  //       const title = container.getAttribute('data-title') || 'My Chart';
  //       const chartDataAttr = container.getAttribute('data-chart-data');

  //       if (!chartDataAttr) return;

  //       try {
  //         // Safe HTML entity decoding
  //         const decodedData = chartDataAttr.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  //         const chartData = JSON.parse(decodedData);

  //         if (!chartData.length) return;

  //         const labels = chartData[0].points.map(p => p.label);
  //         const datasets = chartData.map(layer => {
  //           const base = { label: layer.name, data: layer.points.map(p => p.value) };

  //           if (chartType === 'line') {
  //             return {
  //               ...base,
  //               backgroundColor: layer.color + '40',
  //               borderColor: layer.color,
  //               borderWidth: 3,
  //               fill: true,
  //               tension: 0.4
  //             };
  //           } else {
  //             return {
  //               ...base,
  //               backgroundColor: layer.points.map(p => (p.color || layer.color) + '80'),
  //               borderColor: layer.color,
  //               borderWidth: chartType === 'bar' ? 1 : 0
  //             };
  //           }
  //         });

  //         const finalType = chartType === 'line' ? 'line' : 'bar';
  //         const showLegend = chartType !== 'table' && chartType !== 'main-text';
  //         const showAxes = chartType !== 'table' && chartType !== 'main-text';

  //         new Chart(canvas.getContext('2d'), {
  //           type: finalType,
  //           data: { labels, datasets },
  //           options: {
  //             responsive: true,
  //             maintainAspectRatio: false,
  //             plugins: {
  //               title: { display: true, text: title, color: '#ffffff' },
  //               legend: { display: showLegend, labels: { color: '#ffffff' } }
  //             },
  //             scales: {
  //               x: { display: showAxes, ticks: { color: '#ffffff' }, grid: { color: '#4a5568' } },
  //               y: { display: showAxes, ticks: { color: '#ffffff' }, grid: { color: '#4a5568' } }
  //             }
  //           }
  //         });
  //       } catch (error) {
  //         console.error('Chart error:', error);
  //       }
  //     });
  //   });
  // })();
  // </script>`
  //           : '';

  //         return `<!DOCTYPE html>
  // <html lang="en">
  // <head>
  //   <meta charset="UTF-8">
  //   <meta name="viewport" content="width=device-width, initial-scale=1.0">
  //   <title>${name}</title>
  //   <link rel="stylesheet" href="index.css">
  // </head>
  // <body>
  // ${bodyContent}
  // </body>
  // <script src="wz.js"></script>
  // <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
  // ${chartScript}
  // <script src="index.js"></script>
  // </html>`;
  //       };

  //       const finalHtml = normalizeHTMLWithCharts(html);
  //       console.log('🔄 Normalized HTML length:', finalHtml.length);

  //       console.log('✅ Generated clean code successfully:', {
  //         htmlLength: finalHtml.length,
  //         cssLength: fullCss.length,
  //         jsLength: js.length,
  //         canvasComponentsCount: canvasComponents.length,
  //         hasChartComponents: hasChartComponents
  //       });

  //       return { html: finalHtml, css: fullCss, js };
  //     } catch (error) {
  //       console.error('❌ Error getting editor code:', error);
  //       return { html: '', css: '', js: '' };
  //     }
  //   }, []);

  const getEditorCode = useCallback(() => {
    const editor = (window as any).editor;
    if (!editor) {
      console.warn('❌ Editor not found in window');
      return { html: '', css: '', js: '' };
    }

    try {
      const html = editor.getHtml();

      if (editor.runCommand) {
        editor.runCommand('save-chart-attributes');
      }

      console.log('🔄 Raw HTML from editor:', html?.substring(0, 200) + '...');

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

      const canvasComponents: Array<{
        id: string;
        type: string;
        tagName: string;
        selector: string;
        componentId: string;
        traits: string[];
        attributes: Record<string, any>;
        classes: string[];
        innerHTML?: string;
      }> = [];

      const collectCanvasComponents = (comp: Component) => {
        const id = comp.getId();
        const type = comp.get('type') || 'component';
        const tagName = comp.get('tagName') || 'div';
        const selector = comp.get('selector') || `#${id}`;
        const componentId = comp.getAttributes()['data-component-id'] || '';
        const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
        const attributes = comp.getAttributes() || {};
        const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
        const innerHTML = comp.getInnerHTML();

        if (componentId) {
          canvasComponents.push({
            id,
            type: type.toLowerCase(),
            tagName: tagName.toLowerCase(),
            selector,
            componentId,
            traits,
            attributes,
            classes,
            innerHTML
          });
        }

        comp.get('components')?.forEach((child: Component) => {
          collectCanvasComponents(child);
        });
      };

      editor.getComponents().forEach((comp: Component) => {
        collectCanvasComponents(comp);
      });

      console.log('🎯 Canvas components found:', canvasComponents);

      // Проверяем наличие всех типов chart компонентов
      const hasChartComponents = canvasComponents.some(
        (comp) => comp.componentId === 'chart'
      );

      const hasBarChartComponents = canvasComponents.some(
        (comp) => comp.componentId === 'bar-chart'
      );

      const hasPieChartComponents = canvasComponents.some(
        (comp) => comp.componentId === 'pie-chart-json'
      );

      const hasAnyChartComponents =
        hasChartComponents || hasBarChartComponents || hasPieChartComponents;

      const js = `// Universal Widget JS - Dynamic Components from Canvas
(function() {
  console.log("[widget] Starting universal widget for canvas components");
  
  if (!window.WZ) {
    console.error("WZ.js not loaded!");
    return;
  }

  // Canvas components configuration
  const canvasComponents = ${JSON.stringify(canvasComponents, null, 2)};
  
  console.log("[widget] Canvas components:", canvasComponents);
${
  hasAnyChartComponents
    ? `
  // Chart.js initialization for all chart components
  function initCharts() {
    console.log('[Chart] Initializing all charts...');
    
    // Initialize regular charts
    ${hasChartComponents ? `initChartComponents('chart');` : ''}
    
    // Initialize bar charts
    ${hasBarChartComponents ? `initChartComponents('bar-chart');` : ''}
    
    // Initialize pie charts
    ${hasPieChartComponents ? `initChartComponents('pie-chart-json');` : ''}
  }

  // Generic chart initialization function
  function initChartComponents(componentId) {
    const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');
    console.log(\`[Chart] Found \${chartContainers.length} \${componentId} containers\`);
    
    chartContainers.forEach(container => {
      const canvas = container.querySelector('canvas');
      if (!canvas) {
        console.warn('[Chart] Canvas not found in container');
        return;
      }

      // Get chart data from attributes
      const chartType = container.getAttribute('data-chart-type') || getDefaultChartType(componentId);
      const title = container.getAttribute('data-title') || getDefaultTitle(componentId);
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      console.log('[Chart] ' + componentId + ' type:', chartType, 'Title:', title);
      
      if (!chartDataAttr) {
        console.warn('[Chart] No chart data found');
        return;
      }

      try {
        // Decode HTML entities
        const decodedData = chartDataAttr
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, '&');
        const chartData = JSON.parse(decodedData);
        
        console.log('[Chart] Parsed chart data:', chartData);
        
        if (!chartData.length) {
          console.log('[Chart] Empty chart data');
          return;
        }

        // Render appropriate chart type
        renderChart(canvas, chartData, chartType, title, componentId);
        
      } catch (error) {
        console.error('[Chart] Error creating ' + componentId + ':', error);
      }
    });
  }

  function getDefaultChartType(componentId) {
    const types = {
      'chart': 'line',
      'bar-chart': 'bar',
      'pie-chart-json': 'pie'
    };
    return types[componentId] || 'line';
  }

  function getDefaultTitle(componentId) {
    const titles = {
      'chart': 'My Chart',
      'bar-chart': 'My Bar Chart',
      'pie-chart-json': 'My Pie Chart'
    };
    return titles[componentId] || 'My Chart';
  }

  // Main chart rendering function
  function renderChart(canvas, chartData, chartType, title, componentId) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Canvas context not available');
      return;
    }

    // Destroy existing chart if any
    if (canvas.chartInstance) {
      canvas.chartInstance.destroy();
    }

    const validLayers = chartData.filter(layer =>
      layer.points && Array.isArray(layer.points) && layer.points.length > 0
    );

    if (validLayers.length === 0) {
      console.warn('No valid data for chart');
      // Draw placeholder
      ctx.fillStyle = '#4a5568';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
      return;
    }

    let config;
    
    if (componentId === 'pie-chart-json') {
      // Pie/Doughnut chart
      const layer = validLayers[0];
      config = {
        type: chartType,
        data: {
          labels: layer.points.map(p => p.label),
          datasets: [{
            data: layer.points.map(p => p.value),
            backgroundColor: layer.points.map(p => p.color || layer.color),
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverOffset: 8
          }]
        },
        options: getPieChartOptions(title)
      };
    } else if (componentId === 'bar-chart') {
      // Bar chart
      const labels = validLayers[0].points.map(p => p.label);
      const datasets = validLayers.map(layer => ({
        label: layer.name,
        data: layer.points.map(p => p.value),
        backgroundColor: layer.points.map(p => layer.color + '80'),
        borderColor: layer.color,
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      }));
      
      config = {
        type: 'bar',
        data: { labels, datasets },
        options: getBarChartOptions(title, chartType)
      };
    } else {
      // Line/Bar chart
      const labels = validLayers[0].points.map(p => p.label);
      const datasets = validLayers.map(layer => ({
        label: layer.name,
        data: layer.points.map(p => p.value),
        backgroundColor: layer.points.map(p => 
          chartType === 'bar-bg' ? (p.color || layer.color) + '80' :
          (chartType === 'bar' ? (p.color || layer.color) + '80' : (p.color || layer.color) + '40')
        ),
        borderColor: layer.color,
        borderWidth: chartType === 'line' ? 3 : 2,
        fill: chartType === 'line' || chartType === 'bar-bg',
        tension: chartType === 'line' ? 0.4 : 0,
        pointBackgroundColor: layer.color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2
      }));

      let finalChartType = chartType;
      if (chartType === 'table' || chartType === 'main-text') {
        finalChartType = 'bar';
      }

      config = {
        type: finalChartType === 'line' ? 'line' : 'bar',
        data: { labels, datasets },
        options: getLineChartOptions(title, chartType, finalChartType)
      };
    }

    try {
      canvas.chartInstance = new Chart(ctx, config);
      console.log('[Chart] Chart created successfully! Type:', chartType, 'Component:', componentId);
    } catch (error) {
      console.error('Error creating chart:', error);
    }
  }

  // Chart options configurations
  function getLineChartOptions(title, originalType, finalType) {
    const showLegend = originalType !== 'table' && originalType !== 'main-text';
    const showAxes = originalType !== 'table' && originalType !== 'main-text';
    
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: showLegend,
          position: 'top',
          labels: {
            color: '#ffffff',
            pointStyle: 'circle',
            usePointStyle: true,
            padding: 20,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: showAxes,
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        },
        y: {
          display: showAxes,
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        }
      },
      elements: {
        line: {
          tension: finalType === 'line' ? 0.4 : 0
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      },
      animations: {
        tension: {
          duration: 1000,
          easing: 'linear'
        }
      }
    };
  }

  function getBarChartOptions(title, chartType) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: chartType === 'horizontal' ? 'y' : 'x',
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#ffffff',
            pointStyle: 'circle',
            usePointStyle: true,
            padding: 20,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: chartType !== 'horizontal',
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        },
        y: {
          display: chartType === 'horizontal',
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' },
          beginAtZero: true
        }
      },
      elements: {
        bar: {
          borderRadius: 4
        }
      }
    };
  }

  function getPieChartOptions(title) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#ffffff',
            padding: 20,
            font: { size: 12 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = Math.round((value / total) * 100);
              return \`\${label}: \${value} (\${percentage}%)\`;
            }
          }
        }
      }
    };
  }

  // Initialize charts when everything is ready
  function initializeCharts() {
    if (typeof Chart === 'undefined') {
      console.log('[Chart] Chart.js not loaded yet, waiting...');
      setTimeout(initializeCharts, 100);
      return;
    }
    
    console.log('[Chart] Chart.js loaded, initializing all charts...');
    setTimeout(initCharts, 100);
  }

  // Start chart initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCharts);
  } else {
    initializeCharts();
  }
  `
    : `
  // No chart components detected
  console.log('[Chart] No chart components found, skipping Chart.js initialization');
  `
}

  // Universal component rendering system
  const componentSystem = {
    // Base renderers for common types
    baseRenderers: {
      // Text elements
      text: function(componentData, targetElement) {
        if (componentData.value != null) {
          targetElement.textContent = componentData.value;
        }
      },
      
      // Buttons
      button: function(componentData, targetElement) {
        const label = targetElement.querySelector('.button-label') || targetElement;
        if (componentData.value != null) {
          label.textContent = componentData.value;
        }
      },
      
      // Images
      image: function(componentData, targetElement) {
        if (componentData.value != null) {
          targetElement.src = componentData.value;
          if (!targetElement.alt) {
            targetElement.alt = componentData.componentId;
          }
        }
      },
      
      // Input elements
      input: function(componentData, targetElement) {
        if (componentData.value != null) {
          targetElement.value = componentData.value;
        }
      },
      
      // Select elements
      select: function(componentData, targetElement) {
        if (Array.isArray(componentData.values)) {
          targetElement.innerHTML = '';
          componentData.values.forEach(function(value, index) {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = value;
            if (index === 0) option.selected = true;
            targetElement.appendChild(option);
          });
        } else if (componentData.value != null) {
          targetElement.value = componentData.value;
        }
      },
      
      // Links
      link: function(componentData, targetElement) {
        if (componentData.value != null) {
          targetElement.href = componentData.value;
        }
        if (componentData.text != null) {
          targetElement.textContent = componentData.text;
        }
      }${
        hasAnyChartComponents
          ? `,

      // Chart component renderers
      chart: function(componentData, targetElement) {
        console.log('[Chart] Chart component detected, will be initialized separately');
      },
      'bar-chart': function(componentData, targetElement) {
        console.log('[Chart] Bar Chart component detected, will be initialized separately');
      },
      'pie-chart-json': function(componentData, targetElement) {
        console.log('[Chart] Pie Chart component detected, will be initialized separately');
      }`
          : ''
      }
    },

    // Default universal renderer
    defaultRenderer: function(componentData, targetElement) {
      console.log("[widget] Default render for:", componentData.componentId, componentData);
      
      const tagName = targetElement.tagName.toLowerCase();
      const isInputLike = ['input', 'textarea', 'select'].includes(tagName);
      const isMedia = ['img', 'video', 'audio'].includes(tagName);
      const isLink = tagName === 'a';
      
      if (isInputLike && componentData.value != null) {
        targetElement.value = componentData.value;
      } else if (isMedia && componentData.value != null) {
        targetElement.src = componentData.value;
      } else if (isLink && componentData.value != null) {
        targetElement.href = componentData.value;
      } else if (componentData.value != null) {
        targetElement.textContent = componentData.value;
      }
    },

    // Get appropriate renderer for component
    getRenderer: function(canvasComp) {
      if (this.baseRenderers[canvasComp.type]) {
        return this.baseRenderers[canvasComp.type];
      }
      
      if (this.baseRenderers[canvasComp.tagName]) {
        return this.baseRenderers[canvasComp.tagName];
      }
      
      for (let i = 0; i < canvasComp.classes.length; i++) {
        const className = canvasComp.classes[i];
        if (this.baseRenderers[className]) {
          return this.baseRenderers[className];
        }
      }
      
      return this.defaultRenderer;
    },

    // Render single value
    renderSingleValue: function(canvasComp, value, targetElement) {
      ${
        hasAnyChartComponents
          ? `
      // Skip chart components as they are handled separately
      if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
        console.log('[Chart] Skipping standard render for chart component:', canvasComp.componentId);
        return;
      }`
          : ''
      }

      const renderer = this.getRenderer(canvasComp);
      const componentData = {
        componentId: canvasComp.componentId,
        value: value,
        values: [value],
        rowIndex: 0
      };
      
      renderer(componentData, targetElement);
      console.log("[widget] Rendered", canvasComp.componentId, ":", value);
    },

    // Render multiple values
    renderMultipleValues: function(canvasComp, values, targetElement) {
      ${
        hasAnyChartComponents
          ? `
      // Skip chart components as they are handled separately
      if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
        console.log('[Chart] Skipping standard render for chart component:', canvasComp.componentId);
        return;
      }`
          : ''
      }

      console.log("[widget] Multiple values for", canvasComp.componentId, ":", values);
      
      const renderer = this.getRenderer(canvasComp);
      
      if (canvasComp.tagName === 'select') {
        const componentData = {
          componentId: canvasComp.componentId,
          values: values,
          value: values[0]
        };
        renderer(componentData, targetElement);
      } else {
        this.createDynamicContainer(canvasComp, values, targetElement);
      }
    },

    // Create container with dynamic elements
    createDynamicContainer: function(canvasComp, values, originalElement) {
      originalElement.style.display = 'none';
      
      let container = document.getElementById('dynamic-' + canvasComp.componentId + '-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'dynamic-' + canvasComp.componentId + '-container';
        container.className = 'dynamic-container ' + canvasComp.componentId + '-container';
        container.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; padding: 8px;';
        originalElement.parentNode.insertBefore(container, originalElement.nextSibling);
      } else {
        container.innerHTML = '';
      }

      values.forEach(function(value, index) {
        const element = originalElement.cloneNode(true);
        element.id = canvasComp.componentId + '-' + index;
        element.style.display = 'block';
        element.style.flex = '0 1 auto';
        element.style.opacity = '1';
        element.style.visibility = 'visible';
        
        const renderer = componentSystem.getRenderer(canvasComp);
        const componentData = {
          componentId: canvasComp.componentId,
          value: value,
          rowIndex: index
        };
        
        renderer(componentData, element);
        
        // Add event handlers
        if (['button', 'a', 'div', 'span'].includes(canvasComp.tagName)) {
          element.addEventListener('click', function() {
            console.log("[component click]", canvasComp.componentId + '-' + index, "=", value);
            
            WZ.event.emit('widget.data.update', {
              targetWidgetId: 'ALL',
              data: {
                componentId: canvasComp.componentId,
                value: value,
                rowIndex: index,
                eventType: 'click'
              }
            });
          });
        }

        if (canvasComp.tagName === 'input') {
          element.addEventListener('change', function(e) {
            WZ.event.emit('widget.data.update', {
              targetWidgetId: 'ALL',
              data: {
                componentId: canvasComp.componentId,
                value: e.target.value,
                rowIndex: index,
                eventType: 'change'
              }
            });
          });
        }
        
        container.appendChild(element);
      });

      console.log("[widget] Created", values.length, "dynamic elements for", canvasComp.componentId);
    }
  };

  // Main initialization logic
  function initializeWidget() {
    console.log("[widget] Initializing widget...");

    // Initialize WZ components
    WZ.getComponents(function(components) {
      console.log("[widget] WZ components:", components);
      
      WZ.getWidgetMappings(function(result) {
        const mappings = result.mappings || [];
        console.log("[widget] WZ mappings:", mappings);

        canvasComponents.forEach(function(canvasComp) {
          ${
            hasAnyChartComponents
              ? `
          // Skip chart components as they are already initialized
          if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
            console.log('[Chart] Skipping WZ initialization for chart component:', canvasComp.componentId);
            return;
          }`
              : ''
          }
          processCanvasComponent(canvasComp, components, mappings);
        });
      });
    });
  }

  // Process single canvas component
  function processCanvasComponent(canvasComp, wzComponents, mappings) {
    console.log("[widget] Processing component:", canvasComp.componentId);
    
    const wzComponent = findWZComponent(canvasComp, wzComponents);
    if (!wzComponent) {
      console.warn("[widget] WZ component not found for:", canvasComp.componentId);
      return;
    }

    const mapping = findMapping(wzComponent, mappings);
    if (!mapping) {
      console.warn("[widget] Mapping not found for:", canvasComp.componentId);
      return;
    }

    console.log("[widget] Found mapping for", canvasComp.componentId, ":", mapping);

    loadComponentData(canvasComp, wzComponent, mapping);
  }

  // Find WZ component
  function findWZComponent(canvasComp, wzComponents) {
    return wzComponents.find(function(wzComp) {
      return wzComp.name === canvasComp.componentId || 
             wzComp.id === canvasComp.componentId ||
             wzComp.selector === canvasComp.selector;
    });
  }

  // Find mapping
  function findMapping(wzComponent, mappings) {
    return mappings.find(function(m) {
      return m.componentId === wzComponent.id ||
             m.widgetTemplateMappingId === wzComponent.id;
    });
  }

  // Load component data
  function loadComponentData(canvasComp, wzComponent, mapping) {
    WZ.getMappingData(wzComponent.name, function(response) {
      console.log("[widget] === DATA FOR", canvasComp.componentId, "===");
      console.log(JSON.stringify(response, null, 2));

      const values = extractValues(response);
      console.log("[widget] Extracted values for", canvasComp.componentId, ":", values);

      if (values.length === 0) {
        console.warn("[widget] No data for:", canvasComp.componentId);
        return;
      }

      const targetElement = document.querySelector(canvasComp.selector);
      if (!targetElement) {
        console.error("[widget] Element not found:", canvasComp.selector);
        return;
      }

      if (values.length === 1) {
        componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
      } else {
        componentSystem.renderMultipleValues(canvasComp, values, targetElement);
      }
    });
  }

  // Extract values from WZ response
  function extractValues(response) {
    let values = [];
    if (Array.isArray(response) && response[0] && response[0].content) {
      values = response[0].content.map(function(row) {
        return Array.isArray(row) ? row[0] : row;
      }).filter(function(value) {
        return value != null;
      });
    }
    return values;
  }

  // Filter event handling
  WZ.addEventListener("*", function(event) {
    try {
      const eventData = JSON.parse(event.data);
      console.log("[widget] WZ event received:", eventData);
      
      if (eventData.type === "FILTER_MAPPING_DATA") {
        handleFilterEvent(eventData);
      }
    } catch (error) {
      console.error("[widget] Error processing WZ event:", error);
    }
  });

  function handleFilterEvent(eventData) {
    const compName = eventData.componentName;
    
    WZ.getMappingDataByFilter(compName, {filters: eventData.filters}, function(data) {
      console.log("[widget] Filtered data for", compName, ":", data);
      
      const canvasComp = canvasComponents.find(function(comp) {
        return comp.componentId === compName;
      });
      if (!canvasComp) return;

      const targetElement = document.querySelector(canvasComp.selector);
      if (!targetElement) return;

      const values = extractValues(data);

      if (values.length === 1) {
        componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
      } else {
        componentSystem.renderMultipleValues(canvasComp, values, targetElement);
      }
    });
  }

  // Universal API
  window.widgetAPI = {
    updateComponent: function(componentId, value) {
      const canvasComp = canvasComponents.find(function(comp) {
        return comp.componentId === componentId;
      });
      if (!canvasComp) {
        console.warn("[widget] Component not found:", componentId);
        return;
      }

      const targetElement = document.querySelector(canvasComp.selector);
      if (!targetElement) {
        console.error("[widget] Element not found:", canvasComp.selector);
        return;
      }

      componentSystem.renderSingleValue(canvasComp, value, targetElement);
    },

    updateComponents: function(updates) {
      updates.forEach(function(update) {
        this.updateComponent(update.componentId, update.value);
      }.bind(this));
    },

    getComponents: function() {
      return canvasComponents;
    },

    getComponent: function(componentId) {
      return canvasComponents.find(function(comp) {
        return comp.componentId === componentId;
      });
    },

    reloadData: function() {
      initializeWidget();
    },

    addRenderer: function(componentType, renderFunction) {
      componentSystem.baseRenderers[componentType] = renderFunction;
      console.log("[widget] Custom renderer added for:", componentType);
    }${
      hasAnyChartComponents
        ? `,

    // Chart-specific API methods
    refreshCharts: function() {
      if (typeof initCharts !== 'undefined') {
        initCharts();
      }
    }`
        : ''
    }
  };

  // Start initialization
  initializeWidget();
  console.log("[widget] Universal component system initialized");
})();`;

      // Генерируем HTML с учетом chart компонентов
      const normalizeHTMLWithCharts = (html: string): string => {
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

        // Минимальный и безопасный chart script
        const chartScript = hasAnyChartComponents
          ? `<script>
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const chartContainers = document.querySelectorAll('[data-component-id="chart"], [data-component-id="bar-chart"], [data-component-id="pie-chart-json"]');
    
    chartContainers.forEach(container => {
      const canvas = container.querySelector('canvas');
      if (!canvas) return;
      
      const chartType = container.getAttribute('data-chart-type') || 'line';
      const title = container.getAttribute('data-title') || 'My Chart';
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      if (!chartDataAttr) return;
      
      try {
        // Safe HTML entity decoding
        const decodedData = chartDataAttr.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        const chartData = JSON.parse(decodedData);
        
        if (!chartData.length) return;
        
        const labels = chartData[0].points.map(p => p.label);
        
        if (container.getAttribute('data-component-id') === 'pie-chart-json') {
          // Pie chart
          const layer = chartData[0];
          new Chart(canvas.getContext('2d'), {
            type: chartType,
            data: {
              labels: labels,
              datasets: [{
                data: layer.points.map(p => p.value),
                backgroundColor: layer.points.map(p => p.color || layer.color),
                borderColor: '#ffffff',
                borderWidth: 2
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                title: { display: true, text: title, color: '#ffffff' },
                legend: { display: true, labels: { color: '#ffffff' } }
              }
            }
          });
        } else if (container.getAttribute('data-component-id') === 'bar-chart') {
          // Bar chart
          const datasets = chartData.map(layer => ({
            label: layer.name,
            data: layer.points.map(p => p.value),
            backgroundColor: layer.color + '80',
            borderColor: layer.color,
            borderWidth: 1
          }));
          
          new Chart(canvas.getContext('2d'), {
            type: 'bar',
            data: { labels, datasets },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: chartType === 'horizontal' ? 'y' : 'x',
              plugins: {
                title: { display: true, text: title, color: '#ffffff' },
                legend: { display: true, labels: { color: '#ffffff' } }
              }
            }
          });
        } else {
          // Line chart
          const datasets = chartData.map(layer => ({
            label: layer.name,
            data: layer.points.map(p => p.value),
            backgroundColor: layer.color + '40',
            borderColor: layer.color,
            borderWidth: 3,
            fill: true,
            tension: 0.4
          }));
          
          new Chart(canvas.getContext('2d'), {
            type: 'line',
            data: { labels, datasets },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                title: { display: true, text: title, color: '#ffffff' },
                legend: { display: true, labels: { color: '#ffffff' } }
              }
            }
          });
        }
      } catch (error) {
        console.error('Chart error:', error);
      }
    });
  });
})();
</script>`
          : '';

        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
${bodyContent}
</body>
<script src="wz.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
${chartScript}
<script src="index.js"></script>
</html>`;
      };

      const finalHtml = normalizeHTMLWithCharts(html);
      console.log('🔄 Normalized HTML length:', finalHtml.length);

      console.log('✅ Generated clean code successfully:', {
        htmlLength: finalHtml.length,
        cssLength: fullCss.length,
        jsLength: js.length,
        canvasComponentsCount: canvasComponents.length,
        hasChartComponents: hasChartComponents,
        hasBarChartComponents: hasBarChartComponents,
        hasPieChartComponents: hasPieChartComponents
      });

      return { html: finalHtml, css: fullCss, js };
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
          height: 'auto',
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
