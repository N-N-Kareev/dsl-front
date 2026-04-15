import { ComponentConfig } from '../elements';

export const Radio: ComponentConfig = {
  id: 'single-radio',
  type: 'single-radio',
  label: 'Radio',
  category: 'Script Wizard',
  content: {
    tagName: 'div',
    attributes: { class: 'radio-wrapper label-position-right' },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'radio',
          class: 'radio-input',
          id: 'radio-input'
        },
        selectable: true
      },
      {
        tagName: 'label',
        attributes: { class: 'radio-label' },
        content: 'Radio',
        selectable: false
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 22.5C6.21 22.5 1.5 17.79 1.5 12C1.5 6.21 6.21 1.5 12 1.5C17.79 1.5 22.5 6.21 22.5 12C22.5 17.79 17.79 22.5 12 22.5ZM12 3C7.035 3 3 7.035 3 12C3 16.965 7.035 21 12 21C16.965 21 21 16.965 21 12C21 7.035 16.965 3 12 3Z" fill="white"/>
<path d="M12 18C15.3137 18 18 15.2727 18 12C18 8.72727 15.3137 6 12 6C8.68629 6 6 8.72727 6 12C6 15.2727 8.68629 18 12 18Z" fill="white"/>
</svg>`,
  traits: [
    {
      id: 'label',
      name: 'label',
      label: 'Text',
      type: 'text',
      changeProp: true,
      value: 'Radio'
    },
    {
      id: 'gap-x',
      name: 'gapX',
      label: 'Gap X',
      type: 'number',
      changeProp: true,
      value: 10,
      units: ['px', '%', 'vh', 'auto']
    },
    {
      id: 'gap-y',
      name: 'gapY',
      label: 'Gap Y',
      type: 'number',
      changeProp: true,
      value: 10,
      units: ['px', '%', 'vh', 'auto']
    },
    {
      id: 'axis',
      name: 'axis',
      label: 'Axis',
      type: 'select',
      changeProp: true,
      value: 'horizontal',
      options: [
        { id: 'horizontal', name: 'Horizontal', value: 'horizontal' },
        { id: 'vertical', name: 'Vertical', value: 'vertical' }
      ]
    },
    {
      id: 'radio-position',
      name: 'radio-position',
      label: 'Radio Position',
      type: 'select',
      changeProp: true,
      value: 'left',
      options: [
        { id: 'left', name: 'Left', value: 'left' },
        { id: 'right', name: 'Right', value: 'right' },
        { id: 'top', name: 'Top', value: 'top' },
        { id: 'bottom', name: 'Bottom', value: 'bottom' }
      ]
    },
    {
      id: 'color',
      name: 'color',
      label: 'Color',
      type: 'color',
      changeProp: true,
      value: '#3182ce'
    }
  ],
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .radio-wrapper {
      max-width: var(--max-width, 300px);
      width: var(--width, auto);
      height: var(--height, auto);
      min-width: var(--min-width, 150px);
      min-height: var(--min-height, 50px);
      max-height: var(--max-height, none);
      border-radius: 4px;
      text-align: left;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      font-family: 'Montserrat', sans-serif;
      row-gap: var(--gap-y, 10px);
      column-gap:var(--gap-x, 10px);
      --label-color: #FFFFFF;
      --radio-color: #3182ce;
      --radio-width: 20px;
      --radio-height: 20px;
      --radio-min-width: 16px;
      --radio-min-height: 16px;
      --radio-max-width: 24px;
      --radio-max-height: 24px;
      --radio-border-radius: 50%;
    }
    .radio-label {
      font-size: var(--font-size, 14px);
      font-weight: bold;
      color: var(--label-color);
      cursor: default;
    }
    .radio-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
      width: var(--radio-width, 20px);
      height: var(--radio-height, 20px);
      min-width: var(--radio-min-width, 16px);
      min-height: var(--radio-min-height, 16px);
      max-width: var(--radio-max-width, 24px);
      max-height: var(--radio-max-height, 24px);
      border-radius: var(--radio-border-radius, 50%);
      accent-color: var(--radio-color);
      z-index: 1;
    }
    .radio-input:focus {
      outline: 2px solid var(--radio-color);
    }
    .radio-wrapper.axis-vertical {
      flex-direction: column;
      align-items: flex-start;
    }

    .radio-wrapper.axis-horizontal {
      flex-direction: row;
      align-items: center;
    }

    .radio-wrapper.radio-position-left {
      flex-direction: row;
    }

    .radio-wrapper.radio-position-right {
      flex-direction: row-reverse;
    }

    .radio-wrapper.radio-position-top {
      flex-direction: column-reverse;
    }

    .radio-wrapper.radio-position-bottom {
      flex-direction: column;
    }
  `,
  script: `
function formatGapValue(value, defaultUnit = 'px') {
  if (value === 'auto') return 'auto';
  if (typeof value === 'string' && (value.endsWith('px') || value.endsWith('%') || value.endsWith('vh'))) {
    return value;
  }
  return \`\${value}\${defaultUnit}\`;
}

function updateRadioField(model) {
  console.log('updateRadioField called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }

  const wrapper = model.getEl();
  const traits = model.getTraits();

  try {
    // Обновление label (редактируемый вручную)
    const labelEl = wrapper.querySelector('.radio-label');
    if (labelEl) {
      labelEl.setAttribute('contenteditable', 'true');
      const labelTrait = traits.find(t => t.getName() === 'label');
      if (labelTrait) {
        const traitValue = labelTrait.getValue();
        if (traitValue && labelEl.textContent.trim() !== traitValue) {
          labelEl.textContent = traitValue;
        }
        // Обновляем trait при ручном редактировании текста
        labelEl.addEventListener('input', () => {
          labelTrait.setValue(labelEl.textContent.trim());
        });
      }
    }

    // Обновление input
    const inputEl = wrapper.querySelector('.radio-input');
    if (inputEl) {
      const gapX = formatGapValue(traits.find(t => t.getName() === 'gapX')?.getValue() || '10px');
      const gapY = formatGapValue(traits.find(t => t.getName() === 'gapY')?.getValue() || '10px');
      const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
      const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
      const axis = traits.find(t => t.getName() === 'axis')?.getValue() || 'x';
      const radioPosition = traits.find(t => t.getName() === 'radio-position')?.getValue() || 'start';

      // Восстанавливаем состояние checked из модели
      const checkedFromModel = model.get('checked') || false;
      inputEl.checked = checkedFromModel;
      if (checkedFromModel) {
        inputEl.setAttribute('checked', 'true');
      } else {
        inputEl.removeAttribute('checked');
      }

      // Удаляем старый обработчик клика (если был)
      if (inputEl._clickHandler) inputEl.removeEventListener('click', inputEl._clickHandler);

      // Новый обработчик клика
      inputEl._clickHandler = (e) => {
        e.preventDefault();
        const newChecked = !model.get('checked');

        // Сохраняем состояние в модель
        model.set('checked', newChecked);
        model.trigger('change:checked', newChecked);

        // Применяем к DOM
        inputEl.checked = newChecked;
        if (newChecked) {
          inputEl.setAttribute('checked', 'true');
        } else {
          inputEl.removeAttribute('checked');
        }

        console.log('Radio checked state (saved in model):', newChecked);
      };

      inputEl.addEventListener('click', inputEl._clickHandler);

      // Цвет акцента
      inputEl.style.accentColor = color;

      // Применение отступов и цветов
      wrapper.style.setProperty('--gap-x', gapX);
      wrapper.style.setProperty('--gap-y', gapY);
      wrapper.style.setProperty('--radio-color', color);

      // Позиция радио и label
      wrapper.classList.remove('radio-position-left', 'radio-position-right', 'radio-position-top', 'radio-position-bottom');
      wrapper.classList.add(\`radio-position-\${radioPosition}\`);

      // Добавляем направление (ось)
      wrapper.classList.remove('axis-horizontal', 'axis-vertical');
      wrapper.classList.add(axis === 'vertical' ? 'axis-vertical' : 'axis-horizontal');

      // Обновление стилей из styleConfig
      const styles = model.getStyle() || {};
      console.log('Styles from model:', styles);

      const defaultStyles = {
        'font-size': '14px',
        'text-color': '#FFFFFF',
        'width': 'fit-content',
        'height': 'auto',
        'min-width': '150px',
        'min-height': '50px',
        'max-width': '300px',
        'max-height': 'none',
        'radio-width': '20px',
        'radio-height': '20px',
        'radio-min-width': '16px',
        'radio-min-height': '16px',
        'radio-max-width': '24px',
        'radio-max-height': '24px',
        'radio-border-radius': '50%'
      };

      wrapper.style.setProperty('--width', formatGapValue(styles['width'] || defaultStyles['width']));
      wrapper.style.setProperty('--height', formatGapValue(styles['height'] || defaultStyles['height']));
      wrapper.style.setProperty('--min-width', formatGapValue(styles['min-width'] || defaultStyles['min-width']));
      wrapper.style.setProperty('--min-height', formatGapValue(styles['min-height'] || defaultStyles['min-height']));
      wrapper.style.setProperty('--max-width', formatGapValue(styles['max-width'] || defaultStyles['max-width']));
      wrapper.style.setProperty('--max-height', formatGapValue(styles['max-height'] || defaultStyles['max-height']));
      wrapper.style.setProperty('--font-size', formatGapValue(styles['font-size'] || defaultStyles['font-size']));
      wrapper.style.setProperty('--label-color', styles['text-color'] || defaultStyles['text-color']);
      wrapper.style.setProperty('--radio-width', formatGapValue(styles['radio-width'] || defaultStyles['radio-width']));
      wrapper.style.setProperty('--radio-height', formatGapValue(styles['radio-height'] || defaultStyles['radio-height']));
      wrapper.style.setProperty('--radio-min-width', formatGapValue(styles['radio-min-width'] || defaultStyles['radio-min-width']));
      wrapper.style.setProperty('--radio-min-height', formatGapValue(styles['radio-min-height'] || defaultStyles['radio-min-height']));
      wrapper.style.setProperty('--radio-max-width', formatGapValue(styles['radio-max-width'] || defaultStyles['radio-max-width']));
      wrapper.style.setProperty('--radio-max-height', formatGapValue(styles['radio-max-height'] || defaultStyles['radio-max-height']));
      wrapper.style.setProperty('--radio-border-radius', formatGapValue(styles['radio-border-radius'] || defaultStyles['radio-border-radius']));

      console.log('Radio updated:', { color, labelPosition, axis, radioPosition });
    } else {
      console.error('No .radio-input element found');
    }

  } catch (error) {
    console.error('Error updating radio field:', error);
  }
}

if (model && model.getEl()) {
  console.log('Initializing radio field');
  updateRadioField(model);
} else {
  console.error('Model or element not available');
}

model.on('change', () => {
  console.log('Model changed:', model.changed);
  updateRadioField(model);
});

model.on('change:styles', () => {
  console.log('Styles changed:', model.changed);
  updateRadioField(model);
});

model.on('load', () => {
  console.log('Model loaded');
  updateRadioField(model);
});
`,
  styleConfig: {
    sectors: [
      {
        id: 'radio-dimension',
        name: 'Radio Dimension',
        open: true,
        properties: [
          {
            id: 'radio-width',
            name: 'Box Width',
            property: 'radio-width',
            type: 'number',
            default: 20,
            units: ['px']
          },
          {
            id: 'radio-height',
            name: 'Box Height',
            property: 'radio-height',
            type: 'number',
            default: 20,
            units: ['px']
          },
          {
            id: 'radio-min-width',
            name: 'Min-Width',
            property: 'radio-min-width',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'radio-min-height',
            name: 'Min-Height',
            property: 'radio-min-height',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'radio-max-width',
            name: 'Max-Width',
            property: 'radio-max-width',
            type: 'number',
            default: 24,
            units: ['px']
          },
          {
            id: 'radio-max-height',
            name: 'Max-Height',
            property: 'radio-max-height',
            type: 'number',
            default: 24,
            units: ['px']
          },
          {
            id: 'radio-border-radius',
            name: 'Radius',
            property: 'radio-border-radius',
            type: 'number',
            default: 50,
            units: ['%']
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
            default: 100,
            units: ['px', '%', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: '34px',
            units: ['px', '%', 'vh']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            default: 150,
            units: ['px', '%', 'vw']
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            default: 50,
            units: ['px', '%', 'vh']
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            default: 300,
            units: ['px', '%', 'vw']
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            default: 0,
            units: ['px', '%', 'vh']
          }
        ]
      },
      {
        id: 'radio-text',
        name: 'Radio Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            default: 14,
            units: ['px']
          },
          {
            id: 'text-color',
            name: 'Text Color',
            property: 'text-color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      }
    ]
  }
};
