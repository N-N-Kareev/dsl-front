import { ComponentConfig } from '../elements';

export const Switch: ComponentConfig = {
  id: 'switch',
  type: 'switch',
  label: 'Switch',
  category: 'Script Wizard',
  content: {
    tagName: 'div',
    attributes: { class: 'switch-wrapper' },
    components: [
      {
        tagName: 'label',
        attributes: { class: 'switch' },
        components: [
          {
            tagName: 'input',
            attributes: {
              type: 'checkbox',
              class: 'switch-input',
              id: 'switch-input'
            }
          },
          {
            tagName: 'span',
            attributes: { class: 'slider' }
          }
        ]
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.25 18C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6C13.9363 6 11.25 8.68629 11.25 12C11.25 15.3137 13.9363 18 17.25 18Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M17.25 6H6.75C3.43629 6 0.75 8.68629 0.75 12C0.75 15.3137 3.43629 18 6.75 18H17.25C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
</svg>`,
  traits: [
    {
      id: 'checked',
      name: 'checked',
      label: 'Checked',
      type: 'checkbox',
      changeProp: true,
      value: false
    },
    {
      id: 'color',
      name: 'color',
      label: 'Active Color',
      type: 'color',
      changeProp: true,
      value: '#3182ce'
    },
    {
      id: 'speed-switching',
      name: 'speed-switching',
      label: 'Speed Switching',
      type: 'number',
      changeProp: true,
      value: 0.4,
      min: 0.1,
      max: 2
    }
  ],
  styles: `
    .switch-wrapper {
      max-width: var(--max-width, fit-content);
      width: var(--width, auto);
      height: var(--height, auto);
      min-width: var(--min-width, 90px);
      min-height: var(--min-height, 34px);
      max-height: var(--max-height, none);
      border-radius: 4px;
      text-align: left;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 8px;
      --label-color: #FFFFFF;
    }
    .switch-label {
      font-size: var(--font-size, 14px);
      font-weight: bold;
      color: var(--label-color, #FFFFFF);
    }
    .switch {
      position: relative;
      display: inline-block;
      width: var(--switch-width, 50px);
      height: var(--switch-height, 30px);
    }
    .switch-input {
      opacity: 0;
      width: 0;
      height: 0;
      position: absolute;
      z-index:1;
    }
    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      border-radius: 50px;
      transition: background-color var(--transition-duration, 0.4s);
    }
    .slider:before {
      position: absolute;
      content: "";
      height: calc(var(--switch-height, 30px) - 4px);
      width: calc(var(--switch-height, 30px) - 4px);
      left: 2px;
      bottom: 2px;
      background-color: white;
      border-radius: 50%;
      transition: transform var(--transition-duration, 0.4s);
    }
    .switch-input:checked + .slider {
      background-color: var(--switch-color, #3182ce);
    }
    .switch-input:checked + .slider:before {
      transform: translateX(calc(var(--switch-width, 50px) - var(--switch-height, 30px)));
    }
    .switch-input:focus + .slider {
      outline: 2px solid var(--switch-color, #3182ce);
      outline-offset: 2px;
    }
    .switch-wrapper.label-position-left {
      flex-direction: row-reverse;
    }
    .switch-wrapper.label-position-top {
      flex-direction: column;
      align-items: flex-start;
    }
    .switch-wrapper.label-position-bottom {
      flex-direction: column-reverse;
      align-items: flex-start;
    }
  `,
  script: `
function updateSwitchField(model) {
  console.log('updateSwitchField called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }
  const wrapper = model.getEl();
  const traits = model.getTraits();
  try {
    const inputEl = wrapper.querySelector('.switch-input');
    const switchEl = wrapper.querySelector('.switch');
    if (inputEl && switchEl) {
      const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
      const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
      const speed = traits.find(t => t.getName() === 'speed-switching')?.getValue() || 0.4;
      inputEl.checked = checked;
      switchEl.style.setProperty('--switch-color', color);
      switchEl.style.setProperty('--transition-duration', \`\${speed}s\`);

              if (inputEl._changeHandler) {
          inputEl.removeEventListener('change', inputEl._changeHandler);
        }
        if (switchEl._clickHandler) {
          switchEl.removeEventListener('click', switchEl._clickHandler);
        }
        // Add change handler for input
        inputEl._changeHandler = () => {
          console.log('Input change event, new state:', inputEl.checked);
          const checkedTrait = traits.find(t => t.getName() === 'checked');
          if (checkedTrait) {
            checkedTrait.setValue(inputEl.checked);
          } else {
            console.error('Checked trait not found');
          }
        };
        inputEl.addEventListener('change', inputEl._changeHandler);
        // Add click handler for switch label
        switchEl._clickHandler = () => {
          console.log('Switch label clicked, toggling input');
          inputEl.checked = !inputEl.checked;
          inputEl.dispatchEvent(new Event('change'));
        };

      // Обновление размеров из styleConfig
      const styles = model.getStyle() || {};
      const defaultStyles = {
        'switch-width': '50px',
        'switch-height': '30px'
      };
      switchEl.style.setProperty('--switch-width', styles['switch-width'] || defaultStyles['switch-width']);
      switchEl.style.setProperty('--switch-height', styles['switch-height'] || defaultStyles['switch-height']);
      // Remove existing listeners to prevent duplicates
      if (inputEl._changeHandler) {
        inputEl.removeEventListener('change', inputEl._changeHandler);
      }
      if (inputEl._clickHandler) {
        inputEl.removeEventListener('click', inputEl._clickHandler);
      }
      // Add change handler for input
      inputEl._changeHandler = () => {
        console.log('Input change event triggered, new state:', inputEl.checked);
        const checkedTrait = traits.find(t => t.getName() === 'checked');
        if (checkedTrait) {
          console.log('Updating checked trait to:', inputEl.checked);
          checkedTrait.setValue(inputEl.checked);
        } else {
          console.warn('Checked trait not found, using model.set');
          model.set('checked', inputEl.checked, { silent: false });
        }
      };
      inputEl.addEventListener('change', inputEl._changeHandler);
      // Add click handler for input to ensure event triggering
      inputEl._clickHandler = () => {
        console.log('Input clicked, current state:', inputEl.checked);
        inputEl.dispatchEvent(new Event('change'));
      };
      inputEl.addEventListener('click', inputEl._clickHandler);
      console.log('Switch updated:', { checked, color, speed, 'switch-width': styles['switch-width'] || defaultStyles['switch-width'], 'switch-height': styles['switch-height'] || defaultStyles['switch-height'] });
    } else {
      console.error('No .switch-input or .switch element found');
    }
  } catch (e) {
    console.error('Error updating switch field:', e);
  }
}
if (model && model.getEl()) {
  console.log('Initializing switch field');
  updateSwitchField(model);
} else {
  console.error('Model or element not available');
}
model.on('change', () => {
  console.log('Model changed:', model.changed);
  updateSwitchField(model);
});
model.on('change:style', () => {
  console.log('Style changed');
  updateSwitchField(model);
});
model.on('load', () => {
  console.log('Model loaded');
  updateSwitchField(model);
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
            default: 'fit-content',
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
            default: 'fit-content',
            units: ['px', '%', 'vw']
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            default: 34,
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
