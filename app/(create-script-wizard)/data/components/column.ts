import { ComponentConfig } from '../elements';

export const Column: ComponentConfig = {
  id: 'column',
  type: 'column',
  label: 'Column',
  category: 'Main',
  content: {
    tagName: 'div',
    attributes: {
      class: 'mui-column-wrapper',
      'data-component-id': 'column',
      'data-column-height': '300px'
    },
    components: [
      {
        type: 'row-column',
        tagName: 'div',
        attributes: {
          class: 'mui-row-column',
          'data-column-id': 'column-1'
        },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect: any) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
              }
            }
          }
        }
      },
      {
        type: 'row-column',
        tagName: 'div',
        attributes: {
          class: 'mui-row-column',
          'data-column-id': 'column-2'
        },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect: any) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
              }
            }
          }
        }
      },
      {
        type: 'row-column',
        tagName: 'div',
        attributes: {
          class: 'mui-row-column',
          'data-column-id': 'column-3'
        },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect: any) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));
            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';
            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
              }
            }
          }
        }
      },
      {
        type: 'row-column',
        tagName: 'div',
        attributes: {
          class: 'mui-row-column',
          'data-column-id': 'column-4'
        },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect: any) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));
            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');
                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
              }
            }
          }
        }
      }
    ],
    droppable: true,
    editable: true,
    selectable: true,
    draggable: '.container-wrapper, div',
    resizable: {
      cr: true,
      bc: true,
      minDim: 50,
      maxDim: 2000,
      updateTarget: (el: HTMLElement, rect: any) => {
        el.style.height = `${rect.h}px`;
        el.style.width = `${rect.w}px`;
      }
    }
  },
  block: true,
  icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path opacity="0.4" d="M18.9 12.5L3.1 12.5C1.6 12.5 1 13.14 1 14.73L1 18.77C1 20.36 1.6 21 3.1 21H18.9C20.4 21 21 20.36 21 18.77V14.73C21 13.14 20.4 12.5 18.9 12.5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.9 1L3.1 1C1.6 1 1 1.64 1 3.23L1 7.27C1 8.86 1.6 9.5 3.1 9.5L18.9 9.5C20.4 9.5 21 8.86 21 7.27V3.23C21 1.64 20.4 1 18.9 1Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  traits: [
    {
      id: 'columns',
      name: 'columns',
      type: 'number',
      label: 'Number of Rows',
      min: 1,
      max: 12,
      value: 4,
      changeProp: true
    },
    {
      id: 'spacing',
      name: 'spacing',
      type: 'number',
      label: 'Gap',
      min: 0,
      max: 32,
      value: 16,
      changeProp: true
    },
    {
      id: 'scrollable',
      name: 'scrollable',
      type: 'switch',
      label: 'Scrollable',
      value: false,
      changeProp: true
    },
    {
      id: 'minMax',
      name: 'minMax',
      type: 'select',
      label: 'Size',
      options: [
        { id: 'min', name: 'min', value: 'min' },
        { id: 'max', name: 'max', value: 'max' }
      ],
      value: 'min',
      changeProp: true
    },
    {
      id: 'main-axis-alignment',
      name: 'main-axis-alignment',
      type: 'select',
      label: 'Main Axis Alignment',
      options: [
        {
          value: 'flex-start',
          label: 'Start',
          icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 22V2H4V22H2ZM13 17V7H16V17H13ZM7 17V7H10V17H7Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'center',
          label: 'Center',
          icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'flex-end',
          label: 'End',
          icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'space-between',
          label: 'Space Between',
          icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'space-around',
          label: 'Space Around',
          icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        }
      ],
      value: 'flex-start',
      changeProp: true
    },
    {
      id: 'cross-axis-alignment',
      name: 'cross-axis-alignment',
      type: 'select',
      label: 'Cross Axis Alignment',
      options: [
        {
          value: 'flex-start',
          label: 'Start',
          icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M9 2L9 7V12H6L6 7V2H9ZM13 2L13 7V12H10V7L10 2H13Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'center',
          label: 'Center',
          icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 19H0L0 17H20V19Z" fill="white"/>
              <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
              <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'flex-end',
          label: 'End',
          icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'stretch',
          label: 'Stretch',
          icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
            </svg>`,
          id: '',
          name: ''
        }
      ],
      value: 'stretch',
      changeProp: true
    }
  ],
  styleConfig: {
    sectors: [
      {
        id: 'flex-children',
        name: 'Flex-Children',
        open: true,
        properties: [
          {
            id: 'flex-order-type',
            name: 'Flex Order Type',
            property: 'order-type', // UI Only
            type: 'radio',
            default: '0',
            options: [
              { id: 'type1', label: 'Type 1', name: '', value: '' },
              { id: 'type2', label: 'Type 2', name: '', value: '' }
            ]
          },
          {
            id: 'order',
            name: 'Order',
            property: '--order',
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
                property: '--flex-basis',
                type: 'number',
                default: 'auto'
              },
              {
                id: 'flex-shrink',
                name: 'Shrink',
                property: '--flex-shrink',
                type: 'number',
                default: '1'
              },
              {
                id: 'flex-grow',
                name: 'Grow',
                property: '--flex-grow',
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
              { id: 'start', label: 'Start', name: '', value: 'flex-start' },
              { id: 'end', label: 'End', name: '', value: 'flex-end' },
              { id: 'center', label: 'Center', name: '', value: 'center' },
              { id: 'stretch', label: 'Stretch', name: '', value: 'stretch' }
            ]
          },
          {
            id: 'justify-self',
            name: 'Justify Self',
            property: 'justify-self',
            type: 'radio',
            default: 'start',
            options: [
              { id: 'start', label: 'Start', name: '', value: 'start' },
              { id: 'end', label: 'End', name: '', value: 'end' },
              { id: 'center', label: 'Center', name: '', value: 'center' },
              { id: 'stretch', label: 'Stretch', name: '', value: 'stretch' },
              { id: 'auto', label: 'Auto', name: '', value: 'auto' }
            ]
          },
          // {
          //   id: 'justify-items',
          //   name: 'Justify Items',
          //   property: '--justify-items',
          //   type: 'radio',
          //   default: 'stretch',
          //   options: [
          //     { id: 'start', label: 'Start', value: 'start', name: '' },
          //     { id: 'end', label: 'End', value: 'end', name: '' },
          //     { id: 'center', label: 'Center', value: 'center', name: '' },
          //     { id: 'stretch', label: 'Stretch', value: 'stretch', name: '' },
          //     { id: 'normal', label: 'Normal', value: 'normal', name: '' }
          //   ]
          // },
          {
            id: 'justify-content',
            name: 'Justify Content',
            property: 'justify-content',
            type: 'radio',
            default: 'stretch',
            options: [
              { id: 'start', label: 'Start', value: 'flex-start', name: '' },
              { id: 'end', label: 'End', value: 'flex-end', name: '' },
              { id: 'center', label: 'Center', value: 'center', name: '' },
              {
                id: 'space-between',
                label: 'Space Between',
                value: 'space-between',
                name: ''
              },
              {
                id: 'space-around',
                label: 'Space Around',
                value: 'space-around',
                name: ''
              },
              {
                id: 'space-evenly',
                label: 'Space Evenly',
                value: 'space-evenly',
                name: ''
              }
            ]
          },
          {
            id: 'align-items',
            name: 'Align Items',
            property: 'align-items',
            type: 'radio',
            default: 'stretch',
            options: [
              { id: 'start', label: 'Start', value: 'flex-start', name: '' },
              { id: 'end', label: 'End', value: 'flex-end', name: '' },
              { id: 'center', label: 'Center', value: 'center', name: '' },
              { id: 'stretch', label: 'Stretch', value: 'stretch', name: '' },
              { id: 'baseline', label: 'Baseline', value: 'baseline', name: '' }
            ]
          }
        ]
      },
      {
        id: 'grid-parent',
        name: 'Grid-Parent',
        open: true,
        properties: [
          {
            id: 'grid-template-columns',
            name: 'Columns',
            property: 'grid-template-columns',
            type: 'text',
            default: '1fr'
          },
          {
            id: 'grid-template-rows',
            name: 'Rows',
            property: 'grid-template-rows',
            type: 'text',
            default: '1fr'
          },
          {
            id: 'grid-column-gap',
            name: 'Gap Column',
            property: 'column-gap',
            type: 'number',
            units: ['px', '%', 'rem'],
            default: '0'
          },
          {
            id: 'grid-row-gap',
            name: 'Gap Row',
            property: 'row-gap',
            type: 'number',
            units: ['px', '%', 'rem'],
            default: '0'
          },
          {
            id: 'justify-items',
            name: 'Justify Items',
            property: 'justify-items',
            type: 'radio',
            default: 'stretch',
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
              },
              {
                id: 'normal',
                label: 'Normal',
                value: 'normal',
                name: ''
              }
            ]
          },
          {
            id: 'justify-content',
            name: 'Justify Content',
            property: 'justify-content',
            type: 'radio',
            default: 'stretch',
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
                id: 'center',
                label: 'Center',
                value: 'center',
                name: ''
              },
              {
                id: 'space-between',
                label: 'Space Between',
                value: 'space-between',
                name: ''
              },
              {
                id: 'space-around',
                label: 'Space Around',
                value: 'space-around',
                name: ''
              },
              {
                id: 'space-evenly',
                label: 'Space Evenly',
                value: 'space-evenly',
                name: ''
              },
              {
                id: 'stretch',
                label: 'Stretch',
                value: 'stretch',
                name: ''
              }
            ]
          },
          {
            id: 'align-items',
            name: 'Align Items',
            property: 'align-items',
            type: 'radio',
            default: 'stretch',
            options: [
              {
                id: 'stretch',
                label: 'Stretch',
                value: 'stretch',
                name: ''
              },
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
                id: 'center',
                label: 'Center',
                value: 'center',
                name: ''
              },
              {
                id: 'baseline',
                label: 'Baseline',
                value: 'baseline',
                name: ''
              }
            ]
          }
        ]
      },
      {
        id: 'layout-grid',
        name: 'Grid-Children',
        open: true,
        properties: [
          {
            id: 'grid-column-start',
            name: 'Start Column',
            property: '--grid-column-start',
            type: 'number',
            default: 'auto',
            units: ['%', 'px', 'rem', 'vw', 'fr']
          },
          {
            id: 'grid-column-end',
            name: 'End Column',
            property: '--grid-column-end',
            type: 'number',
            default: 'auto',
            units: ['%', 'px', 'rem', 'vw', 'fr']
          },
          {
            id: 'grid-row-start',
            name: 'Start Row',
            property: '--grid-row-start',
            type: 'number',
            default: 'auto',
            units: ['%', 'px', 'rem', 'vw', 'fr']
          },
          {
            id: 'grid-row-end',
            name: 'End Row',
            property: '--grid-row-end',
            type: 'number',
            default: 'auto',
            units: ['%', 'px', 'rem', 'vw', 'fr']
          },
          {
            id: 'justify-self',
            name: 'Justify-Self',
            property: '--justify-self',
            type: 'radio',
            default: 'start',
            options: [
              {
                id: 'start',
                label: 'Start',
                name: '',
                value: 'start'
              },
              {
                id: 'end',
                label: 'End',
                name: '',
                value: 'end'
              },
              {
                id: 'stretch',
                label: 'Stretch',
                name: '',
                value: 'stretch'
              },
              {
                id: 'center',
                label: 'Center',
                name: '',
                value: 'center'
              },
              {
                id: 'auto',
                label: 'Auto',
                name: '',
                value: 'auto'
              }
            ]
          },
          {
            id: 'align-self',
            name: 'Align-Self',
            property: '--align-self',
            type: 'radio',
            default: 'stretch',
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
              },
              {
                id: 'baseline',
                label: 'Baseline',
                value: 'baseline',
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
            id: 'text-align',
            name: 'Align',
            property: '--text-align',
            type: 'radio',
            default: 'left',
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
            property: '--position',
            type: 'select',
            default: 'relative',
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
            property: '--top',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'right',
            name: 'Right',
            property: '--right',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'left',
            name: 'Left',
            property: '--left',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'bottom',
            name: 'Bottom',
            property: '--bottom',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          }
        ]
      },
      {
        id: 'dimension',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'display',
            name: 'Display',
            property: '--display',
            type: 'select',
            default: 'grid',
            options: [
              { value: 'flex', name: 'Flex', id: 'flex' },
              { value: 'grid', name: 'Grid', id: 'grid' },
              { value: 'block', name: 'Block', id: 'block' },
              {
                value: 'inline-block',
                name: 'Inline Block',
                id: 'inline-block'
              }
            ]
          }
        ]
      }
    ]
  },
  styles: `
  .mui-column-wrapper {
    --order: 0;
    --flex-grow: 0;
    --flex-shrink: 1;
    --flex-basis: auto;
    --align-self: auto;

    /* Grid Parent Vars */
    --grid-template-columns: 1fr;
    --grid-template-rows: 1fr;
    --column-gap: 0;
    --row-gap: 0;
    --justify-items: stretch;
    --justify-content: stretch;
    --align-items: stretch;

    /* Grid Children Vars */
    --grid-column-start: auto;
    --grid-column-end: auto;
    --grid-row-start: auto;
    --grid-row-end: auto;
    --justify-self: start;
    --align-self: stretch;

    /* Position Vars */
    --text-align: left;
    --position: relative;
    --top: auto;
    --right: auto;
    --bottom: auto;
    --left: auto;
    --z-index: auto;

    /* Display и общие стили */
    // --display: flex;
    // --flex-direction: column;
    --flex-wrap: nowrap;
    --gap: 16px;
    --justify-content-flex: flex-start;
    --align-items-flex: stretch;

    /* --- ПРИМЕНЕНИЕ ПЕРЕМЕННЫХ --- */
    display: grid;
    flex-direction: var(--flex-direction);
    flex-wrap: var(--flex-wrap);
    gap: var(--gap);
    justify-content: var(--justify-content-flex, flex-start);
    align-items: var(--align-items-flex, stretch);

    /* Grid-Parent */
    grid-template-columns: var(--grid-template-columns, 1fr);
    grid-template-rows: var(--grid-template-rows, 1fr);
    column-gap: var(--column-gap, 0);
    row-gap: var(--row-gap, 0);
    justify-items: var(--justify-items, stretch);
    justify-content: var(--justify-content, stretch);
    align-items: var(--align-items, stretch);

    /* Grid-Children */
    grid-column-start: var(--grid-column-start, auto);
    grid-column-end: var(--grid-column-end, auto);
    grid-row-start: var(--grid-row-start, auto);
    grid-row-end: var(--grid-row-end, auto);
    justify-self: var(--justify-self, start);
    align-self: var(--align-self, stretch);

    /* Position */
    text-align: var(--text-align, left);
    position: var(--position, relative);
    top: var(--top, auto);
    right: var(--right, auto);
    bottom: var(--bottom, auto);
    left: var(--left, auto);
    z-index: var(--z-index, auto);

    /* --- ОРИГИНАЛЬНЫЕ СТИЛИ (Column Specific) --- */
    padding: 16px;
    border-radius: 8px;
    width: auto;
    height: 100%;
    max-width: 100%;
    min-width: 120px;
    box-sizing: border-box;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    -webkit-overflow-scrolling: touch;
    overflow-x: auto;
    overflow-y: hidden;
    /* overflow-y и flex-wrap будут управляться через классы */
  }

  /* Классы для Scrollable / Non-Scrollable */
  .scrollable-column {
    overflow-y: auto !important;
    flex-wrap: nowrap !important;
    height: 100% !important;
  }
  .non-scrollable-column {
    overflow-y: hidden !important;
    flex-wrap: wrap !important;
    height: 100% !important;
  }

  /* Скроллбары */
  .scrollable-column::-webkit-scrollbar,
  .mui-column-wrapper::-webkit-scrollbar {
    display: none !important;
  }
  .scrollable-column,
  .mui-column-wrapper {
    -ms-overflow-style: none !important;
    scrollbar-width: none !important;
  }

  .mui-row-column {
    /* background-color: #3D3AB84D; */
    /* border: 2px solid #3D3AB8; */
    color: #ffffff;
    padding: 16px;
    border-radius: 4px;
    box-sizing: border-box;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s, box-shadow 0.2s;
    
    flex: 1 1 0;
    min-width: 135px;
    min-height: 135px;
    width: auto;
    height: auto;
    
    aspect-ratio: 1/1;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
  }

  .mui-row-column:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  }

  .gjs-resizer {
    background-color: red !important;
    border: 2px solid yellow !important;
    z-index: 10000 !important;
    width: 12px !important;
    height: 12px !important;
  }
`,
  script: `
let columnCounter = 4;
let isResizing = false;

// --- 1. ФУНКЦИЯ ОБНОВЛЕНИЯ КОНТЕЙНЕРА ---
function updateColumn(model) {
  if (isResizing) return;

  const wrapper = model.getEl();
  if (!wrapper) return;

  // Читаем значения из traits и стилей
  const columns = parseInt(model.getTrait('columns')?.getValue() || '4', 10);
  const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
  const scrollable = model.getTrait('scrollable')?.getValue() || false;
  const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  const minMax = model.getTrait('minMax')?.getValue() || 'min';
  const cellSize = minMax === 'min' ? 135 : 270;

  model.addAttributes({
    'data-column-mode': minMax,
    'data-cell-size': cellSize
  });

  // --- ВЫЧИСЛЕНИЕ ШИРИНЫ КОНТЕЙНЕРА ---
  let maxCellWidth = cellSize;
  const currentRowColumns = model.find('.mui-row-column');
  currentRowColumns.forEach(rowCol => {
    if (rowCol && typeof rowCol.getEl === 'function') {
      const customW = rowCol.getAttributes()['data-custom-width'];
      const el = rowCol.getEl();
      let w = customW ? parseInt(customW) : (el ? el.offsetWidth : cellSize);
      if (!w || isNaN(w)) w = cellSize;
      if (w > maxCellWidth) maxCellWidth = w;
    }
  });

  const containerWidth = maxCellWidth + 32; // + паддинги

  // --- УПРАВЛЕНИЕ overflow-y и режимом скролла ---
  if (scrollable) {
    wrapper.classList.add('scrollable-column');
    wrapper.classList.remove('non-scrollable-column');
  } else {
    wrapper.classList.add('non-scrollable-column');
    wrapper.classList.remove('scrollable-column');
  }

  // --- ОПРЕДЕЛЯЕМ display ---
  const display = model.getStyle().display || 'flex';
  const isGrid = display === 'grid';

  // --- ФОРМИРУЕМ СТИЛИ В ЗАВИСИМОСТИ ОТ display ---
  const baseStyles = {
    'width': containerWidth + 'px',
    'min-width': containerWidth + 'px',
    'height': '100%',
  };

  // Переменные, которые нужно принудительно задать через setStyle,
  // чтобы GrapesJS знал, что они изменились и мог перерисовать Inspector
  const effectiveStyles = {
    // Всегда:
    'display': display,
    'width': containerWidth + 'px',
    'min-width': containerWidth + 'px',
    'height': '100%',

    // Из traits для flex
    'gap': spacing + 'px',
    'justify-content': isGrid ? 'auto' : mainAxisAlignment,
    'align-items': isGrid ? 'auto' : crossAxisAlignment,
    'flex-direction': 'column',
    'flex-wrap': scrollable ? 'nowrap' : 'wrap'
  };

  // Добавляем grid-свойства, если display: grid
  if (isGrid) {
    effectiveStyles['grid-template-columns'] = model.getStyle()['grid-template-columns'] || '1fr';
    effectiveStyles['grid-template-rows'] = model.getStyle()['grid-template-rows'] || '1fr';
    effectiveStyles['column-gap'] = model.getStyle()['column-gap'] || '0';
    effectiveStyles['row-gap'] = model.getStyle()['row-gap'] || '0';
    effectiveStyles['justify-items'] = model.getStyle()['justify-items'] || 'stretch';
    effectiveStyles['justify-content'] = model.getStyle()['justify-content'] || 'stretch';
    effectiveStyles['align-items'] = model.getStyle()['align-items'] || 'stretch';
  }

  // Применяем стили к элементу
  Object.entries(effectiveStyles).forEach(([prop, value]) => {
    wrapper.style[prop] = value;
  });

  // Сохраняем в model
  model.setStyle(effectiveStyles);

  // --- УПРАВЛЕНИЕ ДЕТЬМИ ---
  updateRowColumns(model, columns, cellSize);
}

// --- 2. УПРАВЛЕНИЕ ДЕТЬМИ ---
function updateRowColumns(model, targetCount, cellSize) {
  const currentRowColumns = model.find('.mui-row-column');
  const currentCount = currentRowColumns.length;

  if (targetCount > currentCount) {
    addRowColumns(model, targetCount - currentCount, cellSize);
  } else if (targetCount < currentCount) {
    removeRowColumns(model, currentCount - targetCount);
  }

  currentRowColumns.forEach(rowCol => {
    if (rowCol && typeof rowCol.getEl === 'function') {
      const customWidth = rowCol.getAttributes()['data-custom-width'];
      const customHeight = rowCol.getAttributes()['data-custom-height'];
      if (customWidth && customHeight) {
        updateRowColumnSize(rowCol, parseInt(customWidth), false);
      } else {
        updateRowColumnSize(rowCol, cellSize, true);
      }
    }
  });
}

function addRowColumns(model, count, cellSize) {
  for (let i = 0; i < count; i++) {
    columnCounter++;
    const newRowColumn = model.append({
      type: 'row-column',
      tagName: 'div',
      attributes: {
        class: 'mui-row-column',
        'data-column-id': 'column-' + columnCounter
      },
      draggable: false,
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 50,
        maxDim: 2000,
        updateTarget: (el, rect) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;

          // Ограничиваем по ширине
          const wrapper = el.parentElement;
          let maxWidth = 2000;
          if (wrapper && wrapper.offsetParent) {
            const grandParent = wrapper.offsetParent;
            const gpStyle = window.getComputedStyle(grandParent);
            const gpWidth = grandParent.clientWidth;
            const paddingGP = (parseFloat(gpStyle.paddingLeft)||0) + (parseFloat(gpStyle.paddingRight)||0);
            const wStyle = window.getComputedStyle(wrapper);
            const paddingWrapper = (parseFloat(wStyle.paddingLeft)||0) + (parseFloat(wStyle.paddingRight)||0);
            maxWidth = gpWidth - paddingGP - paddingWrapper;
          }

          const size = Math.max(width, height);
          let clampedSize = Math.min(size, maxWidth);
          clampedSize = Math.max(50, clampedSize);

          el.style.width = clampedSize + 'px';
          el.style.height = clampedSize + 'px';
          el.style.minWidth = clampedSize + 'px';
          el.style.minHeight = clampedSize + 'px';
          el.style.aspectRatio = '1/1';

          const editor = window.editor;
          if (editor) {
            const component = editor.getSelected();
            if (component && component.getEl() === el) {
              const styles = {
                width: clampedSize + 'px',
                height: clampedSize + 'px',
                'min-width': clampedSize + 'px',
                'min-height': clampedSize + 'px',
                'aspect-ratio': '1/1'
              };
              component.setStyle(styles);
              component.addAttributes({
                'data-custom-width': clampedSize + 'px',
                'data-custom-height': clampedSize + 'px'
              });

              if (model.resizeDebounce) clearTimeout(model.resizeDebounce);
              model.resizeDebounce = setTimeout(() => updateColumn(model), 10);
            }
          }
        }
      }
    });

    // Проверим тип newRowColumn
    setTimeout(() => {
      if (newRowColumn && typeof newRowColumn.getEl === 'function') {
        updateRowColumnSize(newRowColumn, cellSize, true);
      }
    }, 50);
  }
}

function removeRowColumns(model, count) {
  const rowColumns = model.find('.mui-row-column');
  const toRemove = rowColumns.slice(-count);
  toRemove.forEach(rowCol => rowCol.remove());
}

function updateRowColumnSize(rowCol, cellSize, forceSave = true) {
  // Проверяем, что rowCol — это компонент с getEl
  if (!rowCol || typeof rowCol.getEl !== 'function') return;

  const el = rowCol.getEl();
  if (!el) return;

  const styles = {
    'width': cellSize + 'px',
    'height': cellSize + 'px',
    'min-width': cellSize + 'px',
    'min-height': cellSize + 'px',
    'aspect-ratio': '1/1',
    'flex-shrink': '0'
  };

  // Применяем к элементу
  Object.entries(styles).forEach(([prop, value]) => {
    el.style[prop] = value;
  });

  // Сохраняем в компонент
  if (forceSave) {
    rowCol.setStyle(styles);
  }
}

function forceSaveRowColumnSize(rowCol) {
  if (!rowCol || typeof rowCol.getEl !== 'function') return;

  const el = rowCol.getEl();
  if (!el) return;

  const computedStyle = window.getComputedStyle(el);
  const width = parseFloat(computedStyle.width);
  const height = parseFloat(computedStyle.height);

  if (width && height) {
    const styles = {
      'width': width + 'px',
      'height': height + 'px',
      'min-width': width + 'px',
      'min-height': height + 'px',
      'aspect-ratio': '1/1'
    };
    rowCol.setStyle(styles);
    rowCol.addAttributes({
      'data-custom-width': width + 'px',
      'data-custom-height': height + 'px'
    });
  }
}

// --- ИНИЦИАЛИЗАЦИЯ ---
if (model && model.getEl()) {
  updateColumn(model);
}

// --- СЛЕДИМ ЗА ИЗМЕНЕНИЯМИ ТРЕЙТОВ ---
const traitsToWatch = ['columns', 'spacing', 'scrollable', 'main-axis-alignment', 'cross-axis-alignment', 'minMax'];
traitsToWatch.forEach(traitName => {
  const trait = model.getTrait(traitName);
  if (trait) {
    trait.on('change', () => {
      if (traitName === 'minMax') {
        const currentRowColumns = model.find('.mui-row-column');
        currentRowColumns.forEach(rowCol => {
          if (rowCol && typeof rowCol.addAttributes === 'function') {
            rowCol.addAttributes({ 'data-custom-width': '', 'data-custom-height': '' });
          }
        });
        updateColumn(model);
      } else {
        setTimeout(() => updateColumn(model), 10);
      }
    });
  }
});

// --- СЛЕДИМ ЗА ИЗМЕНЕНИЯМИ СТИЛЕЙ (display, grid-свойства, gap и т.п.) ---
model.on('component:styleUpdate', (comp) => {
  if (isResizing) return;
  // Обновляем при изменении стилей самого wrapper или его дочерних элементов
  if (comp && comp.getEl && (comp.getEl().classList.contains('mui-column-wrapper') || comp.getEl().classList.contains('mui-row-column'))) {
    if (model.styleDebounce) clearTimeout(model.styleDebounce);
    model.styleDebounce = setTimeout(() => updateColumn(model), 100);
  }
});

model.on('component:resize:start', () => { isResizing = true; });
model.on('component:resize:end', (resizedComponent) => {
  isResizing = false;
  if (resizedComponent && resizedComponent.getEl && resizedComponent.getEl().classList.contains('mui-row-column')) {
    forceSaveRowColumnSize(resizedComponent);
    setTimeout(() => updateColumn(model), 50);
  }
});
`

  //   script: `
  // let columnCounter = 4;
  // let isResizing = false;

  // // --- 1. ФУНКЦИЯ ОБНОВЛЕНИЯ КОНТЕЙНЕРА ---
  // function updateColumn(model) {
  //   if (isResizing) return;

  //   const wrapper = model.getEl();
  //   if (!wrapper) return;

  //   const columns = parseInt(model.getTrait('columns')?.getValue() || '4', 10);
  //   const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
  //   const scrollable = model.getTrait('scrollable')?.getValue() || false;
  //   const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  //   const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  //   const minMax = model.getTrait('minMax')?.getValue() || 'min';
  //   const cellSize = minMax === 'min' ? 135 : 270;

  //   model.addAttributes({
  //     'data-column-mode': minMax,
  //     'data-cell-size': cellSize
  //   });

  //   // --- ВЫЧИСЛЕНИЕ ШИРИНЫ КОНТЕЙНЕРА ---
  //   // Ищем самую широкую ячейку
  //   let maxCellWidth = cellSize;

  //   const currentRowColumns = model.find('.mui-row-column');
  //   currentRowColumns.forEach(rowCol => {
  //       const customW = rowCol.getAttributes()['data-custom-width'];
  //       const el = rowCol.getEl();
  //       // Если элемент есть в DOM, берем его реальную ширину, иначе атрибут, иначе базу
  //       let w = customW ? parseInt(customW) : (el ? el.offsetWidth : cellSize);

  //       // Защита от 0
  //       if (!w || isNaN(w)) w = cellSize;
  //       if (w > maxCellWidth) maxCellWidth = w;
  //   });

  //   // Ширина контейнера = Макс.ячейка + паддинги (32px)
  //   const containerWidth = maxCellWidth + 32;

  //   // --- УПРАВЛЕНИЕ ВЫСОТОЙ И СКРОЛЛОМ ---
  //   let overflowY = 'visible';

  //   if (scrollable) {
  //     overflowY = 'auto';
  //     wrapper.classList.add('scrollable-column');
  //     wrapper.classList.remove('non-scrollable-column');
  //   } else {
  //     wrapper.classList.add('non-scrollable-column');
  //     wrapper.classList.remove('scrollable-column');
  //     // overflowY = 'visible' (или hidden, по желанию)
  //   }

  //   const wrapperStyles = {
  //     'display': 'flex',
  //     'flex-direction': 'column',
  //     'gap': spacing + 'px',
  //     'overflow-y': overflowY,
  //     'overflow-x': 'hidden',
  //     'justify-content': mainAxisAlignment,
  //     'align-items': crossAxisAlignment,

  //     // ШИРИНА: Явно задаем ширину, чтобы flex не схлопывался
  //     'width': containerWidth + 'px',
  //     'min-width': containerWidth + 'px',

  //     // ВЫСОТА: Всегда 100% родителя
  //     'height': '100%',

  //     'flex-wrap': 'nowrap'
  //   };

  //   Object.entries(wrapperStyles).forEach(([prop, value]) => {
  //     wrapper.style[prop] = value;
  //   });
  //   model.setStyle(wrapperStyles);

  //   updateRowColumns(model, columns, cellSize);
  // }

  // // --- 2. УПРАВЛЕНИЕ ДЕТЬМИ ---
  // function updateRowColumns(model, targetCount, cellSize) {
  //   const currentRowColumns = model.find('.mui-row-column');
  //   const currentCount = currentRowColumns.length;

  //   if (targetCount > currentCount) {
  //     addRowColumns(model, targetCount - currentCount, cellSize);
  //   } else if (targetCount < currentCount) {
  //     removeRowColumns(model, currentCount - targetCount);
  //   }

  //   currentRowColumns.forEach(rowCol => {
  //     const customWidth = rowCol.getAttributes()['data-custom-width'];
  //     const customHeight = rowCol.getAttributes()['data-custom-height'];

  //     if (customWidth && customHeight) {
  //       updateRowColumnSize(rowCol, parseInt(customWidth), false);
  //     } else {
  //       updateRowColumnSize(rowCol, cellSize, true);
  //     }
  //   });
  // }

  // function addRowColumns(model, count, cellSize) {
  //   for (let i = 0; i < count; i++) {
  //     columnCounter++;
  //     const newRowColumn = model.append({
  //       type: 'row-column',
  //       tagName: 'div',
  //       attributes: {
  //         class: 'mui-row-column',
  //         'data-column-id': 'column-' + columnCounter
  //       },
  //       draggable: false, droppable: true, editable: true, selectable: true,
  //       resizable: {
  //         cr: true, bc: true, minDim: 50, maxDim: 2000,

  //         // --- ЛОГИКА РЕСАЙЗА ---
  //         updateTarget: (el, rect) => {
  //           const width = rect.width || rect.w;
  //           const height = rect.height || rect.h;

  //           // 1. Ограничиваем ШИРИНУ доступным местом на экране (родитель родителя)
  //           const wrapper = el.parentElement;
  //           let maxWidth = 2000; // Default safe limit

  //           if (wrapper && wrapper.offsetParent) {
  //              const grandParent = wrapper.offsetParent;
  //              const gpStyle = window.getComputedStyle(grandParent);
  //              // Доступно места = ширина гранд-родителя - паддинги гранд-родителя - паддинги враппера
  //              const wStyle = window.getComputedStyle(wrapper);

  //              const gpWidth = grandParent.clientWidth;
  //              const paddingGP = (parseFloat(gpStyle.paddingLeft)||0) + (parseFloat(gpStyle.paddingRight)||0);
  //              const paddingWrapper = (parseFloat(wStyle.paddingLeft)||0) + (parseFloat(wStyle.paddingRight)||0);

  //              maxWidth = gpWidth - paddingGP - paddingWrapper;
  //           }

  //           // 2. ВЫСОТА ограничена 100% высоты враппера?
  //           // Вы сказали "контейнер не превышает 100vh".
  //           // Если мы растянем ячейку больше 100vh, появится скролл внутри враппера (если scrollable)
  //           // Или она вылезет (если не scrollable).
  //           // Ограничим высоту разумным пределом (например, высотой родителя, если надо)

  //           // Применяем лимиты
  //           const size = Math.max(width, height); // Квадратная логика
  //           let clampedSize = Math.min(size, maxWidth); // Не шире экрана
  //           clampedSize = Math.max(50, clampedSize);

  //           // Применяем стили
  //           el.style.width = clampedSize + 'px';
  //           el.style.height = clampedSize + 'px';
  //           el.style.minWidth = clampedSize + 'px';
  //           el.style.minHeight = clampedSize + 'px';
  //           el.style.aspectRatio = '1/1';

  //           const editor = (window).editor;
  //           if (editor) {
  //             const component = editor.getSelected();
  //             if (component && component.getEl() === el) {
  //               const styles = {
  //                 width: clampedSize + 'px',
  //                 height: clampedSize + 'px',
  //                 'min-width': clampedSize + 'px',
  //                 'min-height': clampedSize + 'px',
  //                 'aspect-ratio': '1/1'
  //               };

  //               component.setStyle(styles);
  //               component.trigger('change:style');
  //               component.addAttributes({
  //                 'data-custom-width': clampedSize + 'px',
  //                 'data-custom-height': clampedSize + 'px'
  //               });

  //               // Обновляем ширину контейнера
  //               if (model.resizeDebounce) clearTimeout(model.resizeDebounce);
  //               model.resizeDebounce = setTimeout(() => updateColumn(model), 10);
  //             }
  //           }
  //         }
  //       }
  //     });

  //     setTimeout(() => {
  //       updateRowColumnSize(newRowColumn, cellSize, true);
  //     }, 50);
  //   }
  // }

  // function removeRowColumns(model, count) {
  //   const rowColumns = model.find('.mui-row-column');
  //   const toRemove = rowColumns.slice(-count);
  //   toRemove.forEach(rowCol => rowCol.remove());
  // }

  // function updateRowColumnSize(rowCol, cellSize, forceSave = true) {
  //   const el = rowCol.getEl();
  //   if (!el) return;

  //   const styles = {
  //     'width': cellSize + 'px',
  //     'height': cellSize + 'px',
  //     'min-width': cellSize + 'px',
  //     'min-height': cellSize + 'px',
  //     'aspect-ratio': '1/1',
  //     'flex-shrink': '0'
  //   };

  //   Object.entries(styles).forEach(([prop, value]) => {
  //     el.style[prop] = value;
  //   });

  //   if (forceSave) {
  //     rowCol.setStyle(styles);
  //   }
  // }

  // function forceSaveRowColumnSize(rowCol) {
  //   const el = rowCol.getEl();
  //   if (!el) return;
  //   const computedStyle = window.getComputedStyle(el);
  //   const width = parseFloat(computedStyle.width);
  //   const height = parseFloat(computedStyle.height);
  //   if (width && height) {
  //     const styles = {
  //       'width': width + 'px', 'height': height + 'px',
  //       'min-width': width + 'px', 'min-height': height + 'px',
  //       'aspect-ratio': '1/1'
  //     };
  //     rowCol.setStyle(styles);
  //     rowCol.addAttributes({ 'data-custom-width': width + 'px', 'data-custom-height': height + 'px' });
  //   }
  // }

  // // ИНИЦИАЛИЗАЦИЯ
  // if (model && model.getEl()) {
  //   updateColumn(model);
  // }

  // const traitsToWatch = ['columns', 'spacing', 'scrollable', 'main-axis-alignment', 'cross-axis-alignment', 'minMax'];
  // traitsToWatch.forEach(traitName => {
  //   const trait = model.getTrait(traitName);
  //   if (trait) {
  //     trait.on('change', () => {
  //       if (traitName === 'minMax') {
  //         const currentRowColumns = model.find('.mui-row-column');
  //         currentRowColumns.forEach(rowCol => {
  //           rowCol.addAttributes({ 'data-custom-width': '', 'data-custom-height': '' });
  //         });
  //         updateColumn(model);
  //       } else {
  //         setTimeout(() => updateColumn(model), 10);
  //       }
  //     });
  //   }
  // });

  // model.on('component:resize:start', () => { isResizing = true; });
  // model.on('component:resize:end', (resizedComponent) => {
  //   isResizing = false;
  //   if (resizedComponent && resizedComponent.getEl && resizedComponent.getEl().classList.contains('mui-row-column')) {
  //     forceSaveRowColumnSize(resizedComponent);
  //     setTimeout(() => updateColumn(model), 50);
  //   }
  // });

  // model.on('component:styleUpdate', (comp) => {
  //    if (isResizing) return;
  //    if (comp && comp.getEl && comp.getEl().classList.contains('mui-row-column')) {
  //        if (model.styleDebounce) clearTimeout(model.styleDebounce);
  //        model.styleDebounce = setTimeout(() => updateColumn(model), 100);
  //    }
  // });
  // `
};
