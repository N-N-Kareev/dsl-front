import { ComponentConfig } from '../elements';

export const LabelText: ComponentConfig = {
  id: 'label-text',
  type: 'label-text',
  label: 'Label Text',
  category: 'Main',
  content: {
    tagName: 'span',
    attributes: {
      class: 'label-text',
      data_type: 'String',
      data: 'Label'
    },
    content: 'Label',
    editable: true,
    droppable: false,
    selectable: true,
    hoverable: true
  },
  block: true,
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.01899 7.55196L7.31199 6.84496M10.98 20.194L3.68199 12.896C3.31199 12.526 3.10199 12.026 3.09499 11.504L2.99999 4.01496C2.99825 3.88119 3.02331 3.74842 3.0737 3.62448C3.12409 3.50055 3.19879 3.38796 3.29339 3.29336C3.38799 3.19876 3.50058 3.12406 3.62451 3.07367C3.74845 3.02328 3.88122 2.99822 4.01499 2.99996L11.504 3.09496C12.0268 3.10166 12.5263 3.31229 12.896 3.68196L20.194 10.98C20.868 11.653 21.386 12.939 20.618 13.707L13.708 20.617C12.939 21.386 11.653 20.867 10.98 20.194Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  traits: [
    {
      id: 'text',
      name: 'text',
      label: 'Text',
      type: 'text',
      changeProp: true,
      value: 'Label'
    }
  ],
  styles: `
      .label-text {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        /* Важно: auto по умолчанию, чтобы текст влезал */
        width: auto;
        height: auto;
        font-size: 16px;
        color: #FFFFFF;
        padding: 8px 12px;
        border-style: solid;
        border-width: 1px;
        border-color: transparent;
        border-radius: 4px;
        background-color: transparent;
        box-sizing: border-box;
        overflow: hidden; 
        text-overflow: ellipsis; 
        white-space: nowrap;
        line-height: 1;
        font-family: 'Montserrat', sans-serif;
      }
    `,
  script: `
      function initLabelScript(model) {
        if (typeof model === 'undefined' || !model.getTrait) return;

        const updateFromTrait = function() {
          const trait = model.getTrait('text');
          if (!trait) return;
          const textValue = trait.getValue() || 'Label';

          const comps = model.components();
          const currentText = (comps.length > 0 && comps.models[0].is('textnode')) 
              ? comps.models[0].get('content') 
              : '';

          if (currentText !== textValue) {
             model.components(textValue);
          }

          const currentAttrs = model.getAttributes();
          if (currentAttrs.data !== textValue) {
              model.setAttributes({ ...currentAttrs, data: textValue });
          }
        };

        const updateFromCanvas = function() {
           const comps = model.components();
           if (comps.length > 0 && comps.models[0].is('textnode')) {
               const newText = comps.models[0].get('content');
               
               const trait = model.getTrait('text');
               if (trait && trait.getValue() !== newText) {
                   trait.setValue(newText);
               }

               const currentAttrs = model.getAttributes();
               if (currentAttrs.data !== newText) {
                   model.setAttributes({ ...currentAttrs, data: newText });
               }
           }
        };

        model.on('change:traits:text', updateFromTrait);
        model.on('change:components', updateFromCanvas);
        
        updateFromTrait();
      }

      if (typeof model !== 'undefined') {
        initLabelScript(model);
      }
    `,

  styleConfig: {
    target: '.label-text',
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
            default: 'transparent',
            selector: '.label-text' // ! Исправлено
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: 'border-color',
            type: 'color',
            default: 'transparent',
            selector: '.label-text' // ! Исправлено
          }
          // {
          //   id: 'border-width',
          //   name: 'Border Width',
          //   property: 'border-width',
          //   type: 'number',
          //   default: 1,
          //   units: ['px'],
          //   selector: '.label-text' // ! Исправлено
          // }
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
            default: 'auto',
            units: ['px', '%', 'vw', 'auto'],
            selector: '.label-text'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto'],
            selector: '.label-text'
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            default: 'fit-content',
            units: ['px', '%', 'vw'],
            selector: '.label-text'
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh'],
            selector: '.label-text'
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            default: 'fit-content',
            units: ['px', '%', 'vw'],
            selector: '.label-text'
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh'],
            selector: '.label-text'
          }
        ]
      },
      {
        id: 'text-props', // Уникальный ID секции
        name: 'Label Text',
        open: true,
        properties: [
          {
            id: 'font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            default: 16,
            units: ['px', 'rem', 'em'],
            selector: '.label-text'
          },
          {
            id: 'color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#FFFFFF',
            selector: '.label-text'
          }
        ]
      }
    ]
  }
};
