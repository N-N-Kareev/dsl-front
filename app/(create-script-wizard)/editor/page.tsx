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
  plugins: ['gjs-plugin-resizable'],
  container: '#gjs',
  fromElement: true,
  dragMode: 'absolute'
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
