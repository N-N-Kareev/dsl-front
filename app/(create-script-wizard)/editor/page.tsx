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
  container: '#gjs',
  fromElement: true
};

export default function EditorPage() {
  const [selectedTab, setSelectedTab] = useState<number>(1);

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
      } else {
        editor.StyleManager.addSector('dimension', {
          name: 'Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vw', 'rem', 'em']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vh', 'rem', 'em']
            },
            {
              id: 'max-width',
              name: 'Max width',
              property: 'max-width',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vw', 'rem', 'em']
            },
            {
              id: 'max-height',
              name: 'Max height',
              property: 'max-height',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vh', 'rem', 'em']
            },
            {
              id: 'min-width',
              name: 'Min width',
              property: 'min-width',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vw', 'rem', 'em']
            },
            {
              id: 'min-height',
              name: 'Min height',
              property: 'min-height',
              type: 'number',
              default: '100%',
              units: ['px', 'auto', '%', 'vh', 'rem', 'em']
            }
          ]
        });

        editor.StyleManager.addSector('typography', {
          name: 'Typography',
          open: true,
          properties: [
            {
              id: 'font-family',
              name: 'Font',
              property: 'font-family',
              type: 'select',
              default: 'Arial',
              options: [
                { id: 'arial', name: 'Arial', value: 'Arial, sans-serif' },
                {
                  id: 'helvetica',
                  name: 'Helvetica',
                  value: 'Helvetica, sans-serif'
                },
                {
                  id: 'times',
                  name: 'Times New Roman',
                  value: 'Times New Roman, serif'
                },
                {
                  id: 'courier',
                  name: 'Courier New',
                  value: 'Courier New, monospace'
                },
                { id: 'georgia', name: 'Georgia', value: 'Georgia, serif' }
              ]
            },
            {
              id: 'font-weight',
              name: 'Weight',
              property: 'font-weight',
              type: 'select',
              default: '400',
              options: [
                { id: '100', name: 'Thin (100)', value: '100' },
                { id: '200', name: 'Extra Light (200)', value: '200' },
                { id: '300', name: 'Light (300)', value: '300' },
                { id: '400', name: 'Normal (400)', value: '400' },
                { id: '500', name: 'Medium (500)', value: '500' },
                { id: '600', name: 'Semi Bold (600)', value: '600' },
                { id: '700', name: 'Bold (700)', value: '700' },
                { id: '800', name: 'Extra Bold (800)', value: '800' },
                { id: '900', name: 'Black (900)', value: '900' }
              ]
            },
            {
              id: 'font-size',
              name: 'Size',
              property: 'font-size',
              type: 'number',
              default: '16px',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            },
            {
              id: 'line-height',
              name: 'Line height',
              property: 'line-height',
              type: 'number',
              default: '1.5',
              units: ['', 'px', 'rem', 'em', '%']
            },
            {
              id: 'letter-spacing',
              name: 'Letter spacing',
              property: 'letter-spacing',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em']
            },
            {
              id: 'text-align',
              name: 'Text align',
              property: 'text-align',
              type: 'select',
              default: 'left',
              options: [
                { id: 'left', name: 'Left', value: 'left' },
                { id: 'center', name: 'Center', value: 'center' },
                { id: 'right', name: 'Right', value: 'right' },
                { id: 'justify', name: 'Justify', value: 'justify' }
              ]
            },
            {
              id: 'text-decoration',
              name: 'Text decoration',
              property: 'text-decoration',
              type: 'select',
              default: 'none',
              options: [
                { id: 'none', name: 'None', value: 'none' },
                { id: 'underline', name: 'Underline', value: 'underline' },
                { id: 'overline', name: 'Overline', value: 'overline' },
                {
                  id: 'line-through',
                  name: 'Line through',
                  value: 'line-through'
                }
              ]
            },
            {
              id: 'text-shadow',
              name: 'Text shadow',
              property: 'text-shadow',
              type: 'text',
              default: 'none'
            }
          ]
        });

        editor.StyleManager.addSector('position', {
          name: 'Position',
          open: true,
          properties: [
            {
              id: 'position',
              name: 'Position',
              property: 'position',
              type: 'select',
              default: 'static',
              options: [
                { id: 'static', name: 'Static', value: 'static' },
                { id: 'relative', name: 'Relative', value: 'relative' },
                { id: 'absolute', name: 'Absolute', value: 'absolute' },
                { id: 'fixed', name: 'Fixed', value: 'fixed' },
                { id: 'sticky', name: 'Sticky', value: 'sticky' }
              ]
            },
            {
              id: 'top',
              name: 'Top',
              property: 'top',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'right',
              name: 'Right',
              property: 'right',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'left',
              name: 'Left',
              property: 'left',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'bottom',
              name: 'Bottom',
              property: 'bottom',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'display',
              name: 'Display',
              property: 'display',
              type: 'select',
              default: 'block',
              options: [
                { id: 'block', name: 'Block', value: 'block' },
                { id: 'inline', name: 'Inline', value: 'inline' },
                {
                  id: 'inline-block',
                  name: 'Inline Block',
                  value: 'inline-block'
                },
                { id: 'flex', name: 'Flex', value: 'flex' },
                { id: 'grid', name: 'Grid', value: 'grid' },
                { id: 'none', name: 'None', value: 'none' }
              ]
            },
            {
              id: 'float',
              name: 'Float',
              property: 'float',
              type: 'select',
              default: 'none',
              options: [
                { id: 'none', name: 'None', value: 'none' },
                { id: 'left', name: 'Left', value: 'left' },
                { id: 'right', name: 'Right', value: 'right' }
              ]
            },
            {
              id: 'z-index',
              name: 'Z-index',
              property: 'z-index',
              type: 'number',
              default: '0'
            }
          ]
        });

        editor.StyleManager.addSector('background', {
          name: 'Background',
          open: true,
          properties: [
            {
              id: 'background-color',
              name: 'Background color',
              property: 'background-color',
              type: 'color',
              default: 'transparent'
            },
            {
              id: 'background-image',
              name: 'Background image',
              property: 'background-image',
              type: 'text',
              default: 'none'
            },
            {
              id: 'background-repeat',
              name: 'Background repeat',
              property: 'background-repeat',
              type: 'select',
              default: 'repeat',
              options: [
                { id: 'repeat', name: 'Repeat', value: 'repeat' },
                { id: 'no-repeat', name: 'No Repeat', value: 'no-repeat' },
                { id: 'repeat-x', name: 'Repeat X', value: 'repeat-x' },
                { id: 'repeat-y', name: 'Repeat Y', value: 'repeat-y' }
              ]
            },
            {
              id: 'background-position',
              name: 'Background position',
              property: 'background-position',
              type: 'text',
              default: '0% 0%'
            },
            {
              id: 'background-size',
              name: 'Background size',
              property: 'background-size',
              type: 'select',
              default: 'auto',
              options: [
                { id: 'auto', name: 'Auto', value: 'auto' },
                { id: 'cover', name: 'Cover', value: 'cover' },
                { id: 'contain', name: 'Contain', value: 'contain' }
              ]
            },
            {
              id: 'background-attachment',
              name: 'Background attachment',
              property: 'background-attachment',
              type: 'select',
              default: 'scroll',
              options: [
                { id: 'scroll', name: 'Scroll', value: 'scroll' },
                { id: 'fixed', name: 'Fixed', value: 'fixed' },
                { id: 'local', name: 'Local', value: 'local' }
              ]
            }
          ]
        });

        editor.StyleManager.addSector('extra', {
          name: 'Extra',
          open: true,
          properties: [
            {
              id: 'opacity',
              name: 'Opacity',
              property: 'opacity',
              type: 'number',
              default: '1',
              min: 0,
              max: 1,
              step: 0.1
            },
            {
              id: 'border-radius',
              name: 'Border radius',
              property: 'border-radius',
              type: 'number',
              default: '0',
              units: ['px', 'rem', 'em', '%']
            },
            {
              id: 'transition',
              name: 'Transition',
              property: 'transition',
              type: 'text',
              default: 'all 0.3s ease'
            },
            {
              id: 'cursor',
              name: 'Cursor',
              property: 'cursor',
              type: 'select',
              default: 'default',
              options: [
                { id: 'default', name: 'Default', value: 'default' },
                { id: 'pointer', name: 'Pointer', value: 'pointer' },
                { id: 'text', name: 'Text', value: 'text' },
                { id: 'move', name: 'Move', value: 'move' },
                {
                  id: 'not-allowed',
                  name: 'Not Allowed',
                  value: 'not-allowed'
                },
                { id: 'help', name: 'Help', value: 'help' },
                { id: 'wait', name: 'Wait', value: 'wait' }
              ]
            },
            {
              id: 'box-shadow',
              name: 'Box shadow',
              property: 'box-shadow',
              type: 'text',
              default: 'none'
            },
            {
              id: 'filter',
              name: 'Filter',
              property: 'filter',
              type: 'text',
              default: 'none'
            }
          ]
        });
      }
    },
    []
  );

  const onEditor = useCallback(
    (editor: Editor) => {
      (window as any).editor = editor;

      registerComponents(editor);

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
            }
          ]
        });
        // Повторно устанавливаем фон после полной загрузки
        const canvasBody = editor.Canvas.getBody();
        if (canvasBody) {
          canvasBody.style.backgroundColor = '#3D3AB81A';
          canvasBody.style.border = '1px solid #3D3AB899'; // Добавляем границу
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
