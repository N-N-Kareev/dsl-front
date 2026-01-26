import { ComponentConfig } from '../elements';

export const Password: ComponentConfig = {
  id: 'password',
  type: 'password',
  label: 'Password',
  category: 'Inputs',
  content: {
    tagName: 'div',
    attributes: {
      class: 'password-input-container'
    },
    components: [
      {
        tagName: 'div',
        attributes: {
          class: 'password-input-wrapper'
        },
        components: [
          {
            tagName: 'input',
            attributes: {
              type: 'password',
              class: 'password-input',
              placeholder: 'Enter password'
            },
            draggable: false
          },
          {
            tagName: 'button',
            attributes: {
              type: 'button',
              class: 'password-toggle'
            },
            draggable: false,
            components: [
              {
                tagName: 'img',
                attributes: {
                  class: 'password-toggle-icon',
                  src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
                },
                draggable: false
              }
            ]
          }
        ]
      },
      // Footer Link остается на том же уровне
      {
        tagName: 'a',
        attributes: {
          class: 'password-footer-link',
          href: '#'
        },
        content: 'Forget Password?',
        draggable: false
      }
    ]
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M11.9983 10V14M10.2659 11L13.73 13M13.7297 11L10.2656 13" stroke="white" stroke-linecap="round"/>
  <path d="M6.73265 10V14M5.00023 11L8.46433 13M8.4641 11L5 13" stroke="white" stroke-linecap="round"/>
  <path d="M17.2679 10V14M15.5354 11L18.9995 13M18.9993 11L15.5352 13" stroke="white" stroke-linecap="round"/>
  <path d="M22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C21.4816 5.82475 21.7706 6.69989 21.8985 8" stroke="white" stroke-linecap="round"/>
  </svg>
  `,
  traits: [
    {
      id: 'showToggle',
      name: 'showToggle',
      label: 'Show Icon',
      type: 'checkbox',
      changeProp: true,
      value: true
    },
    {
      id: 'selectImage',
      name: 'selectImage',
      label: 'Select Icon',
      type: 'select-icon',
      changeProp: true,
      value:
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA9Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA9Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
    },
    {
      id: 'placeholder',
      name: 'placeholder',
      label: 'Text Mask',
      type: 'text',
      changeProp: true,
      value: 'Enter password'
    },
    {
      id: 'footerText',
      name: 'footerText',
      label: 'Footer Text',
      type: 'text',
      changeProp: true,
      value: 'Forget Password ?'
    }
  ],
  styles: `
   .password-input-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: fit-content;
  height: auto;
  
  /* Переменные контейнера */
  --bw: 1px;
  --bc: #E2E8F0;
  
  /* Переменные для Footer Link (по умолчанию) */
  --footer-fs: 14px;
  --footer-color: #4170FF;
  
  min-width: var(--c-min-width, fit-content);
  min-height: var(--c-min-height, 44px);
  max-width: var(--c-max-width, 365px);
  max-height: var(--c-max-height, auto);
  overflow: visible;
}

/* НОВЫЙ ВРАППЕР для инпута и кнопки */
.password-input-wrapper {
  position: relative; /* Это ключевой момент! */
  width: var(--input-width, 365px);
  height: var(--input-height, 48px);
}

.password-input {
  width: 100%;
  height: 100%;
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
  font-size: var(--pwd-font-size, 16px);
  color: var(--pwd-color, #FFFFFF);
  background-color: var(--pwd-bg, #FFFFFF1A);
  font-family: 'Montserrat', sans-serif;
  box-sizing: border-box;
}

.password-input:focus {
  outline: none;
  border-width: var(--bw, 1px);
  border-color: var(--bc, #E2E8F0);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
}

.password-toggle {
  position: absolute;
  right: 10px;
  top: 50%; /* Теперь относительно .password-input-wrapper */
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 2;
}

.password-toggle-icon { width: 20px; height: 20px; object-fit: contain; }
.password-toggle:hover { opacity: 0.8; }

.password-footer-link {
  margin-top: 10px;
  font-family: 'Montserrat', sans-serif;
  text-decoration: none;
  align-self: center;
  
  /* Привязка к переменным, которые управляются с контейнера */
  font-size: var(--footer-fs, 14px);
  color: var(--footer-color, #4170FF);
}
.password-footer-link:hover { text-decoration: underline; }
    `,
  styleConfig: {
    target: '.password-input-container',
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
            default: 44,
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
            default: '#E2E8F0'
          },
          {
            id: 'background-color',
            name: 'Color',
            property: '--pwd-bg',
            type: 'color',
            default: '#FFFFFF1A'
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
        id: 'text',
        name: 'Input Text', // Основной текст инпута
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: '--pwd-font-size',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'color',
            name: 'Color',
            property: '--pwd-color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      },
      // НОВЫЙ СЕКТОР: Footer Text
      {
        id: 'footer_text',
        name: 'Footer Text',
        open: true,
        properties: [
          {
            id: 'footer-fs',
            name: 'Font Size',
            property: '--footer-fs', // Меняет переменную на контейнере
            type: 'number',
            default: 14,
            units: ['px']
          },
          {
            id: 'footer-color',
            name: 'Color',
            property: '--footer-color', // Меняет переменную на контейнере
            type: 'color',
            default: '#4170FF'
          }
        ]
      }
    ]
  },
  // --- Script оставляем как был ---
  script: `
  function updatePasswordField(model) {
    if (!model || !model.getEl()) return;

    const container = model.getEl();
    const traits = model.getTraits();

    try {
      // 1. PLACEHOLDER
      const inputEl = container.querySelector('.password-input');
      if (inputEl) {
        const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter password';
        inputEl.placeholder = placeholder;
        const inputComp = model.find('input.password-input')[0];
        if (inputComp) inputComp.addAttributes({ placeholder });
      }

      // 2. TOGGLE + ICON
      const toggleEl = container.querySelector('.password-toggle');
      if (toggleEl) {
        const showToggle = traits.find(t => t.getName() === 'showToggle')?.getValue() !== false;
        toggleEl.style.display = showToggle ? 'inline-block' : 'none';
        model.addAttributes({ 'data-show-toggle': showToggle });

        const iconEl = toggleEl.querySelector('.password-toggle-icon');
        const selectImageTrait = traits.find(t => t.getName() === 'selectImage');
        if (iconEl && selectImageTrait?.getValue()) {
          const src = selectImageTrait.getValue();
          if (src.startsWith('data:image')) {
            iconEl.src = src;
            const iconComp = model.find('img.password-toggle-icon')[0];
            if (iconComp) iconComp.addAttributes({ src });
          }
        }

        if (toggleEl._clickHandler) toggleEl.removeEventListener('click', toggleEl._clickHandler);
        toggleEl._clickHandler = () => {
          if (inputEl) inputEl.type = inputEl.type === 'password' ? 'text' : 'password';
        };
        toggleEl.addEventListener('click', toggleEl._clickHandler);
      }

      // 3. FOOTER TEXT
      const footerLinkEl = container.querySelector('.password-footer-link');
      if (footerLinkEl) {
        const footerText = traits.find(t => t.getName() === 'footerText')?.getValue() || 'Forget Password?';
        footerLinkEl.textContent = footerText;
        const footerComp = model.find('a.password-footer-link')[0];
        if (footerComp) footerComp.set('content', footerText);
      }

    } catch (e) {
      console.error('Error updating password field:', e);
    }
  }

  if (model && model.getEl()) {
    updatePasswordField(model);
  }

  model.on('change', () => updatePasswordField(model));
  model.on('change:traits', () => setTimeout(() => updatePasswordField(model), 0));
  model.on('change:style', () => updatePasswordField(model));
  model.on('change:components', () => updatePasswordField(model));
  model.on('load', () => updatePasswordField(model));
  model.on('active', () => updatePasswordField(model));

  if (typeof model === 'undefined') {
    function initStandalone() {
      const container = document.currentScript?.previousElementSibling;
      if (container?.classList.contains('password-input-container')) {
        const inputEl = container.querySelector('.password-input');
        const toggleEl = container.querySelector('.password-toggle');
        const iconEl = container.querySelector('.password-toggle-icon');
        const footerEl = container.querySelector('.password-footer-link');

        inputEl.placeholder = container.getAttribute('data-placeholder') || 'Enter password';
        footerEl.textContent = container.getAttribute('data-footer-text') || 'Forget Password?';

        if (container.hasAttribute('data-select-image') && iconEl) {
          iconEl.src = container.getAttribute('data-select-image');
        }
        if (container.hasAttribute('data-show-toggle') && toggleEl) {
          toggleEl.style.display = 'inline-block';
          toggleEl.onclick = () => inputEl.type = inputEl.type === 'password' ? 'text' : 'password';
        }
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStandalone);
    else initStandalone();
  }
  `
};
