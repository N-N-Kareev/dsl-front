export interface Template {
  id: string;
  name: string;
  category?: string;
  html: string;
  attributes?: Record<string, string>;
  icon?: string;
}

export interface Trait {
  name: string;
  type: string;
  label: string;
  value?: string | boolean;
  options?: Array<{ id: string; value: string; name: string }>;
}

export interface Component {
  id: string;
  name: string;
  category?: string;
  html?: string;
  attributes?: Record<string, string>;
  icon?: string;
  traits?: Trait[];
  styleConfig: {
    sectors: Array<{
      name: string;
      properties: Array<{
        name: string;
        type: string;
        property?: string;
        options?: Array<{ value: string; name: string }>;
        units?: string[];
        default?: string;
      }>;
    }>;
  };
  defaultStyles?: Record<string, string>;
  tagName?: string;
  script?: string;
}

export const templates: Template[] = [
  {
    id: 'grid-2col',
    name: '2 Column Grid',
    category: 'Grid Templates',
    html: `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
      </div>
    `,
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="3" y="3" width="9" height="18" rx="1"/%3E%3Crect x="12" y="3" width="9" height="18" rx="1"/%3E%3C/svg%3E'
  },
  {
    id: 'grid-3col',
    name: '3 Column Grid',
    category: 'Grid Templates',
    html: `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
      </div>
    `,
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="2" y="3" width="6" height="18" rx="1"/%3E%3Crect x="9" y="3" width="6" height="18" rx="1"/%3E%3Crect x="16" y="3" width="6" height="18" rx="1"/%3E%3C/svg%3E'
  },
  {
    id: 'flex-row',
    name: 'Flex Row',
    category: 'Grid Templates',
    html: `
      <div style="display: flex; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="flex: 1; min-height: 100px;"></div>
        <div class="grid-cell" style="flex: 1; min-height: 100px;"></div>
      </div>
    `
  }
];

export const components: Component[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Components',
    html: `<button data-component-id="button">Enter text</button>`,
    attributes: { class: 'component-button' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M0 5.33334C0 2.38781 2.38781 0 5.33334 0C8.27885 0 10.6667 2.38781 10.6667 5.33334C10.6667 8.27885 8.27885 10.6667 5.33334 10.6667C2.38781 10.6667 0 8.27885 0 5.33334ZM5.33334 9.33334C3.1242 9.33334 1.33334 7.54248 1.33334 5.33334C1.33334 3.1242 3.1242 1.33334 5.33334 1.33334C7.54248 1.33334 9.33334 3.1242 9.33334 5.33334C9.33334 7.54248 7.54248 9.33334 5.33334 9.33334ZM0 24V13.3334H10.6667V24H0ZM1.33334 22.6666V14.6666H9.33334V22.6666H1.33334ZM24 10.6667L18 0L12 10.6667H24ZM21.7203 9.33334L18 2.71964L14.2797 9.33334H21.7203ZM17.3334 24V19.3334H12.6666V18H17.3334V13.3334H18.6666V18H23.3334V19.3334H18.6666V24H17.3334Z' fill='%23ffffff'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'text',
        type: 'text',
        label: 'Header',
        value: 'Enter text'
      },
      {
        name: 'type',
        type: 'select',
        label: 'Axis',
        value: 'Horizontal',
        options: [
          { id: 'horizontal', value: 'Horizontal', name: 'Horizontal' },
          { id: 'vertical', value: 'Vertical', name: 'Vertical' }
        ]
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Button Position',
        value: 'right',
        options: [
          { id: 'left', value: 'left', name: 'left' },
          { id: 'right', value: 'right', name: 'right' },
          { id: 'top', value: 'top', name: 'top' },
          { id: 'bottom', value: 'bottom', name: 'bottom' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'Active Border Color',
              property: 'border-color',
              type: 'custom-color', // Заменено с color
              default: '#ffffff'
            },
            {
              name: 'Gap X',
              property: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              name: 'Active Color',
              property: 'color',
              type: 'custom-color', // Заменено с color
              default: '#ffffff'
            },
            {
              name: 'background-color',
              property: 'background-color',
              type: 'custom-color', // Заменено с color
              default: '#1976d2'
            }
          ]
        },
        {
          name: 'Size',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: 'auto'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            },
            {
              name: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            }
          ]
        },
        {
          name: 'Header Text',
          properties: [
            {
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'Color',
              property: 'color',
              type: 'custom-color', // Заменено с color
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-button':
        'display: inline-flex; align-items: center; justify-content: center; padding: 8px 16px; border: 1px solid var(--border-color, #ffffff); border-radius: 4px; background-color: var(--background-color, #1976d2); color: var(--color, #ffffff); font-size: var(--font-size, 16px); cursor: pointer; transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out, color 0.2s ease-in-out;',
      '.component-button:hover':
        'background-color: #1565c0; border-color: #1565c0;',
      '.component-button:disabled':
        'background-color: #e0e0e0; border-color: #e0e0e0; color: #a0a0a0; cursor: not-allowed;'
    },
    tagName: 'button'
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Components',
    html: `<label><input type="checkbox" data-component-id="checkbox"> Checkbox</label>`,
    attributes: { class: 'component-checkbox' },
    icon: "data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 1H5C2.79086 1 1 2.79086 1 5V15C1 17.2091 2.79086 19 5 19H15C17.2091 19 19 17.2091 19 15V5C19 2.79086 17.2091 1 15 1Z' stroke='%23ffffff' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/%3E%3Cpath d='M7 10L9.25 12L13 8' stroke='%23ffffff' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'label',
        type: 'text',
        label: 'Label text',
        value: 'Checkbox'
      },
      {
        name: 'checked',
        type: 'select',
        label: 'Checked',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Disabled',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'row-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              name: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              name: 'background-color',
              type: 'custom-color',
              default: '#ffffff'
            }, // Заменено с color
            { name: 'border-color', type: 'custom-color', default: '#d1d5db' } // Заменено с color
          ]
        },
        {
          name: 'Checkbox Dimension',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              name: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              name: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Checkbox Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            { name: 'color', type: 'custom-color', default: '#000000' } // Заменено с color
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-checkbox':
        'display: inline-flex; align-items: center; cursor: pointer; background-color: var(--background-color, #ffffff);',
      '.component-checkbox input[type="checkbox"]':
        'width: 16px; height: 16px; margin-right: 8px; border: 1px solid var(--border-color, #d1d5db); border-radius: 4px;',
      '.component-checkbox input[type="checkbox"]:checked':
        'background-color: #1976d2; border-color: #1976d2;',
      '.component-checkbox input[type="checkbox"]:disabled':
        'background-color: #f5f5f5; border-color: #e0e0e0; cursor: not-allowed;'
    }
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Components',
    html: `<input type="text" data-component-id="input" placeholder="Введите текст...">`,
    attributes: { class: 'component-input' },
    icon: "data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M6 1C6 0.44772 6.44772 0 7 0H13C13.5523 0 14 0.44772 14 1C14 1.55229 13.5523 2 13 2H11V18H13C13.5523 18 14 18.4477 14 19C14 19.5523 13.5523 20 13 20H7C6.44772 20 6 19.5523 6 19C6 18.4477 6.44772 18 7 18H9V2H7C6.44772 2 6 1.55228 6 1ZM5.788 4H6C6.55229 4 7 4.44772 7 5C7 5.55228 6.55229 6 6 6H5.83C4.95898 6 4.36686 6.0008 3.90945 6.03879C3.46401 6.07578 3.23663 6.1428 3.07805 6.22517C2.71277 6.41492 2.41493 6.71276 2.22517 7.07805C2.1428 7.23663 2.07578 7.46401 2.03879 7.90945C2.0008 8.3669 2 8.959 2 9.83V10.17C2 11.041 2.0008 11.6331 2.03879 12.0905C2.07578 12.536 2.1428 12.7634 2.22517 12.9219C2.41493 13.2872 2.71277 13.5851 3.07805 13.7748C3.23663 13.8572 3.46402 13.9242 3.90945 13.9612C4.36686 13.9992 4.95898 14 5.83 14H6C6.55229 14 7 14.4477 7 15C7 15.5523 6.55229 16 6 6H5.78798C4.96946 16 4.29393 16 3.74393 15.9543C3.17258 15.9069 2.64774 15.805 2.1561 15.5497C1.42553 15.1702 0.82985 14.5745 0.45035 13.8439C0.19496 13.3523 0.0931003 12.8274 0.0456503 12.2561C-1.96993e-05 11.7061 -9.70409e-06 11.0305 2.95911e-07 10.212V9.788C-9.70409e-06 8.9695 -1.96993e-05 8.2939 0.0456503 7.74393C0.0931003 7.17258 0.19496 6.64774 0.45035 6.1561C0.82985 5.42553 1.42553 4.82985 2.1561 4.45035C2.64774 4.19496 3.17258 4.0931 3.74393 4.04565C4.29393 3.99998 4.96947 3.99999 5.788 4ZM16.0905 6.03879C15.6331 6.0008 15.041 6 14.17 6H14C13.4477 6 13 5.55228 13 5C13 4.44772 13.4477 4 14 4H14.212C15.0305 3.99999 15.7061 3.99998 16.2561 4.04565C16.8274 4.0931 17.3523 4.19496 17.8439 4.45035C18.5745 4.82985 19.1702 5.42553 19.5497 6.1561C19.805 6.64774 19.9069 7.17258 19.9543 7.74393C20 8.2939 20 8.9695 20 9.788V10.212C20 11.0305 20 11.7061 19.9543 12.2561C19.9069 12.8274 19.805 13.3523 19.5497 13.8439C19.1702 14.5745 18.5745 15.1702 17.8439 15.5497C17.3523 15.805 16.8274 15.9069 16.2561 15.9543C15.7061 16 15.0305 16 14.212 16H14C13.4477 16 13 15.5523 13 15C13 14.4477 13.4477 14 14 14H14.17C15.041 14 15.6331 13.9992 16.0905 13.9612C16.536 13.9242 16.7634 13.8572 16.9219 13.7748C17.2872 13.5851 17.5851 13.2872 17.7748 12.9219C17.8572 12.7634 17.9242 12.536 17.9612 12.0905C17.9992 11.6331 18 11.041 18 10.17V9.83C18 8.959 17.9992 8.3669 17.9612 7.90945C17.9242 7.46401 17.8572 7.23663 17.7748 7.07805C17.5851 6.71277 17.2872 6.41492 16.9219 6.22517C16.7634 6.1428 16.536 6.07578 16.0905 6.03879Z' fill='%23ffffff'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'type',
        type: 'select',
        label: 'Тип поля',
        value: 'text',
        options: [
          { id: 'text', value: 'text', name: 'Text' },
          { id: 'email', value: 'email', name: 'Email' },
          { id: 'password', value: 'password', name: 'Password' },
          { id: 'number', value: 'number', name: 'Number' },
          { id: 'tel', value: 'tel', name: 'Tel' },
          { id: 'url', value: 'url', name: 'URL' }
        ]
      },
      {
        name: 'placeholder',
        type: 'text',
        label: 'Подсказка',
        value: 'Введите текст...'
      },
      {
        name: 'value',
        type: 'text',
        label: 'Значение',
        value: ''
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Отключен',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Размеры',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            },
            {
              name: 'padding',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '8px'
            },
            {
              name: 'margin',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            }
          ]
        },
        {
          name: 'Границы',
          properties: [
            {
              name: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            { name: 'border-color', type: 'custom-color', default: '#d1d5db' }, // Заменено с color
            {
              name: 'border-radius',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '4px'
            }
          ]
        },
        {
          name: 'Цвета',
          properties: [
            { name: 'color', type: 'custom-color', default: '#000000' }, // Заменено с color
            {
              name: 'background-color',
              type: 'custom-color',
              default: '#ffffff'
            } // Заменено с color
          ]
        },
        {
          name: 'Текст',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            { name: 'font-family', type: 'text', default: 'inherit' }
          ]
        },
        {
          name: 'Фокус',
          properties: [
            {
              name: 'box-shadow',
              type: 'text',
              default: '0 0 0 3px rgba(25, 118, 210, 0.2)'
            },
            { name: 'outline', type: 'text', default: 'none' }
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-input':
        'display: block; width: var(--width, 100%); height: var(--height, 40px); padding: var(--padding, 8px); margin: var(--margin, 0px); border: var(--border-width, 1px) solid var(--border-color, #d1d5db); border-radius: var(--border-radius, 4px); background-color: var(--background-color, #ffffff); color: var(--color, #000000); font-size: var(--font-size, 16px); font-family: var(--font-family, inherit); box-sizing: border-box; transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;',
      '.component-input:focus':
        'border-color: #1976d2; box-shadow: var(--box-shadow, 0 0 0 3px rgba(25, 118, 210, 0.2)); outline: var(--outline, none);',
      '.component-input:disabled':
        'background-color: #f5f5f5; border-color: #e0e0e0; color: #a0a0a0; cursor: not-allowed;'
    }
  },
  {
    id: 'label',
    name: 'Label Text',
    category: 'Components',
    html: `<label data-component-id="label">Some content</label>`,
    attributes: { class: 'component-label' },
    icon: "data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6.01902 5.55209L5.31202 4.84509M8.98002 18.1941L1.68202 10.8961C1.31202 10.5261 1.10202 10.0261 1.09502 9.50409L1.00002 2.01509C0.998277 1.88131 1.02334 1.74854 1.07373 1.6246C1.12412 1.50067 1.19882 1.38808 1.29342 1.29348C1.38802 1.19888 1.50061 1.12418 1.62454 1.07379C1.74848 1.0234 1.88125 0.998338 2.01502 1.00009L9.50402 1.09509C10.0268 1.10178 10.5263 1.31241 10.896 1.68209L18.194 8.98008C18.868 9.65308 19.386 10.9391 18.618 11.7071L11.708 18.6171C10.939 19.3861 9.65302 18.8671 8.98002 18.1941Z' stroke='%23ffffff' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'text',
        type: 'text',
        label: 'Text content',
        value: 'Some content'
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            { name: 'color', type: 'custom-color', default: '#000000' }, // Заменено с color
            {
              name: 'border-color',
              type: 'custom-color',
              default: 'transparent'
            } // Заменено с color
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: 'auto'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: 'auto'
            },
            {
              name: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Label Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            { name: 'color', type: 'custom-color', default: '#000000' } // Заменено с color
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-label':
        'display: block; color: var(--color, #000000); font-size: var(--font-size, 16px); width: var(--width, auto); height: var(--height, auto); min-width: var(--min-width, 0px); max-width: var(--max-width, none); border: 1px solid var(--border-color, transparent);'
    }
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'Components',
    html: `<label><input type="radio" data-component-id="radio" name="radio-group"> Radio option</label>`,
    attributes: { class: 'component-radio' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 22.5C6.21 22.5 1.5 17.79 1.5 12C1.5 6.21 6.21 1.5 12 1.5C17.79 1.5 22.5 6.21 22.5 12C22.5 17.79 17.79 22.5 12 22.5ZM12 3C7.035 3 3 7.035 3 12C3 16.965 7.035 21 12 21C16.965 21 21 16.965 21 12C21 7.035 16.965 3 12 3Z' fill='%23ffffff'/%3E%3Cpath d='M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z' fill='%23ffffff'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'label',
        type: 'text',
        label: 'Label text',
        value: 'Radio option'
      },
      {
        name: 'checked',
        type: 'select',
        label: 'Checked',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'name',
        type: 'text',
        label: 'Group name',
        value: 'radio-group'
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Disabled',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'row-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              name: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              name: 'background-color',
              type: 'custom-color',
              default: '#ffffff'
            }, // Заменено с color
            { name: 'border-color', type: 'custom-color', default: '#d1d5db' } // Заменено с color
          ]
        },
        {
          name: 'Radio Dimension',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              name: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              name: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Radio Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            { name: 'color', type: 'custom-color', default: '#000000' } // Заменено с color
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-radio':
        'display: inline-flex; align-items: center; cursor: pointer; background-color: var(--background-color, #ffffff);',
      '.component-radio input[type="radio"]':
        'width: 16px; height: 16px; margin-right: 8px; border: 1px solid var(--border-color, #d1d5db); border-radius: 50%;',
      '.component-radio input[type="radio"]:checked':
        'background-color: #1976d2; border-color: #1976d2;',
      '.component-radio input[type="radio"]:disabled':
        'background-color: #f5f5f5; border-color: #e0e0e0; cursor: not-allowed;'
    }
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Components',
    html: `<select data-component-id="select"><option value="">Option 1</option><option value="2">Option 2</option><option value="3">Option 3</option></select>`,
    attributes: { class: 'component-select' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_99_11489)'%3E%3Cpath d='M4.605 0H19.395C21.9295 0 24 2.21695 24 4.9303V19.0697C24 21.7825 21.9291 24 19.395 24H4.605C2.07047 24 0 21.783 0 19.0697V4.9303C0 2.22247 2.07609 0 4.605 0ZM11.5228 15.0935L7.81125 10.8925C7.56234 10.6105 7.57359 10.1653 7.83703 9.89824C7.96406 9.76975 8.12672 9.7055 8.28844 9.7055V9.70199H15.7116C16.0763 9.70199 16.372 10.0187 16.372 10.4092C16.372 10.6235 16.2825 10.8157 16.1414 10.9457L12.4772 15.0935C12.2283 15.3761 11.812 15.3882 11.5486 15.1211L11.5228 15.0935ZM19.395 2.26313H4.605C3.23109 2.26313 2.11359 3.45969 2.11359 4.9303V19.0697C2.11359 20.5343 3.23719 21.7369 4.605 21.7369H19.395C20.7623 21.7369 21.8864 20.5333 21.8864 19.0697V4.9303C21.8864 3.46571 20.7628 2.26313 19.395 2.26313Z' fill='%23ffffff'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_99_11489'%3E%3Crect width='24' height='24' fill='%23ffffff'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E",
    traits: [
      {
        name: 'options',
        type: 'text',
        label: 'Options',
        value: 'Option 1,Option 2,Option 3'
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Disabled',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Select',
        value: false
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Select Dimension',
          properties: [
            {
              name: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              name: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            },
            {
              name: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Select Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            { name: 'color', type: 'custom-color', default: '#000000' } // Заменено с color
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-select':
        'display: block; width: var(--width, 100%); height: var(--height, 40px); padding: 8px; border: var(--border-width, 1px) solid #d1d5db; border-radius: 4px; background-color: #ffffff; color: var(--color, #000000); font-size: var(--font-size, 16px); box-sizing: border-box; cursor: pointer; transition: border-color 0.2s ease-in-out;',
      '.component-select:focus':
        'border-color: #1976d2; box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2); outline: none;',
      '.component-select:disabled':
        'background-color: #f5f5f5; border-color: #e0e0e0; color: #a0a0a0; cursor: not-allowed;'
    }
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Components',
    html: `<label style="display: inline-flex; align-items: center; position: relative; cursor: pointer;"><input type="checkbox" data-component-id="switch" style="opacity: 0; width: 0; height: 0;" /><span class="switch-track"></span><span class="switch-thumb"></span></label>`,
    attributes: { class: 'component-switch' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M17.25 18C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6C13.9363 6 11.25 8.68629 11.25 12C11.25 15.3137 13.9363 18 17.25 18Z' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3Cpath d='M17.25 6H6.75C3.43629 6 0.75 8.68629 0.75 12C0.75 15.3137 3.43629 18 6.75 18H17.25C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6Z' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'label',
        type: 'text',
        label: 'Label text',
        value: 'Switch'
      },
      {
        name: 'checked',
        type: 'select',
        label: 'Checked',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Disabled',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'track-color-off',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#bdbdbd'
            },
            {
              name: 'track-color-on',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#1976d2'
            },
            {
              name: 'thumb-color',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#ffffff'
            },
            {
              name: 'speed-switching',
              type: 'number',
              property: 'transition-duration',
              units: ['ms'],
              default: '300ms'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'track-width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'rem'],
              default: '40px'
            },
            {
              name: 'track-height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'rem'],
              default: '20px'
            },
            {
              name: 'thumb-size',
              type: 'number',
              property: 'width',
              units: ['px', 'rem'],
              default: '16px'
            },
            {
              name: 'min-width',
              type: 'number',
              property: 'min-width',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'min-height',
              type: 'number',
              property: 'min-height',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              property: 'max-width',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              name: 'max-height',
              type: 'number',
              property: 'max-height',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Label Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'color',
              type: 'custom-color', // Заменено с color
              property: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-switch':
        'display: inline-flex; align-items: center; position: relative; cursor: pointer; user-select: none;',
      '.component-switch input[type="checkbox"]':
        'position: absolute; opacity: 0; width: 0; height: 0;',
      '.component-switch .switch-track':
        'display: inline-block; width: var(--track-width, 40px); height: var(--track-height, 20px); background-color: var(--track-color-off, #bdbdbd); border-radius: calc(var(--track-height, 20px) / 2); transition: background-color var(--speed-switching, 300ms);',
      '.component-switch .switch-thumb':
        'position: absolute; top: 2px; left: 2px; width: var(--thumb-size, 16px); height: var(--thumb-size, 16px); background-color: var(--thumb-color, #ffffff); border-radius: 50%; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4); transition: transform var(--speed-switching, 300ms);',
      '.component-switch input[type="checkbox"]:checked ~ .switch-track':
        'background-color: var(--track-color-on, #1976d2);',
      '.component-switch input[type="checkbox"]:checked ~ .switch-thumb':
        'transform: translateX(calc(var(--track-width, 40px) - var(--thumb-size, 16px) - 4px));',
      '.component-switch input[type="checkbox"]:disabled ~ .switch-track':
        'background-color: #e0e0e0; cursor: not-allowed;',
      '.component-switch input[type="checkbox"]:disabled ~ .switch-thumb':
        'background-color: #f5f5f5; box-shadow: none;',
      '.component-switch .switch-label':
        'margin-left: 8px; font-size: var(--font-size, 16px); color: var(--label-color, #000000);'
    }
  },
  {
    id: 'number',
    name: 'Number Input',
    category: 'Components',
    html: `<input type="number" data-component-id="number" placeholder="Enter number" />`,
    attributes: { class: 'component-number' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 9L12 5L16 9M16 15L12 19L8 15' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'min',
        type: 'number',
        label: 'Min Value',
        value: ''
      },
      {
        name: 'max',
        type: 'number',
        label: 'Max Value',
        value: ''
      },
      {
        name: 'step',
        type: 'number',
        label: 'Step',
        value: '1'
      },
      {
        name: 'text-mask',
        type: 'text',
        label: 'Text Mask',
        value: ''
      },
      {
        name: 'disabled',
        type: 'select',
        label: 'Disabled',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'border-color',
              type: 'custom-color', // Заменено с color
              property: 'border-color',
              default: '#d1d5db'
            },
            {
              name: 'color',
              type: 'custom-color', // Заменено с color
              property: 'color',
              default: '#000000'
            },
            {
              name: 'background-color',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#ffffff'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'rem'],
              default: '100%'
            },
            {
              name: 'height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'rem'],
              default: '40px'
            },
            {
              name: 'min-width',
              type: 'number',
              property: 'min-width',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'min-height',
              type: 'number',
              property: 'min-height',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              name: 'max-width',
              type: 'number',
              property: 'max-width',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              name: 'max-height',
              type: 'number',
              property: 'max-height',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          name: 'Number Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'color',
              type: 'custom-color', // Заменено с color
              property: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-number':
        'display: inline-block; padding: 8px 12px; border: 1px solid var(--border-color, #d1d5db); border-radius: 4px; background-color: var(--background-color, #ffffff); color: var(--color, #000000); font-size: var(--font-size, 16px); width: var(--width, 100%); height: var(--height, 40px); min-width: var(--min-width, 0px); min-height: var(--min-height, 0px); max-width: var(--max-width, none); max-height: var(--max-height, none); box-sizing: border-box; outline: none; transition: border-color 0.2s ease-in-out;',
      '.component-number:focus':
        'border-color: #1976d2; box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);',
      '.component-number:disabled':
        'background-color: #f5f5f5; border-color: #e0e0e0; color: #a0a0a0; cursor: not-allowed;'
    }
  },
  {
    id: 'link',
    name: 'Link',
    category: 'Components',
    html: `<a href="#" data-component-id="link">Link</a>`,
    attributes: { class: 'component-link' },
    icon: "data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 18C5.17157 18 3.75736 18 2.87868 17.1213C2 16.2426 2 14.8284 2 12C2 9.17157 2 7.75736 2.87868 6.87868C3.75736 6 5.17157 6 8 6C10.8284 6 12.2426 6 13.1213 6.87868C14 7.75736 14 9.17157 14 12' stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M10 12C10 14.8284 10 16.2426 10.8787 17.1213C11.7574 18 13.1716 18 16 18C18.8284 18 20.2426 18 21.1213 17.1213C22 16.2426 22 14.8284 22 12C22 9.17157 22 7.75736 21.1213 6.87868C20.2426 6 18.8284 6 16 6' stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
    traits: [
      {
        name: 'href',
        type: 'text',
        label: 'URL',
        value: '#'
      },
      {
        name: 'value',
        type: 'text',
        label: 'Value',
        value: 'Link'
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Link Text',
          properties: [
            {
              name: 'font-size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'color',
              type: 'custom-color', // Заменено с color
              property: 'color',
              default: '#1976d2'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.component-link':
        'display: inline-block; font-size: var(--font-size, 16px); color: var(--color, #1976d2); text-decoration: none; transition: color 0.2s ease-in-out, text-decoration 0.2s ease-in-out;',
      '.component-link:hover': 'text-decoration: underline; color: #1565c0;',
      '.component-link:visited': 'color: #6b21a8;',
      '.component-link:active': 'color: #0d47a1;'
    }
  },
  {
    id: 'download',
    name: 'Download',
    category: 'Components',
    html: `
      <div class="download-component">
        <input type="file" class="file-input">
        <button class="file-button">Upload File</button>
      </div>
    `,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M3 9L3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3L19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5L21 9M7 16L12 21M12 21L17 16M12 21L12 9" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    traits: [
      {
        name: 'multiple',
        type: 'select',
        label: 'Multiple Choice',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'text',
        type: 'text',
        label: 'Button Text',
        value: 'Upload File'
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'File Style',
          properties: [
            {
              name: 'Border Width',
              type: 'number',
              property: 'border-width',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'Border Type',
              type: 'select',
              property: 'border-style',
              options: [
                { value: 'solid', name: 'Solid' },
                { value: 'dashed', name: 'Dashed' },
                { value: 'dotted', name: 'Dotted' },
                { value: 'none', name: 'None' }
              ],
              default: 'solid'
            },
            {
              name: 'Border Color',
              type: 'custom-color', // Заменено с color
              property: 'border-color',
              default: '#636b74'
            },
            {
              name: 'Background Color',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#2A2A2A'
            }
          ]
        },
        {
          name: 'Button Style',
          properties: [
            {
              name: 'Border Width',
              type: 'number',
              property: 'border-width',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'Border Type',
              type: 'select',
              property: 'border-style',
              options: [
                { value: 'solid', name: 'Solid' },
                { value: 'dashed', name: 'Dashed' },
                { value: 'dotted', name: 'Dotted' },
                { value: 'none', name: 'None' }
              ],
              default: 'solid'
            },
            {
              name: 'Border Color',
              type: 'custom-color', // Заменено с color
              property: 'border-color',
              default: '#636b74'
            },
            {
              name: 'Background Color',
              type: 'custom-color', // Заменено с color
              property: 'background-color',
              default: '#1976d2'
            }
          ]
        },
        {
          name: 'Button Dimension',
          properties: [
            {
              name: 'Width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              name: 'Height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          name: 'File Dimension',
          properties: [
            {
              name: 'Width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'vw'],
              default: '200px'
            },
            {
              name: 'Height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'Width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'vw'],
              default: 'auto'
            },
            {
              name: 'Height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'vh'],
              default: 'auto'
            },
            {
              name: 'Min-Width',
              type: 'number',
              property: 'min-width',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              name: 'Min-Height',
              type: 'number',
              property: 'min-height',
              units: ['px', '%', 'vh'],
              default: '50px'
            },
            {
              name: 'Max-Width',
              type: 'number',
              property: 'max-width',
              units: ['px', '%', 'vw'],
              default: '300px'
            },
            {
              name: 'Max-Height',
              type: 'number',
              property: 'max-height',
              units: ['px', '%', 'vh'],
              default: '200px'
            }
          ]
        },
        {
          name: 'Text',
          properties: [
            {
              name: 'Font Size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'Color',
              type: 'custom-color', // Заменено с color
              property: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.download-component':
        'display: flex; flex-direction: column; gap: 10px;',
      '.download-component .file-input':
        'border: 1px solid #636b74; background-color: #2A2A2A; padding: 8px; border-radius: 4px; color: #ffffff; width: 200px;',
      '.download-component .file-button':
        'background-color: #1976d2; border: 1px solid #636b74; padding: 8px 16px; border-radius: 4px; color: #ffffff; cursor: pointer; width: 100px;'
    },
    tagName: 'download',
    script: `
    const button = this.querySelector('.file-button');
    const input = this.querySelector('.file-input');
    if (button && input) {
      button.addEventListener('click', () => {
        input.click();
        console.log('File input triggered via script');
      });
    }
  `
  },
  {
    id: 'upload',
    name: 'Upload',
    category: 'Components',
    html: `
      <div class="upload-component">
        <input type="file" class="file-input">
        <button class="file-button">Upload File</button>
      </div>
    `,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M3 15L3 19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21L19 21C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19L21 15M7 8L12 3M12 3L17 8M12 3L12 15" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'component-upload' },
    traits: [
      {
        name: 'multiple',
        type: 'select',
        label: 'Multiple Choice',
        value: 'false',
        options: [
          { id: 'true', value: 'true', name: 'True' },
          { id: 'false', value: 'false', name: 'False' }
        ]
      },
      {
        name: 'text',
        type: 'text',
        label: 'Button Text',
        value: 'Upload File'
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'Background Color',
              type: 'custom-color',
              property: 'background-color',
              default: '#2A2A2A'
            },
            {
              name: 'Border Color',
              type: 'custom-color',
              property: 'border-color',
              default: '#636b74'
            },
            {
              name: 'Border Width',
              type: 'number',
              property: 'border-width',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'Border Type',
              type: 'select',
              property: 'border-style',
              options: [
                { value: 'solid', name: 'Solid' },
                { value: 'dashed', name: 'Dashed' },
                { value: 'dotted', name: 'Dotted' },
                { value: 'none', name: 'None' }
              ],
              default: 'solid'
            },
            {
              name: 'Select Icon',
              type: 'select',
              property: 'background-image',
              options: [
                { value: 'none', name: 'None' },
                {
                  value:
                    "url(\"data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 10V12C2 12.3536 2.14051 12.6928 2.39052 12.9428C2.64054 13.1928 2.97971 13.3333 3.33333 13.3333H12.6667C13.0203 13.3333 13.3595 13.1928 13.6095 12.9428C13.8595 12.6928 14 12.3536 14 12V10M5.33333 5.33333L8 2.66667M8 2.66667L10.6667 5.33333M8 2.66667V10' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                  name: 'Upload Arrow'
                },
                {
                  value:
                    "url(\"data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 1.33334V14.6667M1.33334 8H14.6667' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                  name: 'Plus Icon'
                }
              ],
              default: 'none'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'Width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'vw'],
              default: 'auto'
            },
            {
              name: 'Height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'vh'],
              default: 'auto'
            },
            {
              name: 'Min-Width',
              type: 'number',
              property: 'min-width',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              name: 'Min-Height',
              type: 'number',
              property: 'min-height',
              units: ['px', '%', 'vh'],
              default: '50px'
            },
            {
              name: 'Max-Width',
              type: 'number',
              property: 'max-width',
              units: ['px', '%', 'vw'],
              default: '300px'
            },
            {
              name: 'Max-Height',
              type: 'number',
              property: 'max-height',
              units: ['px', '%', 'vh'],
              default: '200px'
            }
          ]
        },
        {
          name: 'Text',
          properties: [
            {
              name: 'Font Size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              name: 'Color',
              type: 'custom-color',
              property: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.upload-component': 'display: flex; flex-direction: column; gap: 10px;',
      '.upload-component .file-input':
        'border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74); background-color: var(--background-color, #2A2A2A); padding: 8px; border-radius: 4px; color: var(--color, #ffffff); width: 200px; background-image: var(--background-image, none); background-repeat: no-repeat; background-position: right 8px center;',
      '.upload-component .file-button':
        'background-color: #1976d2; border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74); padding: 8px 16px; border-radius: 4px; color: var(--color, #ffffff); font-size: var(--font-size, 16px); cursor: pointer; width: 100px;'
    },
    tagName: 'upload'
  },
  {
    id: 'choice-chips',
    name: 'Choice Chips',
    category: 'Components',
    html: `
      <div class="choice-chips-component">
        <button class="chip chip-active">Option 1</button>
        <button class="chip chip-inactive">Option 2</button>
      </div>
    `,
    icon: 'data:image/svg+xml,%3Csvg width="28" height="16" viewBox="0 0 28 16" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M6.37921 1.5C11.4322 1.81232 16.4972 1.5 21.5524 1.5C24.0047 1.5 25.7457 4.48417 25.9072 6.27099C26.0686 8.0578 26.451 13.1265 22.5926 13.9136C18.7342 14.7006 8.58808 14.5715 6.60803 14.2426C4.62798 13.9136 2 13.1884 2 8.0578C2 2.92717 4.41064 1.66072 4.84328 1.66072" stroke="%23ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'component-choice-chips' },
    traits: [
      {
        name: 'text-active',
        type: 'text',
        label: 'Active Chip Text',
        value: 'Option 1'
      },
      {
        name: 'text-inactive',
        type: 'text',
        label: 'Inactive Chip Text',
        value: 'Option 2'
      }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Style',
          properties: [
            {
              name: 'Background Color',
              type: 'custom-color',
              property: 'background-color',
              default: '#2A2A2A'
            },
            {
              name: 'Border Color',
              type: 'custom-color',
              property: 'border-color',
              default: '#636b74'
            },
            {
              name: 'Border Width',
              type: 'number',
              property: 'border-width',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'Border Type',
              type: 'select',
              property: 'border-style',
              options: [
                { value: 'solid', name: 'Solid' },
                { value: 'dashed', name: 'Dashed' },
                { value: 'dotted', name: 'Dotted' },
                { value: 'none', name: 'None' }
              ],
              default: 'solid'
            }
          ]
        },
        {
          name: 'Style for Active',
          properties: [
            {
              name: 'Background Color',
              type: 'custom-color',
              property: 'background-color',
              default: '#1976d2'
            },
            {
              name: 'Border Color',
              type: 'custom-color',
              property: 'border-color',
              default: '#1565c0'
            },
            {
              name: 'Border Width',
              type: 'number',
              property: 'border-width',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              name: 'Border Type',
              type: 'select',
              property: 'border-style',
              options: [
                { value: 'solid', name: 'Solid' },
                { value: 'dashed', name: 'Dashed' },
                { value: 'dotted', name: 'Dotted' },
                { value: 'none', name: 'None' }
              ],
              default: 'solid'
            }
          ]
        },
        {
          name: 'Dimension',
          properties: [
            {
              name: 'Width',
              type: 'number',
              property: 'width',
              units: ['px', '%', 'vw'],
              default: 'auto'
            },
            {
              name: 'Height',
              type: 'number',
              property: 'height',
              units: ['px', '%', 'vh'],
              default: '36px'
            },
            {
              name: 'Min-Width',
              type: 'number',
              property: 'min-width',
              units: ['px', '%', 'vw'],
              default: '80px'
            },
            {
              name: 'Min-Height',
              type: 'number',
              property: 'min-height',
              units: ['px', '%', 'vh'],
              default: '36px'
            },
            {
              name: 'Max-Width',
              type: 'number',
              property: 'max-width',
              units: ['px', '%', 'vw'],
              default: '200px'
            },
            {
              name: 'Max-Height',
              type: 'number',
              property: 'max-height',
              units: ['px', '%', 'vh'],
              default: '60px'
            }
          ]
        },
        {
          name: 'Text',
          properties: [
            {
              name: 'Font Size',
              type: 'number',
              property: 'font-size',
              units: ['px', 'rem', 'em'],
              default: '14px'
            },
            {
              name: 'Color',
              type: 'custom-color',
              property: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    defaultStyles: {
      '.choice-chips-component':
        'display: flex; gap: 8px; align-items: center;',
      '.choice-chips-component .chip':
        'border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74); ' +
        'background-color: var(--background-color, #2A2A2A); ' +
        'padding: 8px 16px; border-radius: 18px; color: var(--color, #ffffff); ' +
        'font-size: var(--font-size, 14px); cursor: pointer; text-align: center; ' +
        'width: var(--width, auto); height: var(--height, 36px); ' +
        'min-width: var(--min-width, 80px); min-height: var(--min-height, 36px); ' +
        'max-width: var(--max-width, 200px); max-height: var(--max-height, 60px); ' +
        'transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out;',
      '.choice-chips-component .chip-active':
        'background-color: var(--active-background-color, #1976d2); ' +
        'border: var(--active-border-width, 1px) var(--active-border-style, solid) var(--active-border-color, #1565c0);',
      '.choice-chips-component .chip-inactive':
        'background-color: var(--background-color, #2A2A2A); ' +
        'border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74);',
      '.choice-chips-component .chip:hover':
        'background-color: #3a3a92; border-color: #3a3a92;'
    },
    tagName: 'choice-chips',
    script: `
      const chips = this.querySelectorAll('.chip');
      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          chips.forEach(c => c.classList.remove('chip-active'));
          chips.forEach(c => c.classList.add('chip-inactive'));
          chip.classList.remove('chip-inactive');
          chip.classList.add('chip-active');
          console.log('Chip selected:', chip.textContent);
        });
      });
    `
  }
];
