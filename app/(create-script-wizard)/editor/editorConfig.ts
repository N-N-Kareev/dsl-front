import { createTheme } from '@mui/material/styles';
import { EditorConfig } from 'grapesjs';

export const MAIN_BORDER_COLOR = 'border-gray-700';

export const theme = createTheme({
  palette: { mode: 'dark' }
});

export const customTemplates: any[] = [
  {
    name: 'Home Page',
    styles: `
      body {
        background-color: #3D3AB81A;
        border: 1px solid #3D3AB899;
      }`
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

export const bodyStyleSectors = [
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

export const gjsOptions: EditorConfig = {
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
  // canvas: {
  //   styles: [],
  //   scripts: ['https://cdn.jsdelivr.net/npm/chart.js'],
  //   frameStyle: `
  //   body {
  //     background-color: #3D3AB81A;
  //     border: 1px solid #3D3AB899;
  //   }

  //   /* Ховер: заливка и обводка синим */
  //   .gjs-hovered:not(.gjs-selected) {
  //     position: relative;
  //     outline: 2px solid #3D3AB8 !important;
  //     outline-offset: 0;
  //   }
  //   .gjs-hovered:not(.gjs-selected)::before {
  //     content: '';
  //     position: absolute;
  //     inset: 0;
  //     background: #3D3AB840;
  //     pointer-events: none;
  //     z-index: 9998;
  //     border-radius: inherit;
  //   }

  //   /* Выбранный элемент: красная полупрозрачная заливка */
  //   .gjs-selected {
  //     position: relative;
  //   }
  //   .gjs-selected::before {
  //     content: '';
  //     position: absolute;
  //     inset: 0;
  //     background: #FA000E1A; /* заливка выбранного */
  //     pointer-events: none;
  //     z-index: 9999;
  //     border-radius: inherit;
  //   }
  // `
  // }
  // canvas: {
  //   styles: [],
  //   scripts: ['https://cdn.jsdelivr.net/npm/chart.js'],
  //   frameStyle: `
  //   body {
  //     background-color: #3D3AB81A;
  //     border: 1px solid #3D3AB899;
  //   }

  //   /* Ховер: заливка и обводка синим */
  //   .gjs-hovered:not(.gjs-selected) {
  //     outline: 2px solid #FA000E !important;
  //     outline-offset: 0;
  //     /* Используем внутреннюю тень вместо ::before для заливки */
  //     box-shadow: inset 0 0 0 9999px #3D3AB840 !important;
  //   }

  //   /* Выбранный элемент: красная полупрозрачная заливка */
  //   .gjs-selected {
  //     /* outline не обязателен, если есть внешняя рамка highlighter, но можно оставить */
  //     /* outline: 2px solid #FA000E !important; */

  //     /* Используем внутреннюю тень вместо ::before для заливки */
  //     box-shadow: inset 0 0 0 9999px #FA000E1A !important;
  //   }

  //   /* Исключение для картинок и видео (т.к. box-shadow inset на них может быть не виден) */
  //   img.gjs-hovered, video.gjs-hovered,
  //   img.gjs-selected, video.gjs-selected {
  //      outline: 2px solid currentColor !important; /* Цвет берется от контекста */
  //      /* Для медиа-элементов лучше использовать простой outline или фильтр, т.к. заливку внутрь не сделать */
  //      filter: sepia(30%) hue-rotate(190deg) saturate(500%); /* Легкий эффект подсветки */
  //   }
  //   img.gjs-selected, video.gjs-selected {
  //      filter: sepia(30%) hue-rotate(-50deg) saturate(600%); /* Красноватый оттенок для выбора */
  //   }

  //       /* Защита для сложных компонентов с absolute children */
  //   .text-input-container.gjs-hovered,
  //   .text-input-container.gjs-selected {
  //     position: relative !important; /* Фиксируем relative, так как он там и так есть */
  //     z-index: auto !important;      /* Не меняем z-index контейнера, чтобы не ломать контекст */
  //     transform: none !important;    /* Transform тоже создает новый контекст, запрещаем его */
  //   }

  //   /* Если подсветка применяется к инпуту внутри */
  //   .text-input.gjs-hovered,
  //   .text-input.gjs-selected {
  //      position: relative !important;
  //      /* z-index должен быть таким, как в исходном CSS компонента, или выше, если надо подсветить */
  //      /* Но лучше не менять его динамически, если не обязательно */
  //   }

  // `
  // }
  canvas: {
    styles: [],
    scripts: ['https://cdn.jsdelivr.net/npm/chart.js'],
    frameStyle: `
    body {
      background-color: #3D3AB81A;
      border: 1px solid #3D3AB899;
    }

    /* --- ХОВЕР (Синий) --- */
    .gjs-hovered:not(.gjs-selected) {
      /* ИСПРАВЛЕНО: Здесь был красный #FA000E, поставили синий #3D3AB8 */
      outline: 2px solid #3D3AB8 !important; 
      outline-offset: 0;
      
      /* Синяя полупрозрачная заливка */
      box-shadow: inset 0 0 0 9999px #3D3AB840 !important;
    }

    /* --- ВЫБРАННЫЙ (Красный) --- */
    .gjs-selected {
      /* Красная полупрозрачная заливка */
      box-shadow: inset 0 0 0 9999px #FA000E1A !important;
      
      /* Рамку обычно рисует внешний highlighter, но если надо тут - раскомментируйте */
      /* outline: 2px solid #FA000E !important; */
    }
    
    /* --- Исключение для картинок и видео --- */
    img.gjs-hovered, video.gjs-hovered {
       outline: 2px solid #3D3AB8 !important; /* Синий при ховере */
       filter: sepia(30%) hue-rotate(190deg) saturate(500%);
    }
    
    img.gjs-selected, video.gjs-selected {
       outline: 2px solid #FA000E !important; /* Красный при выборе */
       filter: sepia(30%) hue-rotate(-50deg) saturate(600%);
    }

    /* --- Защита от "прыжков" верстки для сложных компонентов --- */
    .text-input-container.gjs-hovered,
    .text-input-container.gjs-selected {
      position: relative !important; 
      z-index: auto !important;      
      transform: none !important;    
      isolation: isolate; /* Дополнительная изоляция контекста */
    }
    
    .text-input.gjs-hovered,
    .text-input.gjs-selected {
       position: relative !important;
    }

        /* --- ОТКЛЮЧЕНИЕ ПОДСВЕТКИ ДЛЯ BODY --- */
    body.gjs-selected, body.gjs-hovered,
    [data-gjs-type="wrapper"].gjs-selected,
    [data-gjs-type="wrapper"].gjs-hovered {
       box-shadow: none !important;
       outline: none !important;
    }
  `
  }
};

export const specialTypes = [
  'container',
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
  'row',
  'pie-chart-json',
  'bar-chart',
  'mui-link',
  'tr',
  'th',
  'thead',
  'tbody'
];

export const zoomOptions = [
  { value: '50', label: '50%' },
  { value: '75', label: '75%' },
  { value: '100', label: '100%' },
  { value: '125', label: '125%' },
  { value: '150', label: '150%' },
  { value: '200', label: '200%' }
];

export const defaultVariables = {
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
