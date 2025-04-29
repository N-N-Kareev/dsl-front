export interface StyleProperty {
  id: string;
  name: string;
  property: string;
  type: 'color' | 'number' | 'composite' | 'select' | 'text';
  units?: string[];
  options?: { id: string; name: string; value: string }[];
  properties?: StyleProperty[];
  default?: string;
}

export interface StyleSector {
  id: string;
  name: string;
  open?: boolean;
  properties: StyleProperty[];
}

export interface Trait {
  id: string;
  name: string;
  type: 'text' | 'select' | 'number' | 'checkbox' | 'file';
  label: string;
  changeProp?: boolean;
  options?: { id: string; name: string; value: string }[];
  value?: string | number | boolean;
}

export interface ComponentContent {
  type?: string;
  tagName?: string;
  attributes?: Record<string, string>;
  content?: string;
  styles?: string;
  droppable?: boolean;
  components?: any;
  [key: string]: any;
}

export interface ComponentConfig {
  id: string;
  label: string;
  category: string;
  type: string;
  content: string | ComponentContent;
  styleConfig: {
    sectors: StyleSector[];
  };
  traits: Trait[];
  styles?: string;
  tagName?: string;
  block?: boolean;
  icon?: string;
  script?: string;
  attributes?: Record<string, string>;
}

export const components: ComponentConfig[] = [
  // Button Component
  {
    id: '1',
    type: 'custom-button',
    label: 'Button',
    category: 'Components',
    content: `<button>Enter text</button>`,
    tagName: 'button',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="3" y="6" width="18" height="12" rx="2"/%3E%3C/svg%3E',
    attributes: { class: 'component-button', 'data-component-id': '1' },
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'column-gap',
              name: 'Gap X',
              property: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: 'auto'
            },
            {
              id: 'color',
              name: 'Text Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#1976d2'
            }
          ]
        },
        {
          id: 'Size',
          name: 'Size',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '200px'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Text',
        changeProp: true,
        value: 'Enter text'
      },
      {
        id: 'position',
        name: 'position',
        type: 'select',
        label: 'Button Position',
        changeProp: true,
        value: 'right',
        options: [
          { id: 'left', name: 'Left', value: 'left' },
          { id: 'right', name: 'Right', value: 'right' },
          { id: 'top', name: 'Top', value: 'top' },
          { id: 'bottom', name: 'Bottom', value: 'bottom' }
        ]
      }
    ],
    styles: `
      .component-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 8px 16px;
        border: 1px solid var(--border-color, #ffffff);
        border-radius: 4px;
        background-color: var(--background-color, #1976d2);
        color: var(--color, #ffffff);
        font-size: 16px;
        cursor: pointer;
        transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out, color 0.2s ease-in-out;
      }
      .component-button:hover {
        background-color: #1565c0;
        border-color: #1565c0;
      }
      .component-button:disabled {
        background-color: #e0e0e0;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `
  },
  // Checkbox Component
  {
    id: '2',
    type: 'custom-checkbox',
    label: 'Checkbox',
    category: 'Components',
    content: `<label><input type="checkbox" checked="fale">Checkbox</label>`,
    tagName: 'input',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M15 1H5C2.79086 1 1 2.79086 1 5V15C1 17.2091 2.79086 19 5 19H15C17.2091 19 19 17.2091 19 15V5C19 2.79086 17.2091 1 15 1Z" stroke="%23ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/%3E%3Cpath d="M7 10L9.25 12L13 8" stroke="%23ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/%3E%3C/svg%3E',
    attributes: {
      type: 'checkbox',
      class: 'form-checkbox',
      checked: 'false'
    },
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'row-gap',
              name: 'Row Gap',
              property: 'row-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              id: 'column-gap',
              name: 'Column Gap',
              property: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#d1d5db'
            }
          ]
        },
        {
          id: 'Checkbox Dimension',
          name: 'Checkbox Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Checkbox Text',
          name: 'Checkbox Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'label',
        name: 'label',
        type: 'text',
        label: 'Label Text',
        changeProp: true,
        value: 'Checkbox'
      },
      {
        id: 'checked',
        name: 'checked',
        type: 'checkbox',
        label: 'Checked',
        changeProp: true,
        value: false
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .component-checkbox {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        background-color: var(--background-color, #ffffff);
      }
      .component-checkbox input[type="checkbox"] {
        width: 16px;
        height: 16px;
        margin-right: 8px;
        border: 1px solid var(--border-color, #d1d5db);
        border-radius: 4px;
      }
      .component-checkbox input[type="checkbox"]:checked {
        background-color: #1976d2;
        border-color: #1976d2;
      }
      .component-checkbox input[type="checkbox"]:disabled {
        background-color: #f5f5f5;
        border-color: #e0e0e0;
        cursor: not-allowed;
      }
      .component-checkbox span {
        font-size: var(--font-size, 16px);
        color: var(--color, #000000);
      }
    `
  },
  // Input Component
  {
    id: '3',
    type: 'custom-input',
    label: 'Input',
    category: 'Components',
    content: `<input type="text" placeholder="Введите текст...">`,
    tagName: 'input',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath fill-rule="evenodd" clip-rule="evenodd" d="M6 1C6 0.44772 6.44772 0 7 0H13C13.5523 0 14 0.44772 14 1C14 1.55229 13.5523 2 13 2H11V18H13C13.5523 18 14 18.4477 14 19C14 19.5523 13.5523 20 13 20H7C6.44772 20 6 19.5523 6 19C6 18.4477 6.44772 18 7 18H9V2H7C6.44772 2 6 1.55228 6 1ZM5.788 4H6C6.55229 4 7 4.44772 7 5C7 5.55228 6.55229 6 6 6H5.83C4.95898 6 4.36686 6.0008 3.90945 6.03879C3.46401 6.07578 3.23663 6.1428 3.07805 6.22517C2.71277 6.41492 2.41493 6.71276 2.22517 7.07805C2.1428 7.23663 2.07578 7.46401 2.03879 7.90945C2.0008 8.3669 2 8.959 2 9.83V10.17C2 11.041 2.0008 11.6331 2.03879 12.0905C2.07578 12.536 2.1428 12.7634 2.22517 12.9219C2.41493 13.2872 2.71277 13.5851 3.07805 13.7748C3.23663 13.8572 3.46402 13.9242 3.90945 13.9612C4.36686 13.9992 4.95898 14 5.83 14H6C6.55229 14 7 14.4477 7 15C7 15.5523 6.55229 16 6 6H5.78798C4.96946 16 4.29393 16 3.74393 15.9543C3.17258 15.9069 2.64774 15.805 2.1561 15.5497C1.42553 15.1702 0.82985 14.5745 0.45035 13.8439C0.19496 13.3523 0.0931003 12.8274 0.0456503 12.2561C-1.96993e-05 11.7061 -9.70409e-06 11.0305 2.95911e-07 10.212V9.788C-9.70409e-06 8.9695 -1.96993e-05 8.2939 0.0456503 7.74393C0.0931003 7.17258 0.19496 6.64774 0.45035 6.1561C0.82985 5.42553 1.42553 4.82985 2.1561 4.45035C2.64774 4.19496 3.17258 4.0931 3.74393 4.04565C4.29393 3.99998 4.96947 3.99999 5.788 4ZM16.0905 6.03879C15.6331 6.0008 15.041 6 14.17 6H14C13.4477 6 13 5.55228 13 5C13 4.44772 13.4477 4 14 4H14.212C15.0305 3.99999 15.7061 3.99998 16.2561 4.04565C16.8274 4.0931 17.3523 4.19496 17.8439 4.45035C18.5745 4.82985 19.1702 5.42553 19.5497 6.1561C19.805 6.64774 19.9069 7.17258 19.9543 7.74393C20 8.2939 20 8.9695 20 9.788V10.212C20 11.0305 20 11.7061 19.9543 12.2561C19.9069 12.8274 19.805 13.3523 19.5497 13.8439C19.1702 14.5745 18.5745 15.1702 17.8439 15.5497C17.3523 15.805 16.8274 15.9069 16.2561 15.9543C15.7061 16 15.0305 16 14.212 16H14C13.4477 16 13 15.5523 13 15C13 14.4477 13.4477 14 14 14H14.17C15.041 14 15.6331 13.9992 16.0905 13.9612C16.536 13.9242 16.7634 13.8572 16.9219 13.7748C17.2872 13.5851 17.5851 13.2872 17.7748 12.9219C17.8572 12.7634 17.9242 12.536 17.9612 12.0905C17.9992 11.6331 18 11.041 18 10.17V9.83C18 8.959 17.9992 8.3669 17.9612 7.90945C17.9242 7.46401 17.8572 7.23663 17.7748 7.07805C17.5851 6.71277 17.2872 6.41492 16.9219 6.22517C16.7634 6.1428 16.536 6.07578 16.0905 6.03879Z" fill="%23ffffff"/%3E%3C/svg%3E',
    attributes: { class: 'component-input', 'data-component-id': '3' },
    styleConfig: {
      sectors: [
        {
          id: 'Sizes',
          name: 'Sizes',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            },
            {
              id: 'padding',
              name: 'Padding',
              property: 'padding',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '8px'
            },
            {
              id: 'margin',
              name: 'Margin',
              property: 'margin',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            }
          ]
        },
        {
          id: 'Borders',
          name: 'Borders',
          open: false,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#d1d5db'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '4px'
            }
          ]
        },
        {
          id: 'Colors',
          name: 'Colors',
          open: false,
          properties: [
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        },
        {
          id: 'Text',
          name: 'Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'font-family',
              name: 'Font Family',
              property: 'font-family',
              type: 'text',
              default: 'inherit'
            }
          ]
        },
        {
          id: 'Focus',
          name: 'Focus',
          open: false,
          properties: [
            {
              id: 'box-shadow',
              name: 'Box Shadow',
              property: 'box-shadow',
              type: 'text',
              default: '0 0 0 3px rgba(25, 118, 210, 0.2)'
            },
            {
              id: 'outline',
              name: 'Outline',
              property: 'outline',
              type: 'text',
              default: 'none'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'type',
        name: 'type',
        type: 'select',
        label: 'Тип поля',
        changeProp: true,
        value: 'text',
        options: [
          { id: 'text', name: 'Text', value: 'text' },
          { id: 'email', name: 'Email', value: 'email' },
          { id: 'password', name: 'Password', value: 'password' },
          { id: 'number', name: 'Number', value: 'number' },
          { id: 'tel', name: 'Tel', value: 'tel' },
          { id: 'url', name: 'URL', value: 'url' }
        ]
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        type: 'text',
        label: 'Подсказка',
        changeProp: true,
        value: 'Введите текст...'
      },
      {
        id: 'value',
        name: 'value',
        type: 'text',
        label: 'Значение',
        changeProp: true,
        value: ''
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Отключен',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .component-input {
        display: block;
        width: var(--width, 100%);
        height: var(--height, 40px);
        padding: var(--padding, 8px);
        margin: var(--margin, 0px);
        border: var(--border-width, 1px) solid var(--border-color, #d1d5db);
        border-radius: var(--border-radius, 4px);
        background-color: var(--background-color, #ffffff);
        color: var(--color, #000000);
        font-size: var(--font-size, 16px);
        font-family: var(--font-family, inherit);
        box-sizing: border-box;
        transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
      }
      .component-input:focus {
        border-color: #1976d2;
        box-shadow: var(--box-shadow, 0 0 0 3px rgba(25, 118, 210, 0.2));
        outline: var(--outline, none);
      }
      .component-input:disabled {
        background-color: #f5f5f5;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `
  },
  // Label Component
  {
    id: '4',
    type: 'custom-label',
    label: 'Label Text',
    category: 'Components',
    content: `<label>Some content</label>`,
    tagName: 'label',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M6.01902 5.55209L5.31202 4.84509M8.98002 18.1941L1.68202 10.8961C1.31202 10.5261 1.10202 10.0261 1.09502 9.50409L1.00002 2.01509C0.998277 1.88131 1.02334 1.74854 1.07373 1.6246C1.12412 1.50067 1.19882 1.38808 1.29342 1.29348C1.38802 1.19888 1.50061 1.12418 1.62454 1.07379C1.74848 1.0234 1.88125 0.998338 2.01502 1.00009L9.50402 1.09509C10.0268 1.10178 10.5263 1.31241 10.896 1.68209L18.194 8.98008C18.868 9.65308 19.386 10.9391 18.618 11.7071L11.708 18.6171C10.939 19.3861 9.65302 18.8671 8.98002 18.1941Z" stroke="%23ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'component-label', 'data-component-id': '4' },
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: 'transparent'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Label Text',
          name: 'Label Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Text Content',
        changeProp: true,
        value: 'Some content'
      }
    ],
    styles: `
      .component-label {
        display: block;
        color: var(--color, #000000);
        font-size: var(--font-size, 16px);
        width: var(--width, auto);
        height: var(--height, auto);
        min-width: var(--min-width, 0px);
        max-width: var(--max-width, none);
        border: 1px solid var(--border-color, transparent);
      }
    `
  },
  // Radio Component
  {
    id: '5',
    type: 'custom-radio',
    label: 'Radio',
    category: 'Components',
    content: `<label><input type="radio" name="radio-group">Radio option</label>`,
    tagName: 'input',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M12 22.5C6.21 22.5 1.5 17.79 1.5 12C1.5 6.21 6.21 1.5 12 1.5C17.79 1.5 22.5 6.21 22.5 12C22.5 17.79 17.79 22.5 12 22.5ZM12 3C7.035 3 3 7.035 3 12C3 16.965 7.035 21 12 21C16.965 21 21 16.965 21 12C21 7.035 16.965 3 12 3Z" fill="%23ffffff"/%3E%3Cpath d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" fill="%23ffffff"/%3E%3C/svg%3E',
    attributes: {
      type: 'radio',
      class: 'form-radio'
    },

    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'row-gap',
              name: 'Row Gap',
              property: 'row-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              id: 'column-gap',
              name: 'Column Gap',
              property: 'column-gap',
              type: 'number',
              units: ['px', 'rem', '%'],
              default: '0px'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#d1d5db'
            }
          ]
        },
        {
          id: 'Radio Dimension',
          name: 'Radio Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Radio Text',
          name: 'Radio Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'label',
        name: 'label',
        type: 'text',
        label: 'Label Text',
        changeProp: true,
        value: 'Radio option'
      },
      {
        id: 'checked',
        name: 'checked',
        type: 'checkbox',
        label: 'Checked',
        changeProp: true,
        value: false
      },
      {
        id: 'name',
        name: 'name',
        type: 'text',
        label: 'Group Name',
        changeProp: true,
        value: 'radio-group'
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .component-radio {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        background-color: var(--background-color, #ffffff);
      }
      .component-radio input[type="radio"] {
        width: 16px;
        height: 16px;
        margin-right: 8px;
        border: 1px solid var(--border-color, #d1d5db);
        border-radius: 50%;
      }
      .component-radio input[type="radio"]:checked {
        background-color: #1976d2;
        border-color: #1976d2;
      }
      .component-radio input[type="radio"]:disabled {
        background-color: #f5f5f5;
        border-color: #e0e0e0;
        cursor: not-allowed;
      }
      .component-radio span {
        font-size: var(--font-size, 16px);
        color: var(--color, #000000);
      }
    `
  },
  // Select Component
  {
    id: '6',
    type: 'custom-select',
    label: 'Select',
    category: 'Components',
    content: `<select><option value="">Option 1</option><option value="2">Option 2</option><option value="3">Option 3</option></select>`,
    tagName: 'select',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cg clip-path="url(%23clip0_99_11489)"%3E%3Cpath d="M4.605 0H19.395C21.9295 0 24 2.21695 24 4.9303V19.0697C24 21.7825 21.9291 24 19.395 24H4.605C2.07047 24 0 21.783 0 19.0697V4.9303C0 2.22247 2.07609 0 4.605 0ZM11.5228 15.0935L7.81125 10.8925C7.56234 10.6105 7.57359 10.1653 7.83703 9.89824C7.96406 9.76975 8.12672 9.7055 8.28844 9.7055V9.70199H15.7116C16.0763 9.70199 16.372 10.0187 16.372 10.4092C16.372 10.6235 16.2825 10.8157 16.1414 10.9457L12.4772 15.0935C12.2283 15.3761 11.812 15.3882 11.5486 15.1211L11.5228 15.0935ZM19.395 2.26313H4.605C3.23109 2.26313 2.11359 3.45969 2.11359 4.9303V19.0697C2.11359 20.5343 3.23719 21.7369 4.605 21.7369H19.395C20.7623 21.7369 21.8864 20.5333 21.8864 19.0697V4.9303C21.8864 3.46571 20.7628 2.26313 19.395 2.26313Z" fill="%23ffffff"/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id="clip0_99_11489"%3E%3Crect width="24" height="24" fill="%23ffffff"/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E',
    attributes: { class: 'component-select', 'data-component-id': '6' },
    styleConfig: {
      sectors: [
        {
          id: 'Select Dimension',
          name: 'Select Dimension',
          open: true,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem', 'vw'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem', 'vh'],
              default: '40px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Select Text',
          name: 'Select Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'options',
        name: 'options',
        type: 'text',
        label: 'Options (comma-separated)',
        changeProp: true,
        value: 'Option 1,Option 2,Option 3'
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      },
      {
        id: 'multiple',
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Select',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .component-select {
        display: block;
        width: var(--width, 100%);
        height: var(--height, 40px);
        padding: 8px;
        border: var(--border-width, 1px) solid #d1d5db;
        border-radius: 4px;
        background-color: #ffffff;
        color: var(--color, #000000);
        font-size: var(--font-size, 16px);
        box-sizing: border-box;
        cursor: pointer;
        transition: border-color 0.2s ease-in-out;
      }
      .component-select:focus {
        border-color: #1976d2;
        box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);
        outline: none;
      }
      .component-select:disabled {
        background-color: #f5f5f5;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `
  },
  // Switch Component
  // {
  //   id: '7',
  //   type: 'custom-switch',
  //   label: 'Switch',
  //   category: 'Components',
  //   content: `<label style="display: inline-flex; align-items: center; position: relative; cursor: pointer;"><input type="checkbox" style="opacity: 0; width: 0; height: 0;" /><span class="switch-track"></span><span class="switch-thumb"></span>Switch</label>`,
  //   tagName: 'input',
  //   block: true,
  //   icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M17.25 18C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6C13.9363 6 11.25 8.68629 11.25 12C11.25 15.3137 13.9363 18 17.25 18Z" stroke="%23ffffff" stroke-width="1.5" stroke-linejoin="round"/%3E%3Cpath d="M17.25 6H6.75C3.43629 6 0.75 8.68629 0.75 12C0.75 15.3137 3.43629 18 6.75 18H17.25C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6Z" stroke="%23ffffff" stroke-width="1.5" stroke-linejoin="round"/%3E%3C/svg%3E',
  //   attributes: {
  //     type: 'checkbox',
  //     class: 'form-switch'
  //   },
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'Styles',
  //         name: 'Style',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'track-color-off',
  //             name: 'Track Color Off',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#bdbdbd'
  //           },
  //           {
  //             id: 'track-color-on',
  //             name: 'Track Color On',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#1976d2'
  //           },
  //           {
  //             id: 'thumb-color',
  //             name: 'Thumb Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#ffffff'
  //           },
  //           {
  //             id: 'speed-switching',
  //             name: 'Speed Switching',
  //             property: 'transition-duration',
  //             type: 'number',
  //             units: ['ms'],
  //             default: '300ms'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'Dimension',
  //         name: 'Dimension',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'track-width',
  //             name: 'Track Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', '%', 'rem'],
  //             default: '40px'
  //           },
  //           {
  //             id: 'track-height',
  //             name: 'Track Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['px', '%', 'rem'],
  //             default: '20px'
  //           },
  //           {
  //             id: 'thumb-size',
  //             name: 'Thumb Size',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: '16px'
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: '0px'
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: '0px'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 'none'
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 'none'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'Label Text',
  //         name: 'Label Text',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             units: ['px', 'rem', 'em'],
  //             default: '16px'
  //           },
  //           {
  //             id: 'color',
  //             name: 'Color',
  //             property: 'color',
  //             type: 'color',
  //             default: '#000000'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   traits: [
  //     {
  //       id: 'label',
  //       name: 'label',
  //       type: 'text',
  //       label: 'Label Text',
  //       changeProp: true,
  //       value: 'Switch'
  //     },
  //     {
  //       id: 'checked',
  //       name: 'checked',
  //       type: 'checkbox',
  //       label: 'Checked',
  //       changeProp: true,
  //       value: false
  //     },
  //     {
  //       id: 'disabled',
  //       name: 'disabled',
  //       type: 'checkbox',
  //       label: 'Disabled',
  //       changeProp: true,
  //       value: false
  //     }
  //   ],
  //   styles: `
  //     .component-switch {
  //       display: inline-flex;
  //       align-items: center;
  //       position: relative;
  //       cursor: pointer;
  //       user-select: none;
  //     }
  //     .component-switch input[type="checkbox"] {
  //       position: absolute;
  //       opacity: 0;
  //       width: 0;
  //       height: 0;
  //     }
  //     .component-switch .switch-track {
  //       display: inline-block;
  //       width: var(--track-width, 40px);
  //       height: var(--track-height, 20px);
  //       background-color: var(--track-color-off, #bdbdbd);
  //       border-radius: calc(var(--track-height, 20px) / 2);
  //       transition: background-color var(--speed-switching, 300ms);
  //     }
  //     .component-switch .switch-thumb {
  //       position: absolute;
  //       top: 2px;
  //       left: 2px;
  //       width: var(--thumb-size, 16px);
  //       height: var(--thumb-size, 16px);
  //       background-color: var(--thumb-color, #ffffff);
  //       border-radius: 50%;
  //       box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  //       transition: transform var(--speed-switching, 300ms);
  //     }
  //     .component-switch input[type="checkbox"]:checked ~ .switch-track {
  //       background-color: var(--track-color-on, #1976d2);
  //     }
  //     .component-switch input[type="checkbox"]:checked ~ .switch-thumb {
  //       transform: translateX(calc(var(--track-width, 40px) - var(--thumb-size, 16px) - 4px));
  //     }
  //     .component-switch input[type="checkbox"]:disabled ~ .switch-track {
  //       background-color: #e0e0e0;
  //       cursor: not-allowed;
  //     }
  //     .component-switch input[type="checkbox"]:disabled ~ .switch-thumb {
  //       background-color: #f5f5f5;
  //       box-shadow: none;
  //     }
  //     .component-switch span:not(.switch-track):not(.switch-thumb) {
  //       margin-left: 8px;
  //       font-size: var(--font-size, 16px);
  //       color: var(--color, #000000);
  //     }
  //   `
  // },

  {
    id: '7',
    type: 'custom-switch',
    label: 'Switch',
    category: 'Components',
    content: `<label style="display: inline-flex; align-items: center; position: relative; cursor: pointer;"><input type="checkbox" style="opacity: 0; width: 0; height: 0;" /><span class="switch-track"></span><span class="switch-thumb"></span>Switch</label>`,
    tagName: 'input',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M17.25 18C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6C13.9363 6 11.25 8.68629 11.25 12C11.25 15.3137 13.9363 18 17.25 18Z" stroke="%23ffffff" stroke-width="1.5" stroke-linejoin="round"/%3E%3Cpath d="M17.25 6H6.75C3.43629 6 0.75 8.68629 0.75 12C0.75 15.3137 3.43629 18 6.75 18H17.25C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6Z" stroke="%23ffffff" stroke-width="1.5" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: {
      type: 'checkbox',
      class: 'form-switch'
    },
    styleConfig: {
      sectors: [
        {
          id: 'Styles',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'track-color-off',
              name: 'Track Color Off',
              property: '--track-color-off',
              type: 'color',
              default: '#bdbdbd'
            },
            {
              id: 'track-color-on',
              name: 'Track Color On',
              property: '--track-color-on',
              type: 'color',
              default: '#1976d2'
            },
            {
              id: 'thumb-color',
              name: 'Thumb Color',
              property: '--thumb-color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'speed-switching',
              name: 'Speed Switching',
              property: '--speed-switching',
              type: 'number',
              units: ['ms'],
              default: '300ms'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: false,
          properties: [
            {
              id: 'track-width',
              name: 'Track Width',
              property: '--track-width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: '40px'
            },
            {
              id: 'track-height',
              name: 'Track Height',
              property: '--track-height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: '20px'
            },
            {
              id: 'thumb-size',
              name: 'Thumb Size',
              property: '--thumb-size',
              type: 'number',
              units: ['px', 'rem'],
              default: '16px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Label Text',
          name: 'Label Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: '--font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: '--color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'label',
        name: 'label',
        type: 'text',
        label: 'Label Text',
        changeProp: true,
        value: 'Switch'
      },
      {
        id: 'checked',
        name: 'checked',
        type: 'checkbox',
        label: 'Checked',
        changeProp: true,
        value: false
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .form-switch {
        display: inline-flex !impotant;
        align-items: center !impotant;
        position: relative !impotant;
        cursor: pointer !impotant;
        user-select: none !impotant;
      }
      .form-switch input[type="checkbox"] {
        position: absolute !impotant;
        opacity: 0 !impotant;
        width: 0 !impotant;
        height: 0 !impotant;
      }
      .form-switch .switch-track {
        display: inline-block !impotant;
        width: var(--track-width, 40px) !impotant;
        height: var(--track-height, 20px) !impotant;
        background-color: var(--track-color-off, #bdbdbd) !impotant;
        border-radius: calc(var(--track-height, 20px) / 2) !impotant;
        transition: background-color var(--speed-switching, 300ms) !impotant;
      }
      .form-switch .switch-thumb {
        position: absolute !impotant;
        top: 2px !impotant;
        left: 2px !impotant;
        width: var(--thumb-size, 16px) !impotant;
        height: var(--thumb-size, 16px) !impotant;
        background-color: var(--thumb-color, #ffffff) !impotant;
        border-radius: 50% !impotant;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4) !impotant;
        transition: transform var(--speed-switching, 300ms) !impotant;
      }
      .form-switch input[type="checkbox"]:checked ~ .switch-track {
        background-color: var(--track-color-on, #1976d2) !impotant;
      }
      .form-switch input[type="checkbox"]:checked ~ .switch-thumb {
        transform: translateX(calc(var(--track-width, 40px) - var(--thumb-size, 16px) - 4px)) !impotant;
      }
      .form-switch input[type="checkbox"]:disabled ~ .switch-track {
        background-color: #e0e0e0 !impotant;
        cursor: not-allowed !impotant;
      }
      .form-switch input[type="checkbox"]:disabled ~ .switch-thumb {
        background-color: #f5f5f5 !impotant;
        box-shadow: none !impotant;
      }
      .form-switch span:not(.switch-track):not(.switch-thumb) {
        margin-left: 8px !impotant;
        font-size: var(--font-size, 16px) !impotant;
        color: var(--color, #000000) !impotant;
      }
    `
  },
  // Number Component
  {
    id: '8',
    type: 'custom-number',
    label: 'Number Input',
    category: 'Components',
    content: `<input type="number" placeholder="Enter number">`,
    tagName: 'input',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M8 9L12 5L16 9M16 15L12 19L8 15" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'component-number', 'data-component-id': '8' },
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#d1d5db'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'rem'],
              default: '40px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem'],
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'rem'],
              default: 'none'
            }
          ]
        },
        {
          id: 'Number Text',
          name: 'Number Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'min',
        name: 'min',
        type: 'number',
        label: 'Min Value',
        changeProp: true,
        value: ''
      },
      {
        id: 'max',
        name: 'max',
        type: 'number',
        label: 'Max Value',
        changeProp: true,
        value: ''
      },
      {
        id: 'step',
        name: 'step',
        type: 'number',
        label: 'Step',
        changeProp: true,
        value: 1
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        type: 'text',
        label: 'Placeholder',
        changeProp: true,
        value: 'Enter number'
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .component-number {
        display: inline-block;
        padding: 8px 12px;
        border: 1px solid var(--border-color, #d1d5db);
        border-radius: 4px;
        background-color: var(--background-color, #ffffff);
        color: var(--color, #000000);
        font-size: var(--font-size, 16px);
        width: var(--width, 100%);
        height: var(--height, 40px);
        min-width: var(--min-width, 0px);
        min-height: var(--min-height, 0px);
        max-width: var(--max-width, none);
        max-height: var(--max-height, none);
        box-sizing: border-box;
        outline: none;
        transition: border-color 0.2s ease-in-out;
      }
      .component-number:focus {
        border-color: #1976d2;
        box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);
      }
      .component-number:disabled {
        background-color: #f5f5f5;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `
  },
  // Link Component
  {
    id: '9',
    type: 'custom-link',
    label: 'Link',
    category: 'Components',
    content: `<a href="#">Link</a>`,
    tagName: 'a',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M8 18C5.17157 18 3.75736 18 2.87868 17.1213C2 16.2426 2 14.8284 2 12C2 9.17157 2 7.75736 2.87868 6.87868C3.75736 6 5.17157 6 8 6C10.8284 6 12.2426 6 13.1213 6.87868C14 7.75736 14 9.17157 14 12" stroke="%23ffffff" stroke-linecap="round" stroke-linejoin="round"/%3E%3Cpath d="M10 12C10 14.8284 10 16.2426 10.8787 17.1213C11.7574 18 13.1716 18 16 18C18.8284 18 20.2426 18 21.1213 17.1213C22 16.2426 22 14.8284 22 12C22 9.17157 22 7.75736 21.1213 6.87868C20.2426 6 18.8284 6 16 6" stroke="%23ffffff" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'component-link', 'data-component-id': '9' },
    styleConfig: {
      sectors: [
        {
          id: 'Link Text',
          name: 'Link Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#1976d2'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'href',
        name: 'href',
        type: 'text',
        label: 'URL',
        changeProp: true,
        value: '#'
      },
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Text',
        changeProp: true,
        value: 'Link'
      }
    ],
    styles: `
      .component-link {
        display: inline-block;
        font-size: var(--font-size, 16px);
        color: var(--color, #1976d2);
        text-decoration: none;
        transition: color 0.2s ease-in-out, text-decoration 0.2s ease-in-out;
      }
      .component-link:hover {
        text-decoration: underline;
        color: #1565c0;
      }
      .component-link:visited {
        color: #6b21a8;
      }
      .component-link:active {
        color: #0d47a1;
      }
    `
  },
  // Download Component
  {
    id: '10',
    type: 'custom-download',
    label: 'Download',
    category: 'Components',
    content: {
      type: 'custom-download',
      tagName: 'div',
      attributes: { class: 'download-component' },
      components: [
        {
          tagName: 'input',
          type: 'input',
          attributes: { type: 'file', class: 'file-input' }
        },
        {
          tagName: 'button',
          type: 'button',
          content: 'Upload File',
          attributes: { class: 'file-button' }
        }
      ],
      droppable: false
    },
    tagName: 'div',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M3 9L3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3L19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5L21 9M7 16L12 21M12 21L17 16M12 21L12 9" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'download-component', 'data-component-id': '10' },
    styleConfig: {
      sectors: [
        {
          id: 'File Style',
          name: 'File Input Style',
          open: true,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'border-style',
              name: 'Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { id: 'solid', name: 'Solid', value: 'solid' },
                { id: 'dashed', name: 'Dashed', value: 'dashed' },
                { id: 'dotted', name: 'Dotted', value: 'dotted' },
                { id: 'none', name: 'None', value: 'none' }
              ],
              default: 'solid'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#636b74'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#2A2A2A'
            }
          ]
        },
        {
          id: 'Button Style',
          name: 'Button Style',
          open: false,
          properties: [
            {
              id: 'button-border-width',
              name: 'Button Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'button-border-style',
              name: 'Button Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { id: 'solid', name: 'Solid', value: 'solid' },
                { id: 'dashed', name: 'Dashed', value: 'dashed' },
                { id: 'dotted', name: 'Dotted', value: 'dotted' },
                { id: 'none', name: 'None', value: 'none' }
              ],
              default: 'solid'
            },
            {
              id: 'button-border-color',
              name: 'Button Border Color',
              property: 'border-color',
              type: 'color',
              default: '#636b74'
            },
            {
              id: 'button-background-color',
              name: 'Button Background Color',
              property: 'background-color',
              type: 'color',
              default: '#1976d2'
            }
          ]
        },
        {
          id: 'Button Dimension',
          name: 'Button Dimension',
          open: false,
          properties: [
            {
              id: 'button-width',
              name: 'Button Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              id: 'button-height',
              name: 'Button Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          id: 'File Dimension',
          name: 'File Input Dimension',
          open: false,
          properties: [
            {
              id: 'file-width',
              name: 'File Input Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '200px'
            },
            {
              id: 'file-height',
              name: 'File Input Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Container Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '50px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '300px'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '200px'
            }
          ]
        },
        {
          id: 'Text',
          name: 'Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'multiple',
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Choice',
        changeProp: true,
        value: false
      },
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Button Text',
        changeProp: true,
        value: 'Upload File'
      },
      {
        id: 'accept',
        name: 'accept',
        type: 'text',
        label: 'Accepted File Types',
        changeProp: true,
        value: ''
      }
    ],
    styles: `
      .download-component {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: var(--width, auto);
        height: var(--height, auto);
        min-width: var(--min-width, 100px);
        min-height: var(--min-height, 50px);
        max-width: var(--max-width, 300px);
        max-height: var(--max-height, 200px);
      }
      .download-component .file-input {
        border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74);
        background-color: var(--background-color, #2A2A2A);
        padding: 8px;
        border-radius: 4px;
        color: var(--color, #ffffff);
        font-size: var(--font-size, 16px);
        width: var(--file-width, 200px);
        height: var(--file-height, 40px);
        box-sizing: border-box;
      }
      .download-component .file-button {
        background-color: var(--button-background-color, #1976d2);
        border: var(--button-border-width, 1px) var(--button-border-style, solid) var(--button-border-color, #636b74);
        padding: 8px 16px;
        border-radius: 4px;
        color: var(--color, #ffffff);
        font-size: var(--font-size, 16px);
        cursor: pointer;
        width: var(--button-width, 100px);
        height: var(--button-height, 40px);
        box-sizing: border-box;
        transition: background-color 0.2s ease-in-out;
      }
      .download-component .file-button:hover {
        background-color: #1565c0;
      }
      .download-component .file-button:disabled {
        background-color: #e0e0e0;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `,
    script: `
      const button = this.querySelector('.file-button');
      const input = this.querySelector('.file-input');
      if (button && input) {
        button.addEventListener('click', () => {
          input.click();
        });
      }
    `
  },
  // Upload Component
  {
    id: '11',
    type: 'custom-upload',
    label: 'Upload',
    category: 'Components',
    content: {
      type: 'custom-upload',
      tagName: 'div',
      attributes: { class: 'upload-component' },
      components: [
        {
          tagName: 'input',
          type: 'input',
          attributes: { type: 'file', class: 'file-input' },
          droppable: false
        },
        {
          tagName: 'button',
          type: 'button',
          content: 'Upload File',
          attributes: { class: 'file-button' },
          droppable: false
        }
      ],
      droppable: false
    },
    tagName: 'div',
    block: true,
    icon: 'data:image/svg+xml,%3Csvg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M3 15L3 19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21L19 21C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19L21 15M7 8L12 3M12 3L17 8M12 3L12 15" stroke="%23ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/%3E%3C/svg%3E',
    attributes: { class: 'upload-component', 'data-component-id': '11' },
    styleConfig: {
      sectors: [
        {
          id: 'File Style',
          name: 'File Input Style',
          open: true,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'border-style',
              name: 'Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { id: 'solid', name: 'Solid', value: 'solid' },
                { id: 'dashed', name: 'Dashed', value: 'dashed' },
                { id: 'dotted', name: 'Dotted', value: 'dotted' },
                { id: 'none', name: 'None', value: 'none' }
              ],
              default: 'solid'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#636b74'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#2A2A2A'
            }
          ]
        },
        {
          id: 'Button Style',
          name: 'Button Style',
          open: false,
          properties: [
            {
              id: 'button-border-width',
              name: 'Button Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
            },
            {
              id: 'button-border-style',
              name: 'Button Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { id: 'solid', name: 'Solid', value: 'solid' },
                { id: 'dashed', name: 'Dashed', value: 'dashed' },
                { id: 'dotted', name: 'Dotted', value: 'dotted' },
                { id: 'none', name: 'None', value: 'none' }
              ],
              default: 'solid'
            },
            {
              id: 'button-border-color',
              name: 'Button Border Color',
              property: 'border-color',
              type: 'color',
              default: '#636b74'
            },
            {
              id: 'button-background-color',
              name: 'Button Background Color',
              property: 'background-color',
              type: 'color',
              default: '#1976d2'
            }
          ]
        },
        {
          id: 'Button Dimension',
          name: 'Button Dimension',
          open: false,
          properties: [
            {
              id: 'button-width',
              name: 'Button Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              id: 'button-height',
              name: 'Button Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          id: 'File Dimension',
          name: 'File Input Dimension',
          open: false,
          properties: [
            {
              id: 'file-width',
              name: 'File Input Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '200px'
            },
            {
              id: 'file-height',
              name: 'File Input Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '40px'
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Container Dimension',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '100px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '50px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '300px'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '200px'
            }
          ]
        },
        {
          id: 'Text',
          name: 'Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'multiple',
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Files',
        changeProp: true,
        value: false
      },
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Button Text',
        changeProp: true,
        value: 'Upload File'
      },
      {
        id: 'accept',
        name: 'accept',
        type: 'text',
        label: 'Accepted File Types',
        changeProp: true,
        value: ''
      }
    ],
    styles: `
      .upload-component {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: var(--width, auto);
        height: var(--height, auto);
        min-width: var(--min-width, 100px);
        min-height: var(--min-height, 50px);
        max-width: var(--max-width, 300px);
        max-height: var(--max-height, 200px);
      }
      .upload-component .file-input {
        border: var(--border-width, 1px) var(--border-style, solid) var(--border-color, #636b74);
        background-color: var(--background-color, #2A2A2A);
        padding: 8px;
        border-radius: 4px;
        color: var(--color, #ffffff);
        font-size: var(--font-size, 16px);
        width: var(--file-width, 200px);
        height: var(--file-height, 40px);
        box-sizing: border-box;
      }
      .upload-component .file-button {
        background-color: var(--button-background-color, #1976d2);
        border: var(--button-border-width, 1px) var(--button-border-style, solid) var(--button-border-color, #636b74);
        padding: 8px 16px;
        border-radius: 4px;
        color: var(--color, #ffffff);
        font-size: var(--font-size, 16px);
        cursor: pointer;
        width: var(--button-width, 100px);
        height: var(--button-height, 40px);
        box-sizing: border-box;
        transition: background-color 0.2s ease-in-out;
      }
      .upload-component .file-button:hover {
        background-color: #1565c0;
      }
      .upload-component .file-button:disabled {
        background-color: #e0e0e0;
        border-color: #e0e0e0;
        color: #a0a0a0;
        cursor: not-allowed;
      }
    `,
    script: `
      const button = this.querySelector('.file-button');
      const input = this.querySelector('.file-input');
      if (button && input) {
        button.addEventListener('click', () => {
          input.click();
        });
        input.addEventListener('change', () => {
          if (input.files.length > 0) {
            console.log('Files selected:', input.files);
            // Здесь можно добавить логику для обработки файлов
          }
        });
      }
    `
  },
  {
    id: 'custom-select',
    label: 'Custom Select',
    type: 'custom-select',
    category: 'Form',
    icon: '/icons/select.svg',
    attributes: { class: 'custom-select' },
    content: '<select></select>',
    traits: [
      {
        name: 'options',
        type: 'select',
        label: 'Options',
        value: 'Option 1,Option 2,Option 3',
        id: 'custom-select'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'general',
          name: 'General',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              default: 'auto'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'circle-image',
    label: 'Circle Image',
    type: 'circle-image',
    category: 'Components',
    icon: '/path/to/circle-image-icon.svg', // замени на свой путь к иконке
    attributes: {
      class: 'circle-image'
    },
    content: {
      tagName: 'img',
      attributes: {
        src: '', // будет выбран через trait
        alt: 'Circle Image',
        class: 'rounded-full object-cover' // tailwind классы для круглого изображения
      }
    },
    traits: [
      {
        type: 'file',
        label: 'select image',
        name: 'src',
        id: 'image-url'
      },
      {
        type: 'text',
        label: 'Alt Text',
        name: 'alt',
        id: 'alt-text'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Styles',
          name: 'Styles',
          open: true,
          properties: [
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'text',
              default: '50%'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: '1px'
              // important: true // Добавьте это для теста
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#1976d2'
              // important: true // Добавьте это для теста
            },
            {
              id: 'border-style',
              name: 'Border Style',
              property: 'border-style',
              type: 'select',
              default: 'solid',
              options: [
                {
                  value: 'solid',
                  name: 'Solid',
                  id: 'solid'
                },
                {
                  value: 'dashed',
                  name: 'Dashed',
                  id: 'dashed'
                },
                {
                  value: 'dotted',
                  name: 'Dotted',
                  id: 'dotted'
                },
                {
                  value: 'none',
                  name: 'None',
                  id: 'none'
                }
              ]
            }
          ]
        },
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'view-doc',
    label: 'View Document',
    type: 'view-doc',
    category: 'Components',
    icon: '/path/to/view-doc-icon.svg',
    attributes: {
      class: 'view-doc'
    },
    content: {
      tagName: 'div',
      attributes: {
        class: 'flex flex-col gap-4 p-4 bg-gray-800 rounded-lg'
      },
      components: [
        {
          tagName: 'div',
          attributes: {
            class: 'flex items-center gap-4'
          },
          components: [
            {
              tagName: 'span',
              attributes: {
                class: 'file-icon text-2xl'
              },
              content: '📄'
            },
            {
              tagName: 'span',
              attributes: {
                class: 'file-name text-white'
              },
              content: 'Document'
            },
            {
              tagName: 'a',
              attributes: {
                href: '#',
                class:
                  'download-btn flex items-center gap-2 text-white bg-blue-600 px-4 py-2 rounded'
              },
              components: [
                {
                  tagName: 'span',
                  attributes: {
                    class: 'download-icon text-lg'
                  },
                  content: '⬇'
                },
                {
                  tagName: 'span',
                  content: 'Download'
                }
              ]
            }
          ]
        },
        {
          tagName: 'iframe',
          attributes: {
            class: 'file-viewer w-full h-96',
            src: ''
          }
        },
        {
          tagName: 'pre',
          attributes: {
            class: 'file-text hidden text-white bg-gray-900 p-4 rounded',
            style: 'white-space: pre-wrap;'
          },
          content: ''
        }
      ]
    },
    traits: [
      {
        type: 'file',
        label: 'Document File',
        name: 'href',
        id: 'doc-file',
        accept: '.pdf,.doc,.docx,.txt'
      },
      {
        type: 'text',
        label: 'File Name',
        name: 'file-name',
        id: 'file-name'
        // default: 'Document'
      },
      {
        type: 'select',
        label: 'Type',
        name: 'type',
        id: 'doc-type',
        options: [
          { id: 'pdf', value: 'pdf', name: 'PDF' },
          { id: 'doc', value: 'doc', name: 'Word Document' },
          { id: 'txt', value: 'txt', name: 'Text File' }
        ]
        // default: 'pdf'
      },
      {
        type: 'select',
        label: 'Button Position',
        name: 'button-position',
        id: 'button-position',
        options: [
          { id: 'left', value: 'left', name: 'Left' },
          { id: 'right', value: 'right', name: 'Right' },
          { id: 'top', value: 'top', name: 'Top' },
          { id: 'bottom', value: 'bottom', name: 'Bottom' }
        ]
        // default: 'right'
      },
      {
        type: 'select',
        label: 'File Icon',
        name: 'file-icon',
        id: 'file-icon',
        options: [
          { id: 'file', value: '📄', name: 'File' },
          { id: 'pdf', value: '📕', name: 'PDF' },
          { id: 'doc', value: '📜', name: 'Document' }
        ]
        // default: '📄'
      },
      {
        type: 'select',
        label: 'Download Icon',
        name: 'download-icon',
        id: 'download-icon',
        options: [
          { id: 'download', value: '⬇', name: 'Download Arrow' },
          { id: 'cloud', value: '☁', name: 'Cloud' },
          { id: 'save', value: '💾', name: 'Save' }
        ]
        // default: '⬇'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'file-icon-dimensions',
          name: 'File Icon Dimensions',
          open: true,
          properties: [
            {
              id: 'file-icon-width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '24px'
            },
            {
              id: 'file-icon-height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '24px'
            }
          ]
        },
        {
          id: 'download-icon-dimensions',
          name: 'Download Icon Dimensions',
          open: true,
          properties: [
            {
              id: 'download-icon-width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '18px'
            },
            {
              id: 'download-icon-height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '18px'
            }
          ]
        },
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'none'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            }
          ]
        },
        {
          id: 'text',
          name: 'Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'custon-icon',
    label: 'Icon',
    type: 'custom Icon',
    category: 'Components',
    icon: '/path/to/circle-image-icon.svg', // замени на свой путь к иконке
    attributes: {
      class: 'icon'
    },
    content: {
      tagName: 'img',
      attributes: {
        src: '', // будет выбран через trait
        alt: 'Icon',
        class: 'rounded-full object-cover' // tailwind классы для круглого изображения
      }
    },
    traits: [
      {
        type: 'file',
        label: 'select icon',
        name: 'src',
        id: 'image-url'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '75px'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'progress',
    label: 'Progress Bar',
    type: 'progress',
    category: 'Components',
    icon: '/path/to/progress-component-icon.svg',
    attributes: { class: 'progress' },
    content: {
      tagName: 'div',
      attributes: { class: 'progress flex flex-col gap-2' },
      components: [
        {
          tagName: 'h3',
          attributes: { class: 'progress-header text-lg font-semibold' },
          content: 'Progress'
        },
        {
          tagName: 'div',
          attributes: { class: 'progress-bar bg-gray-300 h-6 rounded' },
          components: [
            {
              tagName: 'div',
              attributes: {
                class: 'progress-fill bg-blue-500 h-full rounded',
                style: 'width: 50%;'
              }
            }
          ]
        },
        {
          tagName: 'span',
          attributes: { class: 'progress-percent text-sm' },
          content: '50%'
        }
      ]
    },
    traits: [
      {
        type: 'number',
        label: 'Value Percent %',
        name: 'value',
        id: 'value-percent',
        min: 0,
        max: 100,
        default: 50
      },
      {
        type: 'select',
        label: 'Type',
        name: 'type',
        id: 'progress-type',
        options: [
          { id: 'linear', value: 'linear', name: 'Linear' },
          { id: 'circular', value: 'circular', name: 'Circular' }
        ],
        value: 'linear'
      },
      {
        type: 'text',
        label: 'Header',
        name: 'header',
        id: 'header-text',
        value: 'Progress'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'none'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'none'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'text',
              units: ['px', 'rem', 'em', '%'],
              default: 'auto'
            }
          ]
        },
        {
          id: 'header-text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'header-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '18px'
            },
            {
              id: 'header-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        },
        {
          id: 'percent-text',
          name: 'Percent Text',
          open: true,
          properties: [
            {
              id: 'percent-text',
              name: 'Enter Text',
              property: 'percent-text',
              type: 'text',
              default: '%'
            },
            {
              id: 'percent-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'text',
              units: ['px', 'rem', 'em'],
              default: '14px'
            },
            {
              id: 'percent-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            }
          ]
        }
      ]
    }
  }
];
