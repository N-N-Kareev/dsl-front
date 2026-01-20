import { ComponentConfig } from '../elements';

export const Phone: ComponentConfig = {
  id: 'telephone',
  type: 'telephone',
  label: 'Telephone',
  category: 'Form',
  content: {
    tagName: 'div',
    attributes: {
      class: 'telephone-input-container'
    },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'tel',
          class: 'telephone-input',
          id: 'telephone-input',
          placeholder: 'Enter phone number'
        },
        draggable: false
      },
      {
        tagName: 'button',
        attributes: {
          type: 'button',
          class: 'telephone-toggle'
        },
        draggable: false,
        components: [
          {
            tagName: 'img',
            attributes: {
              class: 'telephone-toggle-icon',
              src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
            },
            draggable: false
          }
        ]
      },
      {
        tagName: 'select',
        attributes: {
          class: 'country-code-selector',
          id: 'country-code'
        },
        components: [
          {
            tagName: 'option',
            attributes: {
              value: '+1'
            },
            content: '🇺🇸 +1',
            draggable: false
          },
          {
            tagName: 'option',
            attributes: {
              value: '+7'
            },
            content: '🇷🇺 +7',
            draggable: false
          },
          {
            tagName: 'option',
            attributes: {
              value: '+44'
            },
            content: '🇬🇧 +44',
            draggable: false
          }
        ],
        draggable: false
      }
    ]
  },
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M1.27396 3.94072C3.01237 2.88646 6.8401 1.00024 12 1.00024C17.1599 1.00024 20.9876 2.88646 22.726 3.94072C23.7251 4.54659 24.1355 5.69142 23.9609 6.75162L23.5032 9.531C23.2353 11.1572 21.704 12.247 20.101 11.9521L17.6354 11.4984C16.5887 11.3058 15.8888 10.2986 16.0637 9.23676L16.2935 7.84151C15.7061 7.49353 14.3714 6.90907 12 6.90907C9.62863 6.90907 8.29388 7.49353 7.70655 7.84151L7.93635 9.23676C8.11123 10.2986 7.41126 11.3058 6.36463 11.4984L3.89895 11.9521C2.29601 12.247 0.764683 11.1572 0.496841 9.531L0.0390735 6.75162C-0.135542 5.69142 0.274923 4.54659 1.27396 3.94072ZM12 2.96985C7.30768 2.96985 3.82761 4.68829 2.27451 5.63017C2.04751 5.76783 1.8986 6.06129 1.95897 6.42782L2.41674 9.2072C2.50602 9.74928 3.01646 10.1125 3.55077 10.0142L6.01645 9.56056L5.76984 8.06327C5.66906 7.45138 5.85834 6.69991 6.51793 6.26936C7.34118 5.73198 9.06148 4.93946 12 4.93946C14.9385 4.93946 16.6588 5.73198 17.4821 6.26936C18.1417 6.69991 18.3309 7.45138 18.2302 8.06327L17.9836 9.56056L20.4492 10.0142C20.9835 10.1125 21.494 9.74928 21.5833 9.2072L22.041 6.42782C22.1014 6.06129 21.9525 5.76783 21.7255 5.63017C20.1724 4.68829 16.6923 2.96985 12 2.96985Z" fill="white"/>
<path d="M4 22.0002C4 21.448 4.44772 21.0002 5 21.0002H19C19.5523 21.0002 20 21.448 20 22.0002C20 22.5525 19.5523 23.0002 19 23.0002H5C4.44772 23.0002 4 22.5525 4 22.0002Z" fill="white"/>
<path d="M2 18.0002C1.44772 18.0002 1 18.448 1 19.0002C1 19.5525 1.44772 20.0002 2 20.0002H4C4.55228 20.0002 5 19.5525 5 19.0002C5 18.448 4.55228 18.0002 4 18.0002H2Z" fill="white"/>
<path d="M19 19.0002C19 18.448 19.4477 18.0002 20 18.0002H22C22.5523 18.0002 23 18.448 23 19.0002C23 19.5525 22.5523 20.0002 22 20.0002H20C19.4477 20.0002 19 19.5525 19 19.0002Z" fill="white"/>
<path d="M17 15.0002C16.4477 15.0002 16 15.448 16 16.0002C16 16.5525 16.4477 17.0002 17 17.0002H19C19.5523 17.0002 20 16.5525 20 16.0002C20 15.448 19.5523 15.0002 19 15.0002H17Z" fill="white"/>
<path d="M7 19.0002C7 18.448 7.44771 18.0002 8 18.0002H10C10.5523 18.0002 11 18.448 11 19.0002C11 19.5525 10.5523 20.0002 10 20.0002H8C7.44771 20.0002 7 19.5525 7 19.0002Z" fill="white"/>
<path d="M5 15.0002C4.44772 15.0002 4 15.448 4 16.0002C4 16.5525 4.44772 17.0002 5 17.0002H7C7.55229 17.0002 8 16.5525 8 16.0002C8 15.448 7.55229 15.0002 7 15.0002H5Z" fill="white"/>
<path d="M13 19.0002C13 18.448 13.4477 18.0002 14 18.0002H16C16.5523 18.0002 17 18.448 17 19.0002C17 19.5525 16.5523 20.0002 16 20.0002H14C13.4477 20.0002 13 19.5525 13 19.0002Z" fill="white"/>
<path d="M11 15.0002C10.4477 15.0002 10 15.448 10 16.0002C10 16.5525 10.4477 17.0002 11 17.0002H13C13.5523 17.0002 14 16.5525 14 16.0002C14 15.448 13.5523 15.0002 13 15.0002H11Z" fill="white"/>
</svg>
`,
  traits: [
    {
      id: 'placeholder',
      name: 'placeholder',
      label: 'Placeholder',
      type: 'text',
      changeProp: true,
      value: 'Enter phone number'
    },
    {
      id: 'type',
      name: 'type',
      label: 'Type',
      type: 'select',
      changeProp: true,
      value: 'With Code Selector',
      options: [
        { value: 'Normal', name: 'Normal', id: 'normal' },
        {
          value: 'With Code Selector',
          name: 'With Code Selector',
          id: 'with-code-selector'
        }
      ]
    },
    {
      id: 'showToggle',
      name: 'showToggle',
      label: 'Show Toggle',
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
      value: `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTEuMjczOTYgMy45NDA3MkMzLjAxMjM3IDIuODg2NDYgNi44NDAxIDEuMDAwMjQgMTIgMS4wMDAyNEMxNy4xNTk5IDEuMDAwMjQgMjAuOTg3NiAyLjg4NjQ2IDIyLjcyNiAzLjk0MDcyQzIzLjcyNTEgNC41NDY1OSAyNC4xMzU1IDUuNjkxNDIgMjMuOTYwOSA2Ljc1MTYyTDIzLjUwMzIgOS41MzFDMjMuMjM1MyAxMS4xNTcyIDIxLjcwNCAxMi4yNDcgMjAuMTAxIDExLjk1MjFMMTcuNjM1NCAxMS40OTg0QzE2LjU4ODcgMTEuMzA1OCAxNS44ODg4IDEwLjI5ODYgMTYuMDYzNyA5LjIzNjc2TDE2LjI5MzUgNy44NDE1MUMxNS43MDYxIDcuNDkzNTMgMTQuMzcxNCA2LjkwOTA3IDEyIDYuOTA5MDdDOS42Mjg2MyA2LjkwOTA3IDguMjkzODggNy40OTM1MyA3LjcwNjU1IDcuODQxNTFMNy45MzYzNSA5LjIzNjc2QzguMTExMjMgMTAuMjk4NiA3LjQxMTI2IDExLjMwNTggNi4zNjQ2MyAxMS40OTg0TDMuODk4OTUgMTEuOTUyMUMyLjI5NjAxIDEyLjI0NyAwLjc2NDY4MyAxMS4xNTcyIDAuNDk2ODQxIDkuNTMxTDAuMDM5MDczNSA2Ljc1MTYyQy0wLjEzNTU0MiA1LjY5MTQyIDAuMjc0OTIzIDQuNTQ2NTkgMS4yNzM5NiAzLjk0MDcyWk0xMiAyLjk2OTg1QzcuMzA3NjggMi45Njk4NSAzLjgyNzYxIDQuNjg4MjkgMi4yNzQ1MSA1LjYzMDE3QzIuMDQ3NTEgNS43Njc4MyAxLjg5ODYgNi4wNjEyOSAxLjk1ODk3IDYuNDI3ODJMMi40MTY3NCA5LjIwNzJDMi41MDYwMiA5Ljc0OTI4IDMuMDE2NDYgMTAuMTEyNSAzLjU1MDc3IDEwLjAxNDJMNi4wMTY0NSA5LjU2MDU2TDUuNzY5ODQgOC4wNjMyN0M1LjY2OTA2IDcuNDUxMzggNS44NTgzNCA2LjY5OTkxIDYuNTE3OTMgNi4yNjkzNkM3LjM0MTE4IDUuNzMxOTggOS4wNjE0OCA0LjkzOTQ2IDEyIDQuOTM5NDZDMTQuOTM4NSA0LjkzOTQ2IDE2LjY1ODggNS43MzE5OCAxNy40ODIxIDYuMjY5MzZDMTguMTQxNyA2LjY5OTkxIDE4LjMzMDkgNy40NTEzOCAxOC4yMzAyIDguMDYzMjdMMTcuOTgzNiA5LjU2MDU2TDIwLjQ0OTIgMTAuMDE0MkMyMC45ODM1IDEwLjExMjUgMjEuNDk0IDkuNzQ5MjggMjEuNTgzMyA5LjIwNzJMMjIuMDQxIDYuNDI3ODJDMjIuMTAxNCA2LjA2MTI5IDIxLjk1MjUgNS43Njc4MyAyMS43MjU1IDUuNjMwMTdDMjAuMTcyNCA0LjY4ODI5IDE2LjY5MjMgMi45Njk4NSAxMiAyLjk2OTg1WiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNNCAyMi4wMDAyQzQgMjEuNDQ4IDQuNDQ3NzIgMjEuMDAwMiA1IDIxLjAwMDJIMTlDMTkuNTUyMyAyMS4wMDAyIDIwIDIxLjQ0OCAyMCAyMi4wMDAyQzIwIDIyLjU1MjUgMTkuNTUyMyAyMy4wMDAyIDE5IDIzLjAwMDJINUM0LjQ0NzcyIDIzLjAwMDIgNCAyMi41NTI1IDQgMjIuMDAwMloiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTIgMTguMDAwMkMxLjQ0NzcyIDE4LjAwMDIgMSAxOC40NDggMSAxOS4wMDAyQzEgMTkuNTUyNSAxLjQ0NzcyIDIwLjAwMDIgMiAyMC4wMDAySDRDNC41NTIyOCAyMC4wMDAyIDUgMTkuNTUyNSA1IDE5LjAwMDJDNSAxOC40NDggNC41NTIyOCAxOC4wMDAyIDQgMTguMDAwMkgyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNMTkgMTkuMDAwMkMxOSAxOC40NDggMTkuNDQ3NyAxOC4wMDAyIDIwIDE4LjAwMDJIMjJDMjIuNTUyMyAxOC4wMDAyIDIzIDE4LjQ0OCAyMyAxOS4wMDAyQzIzIDE5LjU1MjUgMjIuNTUyMyAyMC4wMDAyIDIyIDIwLjAwMDJIMjBDMTkuNDQ3NyAyMC4wMDAyIDE5IDE5LjU1MjUgMTkgMTkuMDAwMloiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTE3IDE1LjAwMDJDMTYuNDQ3NyAxNS4wMDAyIDE2IDE1LjQ0OCAxNiAxNi4wMDAyQzE2IDE2LjU1MjUgMTYuNDQ3NyAxNy4wMDAyIDE3IDE3LjAwMDJIMTlDMTkuNTUyMyAxNy4wMDAyIDIwIDE2LjU1MjUgMjAgMTYuMDAwMkMyMCAxNS40NDggMTkuNTUyMyAxNS4wMDAyIDE5IDE1LjAwMDJIMTdaIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik03IDE5LjAwMDJDNyAxOC40NDggNy40NDc3MSAxOC4wMDAyIDggMTguMDAwMkgxMEMxMC41NTIzIDE4LjAwMDIgMTEgMTguNDQ4IDExIDE5LjAwMDJDMTEgMTkuNTUyNSAxMC41NTIzIDIwLjAwMDIgMTAgMjAuMDAwMkg4QzcuNDQ3NzEgMjAuMDAwMiA3IDE5LjU1MjUgNyAxOS4wMDAyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNNSAxNS4wMDAyQzQuNDQ3NzIgMTUuMDAwMiA0IDE1LjQ0OCA0IDE2LjAwMDJDNCAxNi41NTI1IDQuNDQ3NzIgMTcuMDAwMiA1IDE3LjAwMDJIN0M3LjU1MjI5IDE3LjAwMDIgOCAxNi41NTI1IDggMTYuMDAwMkM4IDE1LjQ0OCA3LjU1MjI5IDE1LjAwMDIgNyAxNS4wMDAySDVaIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0xMyAxOS4wMDAyQzEzIDE4LjQ0OCAxMy40NDc3IDE4LjAwMDIgMTQgMTguMDAwMkgxNkMxNi41NTIzIDE4LjAwMDIgMTcgMTguNDQ4IDE3IDE5LjAwMDJDMTcgMTkuNTUyNSAxNi41NTIzIDIwLjAwMDIgMTYgMjAuMDAwMkgxNEMxMy40NDc3IDIwLjAwMDIgMTMgMTkuNTUyNSAxMyAxOS4wMDAyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNMTEgMTUuMDAwMkMxMC40NDc3IDE1LjAwMDIgMTAgMTUuNDQ4IDEwIDE2LjAwMDJDMTAgMTYuNTUyNSAxMC40NDc3IDE3LjAwMDIgMTEgMTcuMDAwMkgxM0MxMy41NTIzIDE3LjAwMDIgMTQgMTYuNTUyNSAxNCAxNi4wMDAyQzE0IDE1LjQ0OCAxMy41NTIzIDE1LjAwMDIgMTMgMTUuMDAwMkgxMVoiIGZpbGw9IndoaXRlIi8+PC9zdmc+`
    }
  ],
  styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .telephone-input-container {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 365px;
      height: auto;
      min-height: unset;
      overflow: visible;
      background: none !important;
    }
    .telephone-input {
      width: 100%;
      height: 48px;
      padding: var(--input-padding, 0 44px 0 120px);
      border: var(--border-width, 0px) solid var(--border-color, transparent);
      border-radius: 6px;
      font-size: var(--font-size, 16px);
      color: var(--color, #FFFFFF);
      background-color: var(--background-color, #FFFFFF1A);
      font-family: 'Montserrat', sans-serif;
      box-sizing: border-box;
    }
    .telephone-input:focus {
      outline: none;
      border-color: #3182ce;
      box-shadow: 0 0 0 2px #FFFFFF1A;
    }
    .country-code-selector {
      position: absolute;
      left: 10px;
      top: 24px;
      transform: translateY(-50%);
      width: 104px;
      height: 34px;
      background: #555555;
      border: 1px solid #555555;
      border-radius: 4px;
      color: #FFFFFF;
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      cursor: pointer;
      padding: 4px 24px 4px 8px;
      outline: none;
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;
      background-image: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTcgMTBMMTIgMTVMMTcgMTAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=');
      background-repeat: no-repeat;
      background-position: right 8px center;
      background-size: 16px;
      display: var(--display, inline-block);
    }
    .country-code-selector:hover {
      background-color: #666666;
    }
    .country-code-selector:focus {
      border-color: #3182ce;
      box-shadow: 0 0 0 2px #FFFFFF1A;
    }
    .telephone-toggle {
      position: absolute;
      right: 10px;
      top: 24px;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
    }
    .telephone-toggle-icon {
      width: 20px;
      height: 20px;
      object-fit: contain;
    }
    .telephone-toggle:hover {
      opacity: 0.8;
    }
  `,
  script: `
    function updateTelephoneField(model) {
      console.log('updateTelephoneField called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }

      const container = model.getEl();
      const traits = model.get('traits') || [];
      const inputEl = container.querySelector('.telephone-input');
      const selectorEl = container.querySelector('.country-code-selector');
      const toggleEl = container.querySelector('.telephone-toggle');

      if (!inputEl) {
        console.error('Input element (.telephone-input) not found');
        return;
      }

      try {
        // Получение значений из трейтов с проверкой на существование
        const placeholderTrait = traits.find(t => t.get('name') === 'placeholder');
        const typeTrait = traits.find(t => t.get('name') === 'type');
        const showToggleTrait = traits.find(t => t.get('name') === 'showToggle');
        const selectImageTrait = traits.find(t => t.get('name') === 'selectImage');

        const placeholder = placeholderTrait ? placeholderTrait.get('value') : 'Enter phone number';
        const required = traits.find(t => t.get('name') === 'required')?.get('value') || false;
        const type = typeTrait ? typeTrait.get('value') : 'With Code Selector';
        const showToggle = showToggleTrait ? showToggleTrait.get('value') === true || showToggleTrait.get('value') === 'true' : true;
        const selectImage = selectImageTrait ? selectImageTrait.get('value') : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTEuMjczOTYgMy45NDA3MkMzLjAxMjM3IDIuODg2NDYgNi44NDAxIDEuMDAwMjQgMTIgMS4wMDAyNEMxNy4xNTk5IDEuMDAwMjQgMjAuOTg3NiAyLjg4NjQ2IDIyLjcyNiAzLjk0MDcyQzIzLjcyNTEgNC41NDY1OSAyNC4xMzU1IDUuNjkxNDIgMjMuOTYwOSA2Ljc1MTYyTDIzLjUwMzIgOS41MzFDMjMuMjM1MyAxMS4xNTcyIDIxLjcwNCAxMi4yNDcgMjAuMTAxIDExLjk1MjFMMTcuNjM1NCAxMS40OTg0QzE2LjU4ODcgMTEuMzA1OCAxNS44ODg4IDEwLjI5ODYgMTYuMDYzNyA5LjIzNjc2TDE2LjI5MzUgNy44NDE1MUMxNS43MDYxIDcuNDkzNTMgMTQuMzcxNCA2LjkwOTA3IDEyIDYuOTA5MDdDOS42Mjg2MyA2LjkwOTA3IDguMjkzODggNy40OTM1MyA3LjcwNjU1IDcuODQxNTFMNy45MzYzNSA5LjIzNjc2QzguMTExMjMgMTAuMjk4NiA3LjQxMTI2IDExLjMwNTggNi4zNjQ2MyAxMS40OTg0TDMuODk4OTUgMTEuOTUyMUMyLjI5NjAxIDEyLjI0NyAwLjc2NDY4MyAxMS4xNTcyIDAuNDk2ODQxIDkuNTMxTDAuMDM5MDczNSA2Ljc1MTYyQy0wLjEzNTU0MiA1LjY5MTQyIDAuMjc0OTIzIDQuNTQ2NTkgMS4yNzM5NiAzLjk0MDcyWk0xMiAyLjk2OTg1QzcuMzA3NjggMi45Njk4NSAzLjgyNzYxIDQuNjg4MjkgMi4yNzQ1MSA1LjYzMDE3QzIuMDQ3NTEgNS43Njc4MyAxLjg5ODYgNi4wNjEyOSAxLjk1ODk3IDYuNDI3ODJMMi40MTY3NCA5LjIwNzJDMi41MDYwMiA5Ljc0OTI4IDMuMDE2NDYgMTAuMTEyNSAzLjU1MDc3IDEwLjAxNDJMNi4wMTY0NSA5LjU2MDU2TDUuNzY5ODQgOC4wNjMyN0M1LjY2OTA2IDcuNDUxMzggNS44NTgzNCA2LjY5OTkxIDYuNTE3OTMgNi4yNjkzNkM3LjM0MTE4IDUuNzMxOTggOS4wNjE0OCA0LjkzOTQ2IDEyIDQuOTM5NDZDMTQuOTM4NSA0LjkzOTQ2IDE2LjY1ODggNS43MzE5OCAxNy40ODIxIDYuMjY5MzZDMTguMTQxNyA2LjY5OTkxIDE4LjMzMDkgNy40NTEzOCAxOC4yMzAyIDguMDYzMjdMMTcuOTgzNiA5LjU2MDU2TDIwLjQ0OTIgMTAuMDE0MkMyMC45ODM1IDEwLjExMjUgMjEuNDk0IDkuNzQ5MjggMjEuNTgzMyA5LjIwNzJMMjIuMDQxIDYuNDI3ODJDMjIuMTAxNCA2LjA2MTI5IDIxLjk1MjUgNS43Njc4MyAyMS43MjU1IDUuNjMwMTdDMjAuMTcyNCA0LjY4ODI5IDE2LjY5MjMgMi45Njk4NSAxMiAyLjk2OTg1WiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNNCAyMi4wMDAyQzQgMjEuNDQ4IDQuNDQ3NzIgMjEuMDAwMiA1IDIxLjAwMDJIMTlDMTkuNTUyMyAyMS4wMDAyIDIwIDIxLjQ0OCAyMCAyMi4wMDAyQzIwIDIyLjU1MjUgMTkuNTUyMyAyMy4wMDAyIDE5IDIzLjAwMDJINUM0LjQ0NzcyIDIzLjAwMDIgNCAyMi41NTI1IDQgMjIuMDAwMloiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTIgMTguMDAwMkMxLjQ0NzcyIDE4LjAwMDIgMSAxOC40NDggMSAxOS4wMDAyQzEgMTkuNTUyNSAxLjQ0NzcyIDIwLjAwMDIgMiAyMC4wMDAySDRDNC41NTIyOCAyMC4wMDAyIDUgMTkuNTUyNSA1IDE5LjAwMDJDNSAxOC40NDggNC41NTIyOCAxOC4wMDAyIDQgMTguMDAwMkgyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNMTkgMTkuMDAwMkMxOSAxOC40NDggMTkuNDQ3NyAxOC4wMDAyIDIwIDE4LjAwMDJIMjJDMjIuNTUyMyAxOC4wMDAyIDIzIDE4LjQ0OCAyMyAxOS4wMDAyQzIzIDE5LjU1MjUgMjIuNTUyMyAyMC4wMDAyIDIyIDIwLjAwMDJIMjBDMTkuNDQ3NyAyMC4wMDAyIDE5IDE5LjU1MjUgMTkgMTkuMDAwMloiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTE3IDE1LjAwMDJDMTYuNDQ3NyAxNS4wMDAyIDE2IDE1LjQ0OCAxNiAxNi4wMDAyQzE2IDE2LjU1MjUgMTYuNDQ3NyAxNy4wMDAyIDE3IDE3LjAwMDJIMTlDMTkuNTUyMyAxNy4wMDAyIDIwIDE2LjU1MjUgMjAgMTYuMDAwMkMyMCAxNS40NDggMTkuNTUyMyAxNS4wMDAyIDE5IDE1LjAwMDJIMTdaIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik03IDE5LjAwMDJDNyAxOC40NDggNy40NDc3MSAxOC4wMDAyIDggMTguMDAwMkgxMEMxMC41NTIzIDE4LjAwMDIgMTEgMTguNDQ4IDExIDE5LjAwMDJDMTEgMTkuNTUyNSAxMC41NTIzIDIwLjAwMDIgMTAgMjAuMDAwMkg4QzcuNDQ3NzEgMjAuMDAwMiA3IDE5LjU1MjUgNyAxOS4wMDAyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNNSAxNS4wMDAyQzQuNDQ3NzIgMTUuMDAwMiA0IDE1LjQ0OCA0IDE2LjAwMDJDNCAxNi41NTI1IDQuNDQ3NzIgMTcuMDAwMiA1IDE3LjAwMDJIN0M3LjU1MjI5IDE3LjAwMDIgOCAxNi41NTI1IDggMTYuMDAwMkM4IDE1LjQ0OCA3LjU1MjI5IDE1LjAwMDIgNyAxNS4wMDAySDVaIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0xMyAxOS4wMDAyQzEzIDE4LjQ0OCAxMy40NDc3IDE4LjAwMDIgMTQgMTguMDAwMkgxNkMxNi41NTIzIDE4LjAwMDIgMTcgMTguNDQ4IDE3IDE5LjAwMDJDMTcgMTkuNTUyNSAxNi41NTIzIDIwLjAwMDIgMTYgMjAuMDAwMkgxNEMxMy40NDc3IDIwLjAwMDIgMTMgMTkuNTUyNSAxMyAxOS4wMDAyWiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNMTEgMTUuMDAwMkMxMC40NDc3IDE1LjAwMDIgMTAgMTUuNDQ4IDEwIDE2LjAwMDJDMTAgMTYuNTUyNSAxMC40NDc3IDE3LjAwMDIgMTEgMTcuMDAwMkgxM0MxMy41NTIzIDE3LjAwMDIgMTQgMTYuNTUyNSAxNCAxNi4wMDAyQzE0IDE1LjQ0OCAxMy41NTIzIDE1LjAwMDIgMTMgMTUuMDAwMkgxMVoiIGZpbGw9IndoaXRlIi8+PC9zdmc+'

        console.log('Traits retrieved:', { placeholder, required, type, showToggle, selectImage });

        inputEl.placeholder = placeholder;
        inputEl.required = required;
        console.log('Input updated: placeholder=', placeholder, 'required=', required, 'type=', type);

        // Обновление отступов и видимости селектора
        const paddingValue = type === 'Normal' ? '0 44px 0 16px' : '0 44px 0 120px';
        inputEl.style.setProperty('--input-padding', paddingValue);
        inputEl.style.padding = paddingValue;
        console.log('Applied padding:', inputEl.style.padding);

        // Управление видимостью селектора через showToggle
        if (selectorEl) {
          const selectorDisplay = type === 'With Code Selector'  ? 'inline-block' : 'none';
          selectorEl.style.setProperty('--display', selectorDisplay);
          selectorEl.style.display = selectorDisplay;
          console.log('Selector display set to:', selectorEl.style.display);
        } else {
          console.warn('Selector element (.country-code-selector) not found');
        }

        // Обновление кнопки toggle
      if (toggleEl) {
      toggleEl.style.display = showToggle ? 'inline-block' : 'none';
      console.log('Toggle display set to:', toggleEl.style.display);

      const iconEl = toggleEl.querySelector('.telephone-toggle-icon');
      if (iconEl && selectImage) {
        if (typeof selectImage === 'string' && selectImage.startsWith('data:image')) {
          iconEl.src = selectImage;
          console.log('Icon updated with data URL:', selectImage);
        } else {
          console.error('Invalid image source:', selectImage);
        }
      } else {
        console.error('Icon element (.telephone-toggle-icon) or selectImage trait not found');
      }

      // Удаление предыдущих слушателей событий
      if (toggleEl._clickHandler) {
        toggleEl.removeEventListener('click', toggleEl._clickHandler);
      }
      toggleEl._clickHandler = () => {
        if (typeTrait) {
          const newType = type === 'Normal' ? 'With Code Selector' : 'Normal';
          typeTrait.set('value', newType);
          console.log('Toggled type to:', newType);

          // Обновление padding и селектора
          const newPadding = newType === 'Normal' ? '0 44px 0 16px' : '0 44px 0 120px';
          model.setStyle({ '--input-padding': newPadding });
          inputEl.style.padding = newPadding;
          console.log('Updated padding on toggle:', newPadding);

          if (selectorEl) {
            const newDisplay = newType === 'With Code Selector' && showToggle ? 'inline-block' : 'none';
            selectorEl.style.setProperty('--display', newDisplay);
            selectorEl.style.display = newDisplay;
            console.log('Toggled selector display to:', newDisplay);
          }
        }
      };
      toggleEl.addEventListener('click', toggleEl._clickHandler);
    } else {
      console.error('Toggle element (.telephone-toggle) not found');
    }

        // Обновление стилей из модели
        const styles = model.getStyle() || {};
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

        // Ограничение ввода только цифрами
        const restrictToNumbers = (e) => {
          const cursorPosition = e.target.selectionStart;
          const prevValue = inputEl.value;
          inputEl.value = inputEl.value.replace(/[^0-9]/g, '');
          if (prevValue !== inputEl.value) {
            e.target.setSelectionRange(cursorPosition, cursorPosition);
          }
        };

        inputEl.removeEventListener('input', inputEl._restrictToNumbers);
        inputEl._restrictToNumbers = restrictToNumbers;
        inputEl.addEventListener('input', restrictToNumbers);

        // Применение маски номера телефона
        let countryCode = selectorEl ? selectorEl.value : '+1';
        const applyMask = () => {
          let rawValue = inputEl.value.replace(/[^0-9]/g, '');
          let maskedValue = '';

          if (type === 'Normal') {
            maskedValue = countryCode + ' ';
          }

          if (countryCode === '+1') {
            if (rawValue.length > 0) maskedValue += '(' + rawValue.substring(0, 3);
            if (rawValue.length >= 4) maskedValue += ') ' + rawValue.substring(3, 6);
            if (rawValue.length >= 7) maskedValue += '-' + rawValue.substring(6, 10);
          } else if (countryCode === '+7') {
            if (rawValue.length > 0) maskedValue += '(' + rawValue.substring(0, 3);
            if (rawValue.length >= 4) maskedValue += ') ' + rawValue.substring(3, 6);
            if (rawValue.length >= 7) maskedValue += '-' + rawValue.substring(6, 8);
            if (rawValue.length >= 9) maskedValue += '-' + rawValue.substring(8, 10);
          } else if (countryCode === '+44') {
            if (rawValue.length > 0) maskedValue += '(' + rawValue.substring(0, 2);
            if (rawValue.length >= 3) maskedValue += ') ' + rawValue.substring(2, 6);
            if (rawValue.length >= 7) maskedValue += '-' + rawValue.substring(6, 10);
          }

          if (inputEl.value !== maskedValue) {
            const cursorPosition = inputEl.selectionStart;
            inputEl.value = maskedValue;
            inputEl.setSelectionRange(cursorPosition, cursorPosition);
          }
          console.log('Applied mask:', maskedValue);
        };

        inputEl.removeEventListener('input', inputEl._applyMask);
        inputEl._applyMask = applyMask;
        inputEl.addEventListener('input', applyMask);

        if (selectorEl) {
          selectorEl.removeEventListener('change', selectorEl._onCountryCodeChange);
          selectorEl._onCountryCodeChange = () => {
            countryCode = selectorEl.value;
            inputEl.value = '';
            applyMask();
            console.log('Country code changed to:', countryCode);
          };
          selectorEl.addEventListener('change', selectorEl._onCountryCodeChange);
        }

        applyMask();
      } catch (e) {
        console.error('Error updating telephone field:', e);
      }
    }

    function initializeWithRetry(model, retries = 5, delay = 200) {
      if (!model || !model.getEl() || !model.get('traits')) {
        if (retries > 0) {
          console.log(\`Retrying initialization, attempts left: \${retries}\`);
          setTimeout(() => initializeWithRetry(model, retries - 1, delay * 2), delay);
        } else {
          console.error('Failed to initialize: Model, element, or traits not available');
        }
        return;
      }

      console.log('Initializing telephone field');
      // Принудительная установка начального значения showToggle
      const showToggleTrait = model.get('traits').find(t => t.get('name') === 'showToggle');
      if (showToggleTrait && showToggleTrait.get('value') !== true && showToggleTrait.get('value') !== 'true') {
        showToggleTrait.set('value', true);
        console.log('Forced showToggle to true');
      }
      updateTelephoneField(model);
    }

    initializeWithRetry(model);

    model.on('change', () => {
      console.log('Model changed:', model.changed);
      console.log('Current type value:', model.get('traits').find(t => t.get('name') === 'type')?.get('value') || 'With Code Selector');
      console.log('Current showToggle value:', model.get('traits').find(t => t.get('name') === 'showToggle')?.get('value') || true);
      updateTelephoneField(model);
    });
    model.on('change:style', () => {
      console.log('Style changed');
      updateTelephoneField(model);
    });
    model.on('load', () => {
      console.log('Model loaded');
      setTimeout(() => updateTelephoneField(model), 0);
    });

    // Дополнительный слушатель для изменения трейтов
    model.on('change:traits', () => {
      console.log('Traits changed:', model.get('traits').map(t => ({ name: t.get('name'), value: t.get('value') })));
      updateTelephoneField(model);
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
            default: 365,
            units: ['px', '%', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto']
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
            default: '34px',
            units: ['px', '%', 'vh']
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            default: 365,
            units: ['px', '%', 'vw']
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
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
            property: 'border-color',
            type: 'color',
            default: 'transparent'
          },
          {
            id: 'background-color',
            name: 'Background Color',
            property: 'background-color',
            type: 'color',
            default: '#FFFFFF1A'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: 'border-width',
            type: 'number',
            default: 0,
            units: ['px']
          }
        ]
      },
      {
        id: 'text',
        name: 'Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            type: 'number',
            property: 'font-size',
            default: 16,
            units: ['px']
          },
          {
            id: 'color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      }
    ]
  }
};
