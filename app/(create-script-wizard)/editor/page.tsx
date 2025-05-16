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
      if (config && config.styleConfig) {
        config.styleConfig.sectors.forEach((sector) => {
          editor.StyleManager.addSector(sector.id, {
            name: sector.name,
            open: sector.open ?? false,
            properties: sector.properties
          });
        });
      } else {
        console.warn(
          `No style configuration found for component type: ${componentType}`
        );
      }
    },
    []
  );

  const onEditor = useCallback(
    (editor: Editor) => {
      console.log('Editor loaded:', editor);
      (window as any).editor = editor;

      try {
        // Register custom components
        registerComponents(editor);
      } catch (error) {
        console.error('Failed to register components:', error);
        return;
      }

      editor.on('component:selected', (component: Component) => {
        if (component) {
          updateStyleManagerSectors(component);
          setSelectedTab(0);
          console.log('Selected component:', component.get('type'));
        }
      });

      editor.on('component:add', (component: Component) => {
        console.log('Component added:', component.get('type'));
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
        console.log('Editor fully loaded');

        // Initialize grid components with cells
        editor.getComponents().forEach((comp: Component) => {
          if (comp.get('type') === 'grid') {
            const cells = comp.get('cells') || 5;
            if (comp.components().length === 0 && cells > 0) {
              for (let i = 0; i < cells; i++) {
                comp.append({
                  type: 'grid-cell',
                  tagName: 'div',
                  attributes: {
                    class: 'grid-cell',
                    style:
                      'min-height: 80px; box-sizing: border-box; background-color: #4a5568;'
                  },
                  content: `Cell ${i + 1}`
                });
              }
            }
          }
        });
      });
    },
    [updateStyleManagerSectors]
  );

  return (
    <ThemeProvider theme={theme}>
      <div
        id='gjs'
        style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}
      >
        <GjsEditor
          className='gjs-custom-editor text-white bg-slate-900 flex-grow'
          grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
          grapesjsCss='https://unpkg.com/grapesjs@0.21.8/dist/css/grapes.min.css'
          options={gjsOptions}
          onEditor={onEditor}
        >
          <Topbar className='min-h-[48px]' />
          <div className={`flex flex-grow border-t ${MAIN_BORDER_COLOR}`}>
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
