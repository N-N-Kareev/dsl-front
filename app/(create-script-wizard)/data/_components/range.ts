import { ComponentConfig } from '../elements';

export const Range: ComponentConfig = {
  id: 'range',
  type: 'range',
  label: 'Range',
  category: 'Script Wizard',
  content: {
    tagName: 'div',
    attributes: { class: 'range-wrapper' },
    components: [
      {
        tagName: 'label',
        attributes: { class: 'range-label', for: 'range-input' },
        content: 'Range',
        draggable: false,
        droppable: false
      },
      {
        tagName: 'input',
        attributes: {
          type: 'range',
          class: 'range-input',
          id: 'range-input',
          min: '0',
          max: '100',
          value: '50',
          step: '1'
        },
        draggable: false,
        droppable: false,
        selectable: true
      },
      {
        tagName: 'div',
        attributes: { class: 'range-value-display' },
        content: '50'
      },
      {
        tagName: 'div',
        attributes: { class: 'range-progress' },
        components: [
          {
            tagName: 'div',
            attributes: { class: 'range-progress-bar' }
          },
          {
            tagName: 'span',
            attributes: { class: 'range-progress-text' },
            content: 'Range'
          }
        ]
      }
    ],
    draggable: false,
    droppable: false,
    selectable: true
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 7.5C24 6.6 23.4 6 22.5 6H1.5C0.6 6 0 6.6 0 7.5V16.5C0 17.4 0.6 18 1.5 18H22.5C23.4 18 24 17.4 24 16.5V7.5ZM22.5 16.5H1.5V7.5H22.5V16.5Z" fill="white"/>
    <path d="M3 9H4.5V15H3V9Z" fill="white"/>
  </svg>`,
  traits: [
    {
      id: 'min',
      name: 'min',
      label: 'Min value',
      type: 'number',
      changeProp: true,
      value: 0
    },
    {
      id: 'text',
      name: 'text',
      label: 'Text',
      type: 'text',
      changeProp: true,
      value: 'Range'
    },
    {
      id: 'max',
      name: 'max',
      label: 'Max value',
      type: 'number',
      changeProp: true,
      value: 100
    },
    {
      id: 'color',
      name: 'color',
      label: 'Color',
      type: 'color',
      changeProp: true,
      value: '#3182ce'
    },
    {
      id: 'step',
      name: 'step',
      label: 'Step',
      type: 'number',
      changeProp: true,
      value: 1,
      min: 0.1
    },
    {
      id: 'type',
      name: 'type',
      label: 'Type',
      type: 'select',
      changeProp: true,
      value: 'basic',
      options: [
        { id: 'basic', name: 'Basic', value: 'basic' },
        { id: 'filled-text', name: 'Progress Bar', value: 'filled-text' }
      ]
    }
  ],
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap');

    .range-wrapper {
      max-width: var(--max-width, auto);
      width: var(--width, 100%);
      height: var(--height, auto);
      min-width: var(--min-width, 102px);
      max-width: var(--min-width, 262px);
      min-height: var(--min-height, 50px);
      max-height: var(--max-height, none);
      padding: 16px;
      text-align: left;
      box-sizing: border-box;
      position: relative;
      user-select: none;
      font-family: 'Montserrat', sans-serif;
    }
    .range-label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      color: #D3D6E7;
      margin-bottom: 8px;
      pointer-events: none;
      font-family: 'Montserrat', sans-serif;
    }
    .range-input {
      width: 100%;
      padding: 0;
      background: var(--track-color, #FFFFFF1A);
      -webkit-appearance: none !important;
      -moz-appearance: none !important;
      appearance: none !important;
      outline: none;
      min-width: 262px;
      pointer-events: auto;
    }
    .range-input::-webkit-slider-thumb {
      -webkit-appearance: none !important;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #FFFFFF !important;
      cursor: pointer;
      border: 2px solid #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      margin-top: -6px;
      pointer-events: auto;
    }
    .range-input::-moz-range-thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--thumb-color) !important;
      cursor: pointer;
      border: 2px solid #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      pointer-events: auto;
    }
    .range-input::-webkit-slider-runnable-track {
      height: 8px;
      background: #FFFFFF1A;
      border-radius: 4px;
      min-width: 262px;
      pointer-events: none;
    }
    .range-input::-moz-range-track {
      height: 8px;
      background: #FFFFFF1A;
      border-radius: 4px;
      min-width: 262px;
      pointer-events: none;
    }
    .range-value-display {
      display: none;
      font-size: 12px;
      color: #D3D6E7;
      text-align: center;
      margin-top: 4px;
      pointer-events: none;
      font-family: 'Montserrat', sans-serif;
    }
    .range-progress {
      display: none;
      position: relative;
      height: 30px;
      background: #FFFFFF1A;
      border-radius: 4px;
      overflow: hidden;
      min-width: 100%;
      pointer-events: none;
    }
    .range-progress-bar {
      height: 100%;
      background: var(--thumb-color);
      transition: width 0.2s ease;
      pointer-events: none;
    }
    .range-progress-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #D3D6E7;
      font-size: 14px;
      font-weight: bold;
      white-space: nowrap;
      pointer-events: none;
      font-family: 'Montserrat', sans-serif;
    }
    .range-wrapper.filled-text .range-progress {
      display: block;
    }
    .range-wrapper.filled-text .range-input {
      display: none;
    }
    .range-wrapper.filled-text .range-value-display {
      display: none;
    }
    .range-wrapper.filled-text .range-label {
      display: none; /* Скрываем label в режиме filled-text */
    }
    .range-wrapper.basic .range-value-display {
      display: block;
    }
  `,
  script: `
    function updateRangeField(model) {
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        // Update label and progress text
        const labelEl = wrapper.querySelector('.range-label');
        const progressText = wrapper.querySelector('.range-progress-text');
        const label = traits.find(t => t.getName() === 'text')?.getValue() || 'Range';
        if (labelEl) {
          labelEl.textContent = label;
        }
        if (progressText) {
          progressText.textContent = label; // Устанавливаем текст из trait text
        }
        // Update input
        const inputEl = wrapper.querySelector('.range-input');
        if (inputEl) {
          const min = parseFloat(traits.find(t => t.getName() === 'min')?.getValue() || 0);
          const max = parseFloat(traits.find(t => t.getName() === 'max')?.getValue() || 100);
          const step = parseFloat(traits.find(t => t.getName() === 'step')?.getValue() || 1);
          const defaultValue = parseFloat(traits.find(t => t.getName() === 'value')?.getValue() || 50);
          inputEl.setAttribute('type', 'range');
          inputEl.min = min;
          inputEl.max = max;
          inputEl.step = step;
          inputEl.value = Math.max(min, Math.min(max, defaultValue));
          inputEl.style.width = '100%';
          inputEl.style.padding = '0';
          inputEl.style.background = 'transparent';
          inputEl.style.webkitAppearance = 'none';
          inputEl.style.mozAppearance = 'none';
          inputEl.style.appearance = 'none';
          // Prevent component drag when interacting with slider
          inputEl.addEventListener('mousedown', (e) => {
            e.stopPropagation();
          });
          inputEl.addEventListener('touchstart', (e) => {
            e.stopPropagation();
          });
        }
        // Update color
        const type = traits.find(t => t.getName() === 'type')?.getValue() || 'basic';
        const color = traits.find(t => t.getName() === 'color')?.getValue() || "#FFFFFF1A";
        wrapper.style.setProperty('--thumb-color', color);
        inputEl.style.background = color
        // wrapper.style.setProperty('--track-color', color); // Устанавливаем цвет трека
        // Update type and related elements
        wrapper.classList.remove('basic', 'filled-text');
        wrapper.classList.add(type);
        const progressBar = wrapper.querySelector('.range-progress-bar');
        const valueDisplay = wrapper.querySelector('.range-value-display');
        if (inputEl && valueDisplay) {
          const updateValueDisplay = () => {
            valueDisplay.textContent = inputEl.value;
          };
          updateValueDisplay();
          inputEl.removeEventListener('input', updateValueDisplay);
          inputEl.addEventListener('input', updateValueDisplay);
        }
        if (type === 'filled-text' && inputEl && progressBar) {
          const updateProgress = () => {
            const color = traits.find(t => t.getName() === 'color')?.getValue() || "#3182ce";
            const min = parseFloat(inputEl.min) || 0;
            const max = parseFloat(inputEl.max) || 100;
            const value = parseFloat(inputEl.value) || defaultValue;
            const percentage = ((value - min) / (max - min)) * 100;
            progressBar.style.width = \`\${percentage}%\`;
            progressBar.style.background = color;
            // Текст в progressText обновляется только из trait text, поэтому здесь не меняем
          };
          updateProgress();
          inputEl.removeEventListener('input', updateProgress);
          inputEl.addEventListener('input', updateProgress);
        }
        // Force DOM update
        // wrapper.style.display = 'none';
        setTimeout(() => wrapper.style.display = 'block', 0);
      } catch (e) {
        console.error('Error updating range field:', e);
      }
    }
    if (model && model.getEl()) {
      updateRangeField(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      updateRangeField(model);
    });
  `,
  styleConfig: {
    sectors: [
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
            default: '100%',
            units: ['%', 'px', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: 0,
            units: ['px', '%', 'vh']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            default: 102,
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
      }
    ]
  }
};
