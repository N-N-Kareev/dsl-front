import { ComponentConfig } from '../elements';

export const Upload: ComponentConfig = {
  id: '11',
  type: 'mui-upload',
  label: 'Upload',
  category: 'Basic',
  content: {
    tagName: 'div',
    attributes: { class: 'mui-upload-wrapper', 'data-component-id': '11' },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'file',
          class: 'mui-upload-input',
          style: 'display: none;'
        },
        draggable: false,
        droppable: false,
        editable: false,
        selectable: false
      },
      {
        tagName: 'div',
        attributes: { class: 'mui-upload-icon' },
        components: [
          {
            tagName: 'svg',
            attributes: {
              width: '18',
              height: '22',
              viewBox: '0 0 18 22',
              fill: 'none',
              xmlns: 'http://www.w3.org/2000/svg'
            },
            content: `<path d="M2.48573 0.714294C1.94014 0.714294 1.4169 0.931029 1.03111 1.31682C0.645323 1.70261 0.428589 2.22585 0.428589 2.77144V19.2286C0.428589 19.7742 0.645323 20.2974 1.03111 20.6832C1.4169 21.069 1.94014 21.2857 2.48573 21.2857H15.5143C16.0599 21.2857 16.5831 21.069 16.9689 20.6832C17.3547 20.2974 17.5714 19.7742 17.5714 19.2286V8.92401C17.5714 8.29915 17.3229 7.70001 16.8814 7.25772L10.9406 1.31687C10.5548 0.931071 10.0316 0.71432 9.48602 0.714294H2.48573ZM1.7143 2.77144C1.7143 2.56684 1.79558 2.37063 1.94025 2.22596C2.08492 2.08128 2.28114 2.00001 2.48573 2.00001H9.00002V7.57144C9.00002 8.02609 9.18063 8.46213 9.50212 8.78362C9.82361 9.10511 10.2596 9.28572 10.7143 9.28572H16.2857V19.2286C16.2857 19.4332 16.2045 19.6294 16.0598 19.7741C15.9151 19.9187 15.7189 20 15.5143 20H2.48573C2.28114 20 2.08492 19.9187 1.94025 19.7741C1.79558 19.6294 1.7143 19.4332 1.7143 19.2286V2.77144ZM15.8057 8.00001H10.7143C10.6006 8.00001 10.4916 7.95486 10.4113 7.87448C10.3309 7.79411 10.2857 7.6851 10.2857 7.57144V2.48001L15.8057 8.00001Z" fill="white"/>`
          }
        ],
        draggable: false,
        droppable: false,
        editable: false,
        selectable: false
      },
      {
        tagName: 'span',
        attributes: { class: 'mui-upload-label' },
        content: 'File Name',
        draggable: false,
        droppable: false,
        editable: false,
        selectable: false
      }
    ],
    draggable: true,
    droppable: false,
    editable: true,
    selectable: true
  },
  block: true,
  icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19 13V17C19 17.5304 18.7893 18.0391 18.4142 18.4142C18.0391 18.7893 17.5304 19 17 19H3C2.46957 19 1.96086 18.7893 1.58579 18.4142C1.21071 18.0391 1 17.5304 1 17V13M15 6L10 1M10 1L5 6M10 1V13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`,
  traits: [
    {
      id: 'icon',
      name: 'icon',
      type: 'select',
      label: 'Select Icon',
      changeProp: true,
      options: [
        {
          id: 'default',
          name: 'Default (Document)',
          value: `<svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.48573 0.714294C1.94014 0.714294 1.4169 0.931029 1.03111 1.31682C0.645323 1.70261 0.428589 2.22585 0.428589 2.77144V19.2286C0.428589 19.7742 0.645323 20.2974 1.03111 20.6832C1.4169 21.069 1.94014 21.2857 2.48573 21.2857H15.5143C16.0599 21.2857 16.5831 21.069 16.9689 20.6832C17.3547 20.2974 17.5714 19.7742 17.5714 19.2286V8.92401C17.5714 8.29915 17.3229 7.70001 16.8814 7.25772L10.9406 1.31687C10.5548 0.931071 10.0316 0.71432 9.48602 0.714294H2.48573ZM1.7143 2.77144C1.7143 2.56684 1.79558 2.37063 1.94025 2.22596C2.08492 2.08128 2.28114 2.00001 2.48573 2.00001H9.00002V7.57144C9.00002 8.02609 9.18063 8.46213 9.50212 8.78362C9.82361 9.10511 10.2596 9.28572 10.7143 9.28572H16.2857V19.2286C16.2857 19.4332 16.2045 19.6294 16.0598 19.7741C15.9151 19.9187 15.7189 20 15.5143 20H2.48573C2.28114 20 2.08492 19.9187 1.94025 19.7741C1.79558 19.6294 1.7143 19.4332 1.7143 19.2286V2.77144ZM15.8057 8.00001H10.7143C10.6006 8.00001 10.4916 7.95486 10.4113 7.87448C10.3309 7.79411 10.2857 7.6851 10.2857 7.57144V2.48001L15.8057 8.00001Z" fill="white"/></svg>`
        },
        {
          id: 'upload',
          name: 'Upload Arrow',
          value: `<svg width="18" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 13V17C19 17.5304 18.7893 18.0391 18.4142 18.4142C18.0391 18.7893 17.5304 19 17 19H3C2.46957 19 1.96086 18.7893 1.58579 18.4142C1.21071 18.0391 1 17.5304 1 17V13M15 6L10 1M10 1L5 6M10 1V13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 'folder',
          name: 'Folder',
          value: `<svg width="18" height="22" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H8L10 4H16C16.5304 4 17.0391 4.21071 17.4142 4.58579C17.7893 4.96086 18 5.46957 18 6V14C18 14.5304 17.7893 15.0391 17.4142 15.4142C17.0391 15.7893 16.5304 16 16 16H4C3.46957 16 2.96086 15.7893 2.58579 15.4142C2.21071 15.0391 2 14.5304 2 14V4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        }
      ],
      value: `<svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.48573 0.714294C1.94014 0.714294 1.4169 0.931029 1.03111 1.31682C0.645323 1.70261 0.428589 2.22585 0.428589 2.77144V19.2286C0.428589 19.7742 0.645323 20.2974 1.03111 20.6832C1.4169 21.069 1.94014 21.2857 2.48573 21.2857H15.5143C16.0599 21.2857 16.5831 21.069 16.9689 20.6832C17.3547 20.2974 17.5714 19.7742 17.5714 19.2286V8.92401C17.5714 8.29915 17.3229 7.70001 16.8814 7.25772L10.9406 1.31687C10.5548 0.931071 10.0316 0.71432 9.48602 0.714294H2.48573ZM1.7143 2.77144C1.7143 2.56684 1.79558 2.37063 1.94025 2.22596C2.08492 2.08128 2.28114 2.00001 2.48573 2.00001H9.00002V7.57144C9.00002 8.02609 9.18063 8.46213 9.50212 8.78362C9.82361 9.10511 10.2596 9.28572 10.7143 9.28572H16.2857V19.2286C16.2857 19.4332 16.2045 19.6294 16.0598 19.7741C15.9151 19.9187 15.7189 20 15.5143 20H2.48573C2.28114 20 2.08492 19.9187 1.94025 19.7741C1.79558 19.6294 1.7143 19.4332 1.7143 19.2286V2.77144ZM15.8057 8.00001H10.7143C10.6006 8.00001 10.4916 7.95486 10.4113 7.87448C10.3309 7.79411 10.2857 7.6851 10.2857 7.57144V2.48001L15.8057 8.00001Z" fill="white"/></svg>`
    }
  ],
  styles: `
  .mui-upload-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 140px;
    height: 34px;
    background: rgba(65, 112, 175, 0.8);
    border-style: var(--border-style, dashed);
    border-color: var(--border-color, #4170FF);
    border-radius: 4px;
    padding: 8px;
    box-sizing: border-box;
    cursor: pointer;
    font-family: 'Roboto', sans-serif;
    transition: background-color 0.2s;
    pointer-events: auto;
  }

  .mui-upload-wrapper .mui-upload-label {
  color: var(--color, #FFFFFF)
  font-size: var(--font-size, 14px) 
}
  
  .mui-upload-wrapper:hover {
    background: rgba(65, 112, 175, 1);
  }
  .mui-upload-input {
    display: none;
  }
  .mui-upload-label {
    color: #FFFFFF
    font-size: 14px
    line-height: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100px;
  }
  .mui-upload-icon {
    min-width: 18px;
    min-height: 22px;
  }
  .mui-upload-icon svg {
    width: 18px;
    height: 22px;
    display: block;
  }
`,
  styleConfig: {
    sectors: [
      {
        id: 'style',
        name: 'Style',
        open: true,
        properties: [
          {
            id: 'background-color',
            name: 'Background Color',
            property: 'background-color',
            type: 'color',
            default: 'rgba(65, 112, 175, 0.8)'
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: 'border-color',
            type: 'color',
            default: '#4170FF'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: 'border-width',
            type: 'number',
            units: ['px'],
            default: 1
          },
          {
            id: 'border-style',
            name: 'Border Type',
            property: 'border-style',
            type: 'select',
            options: [
              { id: 'solid', name: 'Solid', value: 'solid' },
              { id: 'dashed', name: 'Dashed', value: 'dashed' },
              { id: 'dotted', name: 'Dotted', value: 'dotted' }
            ],
            default: 'dashed'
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
            default: 140
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px'],
            default: 34
          },
          {
            id: 'min-width',
            name: 'Min Width',
            property: 'min-width',
            type: 'number',
            units: ['px', '%'],
            default: 140
          },
          {
            id: 'min-height',
            name: 'Min Height',
            property: 'min-height',
            type: 'number',
            units: ['px'],
            default: 34
          },
          {
            id: 'max-width',
            name: 'Max Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%'],
            default: 140
          },
          {
            id: 'max-height',
            name: 'Max Height',
            property: 'max-height',
            type: 'number',
            units: ['px'],
            default: 34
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
            property: 'font-size',
            type: 'number',
            units: ['px', 'rem'],
            default: 14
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
  },
  script: `
function updateUpload(model, editor) {
  if (!model || !model.getEl || !model.getTrait) {
    console.error('Invalid model in updateUpload');
    return;
  }
  var wrapper = model.getEl();
  if (!wrapper) {
    console.error('Wrapper element not found');
    return;
  }
  var input = wrapper.querySelector('.mui-upload-input');
  var iconContainer = wrapper.querySelector('.mui-upload-icon');
  var label = wrapper.querySelector('.mui-upload-label');
  if (!input || !iconContainer || !label) {
    console.error('Required elements not found:', { input, iconContainer, label });
    return;
  }
  // Установка иконки
  var iconTrait = model.getTrait('icon');
  var iconSvg = iconTrait ? (iconTrait.getValue() || iconTrait.getInitValue()) : '';
  console.log('Setting icon:', iconSvg);
  if (iconSvg) {
    iconContainer.innerHTML = iconSvg;
  } else {
    console.warn('No icon SVG available, using fallback');
    iconContainer.innerHTML = '<div style="width: 18px; height: 22px; background: red;"></div>';
  }
  // Установка атрибутов input
  input.setAttribute('accept', '*/*');
  input.removeAttribute('multiple');
  console.log('Updated upload input:', { accept: input.accept, multiple: input.multiple });
  // Обработчик для input
  var newInput = input.cloneNode(true);
  input.parentNode.replaceChild(newInput, input);
  newInput.addEventListener('change', function(event) {
    var files = event.target.files;
    if (!files || files.length === 0) {
      console.log('No files selected');
      return;
    }
    console.log('Files selected:', files.length, files[0].name);
    label.textContent = files[0].name;
    editor.Modal.open({ title: 'Success', content: 'File selected: ' + files[0].name });
  });
  // Обработчик клика для wrapper
  wrapper.addEventListener('click', function() {
    console.log('Wrapper clicked, triggering upload');
    editor.runCommand('trigger-upload', { component: model });
  });
}
if (model && model.view) {
  console.log('Initial updateUpload call');
  updateUpload(model, editor);
}
model.on('change:icon', function() {
  console.log('Icon trait changed, updating upload');
  updateUpload(model, editor);
});
`
};
