import { ComponentConfig } from '../elements';

export const Email: ComponentConfig = {
  id: 'email',
  type: 'email',
  label: 'Email Input',
  category: 'Inputs',
  content: {
    tagName: 'div',
    attributes: { class: 'email-input-container' },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'email',
          class: 'email-input',
          id: 'email-input',
          placeholder: 'Enter email'
        },
        draggable: false
      },
      {
        tagName: 'button',
        attributes: {
          type: 'button',
          class: 'email-toggle'
        },
        components: [
          {
            tagName: 'img',
            attributes: {
              class: 'email-toggle-icon',
              src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMiAxNC45Njg4TDAgNC4zNzg3OFYxOEgyNFY0LjM3ODc4TDEyIDE0Ljk2ODhaTTEyLjAwMTIgMTEuNzc0NEwwIDEuMTc3MjJWMEgyNFYxLjE3NzIyTDEyLjAwMTIgMTEuNzc0NFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
            },
            draggable: false
          }
        ],
        draggable: false
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 14.9688L0 4.37878V18H24V4.37878L12 14.9688ZM12.0012 11.7744L0 1.17722V0H24V1.17722L12.0012 11.7744Z" fill="white"/>
</svg>`,
  traits: [
    {
      id: 'showIcon',
      name: 'showIcon',
      label: 'Show Icon',
      type: 'checkbox',
      changeProp: true,
      value: true
    },
    {
      id: 'placeholder',
      name: 'placeholder',
      label: 'Placeholder',
      type: 'text',
      changeProp: true,
      value: 'Enter email'
    },
    {
      id: 'selectImage',
      name: 'selectImage',
      label: 'Select Icon',
      type: 'select-icon',
      changeProp: true,
      value:
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMiAxNC45Njg4TDAgNC4zNzg3OFYxOEgyNFY0LjM3ODc4TDEyIDE0Ljk2ODhaTTEyLjAwMTIgMTEuNzc0NEwwIDEuMTc3MjJWMEgyNFYxLjE3NzIyTDEyLjAwMTIgMTEuNzc0NFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
    }
  ],
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

   @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

.email-input-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: fit-content;
  height: auto;
  
  /* Переменные контейнера */
  --bw: 0px;
  --bc: transparent;
  
  min-width: var(--c-min-width, fit-content);
  min-height: var(--c-min-height, 48px);
  max-width: var(--c-max-width, 365px);
  max-height: var(--c-max-height, auto);
  overflow: visible;
}

.email-input {
  width: var(--input-width, 365px);
  height: var(--input-height, 48px);
  padding: 0 44px 0 16px;
  
  border-style: solid;
  border-top-width: var(--bw, 0px);
  border-right-width: var(--bw, 0px);
  border-bottom-width: var(--bw, 0px);
  border-left-width: var(--bw, 0px);
  
  border-top-color: var(--bc, transparent);
  border-right-color: var(--bc, transparent);
  border-bottom-color: var(--bc, transparent);
  border-left-color: var(--bc, transparent);
  
  border-radius: 6px;
  font-size: var(--email-font-size, 16px);
  color: var(--email-color, #FFFFFF);
  background-color: var(--email-bg, #FFFFFF1A);
  font-family: 'Montserrat', sans-serif;
  box-sizing: border-box;
}

.email-input:focus {
  outline: none;
  border-width: var(--bw, 0px);
  border-color: var(--bc, transparent);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
}

.email-toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 2;
}

.email-toggle-icon { 
  width: 24px; 
  height: 18px; 
  object-fit: contain; 
}

.email-toggle:hover { 
  opacity: 0.8; 
}

  `,
  script: `
  function updateEmailField(model) {
  console.log('updateEmailField called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element found');
    return;
  }

  const container = model.getEl();
  const traits = model.getTraits();

  try {
    // Update input field
    const inputEl = container.querySelector('.email-input');
    if (inputEl) {
      const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter email';
      const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
      inputEl.placeholder = placeholder;
      inputEl.required = required;
      console.log('Input updated: placeholder=', placeholder, 'required=', required);
    } else {
      console.error('Input element (.email-input) not found');
    }

    // Update toggle button
    const toggleEl = container.querySelector('.email-toggle');
    if (toggleEl) {
      const showIcon = model.get('showIcon') !== undefined ? model.get('showIcon') : (traits.find(t => t.getName() === 'showIcon')?.getValue() || true);
      console.log('showIcon value from model:', showIcon);
      console.log('showIcon value from traits:', traits.find(t => t.getName() === 'showIcon')?.getValue());
      
      toggleEl.style.display = showIcon ? 'inline-block' : 'none';
      console.log('Toggle display set to:', toggleEl.style.display);

      const iconEl = toggleEl.querySelector('.email-toggle-icon');
      const selectImageTrait = traits.find(t => t.getName() === 'selectImage');
      if (iconEl && selectImageTrait && selectImageTrait.getValue()) {
        const src = selectImageTrait.getValue();
        if (typeof src === 'string' && src.startsWith('data:image')) {
          iconEl.src = src;
          console.log('Icon updated with data URL:', src);
        } else {
          console.error('Invalid image source:', src);
        }
      } else {
        console.error('Icon element (.email-toggle-icon) or selectImage trait not found');
      }
    } else {
      console.error('Toggle element (.email-toggle) not found');
    }

    // Update styles from model
    const styles = model.getStyle() || {};
    console.log('Styles from model:', styles);
    const defaultStyles = {
      'border-color': 'transparent',
      'background-color': '#FFFFFF1A',
      'border-width': '0px',
      'font-size': '16px',
      'color': '#FFFFFF'
    };
    Object.entries(defaultStyles).forEach(([prop, fallback]) => {
      const value = styles[prop] || fallback;
      inputEl.style.setProperty(\`--\${prop}\`, value);
      console.log(\`Style applied: --\${prop}=\${value}\`);
    });
  } catch (e) {
    console.error('Error updating email field:', e);
  }
}

if (model && model.getEl()) {
  console.log('Initializing email field');
  updateEmailField(model);
} else {
  console.error('Model or element not available');
}

model.on('change', () => {
  console.log('Model changed:', model.changed);
  console.log('Current showIcon value:', model.get('showIcon'));
  updateEmailField(model);
});
model.on('change:style', () => {
  console.log('Style changed');
  updateEmailField(model);
});
model.on('load', () => {
  console.log('Model loaded');
  updateEmailField(model);
});`,
  styleConfig: {
    target: '.email-input-container',
    sectors: [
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
            default: 365,
            units: ['px', '%', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: '--input-height',
            type: 'number',
            default: 48,
            units: ['px', '%', 'vh', 'auto']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: '--c-min-width',
            type: 'number',
            default: 'fit-content',
            units: ['px', '%', 'vw']
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: '--c-min-height',
            type: 'number',
            default: 48,
            units: ['px', '%', 'vh']
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: '--c-max-width',
            type: 'number',
            default: 365,
            units: ['px', '%', 'vw']
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: '--c-max-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto']
          }
        ]
      },
      {
        id: 'style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'border-color',
            name: 'Border Color',
            property: '--bc',
            type: 'color',
            default: 'transparent'
          },
          {
            id: 'background-color',
            name: 'Color',
            property: '--email-bg',
            type: 'color',
            default: '#FFFFFF1A'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: '--bw',
            type: 'number',
            default: 0,
            units: ['px']
          }
        ]
      },
      {
        id: 'text',
        name: 'Input Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: '--email-font-size',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'color',
            name: 'Color',
            property: '--email-color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      }
    ]
  }
};
