import { ComponentConfig } from '../elements';

export const Select: ComponentConfig = {
  id: 'custom-select',
  type: 'custom-select',
  label: 'Select',
  category: 'Script Wizard',
  content: {
    tagName: 'select',
    attributes: {
      class: 'custom-select',
      'data-component-id': 'custom-select'
    },
    components: [
      {
        tagName: 'option',
        attributes: { value: '', disabled: 'true', selected: 'true' },
        content: 'Selec...',
        droppable: false
      },
      {
        tagName: 'option',
        attributes: { value: 'option1' },
        content: 'Option 1',
        droppable: false
      },
      {
        tagName: 'option',
        attributes: { value: 'option2' },
        content: 'Option 2',
        droppable: false
      },
      {
        tagName: 'option',
        attributes: { value: 'option3' },
        content: 'Option 3',
        droppable: false
      }
    ],
    droppable: false
  },
  styleConfig: {
    sectors: [
      {
        id: 'Style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'gap-x',
            name: 'Gap X',
            property: 'gap-x',
            type: 'number',
            default: 10,
            units: ['px']
          },
          {
            id: 'gap-y',
            name: 'Gap Y',
            property: 'gap-y',
            type: 'number',
            default: 10,
            units: ['px']
          },
          {
            id: 'active-color',
            name: 'Active Color',
            property: 'active-color',
            type: 'color',
            default: '#1976d2'
          },
          {
            id: 'active-border-color',
            name: 'Active Border Color',
            property: 'active-border-color',
            type: 'color',
            default: '#1976d2'
          }
        ]
      },
      {
        id: 'Select Dimension',
        name: 'Select Dimension',
        open: true,
        properties: [
          {
            id: 'active-border-width',
            name: 'Active Border Width',
            property: 'active-border-width',
            type: 'number',
            default: 1,
            units: ['px']
          },
          {
            id: 'select-width',
            name: 'Select Width',
            property: 'select-width',
            type: 'number',
            default: 163,
            units: ['px', '%']
          },
          {
            id: 'select-height',
            name: 'Select Height',
            property: 'select-height',
            type: 'number',
            default: 34,
            units: ['px']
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
            default: 163,
            units: ['px', '%']
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: 34,
            units: ['px']
          },
          {
            id: 'min-width',
            name: 'Min Width',
            property: 'min-width',
            type: 'number',
            default: 150,
            units: ['px', '%']
          },
          {
            id: 'min-height',
            name: 'Min Height',
            property: 'min-height',
            type: 'number',
            default: 34,
            units: ['px']
          },
          {
            id: 'max-width',
            name: 'Max Width',
            property: 'max-width',
            type: 'number',
            default: 'none',
            units: ['px', '%']
          },
          {
            id: 'max-height',
            name: 'Max Height',
            property: 'max-height',
            type: 'number',
            default: 'none',
            units: ['px']
          }
        ]
      },
      {
        id: 'Select Text',
        name: 'Select Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#D3D6E7'
          }
        ]
      }
    ]
  },
  traits: [
    {
      id: 'options',
      name: 'options',
      type: 'list',
      label: 'Elements',
      changeProp: true,
      value: JSON.stringify([
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' }
      ])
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
      label: 'Multiple Choice',
      changeProp: true,
      value: false
    }
  ],
  styles: `
.custom-select {
  display: block;
  width: var(--width, 163px);
  height: var(--height, 34px);
  padding: 0 36px 0 18px;
  border: var(--border-width, 1px) solid #d1d5db;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-color, #D3D6E7);
  font-family: var(--font-family, Montserrat);
  font-size: var(--font-size, 16px);
  box-sizing: border-box;
  cursor: pointer;
  transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  backdrop-filter: blur(2px);
  appearance: none;
  direction: ltr;
  background-image: url('data:image/svg+xml;utf8,<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  background-repeat: no-repeat;
  background-position: calc(100% - 12px) center;
  background-size: 16px;
}
.custom-select:focus {
  border-color: #1976d2;
  box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);
  outline: none;
}
.custom-select:disabled {
  background: rgba(245, 245, 245, 0.5);
  border-color: #e0e0e0;
  color: #a0a0a0;
  cursor: not-allowed;
}
.custom-select[multiple] {
  height: auto;
  min-height: var(--height, 34px);
  padding: 8px 18px;
  background-image: none;
}
.custom-select option {
  background: #ffffff;
  color: #374151;
}
  `,
  script: `
    function updateSelectField(model) {
      console.log('updateSelectField called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or select element');
        return;
      }
      const selectEl = model.getEl();
      const traits = model.getTraits();
      try {
        // Обновление атрибутов select
        const disabled = traits.find(t => t.getName() === 'disabled')?.getValue() || false;
        const multiple = traits.find(t => t.getName() === 'multiple')?.getValue() || false;
        const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Select an option';
        selectEl.disabled = disabled;
        selectEl.multiple = multiple;
        if (multiple) {
          selectEl.setAttribute('size', selectEl.options.length || 3);
        } else {
          selectEl.removeAttribute('size');
        }
        // Обработка placeholder с многоточием
        const displayPlaceholder = placeholder.length > 5 ? placeholder.slice(0, 5) + '...' : placeholder;
        // Обновление опций
        const optionsTrait = traits.find(t => t.getName() === 'options');
        let options = [];
        try {
          options = optionsTrait?.getValue() ? JSON.parse(optionsTrait.getValue()) : [];
        } catch (e) {
          console.error('Invalid JSON in options trait:', e);
        }
        const currentOptions = Array.from(selectEl.options).map(opt => ({
          value: opt.value,
          label: opt.text
        }));
        const placeholderOption = { value: '', label: displayPlaceholder, disabled: true, selected: true };
        const allOptions = multiple ? options : [placeholderOption, ...options];
        if (JSON.stringify(allOptions) !== JSON.stringify(currentOptions)) {
          while (selectEl.firstChild) {
            selectEl.removeChild(selectEl.firstChild);
          }
          allOptions.forEach(opt => {
            const optionEl = document.createElement('option');
            optionEl.value = opt.value;
            optionEl.text = opt.label;
            if (opt.disabled) optionEl.disabled = true;
            if (opt.selected) optionEl.selected = true;
            selectEl.appendChild(optionEl);
          });
          console.log('Options updated:', allOptions);
        }
        // Обновление стилей из styleConfig
        const styles = model.getStyle() || {};
        console.log('Styles from model:', styles);
        const defaultStyles = {
          'font-family': 'Montserrat',
          'font-size': '16px',
          'text-color': '#D3D6E7',
          'border-width': '1px',
          'width': '163px',
          'height': '34px'
        };
        if (styles['font-family'] || defaultStyles['font-family']) {
          selectEl.style.setProperty('--font-family', styles['font-family'] || defaultStyles['font-family']);
        }
        if (styles['font-size'] || defaultStyles['font-size']) {
          selectEl.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
        }
        if (styles['text-color'] || defaultStyles['text-color']) {
          selectEl.style.setProperty('--text-color', styles['text-color'] || defaultStyles['text-color']);
          console.log('Text color updated:', styles['text-color'] || defaultStyles['text-color']);
        }
        if (styles['border-width'] || defaultStyles['border-width']) {
          selectEl.style.setProperty('--border-width', styles['border-width'] || defaultStyles['border-width']);
        }
        if (styles.width || defaultStyles.width) {
          selectEl.style.setProperty('--width', styles.width || defaultStyles.width);
        }
        if (styles.height || defaultStyles.height) {
          selectEl.style.setProperty('--height', styles.height || defaultStyles.height);
        }
        console.log('Select updated:', { disabled, multiple, placeholder: displayPlaceholder });
      } catch (e) {
        console.error('Error updating select field:', e);
      }
    }
    if (model && model.getEl()) {
      console.log('Initializing select field');
      updateSelectField(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateSelectField(model);
    });
    model.on('change:style', () => {
      console.log('Style changed');
      updateSelectField(model);
    });
    model.on('load', () => {
      console.log('Model loaded');
      updateSelectField(model);
    });
  `,
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.605 0H19.395C21.9295 0 24 2.21695 24 4.9303V19.0697C24 21.7825 21.9291 24 19.395 24H4.605C2.07047 24 0 21.783 0 19.0697V4.9303C0 2.22247 2.07609 0 4.605 0ZM11.5228 15.0935L7.81125 10.8925C7.56234 10.6105 7.57359 10.1653 7.83703 9.89824C7.96406 9.76975 8.12672 9.7055 8.28844 9.7055V9.70199H15.7116C16.0763 9.70199 16.372 10.0187 16.372 10.4092C16.372 10.6235 16.2825 10.8157 16.1414 10.9457L12.4772 15.0935C12.2283 15.3761 11.812 15.3882 11.5486 15.1211L11.5228 15.0935ZM19.395 2.26313H4.605C3.23109 2.26313 2.11359 3.45969 2.11359 4.9303V19.0697C2.11359 20.5343 3.23719 21.7369 4.605 21.7369H19.395C20.7623 21.7369 21.8864 20.5333 21.8864 19.0697V4.9303C21.8864 3.46571 20.7628 2.26313 19.395 2.26313Z" fill="white"/>
</svg>`,
  attributes: { class: 'custom-select', 'data-component-id': 'custom-select' }
};
