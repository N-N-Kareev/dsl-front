import { ComponentConfig } from '../elements';

export const ChoiceChips: ComponentConfig = {
  id: 'choice-chips',
  type: 'custom-choice-chips',
  label: 'Choice Chips',
  category: 'Components',
  content: {
    tagName: 'div',
    components: [
      {
        tagName: 'button',
        content: 'Option 1',
        attributes: {
          class: 'choice-chip',
          'data-component-id': 'choice-chip-1',
          'data-choice-id': 'option1'
        },
        droppable: false,
        editable: true,
        selectable: true
      }
    ],
    attributes: {
      class: 'choice-chips-container',
      'data-component-id': 'choice-chips'
    },
    droppable: false,
    editable: true,
    selectable: true
  },
  styleConfig: {
    sectors: [
      {
        id: 'chip-style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'background-color',
            name: 'Background Color',
            property: 'background-color',
            type: 'color',
            default: 'transparent',
            selector: '.choice-chip:not(.active)'
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: 'border-color',
            type: 'color',
            default: '#1B54FE',
            selector: '.choice-chip:not(.active)'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: 'border-width',
            type: 'number',
            default: 1,
            units: ['px'],
            selector: '.choice-chip:not(.active)'
          },
          {
            id: 'border-style',
            name: 'Border Type',
            property: 'border-style',
            type: 'select',
            default: 'solid',
            options: [
              {
                value: 'solid',
                label: 'Solid',
                id: '',
                name: ''
              },
              {
                value: 'dashed',
                label: 'Dashed',
                id: '',
                name: ''
              },
              {
                value: 'dotted',
                label: 'Dotted',
                id: '',
                name: ''
              },
              {
                value: 'none',
                label: 'None',
                id: '',
                name: ''
              }
            ],
            selector: '.choice-chip:not(.active)'
          }
        ]
      },
      {
        id: 'chip-active-style',
        name: 'Active Style',
        open: true,
        properties: [
          {
            id: 'active-background-color',
            name: 'Active Background Color',
            property: 'background-color',
            type: 'color',
            default: '#4170FF',
            selector: '.choice-chip.active'
          },
          {
            id: 'active-border-color',
            name: 'Active Border Color',
            property: 'border-color',
            type: 'color',
            default: '#1B54FE',
            selector: '.choice-chip.active'
          },
          {
            id: 'active-border-width',
            name: 'Active Border Width',
            property: 'border-width',
            type: 'number',
            default: 1,
            units: ['px'],
            selector: '.choice-chip.active'
          },
          {
            id: 'active-border-style',
            name: 'Active Border Type',
            property: 'border-style',
            type: 'select',
            default: 'solid',
            options: [
              {
                value: 'solid',
                label: 'Solid',
                id: '',
                name: ''
              },
              {
                value: 'dashed',
                label: 'Dashed',
                id: '',
                name: ''
              },
              {
                value: 'dotted',
                label: 'Dotted',
                id: '',
                name: ''
              },
              {
                value: 'none',
                label: 'None',
                id: '',
                name: ''
              }
            ],
            selector: '.choice-chip.active'
          }
        ]
      },
      {
        id: 'chip-dimension',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'chip-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            default: 162,
            units: ['px', '%', 'auto', 'vw'],
            selector: '.choice-chip'
          },
          {
            id: 'chip-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: 60,
            units: ['px', '%', 'auto', 'vh'],
            selector: '.choice-chip'
          },
          {
            id: 'chip-min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            default: 100,
            units: ['px', '%', 'vw'],
            selector: '.choice-chip'
          },
          {
            id: 'chip-min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            default: 36,
            units: ['px', '%', 'vh'],
            selector: '.choice-chip'
          },
          {
            id: 'chip-max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            default: 'none',
            units: ['px', '%', 'vw', 'none'],
            selector: '.choice-chip'
          },
          {
            id: 'chip-max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            default: 'none',
            units: ['px', '%', 'vh', 'none'],
            selector: '.choice-chip'
          }
        ]
      },
      {
        id: 'chip-text',
        name: 'Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            default: 20,
            units: ['px', '%', 'vw'],
            selector: '.choice-chip'
          },
          {
            id: 'text-color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#1B54FE',
            selector: '.choice-chip'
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
      label: 'Options',
      changeProp: true,
      value: JSON.stringify([{ value: 'option1', label: 'Option 1' }])
    }
  ],
  styles: `
    .choice-chips-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: center;
      width: fit-content;
      height: auto;
      min-height: unset;
      overflow: visible;
      background-color: transparent !important;
      border: none !important;
    }
    .choice-chip {
      padding: 8px 16px;
      border-radius: 20px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 20px;
      width: 162px;
      min-width: 100px;
      min-height: 36px;
      height: 60px;
      background-color: transparent;
      border: 1px solid #1B54FE;
      color: #1B54FE;
    }
    .choice-chip.active {
      background-color: #4170FF;
      border: 1px solid #1B54FE;
      color: #1B54FE;
    }
    .choice-chip:hover {
      filter: brightness(1.2);
    }
  `,
  script: `
    function updateChoiceChips(model) {
      console.log('updateChoiceChips called:', model.changed);
      const container = model.getEl();
      if (!container) {
        console.error('No container element');
        return;
      }
      
      // Get options from traits
      const traits = model.getTraits();
      const optionsTrait = traits.find(t => t.getName() === 'options');
      let options = [{ value: 'option1', label: 'Option 1' }];
      try {
        options = optionsTrait?.getValue() ? JSON.parse(optionsTrait.getValue()) : [{ value: 'option1', label: 'Option 1' }];
        console.log('Options parsed:', options);
      } catch (e) {
        console.error('Invalid JSON in options trait:', e);
        return;
      }
      
      // Get current chips
      const chips = container.querySelectorAll('.choice-chip');
      const currentOptions = Array.from(chips).map(chip => ({
        value: chip.getAttribute('data-choice-id'),
        label: chip.textContent
      }));
      
      // Update chips if options changed
      if (JSON.stringify(options) !== JSON.stringify(currentOptions)) {
        console.log('Options changed, updating chips');
        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }
        options.forEach((opt, index) => {
          const chip = document.createElement('button');
          chip.setAttribute('class', 'choice-chip');
          chip.setAttribute('data-component-id', 'choice-chip-' + (index + 1));
          chip.setAttribute('data-choice-id', opt.value);
          chip.textContent = opt.label;
          container.appendChild(chip);
        });
      }
      
      // Apply styles to chips
      const chipsUpdated = container.querySelectorAll('.choice-chip');
      const defaultStyles = {
        'height': '60px',
        'width': '162px',
        'min-width': '100px',
        'min-height': '36px',
        'max-width': 'none',
        'max-height': 'none',
        'font-size': '20px',
        'text-color': '#1B54FE'
      };
      const defaultActiveStyles = {
        'active-background-color': '#4170FF',
        'active-border-width': '1px',
        'active-border-style': 'solid',
        'active-border-color': '#1B54FE',
        'text-color': '#1B54FE'
      };
      const defaultInactiveStyles = {
        'background-color': 'transparent',
        'border-width': '1px',
        'border-style': 'solid',
        'border-color': '#1B54FE',
        'text-color': '#1B54FE'
      };
      
      chipsUpdated.forEach(chip => {
        const styles = model.getStyle() || {};
        // Apply common styles
        Object.entries(defaultStyles).forEach(([prop, fallback]) => {
          chip.style.setProperty(prop === 'text-color' ? 'color' : prop, styles[prop] || fallback);
        });
        
        // Apply state-specific styles
        if (chip.classList.contains('active')) {
          chip.style.setProperty('background-color', styles['active-background-color'] || defaultActiveStyles['active-background-color']);
          chip.style.setProperty('border-color', styles['active-border-color'] || defaultActiveStyles['active-border-color']);
          chip.style.setProperty('border-width', styles['active-border-width'] || defaultActiveStyles['active-border-width']);
          chip.style.setProperty('border-style', styles['active-border-style'] || defaultActiveStyles['active-border-style']);
          chip.style.setProperty('color', styles['text-color'] || defaultActiveStyles['text-color']);
        } else {
          chip.style.setProperty('background-color', styles['background-color'] || defaultInactiveStyles['background-color']);
          chip.style.setProperty('border-color', styles['border-color'] || defaultInactiveStyles['border-color']);
          chip.style.setProperty('border-width', styles['border-width'] || defaultInactiveStyles['border-width']);
          chip.style.setProperty('border-style', styles['border-style'] || defaultInactiveStyles['border-style']);
          chip.style.setProperty('color', styles['text-color'] || defaultInactiveStyles['text-color']);
        }
        
        // Remove existing click handlers to prevent duplicates
        if (chip._clickHandler) {
          chip.removeEventListener('click', chip._clickHandler);
        }
        
        // Add click handler for active state
        chip._clickHandler = () => {
          // Toggle active class
          chip.classList.toggle('active');
          
          // Apply styles based on active state
          chipsUpdated.forEach(c => {
            if (c.classList.contains('active')) {
              c.style.setProperty('background-color', styles['active-background-color'] || defaultActiveStyles['active-background-color']);
              c.style.setProperty('border-color', styles['active-border-color'] || defaultActiveStyles['active-border-color']);
              c.style.setProperty('border-width', styles['active-border-width'] || defaultActiveStyles['active-border-width']);
              c.style.setProperty('border-style', styles['active-border-style'] || defaultActiveStyles['active-border-style']);
              c.style.setProperty('color', styles['text-color'] || defaultActiveStyles['text-color']);
            } else {
              c.style.setProperty('background-color', styles['background-color'] || defaultInactiveStyles['background-color']);
              c.style.setProperty('border-color', styles['border-color'] || defaultInactiveStyles['border-color']);
              c.style.setProperty('border-width', styles['border-width'] || defaultInactiveStyles['border-width']);
              c.style.setProperty('border-style', styles['border-style'] || defaultInactiveStyles['border-style']);
              c.style.setProperty('color', styles['text-color'] || defaultInactiveStyles['text-color']);
            }
          });
        };
        chip.addEventListener('click', chip._clickHandler);
      });
      
      // Ensure container styles
      container.style.setProperty('display', 'flex');
      container.style.setProperty('flex-direction', 'column');
      container.style.setProperty('gap', '8px');
      container.style.setProperty('align-items', 'center');
      container.style.setProperty('width', 'fit-content');
      container.style.setProperty('height', 'auto');
      container.style.setProperty('min-height', 'unset');
      container.style.setProperty('overflow', 'visible');
      container.style.setProperty('background-color', 'transparent');
    }
    
    // Initialize component
    if (model && model.getEl()) {
      console.log('Initializing choice-chips');
      updateChoiceChips(model);
    }
    
    // Listen for changes
    model.on('change change:style', () => {
      console.log('Model or style changed');
      updateChoiceChips(model);
    });
  `,
  block: true,
  icon: `<svg width="28" height="16" viewBox="0 0 28 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.37921 1.5C11.4322 1.81232 16.4972 1.5 21.5524 1.5C24.0047 1.5 25.7457 4.48417 25.9072 6.27099C26.0686 8.0578 26.451 13.1265 22.5926 13.9136C18.7342 14.7006 8.58808 14.5715 6.60803 14.2426C4.62798 13.9136 2 13.1884 2 8.0578C2 2.92717 4.41064 1.66072 4.84328 1.66072" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};
