import { ComponentConfig } from '../elements';

export const Download: ComponentConfig = {
  id: '10',
  type: 'mui-download',
  label: 'Download',
  category: 'Basic',
  content: {
    tagName: 'div',
    attributes: { class: 'mui-download-wrapper', 'data-component-id': '10' },
    components: [
      {
        tagName: 'div',
        attributes: { class: 'mui-download-file-row' },
        components: [
          {
            tagName: 'div',
            attributes: { class: 'mui-download-file-container' },
            components: [
              {
                tagName: 'span',
                attributes: { class: 'mui-download-file-name' },
                content: 'File name',
                draggable: false
              },
              {
                tagName: 'button',
                attributes: {
                  class: 'mui-download-remove-btn',
                  type: 'button'
                },
                content: 'x',
                draggable: false,
                droppable: false
              }
            ],
            draggable: false
          },
          {
            tagName: 'span',
            attributes: { class: 'mui-download-file-size' },
            content: '',
            draggable: false
          },
          {
            tagName: 'button',
            attributes: {
              class: 'mui-download-add-btn',
              type: 'button',
              disabled: 'true'
            },
            draggable: false,
            droppable: false
          }
        ],
        draggable: false
      },
      {
        tagName: 'div',
        attributes: { class: 'mui-download-button-row' },
        components: [
          {
            tagName: 'button',
            attributes: { class: 'mui-download-choose-btn', type: 'button' },
            content: 'Choose a File',
            draggable: false,
            droppable: false
          },
          {
            tagName: 'input',
            attributes: {
              class: 'mui-download-input',
              type: 'file',
              style: 'display: none;'
            },
            draggable: false,
            droppable: false
          }
        ],
        draggable: false
      }
    ],
    draggable: false,
    editable: true,
    selectable: true,
    droppable: false
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 9L3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3L19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5L21 9M7 16L12 21M12 21L17 16M12 21L12 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
  traits: [
    {
      id: 'multiple',
      name: 'multiple',
      type: 'checkbox',
      label: 'Multiple Files',
      changeProp: true,
      value: false
    }
  ],
  styles: `
    .mui-download-wrapper {
      display: flex;
      flex-direction: column;
      gap: 35px;
      padding: 16px;
      background: transparent;
      border-radius: 8px;
      width: 100%;
      min-width: 252px;
      max-width: 100vw;
      box-sizing: border-box;
      font-family: 'Roboto', sans-serif;
      border: none !important;
    }
    .mui-download-file-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width:252px;
      width: auto;
      background: transparent;
      justify-content: space-between;
    }
    .mui-download-file-container {
      display: flex;
      align-items: center;
      border: 1px solid #FFFFFF26;
      border-radius: 4px;
      padding: 4px 8px;
      background: transparent;
      height:34px;
      gap: 0px;
    }
    .mui-download-file-name {
      flex-grow: 1;
      font-size: 16px;
      color: #ffffff;
      background: transparent;
      max-width: 80px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mui-download-file-size {
      font-size: 14px;
      color: #cccccc;
      background: transparent;
    }
    .mui-download-remove-btn {
      background: transparent;
      color: #ffffff;
      padding: 4px 8px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-family: 'Roboto', sans-serif;
    }
    .mui-download-remove-btn:hover {
      background: #ffffff1a;
    }
    .mui-download-add-btn {
      background: transparent;
      width: 48px;
      height: 38px;
      border: 1px solid #FFFFFF26;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0;
      font-family: 'Roboto', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      background-image: url('data:image/svg+xml;utf8,<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.7498 0C9.1295 0 9.4434 0.28201 9.4931 0.64808L9.5 0.74985L9.5012 8H16.7543C17.1685 8 17.5043 8.3358 17.5043 8.75C17.5043 9.1297 17.2221 9.4435 16.8561 9.4932L16.7543 9.5H9.5012L9.5032 16.7491C9.5033 17.1633 9.1676 17.4993 8.7534 17.4993C8.3737 17.4993 8.0598 17.2173 8.0101 16.8512L8.0032 16.7494L8.0012 9.5H0.752197C0.337977 9.5 0.00219727 9.1642 0.00219727 8.75C0.00219727 8.3703 0.284347 8.0565 0.650427 8.0068L0.752197 8H8.0012L8 0.75015C7.9999 0.33594 8.3356 0 8.7498 0Z" fill="%23596471"/></svg>');
      background-position: center;
      background-repeat: no-repeat;
      background-size: 18px 18px;
    }
    .mui-download-add-btn:disabled {
      background: transparent;
      border: 1px solid #FFFFFF26;
      cursor: not-allowed;
      background-image: url('data:image/svg+xml;,<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.7498 0C9.1295 0 9.4434 0.28201 9.4931 0.64808L9.5 0.74985L9.5012 8H16.7543C17.1685 8 17.5043 8.3358 17.5043 8.75C17.5043 9.1297 17.2221 9.4435 16.8561 9.4932L16.7543 9.5H9.5012L9.5032 16.7491C9.5033 17.1633 9.1676 17.4993 8.7534 17.4993C8.3737 17.4993 8.0598 17.2173 8.0101 16.8512L8.0032 16.7494L8.0012 9.5H0.752197C0.337977 9.5 0.00219727 9.1642 0.00219727 8.75C0.00219727 8.3703 0.284347 8.0565 0.650427 8.0068L0.752197 8H8.0012L8 0.75015C7.9999 0.33594 8.3356 0 8.7498 0Z" fill="%23596471"/></svg>');
      background-position: center;
      background-repeat: no-repeat;
      background-size: 18px 18px;
    }
    .mui-download-button-row {
      display: flex;
      justify-content: flex-start;
    }
    .mui-download-choose-btn {
  background: transparent;
  color: #ffffff;
  padding: 10px 20px;
  border: 1px solid #FFFFFF26;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-family: 'Roboto', sans-serif;
  transition: background-color 0.2s, transform 0.2s;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
}
    .mui-download-choose-btn:hover {
      background: #ffffff1a;
      transform: translateY(-2px);
    }
    @media (max-width: 600px) {
      .mui-download-wrapper {
        padding: 12px;
        min-width: 252px;
      }
      .mui-download-choose-btn {
        width: 100%;
      }
    }
  `,
  styleConfig: {
    sectors: [
      {
        id: 'file-style',
        name: 'File Style',
        open: true,
        properties: [
          {
            id: 'border-width',
            name: 'Border Width',
            property: 'border-width',
            type: 'number',
            units: ['px', 'rem'],
            default: 1,
            selector:
              '.mui-download-file-container, .mui-download-add-btn, .mui-download-choose-btn'
          },
          {
            id: 'border-style',
            name: 'Border Type',
            property: 'border-style',
            type: 'select',
            options: [
              { value: 'solid', name: 'Solid', id: 'solid' },
              { value: 'dashed', name: 'Dashed', id: 'dashed' },
              { value: 'dotted', name: 'Dotted', id: 'dotted' },
              { value: 'none', name: 'None', id: 'none' }
            ],
            default: 'solid',
            selector:
              '.mui-download-file-container, .mui-download-add-btn, .mui-download-choose-btn'
          },
          {
            id: 'file-name-max-width',
            name: 'File Name Max Width',
            property: 'max-width',
            type: 'number',
            units: ['px', 'auto'],
            default: 'auto',
            selector: '.mui-download-file-name'
          }
        ]
      },
      {
        id: 'button-style',
        name: 'Button Style',
        properties: [
          {
            id: 'button-background-color',
            name: 'Background Color',
            property: 'background',
            type: 'color',
            default: 'transparent',
            selector:
              '.mui-download-choose-btn, .mui-download-add-btn, .mui-download-remove-btn'
          },
          {
            id: 'button-border-color',
            name: 'Border Color',
            property: 'border-color',
            type: 'color',
            default: '#FFFFFF26',
            selector: '.mui-download-choose-btn, .mui-download-add-btn'
          },
          {
            id: 'button-border-width',
            name: 'Border Width',
            property: 'border-width',
            type: 'number',
            units: ['px'],
            default: 1,
            selector: '.mui-download-choose-btn, .mui-download-add-btn'
          }
        ]
      },
      {
        id: 'button-dimension',
        name: 'Button Dimension',
        open: false,
        properties: [
          {
            id: 'button-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 200,
            selector: '.mui-download-choose-btn'
          },
          {
            id: 'button-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px'],
            default: 34,
            selector: '.mui-download-choose-btn'
          },
          {
            id: 'add-button-width',
            name: 'Add Button Width',
            property: 'width',
            type: 'number',
            units: ['px'],
            default: 48,
            selector: '.mui-download-add-btn'
          },
          {
            id: 'add-button-height',
            name: 'Add Button Height',
            property: 'height',
            type: 'number',
            units: ['px'],
            default: 38,
            selector: '.mui-download-add-btn'
          }
        ]
      },
      {
        id: 'file-dimension',
        name: 'File Dimension',
        open: false,
        properties: [
          {
            id: 'file-row-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 'auto',
            selector: '.mui-download-file-row'
          },
          {
            id: 'file-row-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', 'auto'],
            default: 'auto',
            selector: '.mui-download-file-row'
          }
        ]
      },
      {
        id: 'dimension',
        name: 'Dimension',
        open: false,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%', 'auto'],
            default: 'auto'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', 'auto'],
            default: 'auto'
          },
          {
            id: 'min-width',
            name: 'Min Width',
            property: 'min-width',
            type: 'number',
            units: ['px'],
            default: 252
          },
          {
            id: 'min-height',
            name: 'Min Height',
            property: 'min-height',
            type: 'number',
            units: ['px'],
            default: 80
          },
          {
            id: 'max-width',
            name: 'Max Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%', 'auto'],
            default: 'auto'
          },
          {
            id: 'max-height',
            name: 'Max Height',
            property: 'max-height',
            type: 'number',
            units: ['px', 'auto'],
            default: 200
          }
        ]
      },
      {
        id: 'text',
        name: 'Text',
        open: false,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            units: ['px', 'rem'],
            default: 16,
            selector: '.mui-download-file-name, .mui-download-choose-btn'
          },
          {
            id: 'color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#ffffff',
            selector: '.mui-download-file-name, .mui-download-choose-btn'
          }
        ]
      }
    ]
  }
};
