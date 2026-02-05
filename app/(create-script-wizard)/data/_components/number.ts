import { ComponentConfig } from '../elements';

export const Number: ComponentConfig = {
  id: 'number-input',
  type: 'Number',
  label: 'Number',
  category: 'Inputs',
  content: {
    tagName: 'div',
    attributes: {
      class: 'mui-number-input-wrapper'
    },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'number',
          placeholder: '0',
          class: 'mui-number-input',
          'data-component-id': 'number-input',
          autocomplete: 'off'
        },
        draggable: false,
        droppable: false,
        editable: true,
        selectable: true
      },
      {
        tagName: 'button',
        attributes: {
          class: 'mui-number-arrow mui-number-arrow-up',
          type: 'button',
          tabindex: '-1'
        },
        draggable: false,
        content: `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="pointer-events: none;"><path d="M8.5 7L6 4.5L3.5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      },
      {
        tagName: 'button',
        attributes: {
          class: 'mui-number-arrow mui-number-arrow-down',
          type: 'button',
          tabindex: '-1'
        },
        draggable: false,
        content: `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="pointer-events: none;"><path d="M3.5 5L6 7.5L8.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 9L12 5L16 9M16 15L12 19L8 15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
  traits: [
    {
      id: 'value',
      name: 'value',
      type: 'number',
      label: 'Value',
      changeProp: true,
      value: 0
    },
    {
      id: 'min',
      name: 'min',
      type: 'number',
      label: 'Min Value',
      changeProp: true
    },
    {
      id: 'max',
      name: 'max',
      type: 'number',
      label: 'Max Value',
      changeProp: true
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
      label: 'Text Mask',
      changeProp: true,
      value: '0'
    }
  ],
  styles: `
    /* Обертка - хранитель переменных */
.mui-number-input-wrapper {
  position: relative;
  display: inline-block;
  width: fit-content;
  
  /* Дефолтные значения переменных */
  --input-width: 140px;
  --input-height: 34px;
  --bw: 1px;
  --bc: transparent;
  --bg: rgba(255, 255, 255, 0.1);
  --color: #ffffff;
  --fs: 16px;
}

.mui-number-input {
  display: block;
  width: var(--input-width, 140px);
  height: var(--input-height, 34px);
  
  /* Добавляем поддержку min/max ограничений */
  min-width: var(--min-w, auto);
  max-width: var(--max-w, none);
  min-height: var(--min-h, auto);
  max-height: var(--max-h, none);
  
  padding: 8px 32px 8px 12px;
  
  background-color: var(--bg, rgba(255, 255, 255, 0.1));
  color: var(--color, #ffffff);
  
  /* === ХАК ДЛЯ ПАРСЕРА GRAPESJS === */
  border-style: solid;
  border-top-width: var(--bw, 0px);
  border-right-width: var(--bw, 0px);
  border-bottom-width: var(--bw, 0px);
  border-left-width: var(--bw, 0px);
  
  border-top-color: var(--bc, transparent);
  border-right-color: var(--bc, transparent);
  border-bottom-color: var(--bc, transparent);
  border-left-color: var(--bc, transparent);
  /* ============================== */
  
  border-radius: 4px;
  font-size: var(--fs, 16px);
  font-family: 'Roboto', sans-serif;
  
  -moz-appearance: textfield;
  appearance: none;
}

.mui-number-input:focus {
  outline: none;
  /* При фокусе дублируем границы явно для надежности */
  border-width: var(--bw, 1px);
  border-color: var(--bc, transparent);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
}

.mui-number-input::-webkit-inner-spin-button, 
.mui-number-input::-webkit-outer-spin-button { 
  -webkit-appearance: none; 
  margin: 0; 
}

.mui-number-arrow {
  position: absolute;
  right: 2px;
  width: 24px;
  height: 40%;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color, #ffffff);
  opacity: 0.7;
  z-index: 10;
}

.mui-number-arrow:hover {
  opacity: 1;
  background-color: rgba(255,255,255,0.1);
  border-radius: 2px;
}

.mui-number-arrow-up { margin-top: -9px; }
.mui-number-arrow-down { margin-top: 9px; }

.mui-number-arrow svg { pointer-events: none; }

    `,
  styleConfig: {
    target: '.mui-number-input-wrapper',
    sectors: [
      {
        id: 'style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'background-color',
            name: 'Background Color',
            property: '--bg',
            type: 'color',
            default: 'rgba(255, 255, 255, 0.1)'
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: '--bc',
            type: 'color',
            default: 'transparent'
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
        id: 'dimension',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: '--input-width',
            type: 'number',
            default: 140,
            units: ['px', '%']
          },
          {
            id: 'height',
            name: 'Height',
            property: '--input-height',
            type: 'number',
            default: 34,
            units: ['px']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: '--min-w',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: '--min-h',
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: '--max-w',
            type: 'number',
            units: ['px', '%'],
            default: 'none'
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: '--max-h',
            type: 'number',
            units: ['px', '%'],
            default: 'none'
          }
        ]
      },
      {
        id: 'text',
        name: 'Number Text',
        open: true,
        properties: [
          {
            id: 'color',
            name: 'Text Color',
            property: '--color',
            type: 'color',
            default: '#FFFFFF'
          },
          {
            id: 'font-size',
            name: 'Font Size',
            property: '--fs',
            type: 'number',
            default: 16,
            units: ['px']
          }
        ]
      }
    ]
  },
  script: `
function updateNumberInput(model) {
  if (!model || !model.getEl()) return;

  const wrapper = model.getEl();
  const input = wrapper.querySelector('.mui-number-input');
  
  if (!input) return;

  const traits = model.getTraits();
  
  // Читаем значения трейтов
  const value = traits.find(t => t.getName() === 'value')?.getValue();
  const min = traits.find(t => t.getName() === 'min')?.getValue();
  const max = traits.find(t => t.getName() === 'max')?.getValue();
  const step = traits.find(t => t.getName() === 'step')?.getValue() || 1;
  const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || '0';

  // --- Обновление DOM ---
  if (value !== undefined && value !== null && !isNaN(value)) {
      input.value = value;
  }
  
  // Атрибуты
  const setOrRemove = (attr, val) => {
      if (val !== undefined && val !== null && val !== '') input.setAttribute(attr, val);
      else input.removeAttribute(attr);
  };

  setOrRemove('min', min);
  setOrRemove('max', max);
  setOrRemove('step', step);
  setOrRemove('placeholder', placeholder);
  
  // --- Синхронизация с дочерним компонентом (для экспорта HTML) ---
  // Ищем компонент инпута внутри модели
  const inputComp = model.find('input.mui-number-input')[0];
  if (inputComp) {
      const newAttrs = { placeholder, step };
      if (min !== undefined) newAttrs.min = min;
      if (max !== undefined) newAttrs.max = max;
      if (value !== undefined) newAttrs.value = value;
      
      inputComp.addAttributes(newAttrs);
  }

  // --- Обработчики событий (Стрелки) ---
  const upArrow = wrapper.querySelector('.mui-number-arrow-up');
  const downArrow = wrapper.querySelector('.mui-number-arrow-down');

  // Функция изменения значения
  const changeValue = (delta) => {
      let current = parseFloat(input.value) || 0;
      const s = parseFloat(step) || 1;
      let newVal = current + (delta * s);
      
      // Проверка min/max
      if (max !== undefined && max !== '' && newVal > parseFloat(max)) newVal = parseFloat(max);
      if (min !== undefined && min !== '' && newVal < parseFloat(min)) newVal = parseFloat(min);
      
      // Округляем до разумной точности, чтобы избежать 0.30000000004
      newVal = Math.round(newVal * 10000) / 10000;

      input.value = newVal;
      
      // Обновляем трейт (это вызовет повторный запуск этого скрипта через change:value, но значения совпадут)
      model.getTrait('value')?.setValue(newVal);
  };

  // Вешаем обработчики "чисто" (удаляя старые, если были, через свойство элемента)
  if (upArrow) {
      upArrow.onclick = (e) => {
          e.preventDefault();
          changeValue(1); // +1 step
      };
  }
  if (downArrow) {
      downArrow.onclick = (e) => {
          e.preventDefault();
          changeValue(-1); // -1 step
      };
  }
  
  // Обработчик ввода вручную
  input.onchange = (e) => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) {
           model.getTrait('value')?.setValue(val);
      }
  };
}

// Инициализация
if (model && model.getEl()) {
  updateNumberInput(model);
}

// Слушатели изменений
// В registerComponents уже есть встроенный слушатель change:trait, который перезапускает этот скрипт.
// Поэтому здесь нам нужно слушать только специфические вещи, если они не покрыты.
// Но для надежности оставим явный вызов при загрузке.
model.on('load', () => updateNumberInput(model));
`
};
