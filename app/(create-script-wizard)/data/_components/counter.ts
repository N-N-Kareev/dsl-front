import { ComponentConfig } from '../elements';

export const Counter: ComponentConfig = {
  id: 'counter',
  type: 'counter',
  label: 'Counter',
  category: 'Interactive',
  content: {
    tagName: 'div',
    attributes: {
      class: 'counter-wrapper'
    },
    components: [
      {
        tagName: 'div',
        attributes: {
          class: 'counter-controls flex items-center space-x-2'
        },
        draggable: false,
        components: [
          {
            tagName: 'button',
            attributes: {
              class: 'counter-decrement',
              'data-action': 'decrement'
            },
            draggable: false,
            content:
              '<svg width="17" height="2" viewBox="0 0 17 2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
          },
          {
            tagName: 'span',
            attributes: {
              class: 'counter-value text-lg font-semibold'
            },
            draggable: false,
            content: '0'
          },
          {
            tagName: 'button',
            attributes: {
              class: 'counter-increment',
              'data-action': 'increment'
            },
            draggable: false,
            content:
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5V19.5M19.5 12H4.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
          }
        ]
      }
    ]
  },
  block: true,
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M21.6 0H15.6C14.9635 0 14.353 0.31607 13.9029 0.87868C13.4529 1.44129 13.2 2.20435 13.2 3V21C13.2 21.7957 13.4529 22.5587 13.9029 23.1213C14.353 23.6839 14.9635 24 15.6 24H21.6C22.2365 24 22.847 23.6839 23.2971 23.1213C23.7471 22.5587 24 21.7957 24 21V3C24 2.20435 23.7471 1.44129 23.2971 0.87868C22.847 0.31607 22.2365 0 21.6 0ZM21.6 21H15.6V3H21.6V21ZM10.8 3V21C10.8 21.7957 10.5471 22.5587 10.0971 23.1213C9.64697 23.6839 9.03652 24 8.4 24H1.2C0.88174 24 0.576515 23.842 0.351472 23.5607C0.126428 23.2794 0 22.8978 0 22.5C0 22.1022 0.126428 21.7206 0.351472 21.4393C0.576515 21.158 0.88174 21 1.2 21H8.4V13.5H2.4C2.08174 13.5 1.77652 13.342 1.55147 13.0607C1.32643 12.7794 1.2 12.3978 1.2 12C1.2 11.6022 1.32643 11.2206 1.55147 10.9393C1.77652 10.658 2.08174 10.5 2.4 10.5H8.4V3H1.2C0.88174 3 0.576515 2.84196 0.351472 2.56066C0.126428 2.27936 0 1.89782 0 1.5C0 1.10218 0.126428 0.720645 0.351472 0.43934C0.576515 0.158036 0.88174 0 1.2 0H8.4C9.03652 0 9.64697 0.31607 10.0971 0.87868C10.5471 1.44129 10.8 2.20435 10.8 3Z" fill="#EC1313"/>\n</svg>',
  traits: [
    {
      id: 'start',
      name: 'start',
      label: 'Start Value',
      type: 'number',
      changeProp: true,
      value: 0
    },
    {
      id: 'step',
      name: 'step',
      label: 'Step Value',
      type: 'number',
      changeProp: true,
      value: 1
    },
    {
      id: 'button-border-width',
      name: 'button-border-width',
      label: 'Button Border Width',
      type: 'number',
      units: ['px'],
      changeProp: true,
      value: 0
    }
  ],
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&display=swap');
    .counter-wrapper {
      width: var(--width, 188px);
      min-width: var(--min-width, 188px);
      max-width: var(--max-width, 100%);
      height: var(--height, fit-content);
      min-height: var(--min-height, 34px);
      max-height: var(--max-height, auto);
      padding: 16px;
      border-radius: 4px;
      text-align: center;
      box-sizing: border-box;
      background: transparent !important;
    }
    .counter-controls {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
    }
    .counter-value {
      background: rgba(217, 217, 217, 0.5);
      color: var(--color, #FFFFFF);
      font-size: var(--font-size, 18px);
      font-family: var(--font-family, 'Montserrat', sans-serif);
      min-width: 50px;
      text-align: center;
      border-radius: 4px;
      padding: 10px 18px;
      box-sizing: border-box;
    }
    .counter-wrapper button.counter-increment,
    .counter-wrapper button.counter-decrement {
      width: 40px;
      height: 40px;
      background-color: #3D3AB8;
      border-color: transparent;
      border-width: var(--button-border-width, 0px);
      border-style: solid;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s, border-color 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .counter-wrapper button.counter-increment:hover,
    .counter-wrapper button.counter-decrement:hover {
      opacity: 0.9;
    }
    .counter-wrapper button.counter-increment:focus,
    .counter-wrapper button.counter-decrement:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(61, 58, 184, 0.2);
    }
  `,
  script: `
    function increment({ component }) {
      const startTrait = component.getTrait('start');
      const stepTrait = component.getTrait('step');
      const currentValue = parseFloat(startTrait?.getValue() || '0');
      const step = parseFloat(stepTrait?.getValue() || '1');
      const newValue = currentValue + step;
      startTrait?.setValue(newValue);
      updateCounter(component);
    }

    function decrement({ component }) {
      const startTrait = component.getTrait('start');
      const stepTrait = component.getTrait('step');
      const currentValue = parseFloat(startTrait?.getValue() || '0');
      const step = parseFloat(stepTrait?.getValue() || '1');
      const newValue = currentValue - step;
      startTrait?.setValue(newValue);
      updateCounter(component);
    }

    function updateCounter(model) {
      if (!model?.getEl()) {
        console.warn('No model or wrapper element found for updateCounter');
        return;
      }
      const wrapper = model.getEl();
      const valueEl = wrapper.querySelector('.counter-value');
      const buttons = wrapper.querySelectorAll('.counter-increment, .counter-decrement');
      const startTrait = model.getTrait('start');
      const borderWidthTrait = model.getTrait('button-border-width');
      const styles = model.getStyle() || {};

      // Update value
      if (valueEl && startTrait) {
        valueEl.textContent = startTrait.getValue() || '0';
      }

      // Apply styles to wrapper
      wrapper.style.setProperty('--width', styles['width'] || '188px');
      wrapper.style.setProperty('--min-width', styles['min-width'] || '188px');
      wrapper.style.setProperty('--max-width', styles['max-width'] || '100%');
      wrapper.style.setProperty('--height', styles['height'] || 'fit-content');
      wrapper.style.setProperty('--min-height', styles['min-height'] || '34px');
      wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
      wrapper.style.setProperty('--font-size', styles['font-size'] || '18px');
      wrapper.style.setProperty('--color', styles['color'] || '#FFFFFF');

      // Apply styles to buttons
      buttons.forEach(button => {
        button.style.setProperty('background-color', styles['background-color'] || '#3D3AB8');
        button.style.setProperty('border-color', styles['border-color'] || 'transparent');
        button.style.setProperty('border-width', borderWidthTrait?.getValue() + 'px' || '0px');
      });

      // Log for debugging
      console.log('Counter updated:', {
        value: startTrait?.getValue(),
        buttonBackground: styles['background-color'] || '#3D3AB8',
        buttonBorderColor: styles['border-color'] || 'transparent',
        buttonBorderWidth: borderWidthTrait?.getValue() || '0',
        wrapperBackground: wrapper.style.backgroundColor
      });
    }

    try {
      if (model?.getEl()) {
        console.log('Initializing Counter component');
        updateCounter(model);
        const wrapper = model.getEl();
        const incrementBtn = wrapper.querySelector('.counter-increment');
        const decrementBtn = wrapper.querySelector('.counter-decrement');
        if (incrementBtn) {
          incrementBtn.onclick = () => increment({ component: model });
        }
        if (decrementBtn) {
          decrementBtn.onclick = () => decrement({ component: model });
        }
      }
    } catch (err) {
      console.error('Error during initial counter render:', err);
    }

    model.on('change', () => updateCounter(model));
    model.on('change:style', () => updateCounter(model));
    model.on('load', () => updateCounter(model));
  `,
  styleConfig: {
    sectors: [
      {
        id: 'box-dimension',
        name: 'Box Dimension',
        open: false,
        properties: [
          {
            id: 'box-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 188,
            selector: '.counter-wrapper'
          },
          {
            id: 'box-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 'fit-content',
            selector: '.counter-wrapper'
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
            units: ['px', '%'],
            default: 188,
            selector: '.counter-wrapper'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 'fit-content',
            selector: '.counter-wrapper'
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            units: ['px', '%'],
            default: 188,
            selector: '.counter-wrapper'
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            units: ['px', '%'],
            default: '34px',
            selector: '.counter-wrapper'
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%'],
            default: '100%',
            selector: '.counter-wrapper'
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            units: ['px', '%'],
            default: 'auto',
            selector: '.counter-wrapper'
          }
        ]
      },
      {
        id: 'form-text',
        name: 'Form Text',
        open: true,
        properties: [
          {
            id: 'form-font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            units: ['px', 'rem', 'em'],
            default: 18,
            selector: '.counter-value'
          },
          {
            id: 'form-color',
            name: 'Text Color',
            property: 'color',
            type: 'color',
            default: '#FFFFFF',
            selector: '.counter-value'
          },
          {
            id: 'form-background',
            name: 'Background Color',
            property: 'background',
            type: 'color',
            default: 'rgba(217, 217, 217, 0.5)',
            selector: '.counter-value'
          }
        ]
      },
      {
        id: 'button-style',
        name: 'Button Style',
        open: true,
        properties: [
          {
            id: 'button-color',
            name: 'Button Background Color',
            property: 'background-color',
            type: 'color',
            default: '#3D3AB8',
            selector:
              '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
          },
          {
            id: 'button-border-color',
            name: 'Button Border Color',
            property: 'border-color',
            type: 'color',
            default: 'transparent',
            selector:
              '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
          },
          {
            id: 'button-border-width',
            name: 'Button Border Width',
            property: 'border-width',
            type: 'number',
            units: ['px'],
            default: 0,
            selector:
              '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
          }
        ]
      }
    ]
  }
};
