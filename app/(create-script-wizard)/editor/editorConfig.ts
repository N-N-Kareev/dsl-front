import { createTheme } from '@mui/material/styles';
import { EditorConfig } from 'grapesjs';

const PROJECT_ID = 'my-website-project-';
// const hasSavedData = () => {
//   if (typeof window === 'undefined') return false; // Server-side check

//   // Check if GrapesJS has saved the components JSON
//   const savedData = localStorage.getItem(`${PROJECT_ID}components`);
//   return !!savedData && savedData !== '[]' && savedData !== '{}';
// };

export const MAIN_BORDER_COLOR = 'border-gray-700';

export const theme = createTheme({
  palette: { mode: 'dark' }
});

export const customTemplates: any[] = [
  {
    name: 'Home Page',
    styles: `
      body {
        /* Используем Flow-root или Block, чтобы избежать проблем с dnd на пустой холст */
        display: block; 
        width: 100%;
        min-height: 100vh;
        margin: 0;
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
        /* Используем Flow-root или Block, чтобы избежать проблем с dnd на пустой холст */
        display: block; 
        width: 100%;
        min-height: 100vh;
        margin: 0;
        background-color: #3D3AB81A;
        border: 1px solid #3D3AB899;
      }
      `
  }
];

export const bodyStyleSectors = [
  // --- 1. Layout Mode (Настройки РОДИТЕЛЯ) ---
  // Эти настройки управляют тем, как body располагает СВОИХ детей.
  {
    id: 'layout-mode',
    name: 'Layout Mode',
    open: true,
    properties: [
      {
        id: 'display',
        name: 'Display',
        property: 'display',
        type: 'select',
        default: 'block',
        options: [
          { value: 'block', name: 'Block' },
          { value: 'flex', name: 'Flex' },
          { value: 'grid', name: 'Grid' }
        ]
      },
      {
        id: 'flex-direction',
        name: 'Direction',
        property: 'flex-direction',
        type: 'radio',
        default: 'row',
        options: [
          { value: 'row', title: 'Row' },
          { value: 'column', title: 'Column' }
        ],
        requires: { display: ['flex'] }
      },
      {
        id: 'flex-wrap',
        name: 'Wrap',
        property: 'flex-wrap',
        type: 'select',
        default: 'nowrap',
        options: [
          { value: 'nowrap', name: 'No Wrap' },
          { value: 'wrap', name: 'Wrap' },
          { value: 'wrap-reverse', name: 'Reverse' }
        ],
        requires: { display: ['flex'] }
      },
      {
        id: 'grid-template-columns',
        name: 'Grid Columns',
        property: 'grid-template-columns',
        type: 'text',
        default: '1fr 1fr',
        placeholder: '1fr 1fr 1fr',
        requires: { display: ['grid'] }
      },
      {
        id: 'grid-template-rows',
        name: 'Grid Rows',
        property: 'grid-template-rows',
        type: 'text',
        default: 'auto',
        requires: { display: ['grid'] }
      },
      {
        id: 'gap',
        name: 'Gap',
        property: 'gap',
        type: 'number',
        units: ['px', '%', 'rem'],
        default: '0',
        requires: { display: ['flex', 'grid'] }
      },
      {
        id: 'justify-content',
        name: 'Justify Content',
        property: 'justify-content',
        type: 'select',
        default: 'flex-start',
        options: [
          { value: 'flex-start', name: 'Start' },
          { value: 'center', name: 'Center' },
          { value: 'flex-end', name: 'End' },
          { value: 'space-between', name: 'Space Between' },
          { value: 'space-around', name: 'Space Around' }
        ],
        requires: { display: ['flex', 'grid'] }
      },
      {
        id: 'align-items',
        name: 'Align Items',
        property: 'align-items',
        type: 'select',
        default: 'stretch',
        options: [
          { value: 'stretch', name: 'Stretch' },
          { value: 'flex-start', name: 'Start' },
          { value: 'center', name: 'Center' },
          { value: 'flex-end', name: 'End' }
        ],
        requires: { display: ['flex', 'grid'] }
      }
    ]
  },

  {
    id: 'flex-children',
    name: 'Flex-Children',
    open: true,
    properties: [
      {
        id: 'flex-order-type',
        name: 'Flex Order Type',
        property: 'order-type',
        type: 'radio',
        default: '0',
        options: [
          {
            id: 'type1',
            label: 'Type 1',
            value: '',
            name: ''
          },
          {
            id: 'type2',
            label: 'Type 2',
            value: '',
            name: ''
          }
        ]
      },
      {
        id: 'order',
        name: 'Order',
        property: 'order',
        type: 'number',
        default: '0'
      },
      {
        id: 'flex-grow-shrink-group',
        name: 'Flex Shrink/Grow',
        type: 'composite',
        property: 'flex-group',
        properties: [
          {
            id: 'flex-basis',
            name: 'Basis',
            property: 'flex-basis',
            type: 'number',
            default: 'auto'
          },
          {
            id: 'flex-shrink',
            name: 'Shrink',
            property: 'flex-shrink',
            type: 'number',
            default: '1'
          },
          {
            id: 'flex-grow',
            name: 'Grow',
            property: 'flex-grow',
            type: 'number',
            default: '0'
          }
        ]
      },
      {
        id: 'align-self',
        name: 'Align Self',
        property: 'align-self',
        type: 'radio',
        default: 'auto',
        options: [
          {
            id: 'auto',
            label: 'Auto',
            value: 'auto',
            name: ''
          },
          {
            id: 'flex-start',
            label: 'Start',
            value: 'flex-start',
            name: ''
          },
          {
            id: 'center',
            label: 'Center',
            value: 'center',
            name: ''
          },
          {
            id: 'stretch',
            label: 'Stretch',
            value: 'stretch',
            name: ''
          }
        ]
      }
    ]
  },
  {
    id: 'layout-grid',
    name: 'Grid-Children',
    open: false,
    properties: [
      {
        id: 'grid-column-start',
        name: 'Start Column',
        property: 'grid-column-start',
        type: 'number',
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'grid-column-end',
        name: 'End Column',
        property: 'grid-column-end',
        type: 'number',
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'grid-row-start',
        name: 'Start Row',
        property: 'grid-row-start',
        type: 'number',
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'grid-row-end',
        name: 'End Row',
        property: 'grid-row-end',
        type: 'number',
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'justify-self',
        name: 'Justify-Self',
        property: 'justify-self', // ПЕРЕМЕННАЯ
        type: 'radio',
        default: 'start',
        options: [
          {
            id: 'start',
            label: 'Start',
            value: 'start',
            name: ''
          },
          {
            id: 'end',
            label: 'End',
            value: 'end',
            name: ''
          },
          {
            id: 'stretch',
            label: 'Stretch',
            value: 'stretch',
            name: ''
          },
          {
            id: 'auto',
            label: 'Auto',
            value: 'auto',
            name: ''
          },
          {
            id: 'center',
            label: 'Center',
            value: 'center',
            name: ''
          }
        ]
      },
      {
        id: 'align-self',
        name: 'Align-Self',
        property: 'align-self',
        type: 'radio',
        default: 'auto',
        options: [
          {
            id: 'auto',
            label: 'Auto',
            value: 'auto',
            name: ''
          },
          {
            id: 'flex-start',
            label: 'Start',
            value: 'flex-start',
            name: ''
          },
          {
            id: 'center',
            label: 'Center',
            value: 'center',
            name: ''
          },
          {
            id: 'stretch',
            label: 'Stretch',
            value: 'stretch',
            name: ''
          }
        ]
      }
    ]
  },
  {
    id: 'layout-position',
    name: 'Position Settings',
    open: true,
    properties: [
      {
        id: 'align-items',
        name: 'Align',
        property: 'text-align', // ПЕРЕМЕННАЯ
        type: 'radio',
        default: 'center',
        full: true,
        options: [
          {
            id: 'left',
            label: 'Left',
            value: 'left',
            name: ''
          },
          {
            id: 'center',
            label: 'Center',
            value: 'center',
            name: ''
          },
          {
            id: 'right',
            label: 'Right',
            value: 'right',
            name: ''
          }
        ]
      },
      {
        id: 'position',
        name: 'Position',
        property: 'position', // ПЕРЕМЕННАЯ
        type: 'select',
        default: 'relative',
        full: true,
        options: [
          {
            id: 'static',
            label: 'Static',
            value: 'static',
            name: ''
          },
          {
            id: 'relative',
            label: 'Relative',
            value: 'relative',
            name: ''
          },
          {
            id: 'absolute',
            label: 'Absolute',
            value: 'absolute',
            name: ''
          },
          {
            id: 'fixed',
            label: 'Fixed',
            value: 'fixed',
            name: ''
          },
          {
            id: 'sticky',
            label: 'Sticky',
            value: 'sticky',
            name: ''
          }
        ]
      },
      {
        id: 'top',
        name: 'Top',
        property: 'top',
        type: 'number',
        units: ['px', '%'],
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'right',
        name: 'Right',
        property: 'right',
        type: 'number',
        units: ['px', '%'],
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'left',
        name: 'Left',
        property: 'left',
        type: 'number',
        units: ['px', '%'],
        default: 'auto'
      }, // ПЕРЕМЕННАЯ
      {
        id: 'bottom',
        name: 'Bottom',
        property: 'bottom',
        type: 'number',
        units: ['px', '%'],
        default: 'auto'
      } // ПЕРЕМЕННАЯ
    ]
  }
];

export const gjsOptions: EditorConfig = {
  height: '100vh',
  showOffsets: true,
  undoManager: { trackSelection: true },
  selectorManager: { componentFirst: true },
  storageManager: false,
  // storageManager: {
  //   type: 'local',
  //   autosave: true, // Включаем автосохранение
  //   autoload: true, // Включаем автозагрузку
  //   stepsBeforeSave: 1, // Сохранять после каждого изменения
  //   id: PROJECT_ID
  // },
  styleManager: {
    sectors: bodyStyleSectors,
    clearProperties: true
  },

  plugins: [
    'gjs-plugin-resizable',
    'grapesjs-tabs'
    // --- ДОБАВЛЕННЫЙ ПЛАГИН ДЛЯ НАСТРОЙКИ BODY ---
    //   (editor) => {
    //     // Ключ, куда GrapesJS сохраняет JSON компонентов
    //     const storageKeyComponents = `${PROJECT_ID}components`;

    //     // Проверяем наличие данных в LocalStorage
    //     const savedData = localStorage.getItem(storageKeyComponents);

    //     // Если данных нет или они пустые -> Грузим дефолтные шаблоны
    //     const isStorageEmpty =
    //       !savedData || savedData === '[]' || savedData === '{}';

    //     console.log(`🔍 Checking Storage Key: "${storageKeyComponents}"`);
    //     console.log(
    //       `Result: ${isStorageEmpty ? 'EMPTY (Loading defaults)' : 'FOUND (Kept loaded data)'}`
    //     );

    //     if (isStorageEmpty) {
    //       editor.loadProjectData({
    //         assets: [],
    //         pages: customTemplates.map((template) => ({
    //           name: template.name,
    //           component: template.component || '',
    //           styles: template.styles || ''
    //         }))
    //       });

    //       // Принудительно сохраняем начальное состояние, чтобы при F5 оно уже было
    //       setTimeout(() => {
    //         editor.store();
    //         console.log('💾 Initial state forced saved.');
    //       }, 1000);
    //     }
    //     editor.on('storage:store', () => {
    //       console.log('GrapesJS: Auto-saved to Local Storage');
    //     });
    //     editor.on('load', () => {
    //       editor.addStyle(`
    //   .gjs-selected-parent {
    //     outline: 2px solid #fa000e !important;
    //     box-shadow: none !important;
    //     border: none !important;
    //   }
    // `);
    //       const wrapper = editor.getWrapper();
    //       if (wrapper) {
    //         // 1. Принудительно разрешаем стилизовать Body (Wrapper) по всем свойствам
    //         // По умолчанию там может быть массив разрешенных свойств или false
    //         wrapper.set('stylable', true);

    //         // 2. (Опционально) Задаем дефолтные стили, если их нет,
    //         // чтобы сектор Layout Mode сразу показал актуальные значения
    //         const currentStyle = wrapper.getStyle();
    //         if (!currentStyle.display) {
    //           wrapper.addStyle({
    //             display: 'block',
    //             'min-height': '100vh',
    //             'background-color': '#3D3AB81A'
    //           });
    //         }
    //       }
    //     });
    //   }
  ],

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
              comp.addStyle({ width: `${width}px`, height: `${height}px` });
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
      content: { type: 'tabs', components: [] }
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
      min-height: 100vh; /* Важно для кликабельности */
    }
    .gjs-dashed * {
      outline: 3px dashed #3D3AB840  !important;
      outline-offset: -1px;
        box-shadow: inset 0 0 0 9999px #3D3AB840 !important;
    }
    .gjs-dashed *:empty {
      background-color: rgba(250, 0, 14, 0.05);
      min-height: 20px;
    }
    .gjs-dashed .gjs-editor-cont {
      outline: none !important;
    }


    .gjs-hovered:not(.gjs-selected) {
      outline: 2px solid #3D3AB8 !important; 
      outline-offset: 0;
      box-shadow: inset 0 0 0 9999px #3D3AB840 !important;
    }

    /* --- ВЫБРАННЫЙ (Красный) --- */
    .gjs-selected {
      box-shadow: inset 0 0 0 9999px #FA000E1A !important;
    }
    
    
    img.gjs-hovered, video.gjs-hovered {
       outline: 2px solid #3D3AB8 !important;
       filter: sepia(30%) hue-rotate(190deg) saturate(500%);
    }
    img.gjs-selected, video.gjs-selected {
       outline: 2px solid #FA000E !important;
       filter: sepia(30%) hue-rotate(-50deg) saturate(600%);
    }

    .text-input-container.gjs-hovered,
    .text-input-container.gjs-selected {
      position: relative !important; 
      z-index: auto !important;      
      transform: none !important;    
      isolation: isolate;
    }
    .text-input.gjs-hovered, .text-input.gjs-selected {
       position: relative !important;
    }

    .gjs-cv-canvas .gjs-placeholder {
  border-color: #4170ff !important; /* Цвет линии (важно использовать !important для переопределения инлайн-стилей) */
  box-shadow: 0 0 5px rgba(65, 112, 255, 0.5); /* Добавить свечение */
}

.gjs-cv-canvas .gjs-placeholder {
  border: none !important;
  box-shadow: none !important;
  opacity: 1 !important;
}

.gjs-cv-canvas .gjs-placeholder-int {
  background-color: #fa000e !important;

  border: 1px solid transparent !important;
  transform: none !important;
  width: 100% !important;
  height: 100% !important;
  box-shadow: 0 0 4px rgba(250, 0, 14, 0.4);
}

.gjs-cv-canvas .gjs-highlighter {
  outline: 2px dashed #fa000e !important;
  border: none !important;
  background-color: rgba(250, 0, 14, 0.05) !important;

  pointer-events: none !important;
}
.gjs-cv-canvas .gjs-highlighter-outline {
  stroke: #fa000e !important;
  fill: rgba(250, 0, 14, 0.05) !important;
}

.gjs-cv-canvas .gjs-selected-parent {
  outline: 21px dotted #fa000e !important;
  outline-offset: -1px;
}

.gjs-cv-canvas .gjs-selected-parent {
  outline: none !important;
  border: none !important;
}

.gjs-editor-cont .gjs-cv-canvas .gjs-selected-parent {
  outline: 2px dashed #fa000e !important; /* Ваш красный цвет */
  outline-offset: -2px !important;
  border: none !important;
}

.gjs-editor-cont .gjs-cv-canvas .gjs-selected-parent {
  box-shadow: inset 0 0 0 1px #fa000e !important;
}


.gjs-cv-canvas .gjs-highlighter-sel {
  border: 1px solid #fa000e !important;
  outline: 1px solid #fa000e !important;
}

.gjs-cv-canvas .gjs-highlighter-parent {
  border: 1px dashed #fa000e !important;
  outline: 1px dashed #fa000e !important;
}

.gjs-cv-canvas .gjs-sel-border {
    border-color: #fa000e !important;
}

[class*="gjs-highlighter"] {
    border-color: #fa000e !important;
    stroke: #fa000e !important; /* Если это SVG */
    fill: rgba(250, 0, 14, 0.05) !important;
}

    /* --- УБРАЛИ ОТКЛЮЧЕНИЕ ПОДСВЕТКИ ДЛЯ BODY --- */
    /* Ранее вы скрывали outline для body, это мешало понять, что он выбран */
    /* Я закомментировал этот блок, чтобы вы видели, когда Wrapper выбран */
    
    /* 
    body.gjs-selected, body.gjs-hovered,
    [data-gjs-type="wrapper"].gjs-selected,
    [data-gjs-type="wrapper"].gjs-hovered {
       box-shadow: none !important;
       outline: none !important;
    } 
    */

    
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
