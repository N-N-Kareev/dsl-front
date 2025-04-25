'use client';

import * as React from 'react';
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider
} from '@grapesjs/react';
import type { Editor, EditorConfig } from 'grapesjs';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CustomModal from '../components/CustomModal'; // Adjust path as needed
import CustomAssetManager from '../components/CustomAssetManager'; // Adjust path as needed
import Topbar from '../components/Topbar'; // Adjust path as needed
import RightSidebar from '../components/RightSidebar'; // Adjust path as needed
import { components, templates } from '../data/elements';
import LeftSidebar from '../components/LeftSidebar';
// import './style.css'; // Ensure this includes Tailwind CSS

const MAIN_BORDER_COLOR = 'border-gray-700'; // Adjust if different in your project

const theme = createTheme({
  palette: {
    mode: 'dark'
  }
});

// Define your custom templates here
const customTemplates = [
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
  storageManager: true, // Disable storage if not needed
  undoManager: { trackSelection: false },
  selectorManager: { componentFirst: true },
  projectData: {
    assets: [
      'https://via.placeholder.com/350x250/78c5d6/fff',
      'https://via.placeholder.com/350x250/459ba8/fff',
      'https://via.placeholder.com/350x250/79c267/fff',
      'https://via.placeholder.com/350x250/c5d647/fff',
      'https://via.placeholder.com/350x250/f28c33/fff'
    ],
    pages: customTemplates // Use your custom templates here
  }
};

export default function EditorPage() {
  const onEditor = (editor: Editor) => {
    console.log('Editor loaded');
    (window as any).editor = editor; // For debugging or external access
    editor.BlockManager.getAll().reset();

    components.forEach(
      (component) =>
        component &&
        component.styleConfig.sectors.forEach(
          (sector) =>
            sector &&
            editor.StyleManager.addSector(sector?.id, {
              name: sector.name,
              properties: [...sector.properties]
            })
        )
    );

    components.forEach(
      (component) =>
        component &&
        editor.BlockManager.add(component.id, {
          label: component.label,
          content: component.content,
          category: component.category,
          id: component.id
        })
    );
    templates.forEach(
      (component) =>
        component &&
        editor.BlockManager.add(component.label, {
          label: component.label,
          content: component.content,
          category: component.category,
          id: component.id
        })
    );
    editor.addComponents([...components.map((component) => component.content)]);
  };

  return (
    <ThemeProvider theme={theme}>
      <GjsEditor
        className='gjs-custom-editor text-white bg-slate-900'
        grapesjs='https://unpkg.com/grapesjs'
        grapesjsCss='https://unpkg.com/grapesjs/dist/css/grapes.min.css'
        options={gjsOptions}
        plugins={[
          {
            id: 'gjs-blocks-basic',
            src: 'https://unpkg.com/grapesjs-blocks-basic'
          }
          // Add more plugins as needed
        ]}
        onEditor={onEditor}
      >
        <Topbar className='min-h-[48px]' />
        <div className={`flex h-full border-t ${MAIN_BORDER_COLOR}`}>
          <LeftSidebar
            className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
          />
          <div className='gjs-column-m flex flex-col flex-grow'>
            <Canvas className='flex-grow gjs-custom-editor-canvas' />
          </div>
          <RightSidebar
            className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
          />
        </div>{' '}
        <ModalProvider>
          {({ open, title, content, close }) => (
            <CustomModal
              open={open}
              title={title as React.ReactNode}
              children={content}
              close={close}
            />
          )}
        </ModalProvider>
        <AssetsProvider>
          {({ assets, select, close, Container }) => (
            <Container>
              <CustomAssetManager
                assets={assets}
                select={select}
                close={close}
              />
            </Container>
          )}
        </AssetsProvider>
      </GjsEditor>
    </ThemeProvider>
  );
}
