import { ComponentConfig } from '../elements';

export const SingleButtonConfig: ComponentConfig = {
  id: 'button',
  type: 'custom-button-item',
  label: 'Single Button',
  category: 'Children',
  content: {
    tagName: 'button',
    content: 'Enter text',
    attributes: {
      class: 'component-button',
      value: 'Enter text',
      disabled: 'false'
    },
    components: [
      {
        type: 'image-icon',
        tagName: 'img',
        attributes: {
          class: 'button-icon',
          src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K'
        },
        droppable: false,
        editable: true,
        selectable: true,
        draggable: false
      },
      {
        tagName: 'span',
        attributes: { class: 'button-label' },
        content: 'Enter text',
        droppable: false,
        editable: false,
        selectable: false,
        draggable: false
      }
    ],
    droppable: true,
    editable: true,
    selectable: true
  },
  script: `
      function updateButton(model) {
        if (!model || typeof model.getEl !== 'function') return;

        const buttonEl = model.getEl();
        if (!buttonEl) return;

        const traits = model.getTraits();

        try {
          // 1. ТЕКСТ
          const labelEl = buttonEl.querySelector('.button-label');
          const textTrait = traits.find(t => t.getName() === 'text');
          if (labelEl && textTrait) {
            const text = textTrait.getValue() || 'Enter text';
            labelEl.textContent = text;
            // После получения текста
            model.setAttributes({ value: text, disabled: false }); // Обновляем атрибут в модели
            buttonEl.value = text; // Обновляем в DOM
            buttonEl.setAttribute('data-text', text); // Для GrapesJS

            // Синхронизация
            const labelComp = model.find('.button-label')?.[0];
            if (labelComp) {
                 if (labelComp.get('type') === 'text') labelComp.set('content', text);
                 else labelComp.components(text);
            }
          }

          // 2. ИКОНКА
          const iconEl = buttonEl.querySelector('.button-icon');
          const iconTrait = traits.find(t => t.getName() === 'selectIcon');

          if (iconEl && iconTrait) {
            let src = iconTrait.getValue();
            const defaultIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K';
            
            if (!src) src = defaultIcon;

            // КРИТИЧНО: Используем setAttribute вместо прямого присваивания
            if (src.startsWith('data:image') || src.startsWith('http')) {
              iconEl.setAttribute('src', src);
              
              // Синхронизируем с компонентом модели
              const iconComp = model.findType('image-icon')?.[0];
              if (iconComp) {
                // Используем setAttributes вместо addAttributes
                iconComp.setAttributes({ src });
                
                // Форсируем обновление представления
                iconComp.view?.render();
              }
            }
          }

          // 3. FLEX DIRECTION
          const isColumn = traits.find(t => t.getName() === 'axis')?.getValue() === 'column';
          const buttonPosition = traits.find(t => t.getName() === 'buttonPosition')?.getValue() || 'left';

          let dir = 'row';
          if (isColumn) {
              dir = buttonPosition === 'left' ? 'column' : 'column-reverse';
          } else {
              dir = buttonPosition === 'left' ? 'row' : 'row-reverse';
          }

          const styles = model.getStyle();
          const gapX = styles['--gap-x'] || '10px';
          const gapY = styles['--gap-y'] || '10px';

          model.addStyle({
            'display': 'flex',
            'flex-direction': dir,
            '--gap-x': gapX,
            '--gap-y': gapY
          });

        } catch (e) {
          console.error('Button update error:', e);
        }
      }

      (function init() {
        if (typeof model === 'undefined' || !model) return;
        setTimeout(() => updateButton(model), 0);
      })();

      if (typeof model !== 'undefined') {
        model.on('change:traits', () => setTimeout(() => updateButton(model), 0));
      }

      if (typeof model !== 'undefined') {
  model.on('change:traits', () => setTimeout(() => updateButton(model), 0));
  
  // Добавьте прослушивание изменений дочерних компонентов
  model.on('component:update', () => setTimeout(() => updateButton(model), 0));
  
  // Прослушивайте изменения атрибутов иконки
  const iconComp = model.findType('image-icon')?.[0];
  if (iconComp) {
    iconComp.on('change:attributes', () => {
      const iconEl = model.getEl()?.querySelector('.button-icon');
      const newSrc = iconComp.getAttributes().src;
      if (iconEl && newSrc) {
        iconEl.setAttribute('src', newSrc);
      }
    });
  }
}

    `,
  styles: `
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

      .component-button {
        /* --- CSS VARIABLES --- */
        
        /* Basic Styles */
        --bg: #4170FF;
        --bc: #2563eb;
        --bw: 1px;
        --color: #FFFFFF;
        --fs: 16px;
        --gap-x: 10px;
        --gap-y: 10px;

        --width: auto;
        --height: 44px;
        --min-width: 131px;
        --min-height: 40px;

        /* Flex Children Vars */
        --order: 0;
        --flex-grow: 0;
        --flex-shrink: 1;
        --flex-basis: auto;
        --align-self: auto;

        /* Grid Children Vars */
        --grid-column-start: auto;
        --grid-column-end: auto;
        --grid-row-start: auto;
        --grid-row-end: auto;
        --justify-self: start;

        /* Position Vars */
        --text-align: center;
        --position: relative; /* Default for buttons usually relative or static */
        --top: auto;
        --right: auto;
        --bottom: auto;
        --left: auto;
        --z-index: auto;

        /* --- APPLY VARIABLES --- */

        /* Flex Item Props */
        order: var(--order);
        flex-grow: var(--flex-grow);
        flex-shrink: var(--flex-shrink);
        flex-basis: var(--flex-basis);
        align-self: var(--align-self);

        /* Grid Item Props */
        grid-column-start: var(--grid-column-start);
        grid-column-end: var(--grid-column-end);
        grid-row-start: var(--grid-row-start);
        grid-row-end: var(--grid-row-end);
        justify-self: var(--justify-self);

        /* Positioning Props */
        text-align: var(--text-align);
        position: var(--position);
        top: var(--top);
        right: var(--right);
        bottom: var(--bottom);
        left: var(--left);
        z-index: var(--z-index);

        /* Dimensions & Box Model */
        width: var(--width);
        height: var(--height);
        min-width: var(--min-width);
        min-height: var(--min-height);
        padding: 8px 16px;
        
        /* Layout */
        display: flex;
        align-items: center;
        justify-content: center;
        column-gap: var(--gap-x, 10px);
        row-gap: var(--gap-y, 10px);

        /* Visuals */
        background-color: var(--bg);
        color: var(--color);
        font-size: var(--fs);
        
        border-style: solid;
        border-width: var(--bw);
        border-color: var(--bc);
        border-radius: 6px;
        
        cursor: pointer;
        box-sizing: border-box;
        font-family: 'Montserrat', sans-serif;
        transition: background-color 0.2s;
      }

      .component-button:hover {
        filter: brightness(0.9);
      }

      .button-icon {
        object-fit: contain;
        display: inline-block;
        width: 20px;
        height: 20px;
      }

      .button-label {
        margin: 0;
        padding: 0;
        pointer-events: none;
      }
    `,
  styleConfig: {
    target: '.component-button',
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
            id: 'justify-items',
            name: 'Justify Items',
            property: '--justify-items',
            type: 'radio',
            default: 'stretch',
            options: [
              { id: 'start', label: 'Start', value: 'start', name: '' },
              { id: 'end', label: 'End', value: 'end', name: '' },
              { id: 'center', label: 'Center', value: 'center', name: '' },
              { id: 'stretch', label: 'Stretch', value: 'stretch', name: '' },
              { id: 'normal', label: 'Normal', value: 'normal', name: '' }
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
        name: 'Position Settings',
        open: true,
        properties: [
          {
            id: 'text-align',
            name: 'Align',
            property: '--text-align', // ПЕРЕМЕННАЯ
            type: 'radio',
            default: 'center',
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
            property: '--position', // ПЕРЕМЕННАЯ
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
          }, // ПЕРЕМЕННАЯ
          {
            id: 'right',
            name: 'Right',
            property: '--right',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          }, // ПЕРЕМЕННАЯ
          {
            id: 'left',
            name: 'Left',
            property: '--left',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          }, // ПЕРЕМЕННАЯ
          {
            id: 'bottom',
            name: 'Bottom',
            property: '--bottom',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          } // ПЕРЕМЕННАЯ
        ]
      },
      {
        id: 'style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'background-color',
            name: 'Color',
            property: '--bg',
            type: 'color',
            default: '#4170FF'
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: '--bc',
            type: 'color',
            default: '#2563eb'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: '--bw',
            type: 'number',
            default: 1,
            units: ['px']
          }
        ]
      },
      {
        id: 'size',
        name: 'Size',
        open: true,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: '--width',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'auto', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: '--height',
            type: 'number',
            default: 44,
            units: ['px', '%', 'auto', 'vh']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: '--min-width',
            type: 'number',
            default: 131,
            units: ['px', '%', 'vw']
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: '--min-height',
            type: 'number',
            default: 40,
            units: ['px', '%', 'vh']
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
      },
      {
        id: 'header-text',
        name: 'Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: '--fs',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'color',
            name: 'Color',
            property: '--color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M0 5.33334C0 2.38781 2.38781 0 5.33334 0C8.27885 0 10.6667 2.38781 10.6667 5.33334C10.6667 8.27885 8.27885 10.6667 5.33334 10.6667C2.38781 10.6667 0 8.27885 0 5.33334ZM5.33334 9.33334C3.1242 9.33334 1.33334 7.54248 1.33334 5.33334C1.33334 3.1242 3.1242 1.33334 5.33334 1.33334C7.54248 1.33334 9.33334 3.1242 9.33334 5.33334C9.33334 7.54248 7.54248 9.33334 5.33334 9.33334ZM0 24V13.3334H10.6667V24H0ZM1.33334 22.6666V14.6666H9.33334V22.6666H1.33334ZM24 10.6667L18 0L12 10.6667H24ZM21.7203 9.33334L18 2.71964L14.2797 9.33334H21.7203ZM17.3334 24V19.3334H12.6666V18H17.3334V13.3334H18.6666V18H23.3334V19.3334H18.6666V24H17.3334Z" fill="white"/>
    </svg>`,
  traits: [
    {
      id: 'text',
      name: 'text',
      type: 'text',
      label: 'Button Text',
      changeProp: true,
      value: 'Enter text'
    },
    {
      id: 'axis',
      name: 'Axis',
      type: 'select',
      label: 'Axis',
      changeProp: true,
      value: 'row',
      options: [
        { id: 'row', name: 'Horizontal', value: 'row' },
        { id: 'column', name: 'Vertical', value: 'column' }
      ]
    },
    {
      id: 'button-position',
      name: 'buttonPosition',
      label: 'Text Position',
      type: 'select',
      changeProp: true,
      value: 'left',
      options: [
        { id: 'left', name: 'Left', value: 'left' },
        { id: 'right', name: 'Right', value: 'right' }
      ]
    },
    {
      id: 'select-icon',
      name: 'selectIcon',
      label: 'Select Icon',
      type: 'select-icon',
      changeProp: true,
      value:
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K'
    }
  ]
};

export const Button: ComponentConfig = {
  id: 'button-group',
  type: 'custom-button',
  label: 'Button',
  category: 'Main',
  block: true, // Это то, что перетаскивает пользователь
  content: {
    tagName: 'div',
    attributes: {
      class: 'button-group-container',
      'data-component-type': 'button'
    },
    components: [
      {
        type: 'custom-button-item',
        selectable: true, // ✅ Добавьте это
        editable: true, // ✅ И это
        draggable: false,
        traits: [{ name: 'text', value: 'Enter Text' }]
      }
    ]
  },
  styles: `
    ${SingleButtonConfig.styles}

    .button-group-container {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px;
      width: 100%;
      min-height: 50px;
      align-items: center;
      outline: 1px dashed transparent;
      transition: outline 0.2s;
    }
    .button-group-container.gjs-selected {
      outline: 1px dashed #4170FF;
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
      defaultLabel: 'New Button'
    },
    {
      type: 'select',
      name: 'group-align',
      label: 'Group Align',
      options: [
        { id: 'flex-start', name: 'Left' },
        { id: 'center', name: 'Center' },
        { id: 'flex-end', name: 'Right' }
      ]
    }
  ],
  script: `
    function updateGroup(model) {
        if (!model || typeof model.getEl !== 'function') return;
        const el = model.getEl();
        const alignTrait = model.getTrait('group-align');
        if(el && alignTrait) {
            el.style.justifyContent = alignTrait.getValue() || 'flex-start';
        }
    }
    if (typeof model !== 'undefined') {
        model.on('change:traits', () => setTimeout(() => updateGroup(model), 0));
        setTimeout(() => updateGroup(model), 0);
    }
  `,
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
