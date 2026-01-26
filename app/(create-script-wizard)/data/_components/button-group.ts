import { ComponentConfig } from '../elements';
import { SingleButtonConfig } from './button';

export const Button: ComponentConfig = {
  id: 'button-group',
  type: 'custom-button',
  label: 'Button',
  category: 'Main',
  block: true,
  content: {
    tagName: 'div',
    attributes: {
      class: 'button-group-container',
      'data-component-type': 'button'
    },
    components: [
      {
        type: 'custom-button-item',
        traits: [
          {
            name: 'text',
            value: 'Enter Text'
          }
        ],
        attributes: {
          value: 'Button 1'
        }
      }
    ]
  },
  styles: `
  ${SingleButtonConfig.styles}

  .button-group-container {
    display: var(--display, flex);
    flex-wrap: wrap;
    gap: 10px;
    padding: 10px;
    width: 100%;
    min-height: 50px;
    align-items: center; /* Default для flex */
    outline: 1px dashed transparent;
    transition: outline 0.2s;
  }
  
  /* Flex - горизонтальное выравнивание */
  .button-group-container[data-display="flex"] {
    justify-content: var(--align-value, flex-start) !important;
  }
  
  /* Grid - вертикальное выравнивание */
  .button-group-container[data-display="grid"] {
    align-items: var(--align-value, center) !important;
  }
  
  /* Block - text-align */
  .button-group-container[data-display="block"],
  .button-group-container[data-display="inline-block"] {
    text-align: var(--align-value, left) !important;
  }
  
  .button-group-container.gjs-selected {
    outline: 1px dashed #4170FF;
  }
`,
  script: `
  function mapAlignValue(alignValue, displayType, property) {
    const mappings = {
      flex: {
        'justify-content': {
          'flex-start': 'flex-start',
          'center': 'center',
          'flex-end': 'flex-end'
        }
      },
      grid: {
        'align-items': {
          'flex-start': 'start',
          'center': 'center',
          'flex-end': 'end',
          'stretch': 'stretch',
          'baseline': 'baseline'
        }
      },
      block: {
        'text-align': {
          'flex-start': 'left',
          'center': 'center',
          'flex-end': 'right'
        }
      },
      'inline-block': {
        'text-align': {
          'flex-start': 'left',
          'center': 'center',
          'flex-end': 'right'
        }
      }
    };
    
    return mappings[displayType]?.[property]?.[alignValue] || alignValue;
  }

  // ✅ Флаг для предотвращения циклов
  let isUpdating = false;
  let lastState = null;

  function updateGroup(model) {
    // ✅ Предотвращаем повторный вход во время обновления
    if (isUpdating) {
      console.log('⏸️ Already updating, skipping...');
      return;
    }
    
    if (!model || typeof model.getEl !== 'function') return;
    
    const el = model.getEl();
    if (!el) return;
    
    const alignTrait = model.getTrait('group-align');
    if (!alignTrait) return;
    
    const alignValue = alignTrait.getValue() || 'center';
    const currentDisplay = model.getStyle('display') || 'flex';
    
    // ✅ Проверяем, изменилось ли состояние
    const currentState = JSON.stringify({ alignValue, currentDisplay });
    if (lastState === currentState) {
      console.log('⏸️ State unchanged, skipping update');
      return;
    }
    
    console.log('🎯 Display:', currentDisplay, 'Align:', alignValue);
    
    // ✅ Устанавливаем флаг
    isUpdating = true;
    
    try {
      // Устанавливаем data-атрибуты
      model.addAttributes({ 
        'data-align': alignValue,
        'data-display': currentDisplay 
      }, { silent: true });
      
      // Сбрасываем все свойства выравнивания
      el.style.removeProperty('justify-content');
      el.style.removeProperty('align-items');
      el.style.removeProperty('text-align');
      el.style.removeProperty('vertical-align');
      
      // Применяем правильное свойство в зависимости от display
      switch (currentDisplay) {
        case 'flex':
          // ✅ Для flex - горизонтальное выравнивание (justify-content)
          const flexValue = mapAlignValue(alignValue, 'flex', 'justify-content');
          if (el.style.justifyContent !== flexValue) {
            el.style.justifyContent = flexValue;
            el.style.setProperty('--align-value', flexValue);
            console.log('✅ Applied flex justify-content:', flexValue);
          }
          break;
          
        case 'grid':
          // ✅ Для grid - вертикальное выравнивание (align-items)
          const gridValue = mapAlignValue(alignValue, 'grid', 'align-items');
          if (el.style.alignItems !== gridValue) {
            el.style.alignItems = gridValue;
            el.style.setProperty('--align-value', gridValue);
            console.log('✅ Applied grid align-items:', gridValue);
          }
          break;
          
        case 'block':
        case 'inline-block':
          // Для block - text-align
          const blockValue = mapAlignValue(alignValue, currentDisplay, 'text-align');
          if (el.style.textAlign !== blockValue) {
            el.style.textAlign = blockValue;
            el.style.setProperty('--align-value', blockValue);
            console.log('✅ Applied', currentDisplay, 'text-align:', blockValue);
          }
          break;
      }
      
      // ✅ Сохраняем текущее состояние
      lastState = currentState;
      
    } finally {
      // ✅ Сбрасываем флаг
      isUpdating = false;
    }
  }

  if (typeof model !== 'undefined') {
    let updateTimeout;
    let updateCount = 0;
    const MAX_UPDATES = 5;
    
    const debouncedUpdate = () => {
      clearTimeout(updateTimeout);
      
      updateCount++;
      if (updateCount > MAX_UPDATES) {
        console.warn('⚠️ Too many updates, throttling...');
        updateTimeout = setTimeout(() => {
          updateCount = 0;
          updateGroup(model);
        }, 500);
        return;
      }
      
      updateTimeout = setTimeout(() => {
        updateCount = 0;
        updateGroup(model);
      }, 50);
    };
    
    model.on('change:traits', () => {
      console.log('🔄 Traits changed');
      debouncedUpdate();
    });
    
    const editor = model.em;
    if (editor) {
      const sm = editor.StyleManager;
      if (sm) {
        sm.on('property:update', (property) => {
          if (property.get('property') === 'display') {
            console.log('🔄 Display changed via StyleManager');
            debouncedUpdate();
          }
        });
      }
    }
    
    setTimeout(() => {
      console.log('🎬 Initial group update');
      updateGroup(model);
    }, 100);
  }
`,
  traits: [
    {
      type: 'repeater',
      name: 'buttons-list',
      label: 'Manage Buttons',

      // Конфигурация для RepeaterTrait:
      itemId: 'custom-button-item', // Создаем элементы типа 'custom-button-item'
      itemLabel: 'text', // В инпуте редактируем трейт 'text'
      defaultLabel: 'Enter text'
    },
    {
      id: 'group-align',
      type: 'select',
      name: 'group-align',
      label: 'Align Items', // ✅ Изменено название
      changeProp: true,
      value: 'center', // ✅ По умолчанию center
      options: [
        { id: 'flex-start', name: 'Start', value: 'flex-start' },
        { id: 'center', name: 'Center', value: 'center' },
        { id: 'flex-end', name: 'End', value: 'flex-end' }
      ]
    }
  ],
  //   script: `
  //   function updateGroup(model) {
  //     if (!model || typeof model.getEl !== 'function') return;

  //     const el = model.getEl();
  //     if (!el) return;

  //     const alignTrait = model.getTrait('group-align');
  //     if (!alignTrait) return;

  //     const alignValue = alignTrait.getValue() || 'flex-start';
  //     const currentDisplay = model.getStyle('display') || 'flex';

  //     console.log('🎯 Display:', currentDisplay, 'Align:', alignValue);

  //     // Сбрасываем все возможные свойства выравнивания
  //     el.style.justifyContent = '';
  //     el.style.justifyItems = '';
  //     el.style.textAlign = '';

  //     // Применяем правильное свойство в зависимости от display
  //     switch (currentDisplay) {
  //       case 'flex':
  //         el.style.justifyContent = alignValue;
  //         model.addStyle({ 'justify-content': alignValue });
  //         break;

  //       case 'grid':
  //         // Для grid используем justify-items
  //         const gridAlign = alignValue === 'flex-start' ? 'start'
  //                         : alignValue === 'flex-end' ? 'end'
  //                         : alignValue; // center остается center
  //         el.style.justifyItems = gridAlign;
  //         model.addStyle({ 'justify-items': gridAlign });
  //         break;

  //       case 'block':
  //       case 'inline-block':
  //         // Для block используем text-align
  //         const textAlign = alignValue === 'flex-start' ? 'left'
  //       : alignValue === 'flex-end' ? 'right'
  //       : 'center';
  //         el.style.textAlign = textAlign;
  //         model.addStyle({ 'text-align': textAlign });
  //         break;
  //     }

  //     model.addAttributes({
  //       'data-align': alignValue,
  //       'data-display': currentDisplay
  //     });

  //     console.log('✅ Applied alignment for', currentDisplay);
  //   }

  //   if (typeof model !== 'undefined') {
  //     model.on('change:traits', () => {
  //       setTimeout(() => updateGroup(model), 0);
  //     });

  //     model.on('change:style', () => {
  //       console.log('🔄 Style changed');
  //       setTimeout(() => updateGroup(model), 0);
  //     });

  //     setTimeout(() => updateGroup(model), 100);
  //   }
  // `,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M0 5.33334C0 2.38781 2.38781 0 5.33334 0C8.27885 0 10.6667 2.38781 10.6667 5.33334C10.6667 8.27885 8.27885 10.6667 5.33334 10.6667C2.38781 10.6667 0 8.27885 0 5.33334ZM5.33334 9.33334C3.1242 9.33334 1.33334 7.54248 1.33334 5.33334C1.33334 3.1242 3.1242 1.33334 5.33334 1.33334C7.54248 1.33334 9.33334 3.1242 9.33334 5.33334C9.33334 7.54248 7.54248 9.33334 5.33334 9.33334ZM0 24V13.3334H10.6667V24H0ZM1.33334 22.6666V14.6666H9.33334V22.6666H1.33334ZM24 10.6667L18 0L12 10.6667H24ZM21.7203 9.33334L18 2.71964L14.2797 9.33334H21.7203ZM17.3334 24V19.3334H12.6666V18H17.3334V13.3334H18.6666V18H23.3334V19.3334H18.6666V24H17.3334Z" fill="white"/>
    </svg>`,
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
            default: '10px'
          },
          {
            id: 'grid-row-gap',
            name: 'Gap Row',
            property: 'row-gap',
            type: 'number',
            units: ['px', '%', 'rem'],
            default: '10px'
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
        name: 'Position',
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
                name: '',
                value: 'left'
              },
              {
                id: 'center',
                label: 'Center',
                name: '',
                value: 'center'
              },
              {
                id: 'right',
                label: 'Right',
                name: '',
                value: 'right'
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
                name: '',
                value: 'static'
              },
              {
                id: 'relative',
                label: 'Relative',
                name: '',
                value: 'relative'
              },
              {
                id: 'absolute',
                label: 'Absolute',
                name: '',
                value: 'absolute'
              },
              {
                id: 'fixed',
                label: 'Fixed',
                name: '',
                value: 'fixed'
              },
              {
                id: 'sticky',
                label: 'Sticky',
                name: '',
                value: 'sticky'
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
            id: 'width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['%', 'px', 'rem', 'vw', 'auto'],
            default: 'auto'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['vh', '%', 'px', 'rem', 'auto'],
            default: 'auto'
          },
          {
            id: 'min-width',
            name: 'Min Width',
            property: 'min-width',
            type: 'number',
            units: ['%', 'px', 'rem', 'vw'],
            default: '50px'
          },
          {
            id: 'min-height',
            name: 'Min Height',
            property: 'min-height',
            type: 'number',
            units: ['%', 'px', 'rem', 'vh'],
            default: '50px'
          },
          {
            id: 'max-width',
            name: 'Max Width',
            property: 'max-width',
            type: 'number',
            units: ['%', 'px', 'rem', 'vw'],
            default: '100%'
          },
          {
            id: 'max-height',
            name: 'Max Height',
            property: 'max-height',
            type: 'number',
            units: ['%', 'px', 'rem', 'vh'],
            default: '100%'
          },
          {
            id: 'display',
            name: 'Display',
            property: 'display',
            type: 'select',
            default: 'flex',
            options: [
              {
                value: 'block',
                name: 'Block',
                id: 'block'
              },
              {
                value: 'flex',
                name: 'Flex',
                id: 'flex'
              },
              {
                value: 'grid',
                name: 'Grid',
                id: 'grid'
              },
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
  }
};
