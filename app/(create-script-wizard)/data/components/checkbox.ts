import { ComponentConfig } from '../elements';

export const Checkbox: ComponentConfig = {
  id: 'single-checkbox',
  type: 'single-checkbox',
  label: 'Checkbox',
  category: 'Main',
  content: {
    tagName: 'div',
    attributes: {
      class: 'checkbox-wrapper',
      'data-gap-x': '10',
      'data-gap-y': '10',
      'data-position': 'right'
    },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'checkbox',
          class: 'checkbox-input'
        },
        draggable: false,
        selectable: false,
        hoverable: false
      },
      {
        tagName: 'label',
        attributes: {
          class: 'checkbox-label',
          for: 'checkbox-input'
        },
        content: 'Check-box',
        draggable: false,
        selectable: true,
        hoverable: false
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12L11 15L16 9M4 16.8002V7.2002C4 6.08009 4 5.51962 4.21799 5.0918C4.40973 4.71547 4.71547 4.40973 5.0918 4.21799C5.51962 4 6.08009 4 7.2002 4H16.8002C17.9203 4 18.4796 4 18.9074 4.21799C19.2837 4.40973 19.5905 4.71547 19.7822 5.0918C20 5.5192 20 6.07899 20 7.19691V16.8036C20 17.9215 20 18.4805 19.7822 18.9079C19.5905 19.2842 19.2837 19.5905 18.9074 19.7822C18.48 20 17.921 20 16.8031 20H7.19691C6.07899 20 5.5192 20 5.0918 19.7822C4.71547 19.5905 4.40973 19.2842 4.21799 18.9079C4 18.4801 4 17.9203 4 16.8002Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  traits: [
    {
      id: 'label',
      name: 'label',
      label: 'Text',
      type: 'text',
      changeProp: true,
      value: 'Check-box'
    },
    // {
    //   id: 'checked',
    //   name: 'checked',
    //   label: 'Checked',
    //   type: 'checkbox',
    //   changeProp: true,
    //   value: false
    // },
    // {
    //   id: 'gap-x',
    //   name: 'gapX',
    //   label: 'Gap X',
    //   type: 'number',
    //   changeProp: true,
    //   value: 10
    // },
    // {
    //   id: 'gap-y',
    //   name: 'gapY',
    //   label: 'Gap Y',
    //   type: 'number',
    //   changeProp: true,
    //   value: 10
    // },
    {
      id: 'label-position',
      name: 'label-position',
      label: 'Checkbox Position',
      type: 'select',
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
  // styles: `
  //   @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

  //   .checkbox-wrapper {
  //     display: flex;
  //     align-items: center;
  //     width: fit-content;
  //     padding: 10px;
  //     box-sizing: border-box;
  //     font-family: 'Montserrat', sans-serif;

  //     /* Используем переменные для отступов */
  //     column-gap: var(--gap-x, 10px);
  //     row-gap: var(--gap-y, 10px);

  //     /* Важно: позволяем контейнеру принимать стили */
  //     background-color: transparent;
  //   }

  //   .checkbox-wrapper[data-position="left"] { flex-direction: row-reverse; }
  //   .checkbox-wrapper[data-position="right"] { flex-direction: row; }
  //   .checkbox-wrapper[data-position="top"] { flex-direction: column-reverse; align-items: flex-start; }
  //   .checkbox-wrapper[data-position="bottom"] { flex-direction: column; align-items: flex-start; }

  //   .checkbox-input {
  //     margin: 0;
  //     cursor: pointer;
  //     /* Привязка к переменным */
  //     width: var(--cb-width, 20px);
  //     height: var(--cb-height, 20px);
  //     border-radius: var(--cb-radius, 4px);
  //     accent-color: var(--cb-color, #4170FF);
  //   }

  //   .checkbox-label {
  //     cursor: pointer;
  //     user-select: none;
  //     /* Привязка к переменным */
  //     font-size: var(--label-size, 14px);
  //     color: var(--label-color, #FFFFFF);
  //   }
  // `,
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

.checkbox-wrapper {
  display: flex;
  align-items: center;
  width: fit-content;
  padding: 10px;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
  
  /* Переменные для gap (значения прилетают из styleConfig) */
  column-gap: var(--gap-x, 10px);
  row-gap: var(--gap-y, 10px);
  
  background-color: transparent; 
}

.checkbox-wrapper[data-position="left"] { flex-direction: row-reverse; }
.checkbox-wrapper[data-position="right"] { flex-direction: row; }
.checkbox-wrapper[data-position="top"] { flex-direction: column-reverse; align-items: flex-start; }
.checkbox-wrapper[data-position="bottom"] { flex-direction: column; align-items: flex-start; }

.checkbox-input {
  margin: 0;
  cursor: pointer;
  /* Привязка размеров чекбокса к переменным */
  width: var(--cb-width, 20px);
  height: var(--cb-height, 20px);
  
  /* Дополнительные ограничения размеров, если их зададут в styleConfig */
  min-width: var(--cb-min-w, auto);
  min-height: var(--cb-min-h, auto);
  max-width: var(--cb-max-w, none);
  max-height: var(--cb-max-h, none);

  border-radius: var(--cb-radius, 4px);
  accent-color: var(--label-color, #4170FF);
}

.checkbox-label {
  cursor: pointer;
  user-select: none;
  font-size: var(--label-size, 14px);
  color: var(--label-color, #FFFFFF);
}

    `,
  script: `
    function updateCheckboxField(model) {
      if (!model || !model.getEl()) return;

      const container = model.getEl();
      const traits = model.getTraits();

      try {
        // === 1. LABEL TEXT ===
        const labelEl = container.querySelector('.checkbox-label');
        if (labelEl) {
          const labelText = traits.find(t => t.getName() === 'label')?.getValue() || 'Check-box';
          labelEl.textContent = labelText;
          // Синхронизация с компонентом
          const labelComp = model.find('.checkbox-label')[0];
          if (labelComp) labelComp.set('content', labelText);
        }

        // === 2. CHECKED STATE ===
        const inputEl = container.querySelector('.checkbox-input');
        if (inputEl) {
          const checkedTrait = traits.find(t => t.getName() === 'checked');
          const isChecked = checkedTrait?.getValue() === true;
          inputEl.checked = isChecked;

          // Синхронизация атрибута для экспорта
          const inputComp = model.find('.checkbox-input')[0];
          if (inputComp) {
            if (isChecked) inputComp.addAttributes({ checked: 'checked' });
            else {
               const attrs = inputComp.getAttributes();
               delete attrs.checked;
               inputComp.setAttributes(attrs);
            }
          }
          
          // Обработчик клика (UI -> Trait)
          inputEl.onclick = (e) => { e.stopPropagation(); } 
          inputEl.onchange = () => {
             if(checkedTrait) checkedTrait.setValue(inputEl.checked);
          };
        }

        // === 3. GAPS & POSITION ===
        // Мы обновляем CSS переменные для gap, чтобы они были реактивными
        const gapX = traits.find(t => t.getName() === 'gapX')?.getValue() || 10;
        const gapY = traits.find(t => t.getName() === 'gapY')?.getValue() || 10;
        const pos = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';

        container.style.setProperty('--gap-x', gapX + 'px');
        container.style.setProperty('--gap-y', gapY + 'px');
        
        container.classList.remove('pos-left', 'pos-right', 'pos-top', 'pos-bottom');
        container.classList.add('pos-' + pos);

        model.addAttributes({
           'data-gap-x': gapX,
           'data-gap-y': gapY,
           'data-position': pos
        });

      } catch (e) { console.error(e); }
    }

    if (model && model.getEl()) {
      updateCheckboxField(model);
    }
    model.on('change:traits', () => updateCheckboxField(model));
    model.on('change:attributes', () => updateCheckboxField(model));

    // === СКРИПТ ДЛЯ ЭКСПОРТА (Standalone) ===
    if (typeof model === 'undefined') {
      function initStandalone() {
        const wrappers = document.querySelectorAll('.checkbox-wrapper');
        wrappers.forEach(el => {
           const gx = el.getAttribute('data-gap-x');
           const gy = el.getAttribute('data-gap-y');
           // Восстанавливаем переменные
           if(gx) el.style.setProperty('--gap-x', gx + 'px');
           if(gy) el.style.setProperty('--gap-y', gy + 'px');

           const pos = el.getAttribute('data-position');
           if(pos) el.classList.add('pos-' + pos);

           const inp = el.querySelector('input');
           if(inp) {
             inp.addEventListener('change', () => {
                if(inp.checked) inp.setAttribute('checked', 'checked');
                else inp.removeAttribute('checked');
             });
           }
        });
      }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStandalone);
      else initStandalone();
    }
  `,
  // styleConfig: {
  //   target: '.checkbox-wrapper',
  //   sectors: [
  //     {
  //       id: 'container_dim',
  //       name: 'Container',
  //       open: true,
  //       properties: [
  //         {
  //           id: 'c_width', // Уникальный ID
  //           name: 'Width',
  //           property: 'width', // Это стандартное CSS свойство контейнера
  //           type: 'number',
  //           units: ['px', '%', 'auto']
  //         },
  //         {
  //           id: 'c_height', // Уникальный ID
  //           name: 'Height',
  //           property: 'height', // Это стандартное CSS свойство контейнера
  //           type: 'number',
  //           units: ['px', '%', 'auto']
  //         },
  //         {
  //           id: 'c_padding',
  //           name: 'Padding',
  //           property: 'padding',
  //           type: 'number',
  //           units: ['px']
  //         },
  //         {
  //           id: 'c_bg',
  //           name: 'Background',
  //           property: 'background-color',
  //           type: 'color'
  //         }
  //       ]
  //     },
  //     {
  //       id: 'checkbox_style',
  //       name: 'Checkbox Style',
  //       open: true,
  //       properties: [
  //         {
  //           id: 'cb_width',
  //           name: 'Size',
  //           property: '--cb-width', // Меняем переменную на контейнере
  //           type: 'number',
  //           units: ['px'],
  //           default: 20
  //           // selector: '.checkbox-input'
  //         },
  //         {
  //           id: 'cb_height',
  //           name: 'Height',
  //           property: '--cb-height', // Меняем переменную на контейнере
  //           type: 'number',
  //           units: ['px'],
  //           default: 20
  //           // selector: '.checkbox-input'
  //         },
  //         {
  //           id: 'cb_radius',
  //           name: 'Radius',
  //           property: '--cb-radius', // Меняем переменную на контейнере
  //           type: 'number',
  //           units: ['px'],
  //           default: 4
  //           // selector: '.checkbox-input'
  //         },
  //         {
  //           id: 'cb_color',
  //           name: 'Color',
  //           property: '--cb-color', // Меняем переменную на контейнере
  //           type: 'color',
  //           default: '#4170FF'
  //           // selector: '.checkbox-input'
  //         }
  //       ]
  //     },
  //     {
  //       id: 'label_style',
  //       name: 'Label Style',
  //       open: true,
  //       properties: [
  //         {
  //           id: 'l_font_size',
  //           name: 'Font Size',
  //           property: '--label-size',
  //           type: 'number',
  //           units: ['px'],
  //           default: 14
  //         },
  //         {
  //           id: 'l_color',
  //           name: 'Color',
  //           property: '--label-color',
  //           type: 'color',
  //           default: '#FFFFFF'
  //         }
  //       ]
  //     }
  //   ]
  // }
  styleConfig: {
    target: '.checkbox-wrapper',
    sectors: [
      // 1. Новый сектор Style (Gap)
      {
        id: 'style_sec',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'gap-x',
            name: 'Gap X',
            property: '--gap-x',
            type: 'number',
            units: ['px'],
            default: 10
          },
          {
            id: 'gap-y',
            name: 'Gap Y',
            property: '--gap-y',
            type: 'number',
            units: ['px'],
            default: 10
          }
        ]
      },
      {
        id: 'checkbox_dim_sec',
        name: 'Check-box Dimension',
        open: true,
        properties: [
          {
            id: 'cb_width',
            name: 'Box - Width',
            property: '--cb-width',
            type: 'number',
            units: ['px'],
            default: 20
          },
          {
            id: 'cb_height',
            name: 'Box - Height',
            property: '--cb-height',
            type: 'number',
            units: ['px'],
            default: 20
          },
          {
            id: 'cb_min_w',
            name: 'Min-Width',
            property: '--cb-min-w',
            type: 'number',
            units: ['px']
          },
          {
            id: 'cb_min_h',
            name: 'Min-Height',
            property: '--cb-min-h',
            type: 'number',
            units: ['px']
          },
          {
            id: 'cb_max_w',
            name: 'Max-Width',
            property: '--cb-max-w',
            type: 'number',
            units: ['px']
          },
          {
            id: 'cb_max_h',
            name: 'Max-Height',
            property: '--cb-max-h',
            type: 'number',
            units: ['px']
          },
          {
            id: 'cb_radius',
            name: 'Radius',
            property: '--cb-radius',
            type: 'number',
            units: ['px'],
            default: 4
          }
          // {
          //   id: 'cb_color',
          //   name: 'Color',
          //   property: '--cb-color',
          //   type: 'color',
          //   default: '#4170FF'
          // }
        ]
      },
      {
        id: 'dimension_sec',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'c_width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%', 'auto']
          },
          {
            id: 'c_height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%', 'auto']
          },
          {
            id: 'c_min_w',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            units: ['px', '%']
          },
          {
            id: 'c_min_h',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            units: ['px', '%']
          },
          {
            id: 'c_max_w',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%']
          },
          {
            id: 'c_max_h',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            units: ['px', '%']
          }
          // {
          //   id: 'c_padding',
          //   name: 'Padding',
          //   property: 'padding',
          //   type: 'number',
          //   units: ['px']
          // },
          // {
          //   id: 'c_bg',
          //   name: 'Background',
          //   property: 'background-color',
          //   type: 'color'
          // }
        ]
      },
      {
        id: 'label_style_sec',
        name: 'Checkbox Text',
        open: true,
        properties: [
          {
            id: 'l_font_size',
            name: 'Font Size',
            property: '--label-size',
            type: 'number',
            units: ['px'],
            default: 14
          },
          {
            id: 'l_color',
            name: 'Color',
            property: '--label-color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      }
    ]
  }
};
