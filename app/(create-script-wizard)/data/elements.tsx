import { Component, Editor } from 'grapesjs';

// Base interface for StyleProperty
interface BaseStyleProperty {
  id: string;
  name: string;
  property: string;
  selector?: string;
  media?: {
    name: string;
    maxWidth: string | null;
    default?: number | string;
  }[];
}

interface ColorProperty extends BaseStyleProperty {
  type: 'color';
  default?: string; // HEX, RGB, etc.
}

interface NumberProperty extends BaseStyleProperty {
  type: 'number';
  units?: string[];
  default?: number | string;
}

interface CompositeProperty extends BaseStyleProperty {
  type: 'composite';
  properties: StyleProperty[];
  default?: string;
}

interface SelectProperty extends BaseStyleProperty {
  type: 'select';
  options: {
    id: string;
    name: string;
    value: string;
    label?: string;
    icon?: string;
  }[];
  default?: string;
}

interface TextProperty extends BaseStyleProperty {
  type: 'text';
  default?: string;
}

export type StyleProperty =
  | ColorProperty
  | NumberProperty
  | CompositeProperty
  | SelectProperty
  | TextProperty;

export interface StyleSector {
  id: string;
  name: string;
  open?: boolean;
  properties: StyleProperty[];
}
interface BaseTrait {
  id: string;
  name: string;
  label: string;
  changeProp?: boolean;
  placeholder?: string;
}

interface TextTrait extends BaseTrait {
  type: 'text';
  value?: string;
}

interface NumberTrait extends BaseTrait {
  type: 'number';
  value?: number;
  min?: number;
  step?: number;
  max?: number;
  units?: string[];
}

interface CheckboxTrait extends BaseTrait {
  type: 'checkbox';
  value?: boolean;
}
interface SwitchTrait extends BaseTrait {
  type: 'switch';
  value?: boolean;
}

interface SelectTrait extends BaseTrait {
  type: 'select';
  options: {
    id: string;
    name: string;
    value: string;
    label?: string;
    icon?: string;
    item?: any[];
  }[];
  value?: string;
}

interface FileTrait extends BaseTrait {
  type: 'file';
  value?: string;
  accept?: string;
}
interface ListTrait extends BaseTrait {
  type: 'list';
  value?: string;
  options?: {
    id: string;
    name: string;
    value: string;
    label?: string;
    item?: Trait[];
  }[];
  default?: string;
}

interface IconTrait extends BaseTrait {
  type: 'select-icon';
  value?: string;
}

interface ColorTrait extends BaseTrait {
  type: 'color';
  value?: string;
}

interface ButtonTrait extends BaseTrait {
  type: 'button';
  command: string;
}

interface JSONTrait extends BaseTrait {
  type: 'json';
  value?: string;
}

export type Trait =
  | TextTrait
  | NumberTrait
  | CheckboxTrait
  | SelectTrait
  | FileTrait
  | ColorTrait
  | ButtonTrait
  | IconTrait
  | SwitchTrait
  | ListTrait
  | JSONTrait;

export interface ComponentContent {
  type?: string;
  tagName?: string;
  attributes?: Record<string, string>;
  content?: string;
  styles?: string;
  droppable?: boolean;
  draggable?: boolean | string;
  components?: ComponentContent[];
  editable?: boolean;
  selectable?: boolean;
  hidden?: boolean;
  hoverable?: boolean;
  resizable?: {
    tl?: boolean;
    tc?: boolean;
    tr?: boolean;
    cl?: boolean;
    cr?: boolean;
    bl?: boolean;
    bc?: boolean;
    br?: boolean;
    minDim?: number;
    maxDim?: number;
    updateTarget?: (
      el: HTMLElement,
      rect: {
        w: string;
        h: string;
        width: number;
        height: number;
      },
      options: any
    ) => void;
  };
}

export interface ComponentConfig {
  id: string;
  label: string;
  category: string;
  type: string;
  content: ComponentContent;
  styleConfig: {
    sectors: StyleSector[];
  };
  traits: Trait[];
  styles?: string;
  tagName?: string;
  block?: boolean;
  icon?: string;
  script?: string;
  attributes?: Record<string, string>;
}

export function isComponentContent(
  content: unknown
): content is ComponentContent {
  if (!content || typeof content !== 'object') {
    return false;
  }

  const obj = content as Record<string, unknown>;

  return (
    (typeof obj.tagName === 'string' && obj.tagName !== '') ||
    (Array.isArray(obj.components) &&
      obj.components.every((item) => isComponentContent(item)))
  );
}

export const components: ComponentConfig[] = [
  // {
  //   id: 'calendar',
  //   type: 'calendar',
  //   label: 'Calendar',
  //   category: 'Data Visualization',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'calendar-container w-full',
  //       'data-component-id': 'calendar'
  //     },
  //     components: [
  //       {
  //         tagName: 'input',
  //         attributes: {
  //           class: 'calendar-input',
  //           type: 'date'
  //         }
  //       },
  //       {
  //         tagName: 'div',
  //         attributes: {
  //           class: 'calendar-info'
  //         },
  //         content:
  //           'Selected: <span class="selected-date"></span><br>Today: <span class="current-date"></span>'
  //       }
  //     ],
  //     droppable: false,
  //     editable: true,
  //     selectable: true
  //   },
  //   block: true,
  //   icon: `<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <rect x="1" y="4" width="24" height="20" rx="2" stroke="white" stroke-width="1.5"/>
  //   <path d="M1 10H25" stroke="white" stroke-width="1.5"/>
  //   <path d="M7 2V6M19 2V6" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
  //   <rect x="5" y="12" width="3" height="3" fill="white"/>
  //   <rect x="10" y="12" width="3" height="3" fill="white"/>
  //   <rect x="15" y="12" width="3" height="3" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'calendar-type',
  //       name: 'calendar-type',
  //       label: 'Calendar Type',
  //       type: 'select',
  //       changeProp: true,
  //       options: [
  //         { id: 'normal', name: 'Normal', value: 'normal' },
  //         { id: 'with-time', name: 'With Time', value: 'with-time' },
  //         { id: 'time', name: 'Time', value: 'time' }
  //       ],
  //       value: 'normal'
  //     },
  //     {
  //       id: 'value',
  //       name: 'value',
  //       label: 'Value',
  //       type: 'text',
  //       changeProp: true,
  //       value: ''
  //     },
  //     {
  //       id: 'selected-day-bg',
  //       name: 'selected-day-bg',
  //       label: 'Selected Day Background',
  //       type: 'color',
  //       changeProp: true,
  //       value: '#4170FF80'
  //     },
  //     {
  //       id: 'current-day-bg',
  //       name: 'current-day-bg',
  //       label: 'Current Day Background',
  //       type: 'color',
  //       changeProp: true,
  //       value: '#2d374880'
  //     }
  //   ],
  //   styles: `
  //   .calendar-container {
  //     background-color: #2d3748;
  //     border: 1px solid #4a5568;
  //     border-radius: 4px;
  //     padding: 16px;
  //     box-sizing: border-box;
  //     max-width: 100vw;
  //     width: 100%;
  //     display: flex;
  //     flex-direction: column;
  //     gap: 8px;
  //   }
  //   .calendar-input {
  //     background-color: #2d3748;
  //     border: 1px solid #4a5568;
  //     border-radius: 4px;
  //     color: #ffffff;
  //     padding: 8px;
  //     font-size: 14px;
  //     width: 100%;
  //     max-width: 300px;
  //   }
  //   .calendar-input:focus {
  //     outline: none;
  //     border-color: #4170FF;
  //   }
  //   .calendar-info {
  //     font-size: 12px;
  //     color: #ffffff;
  //   }
  //   .selected-date {
  //     background-color: #4170FF80;
  //     padding: 2px 6px;
  //     border-radius: 4px;
  //   }
  //   .current-date {
  //     background-color: #2d374880;
  //     padding: 2px 6px;
  //     border-radius: 4px;
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'styles',
  //         name: 'Styles',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'background-color',
  //             name: 'Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#2d3748'
  //           },
  //           {
  //             id: 'selected-day-bg',
  //             name: 'Selected Day Background',
  //             property: 'selected-day-bg',
  //             type: 'color',
  //             default: '#4170FF80'
  //           },
  //           {
  //             id: 'current-day-bg',
  //             name: 'Current Day Background',
  //             property: 'current-day-bg',
  //             type: 'color',
  //             default: '#2d374880'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'dimensions',
  //         name: 'Dimensions',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: 800
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: 300
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   function validateDateTime(value, calendarType) {
  //     if (!value) return null;
  //     try {
  //       if (calendarType === 'normal') {
  //         // Expect YYYY-MM-DD
  //         if (/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {
  //           const date = new Date(value);
  //           return isNaN(date.getTime()) ? null : value;
  //         }
  //       } else if (calendarType === 'with-time') {
  //         // Expect YYYY-MM-DDTHH:mm
  //         if (/^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}$/.test(value)) {
  //           const date = new Date(value);
  //           return isNaN(date.getTime()) ? null : value;
  //         }
  //       } else if (calendarType === 'time') {
  //         // Expect HH:mm
  //         if (/^\\d{2}:\\d{2}$/.test(value)) {
  //           return value;
  //         }
  //       }
  //       return null;
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  //   function updateCalendar(model) {
  //     const container = this;
  //     const input = container.querySelector('.calendar-input');
  //     const selectedDateSpan = container.querySelector('.selected-date');
  //     const currentDateSpan = container.querySelector('.current-date');
  //     const traits = model.getTraits();
  //     const calendarTypeTrait = traits.find(t => t.getName() === 'calendar-type');
  //     const valueTrait = traits.find(t => t.getName() === 'value');
  //     const selectedDayBgTrait = traits.find(t => t.getName() === 'selected-day-bg');
  //     const currentDayBgTrait = traits.find(t => t.getName() === 'current-day-bg');
  //     const calendarType = calendarTypeTrait ? calendarTypeTrait.getValue() : 'normal';
  //     let selectedValue = valueTrait ? valueTrait.getValue() : '';
  //     const selectedDayBg = selectedDayBgTrait ? selectedDayBgTrait.getValue() : '#4170FF80';
  //     const currentDayBg = currentDayBgTrait ? currentDayBgTrait.getValue() : '#2d374880';

  //     // Update input type based on calendarType
  //     input.type = calendarType === 'normal' ? 'date' :
  //                  calendarType === 'with-time' ? 'datetime-local' :
  //                  'time';

  //     // Update CSS variables for selected and current day background
  //     const styleId = 'calendar-styles-' + model.getId();
  //     const styleElement = document.getElementById(styleId) || document.createElement('style');
  //     styleElement.id = styleId;
  //     styleElement.innerHTML = \`
  //       .calendar-container[data-component-id="calendar"] .selected-date {
  //         background-color: \${selectedDayBg};
  //       }
  //       .calendar-container[data-component-id="calendar"] .current-date {
  //         background-color: \${currentDayBg};
  //       }
  //     \`;
  //     document.head.appendChild(styleElement);

  //     // Validate and set default value if invalid or empty
  //     selectedValue = validateDateTime(selectedValue, calendarType);
  //     if (!selectedValue) {
  //       const today = new Date();
  //       selectedValue = calendarType === 'time' ? '12:00' :
  //                       calendarType === 'with-time' ? today.toISOString().slice(0, 16) :
  //                       today.toISOString().slice(0, 10);
  //       if (valueTrait) {
  //         valueTrait.setValue(selectedValue);
  //       }
  //     }

  //     // Set input value
  //     input.value = calendarType === 'time' ? selectedValue :
  //                   calendarType === 'with-time' ? selectedValue :
  //                   selectedValue;

  //     // Update displayed values
  //     selectedDateSpan.textContent = selectedValue || 'None';
  //     currentDateSpan.textContent = calendarType === 'time' ? new Date().toTimeString().slice(0, 5) :
  //                                  calendarType === 'with-time' ? new Date().toISOString().slice(0, 16) :
  //                                  new Date().toISOString().slice(0, 10);

  //     // Handle input change
  //     input.onchange = function() {
  //       const newValue = input.value;
  //       if (validateDateTime(newValue, calendarType)) {
  //         if (valueTrait) {
  //           valueTrait.setValue(newValue);
  //         }
  //         selectedDateSpan.textContent = newValue;
  //         model.trigger('change');
  //       } else {
  //         editor.Modal.open({ title: 'Error', content: 'Invalid date/time format.' });
  //       }
  //     };
  //   }

  //   if (model && typeof editor !== 'undefined') {
  //     model.on('change', () => {
  //       updateCalendar.call(model.getEl(), model);
  //     });
  //     model.on('change:traits', () => {
  //       updateCalendar.call(model.getEl(), model);
  //     });
  //   }
  // `
  // },
  // {
  //   id: 'container',
  //   type: 'container',
  //   label: 'Container',
  //   category: 'Main',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'container-wrapper',
  //       'data-container-width': '100%',
  //       'data-container-height': 'auto'
  //     },
  //     components: [],
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true,
  //       bc: true,
  //       minDim: 100,
  //       maxDim: 2000,
  //       updateTarget: (el: HTMLElement, rect: any, component: Component) => {
  //         const parent = el.parentElement;
  //         if (parent && getComputedStyle(parent).display.includes('flex')) {
  //           el.style.flexBasis = `${rect.w}px`;
  //           el.style.minHeight = `${rect.h}px`;
  //         } else {
  //           el.style.width = `${rect.w}px`;
  //           el.style.minHeight = `${rect.h}px`;
  //         }
  //         el.style.minHeight = `${rect.h}px`;
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path d="M8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.07989 4 7.2V8M4 11V13M4 16V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.07989 20 7.2 20H8M11 20H13M16 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V16M20 13V11M20 8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H16M13 4H11" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
  // </svg>`,
  //   styles: `
  //   .container-wrapper {
  //     width: var(--width, auto);
  //     min-width: var(--min-width, 100px);
  //     max-width: var(--max-width, 100%);
  //     height: auto;
  //     min-height: var(--min-height, 100px);
  //     max-height: var(--max-height, auto);
  //     padding: 16px;
  //     display: flex;
  //     flex: 0 1 auto;
  //     flex-direction: column;
  //     justify-content: var(--justify, center);
  //     align-items: var(--align, center);
  //     box-sizing: border-box;
  //     border: 1px solid #3D3AB8;
  //     position: relative;
  //     overflow: auto;
  //   }
  //   .container-wrapper .gjs-resizer {
  //     background-color: red !important;
  //     border: 2px solid yellow !important;
  //     z-index: 10000 !important;
  //     width: 12px !important;
  //     height: 12px !important;
  //     cursor: move !important;
  //   }
  //   @media (max-width: 600px) {
  //     .container-wrapper {
  //       min-width: 100%;
  //       width: 100%;
  //       max-width: none;
  //     }
  //   }
  // `,
  //   script: `
  //   function updateContainer(model, editor) {
  //     if (!model || !model.getEl() || !editor) return;
  //     const wrapper = model.getEl();

  //     const display = model.getTrait('display')?.getValue() || 'flex';
  //     wrapper.style.display = display;

  //     if (display === 'flex') {
  //       wrapper.style.flexDirection = 'column';
  //       wrapper.style.justifyContent = 'center';
  //       wrapper.style.alignItems = 'center';
  //     } else if (display === 'grid') {
  //       wrapper.style.gridTemplateColumns = 'repeat(auto-fill, minmax(100px, 1fr))';
  //       wrapper.style.gridTemplateRows = 'auto';
  //       wrapper.style.gap = '16px';
  //     }
  //   }

  //   if (model && model.getEl()) {
  //     updateContainer(model, editor);
  //   }

  //   model.on('change:display change:style change:attributes', () => {
  //     updateContainer(model, editor);
  //   });
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'Dimension',
  //         name: 'Dimension',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: 'auto'
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: '800px'
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: 'auto'
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: 'auto'
  //           }
  //         ]
  //       }
  //     ]
  //   }
  // },

  // {
  //   id: 'container',
  //   type: 'container',
  //   label: 'Container',
  //   category: 'Main',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'container-wrapper',
  //       'data-container-width': '100%',
  //       'data-container-height': '100%'
  //     },
  //     components: [],
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       tl: true,
  //       tr: true,
  //       bl: true,
  //       br: true,
  //       tc: true,
  //       bc: true,
  //       cr: true,
  //       cl: true,
  //       minDim: 50,
  //       maxDim: 1500,
  //       updateTarget: (el, rect) => {
  //         const width = rect.width || rect.w;
  //         const height = rect.height || rect.h;
  //         const size = Math.max(width, height);
  //         const clampedSize = Math.max(50, Math.min(1200, size));

  //         console.log('Resizing subcolumn to:', clampedSize + 'px');

  //         // Применяем стили к DOM
  //         el.style.width = clampedSize + 'px';
  //         el.style.height = clampedSize + 'px';
  //         el.style.minWidth = clampedSize + 'px';
  //         el.style.minHeight = clampedSize + 'px';
  //         el.style.aspectRatio = '1/1';

  //         // Получаем компонент через редактор
  //         const editor = (window as any).editor;
  //         if (editor) {
  //           const component = editor.getSelected();
  //           if (component && component.getEl() === el) {
  //             // Сохраняем стили в модель GrapesJS
  //             const styles = {
  //               width: clampedSize + 'px',
  //               height: clampedSize + 'px',
  //               'min-width': clampedSize + 'px',
  //               'min-height': clampedSize + 'px',
  //               'aspect-ratio': '1/1'
  //             };

  //             component.setStyle(styles);
  //             component.trigger('change:style');

  //             // Сохраняем размер в пользовательских атрибутах
  //             component.addAttributes({
  //               'data-custom-width': clampedSize + 'px',
  //               'data-custom-height': clampedSize + 'px'
  //             });

  //             console.log('Styles saved to model:', styles);
  //           }
  //         }
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //     <path d="M8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.07989 4 7.2V8M4 11V13M4 16V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.07989 20 7.2 20H8M11 20H13M16 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V16M20 13V11M20 8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H16M13 4H11" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
  //   </svg>`,
  //   traits: [],
  //   styles: `
  //     .container-wrapper {
  //       width: var(--width, 100%);
  //       height: var(--height, 100%);
  //       min-width: var(--min-width, 50px);
  //       min-height: var(--min-height, auto););
  //       max-width: var(--max-width, 100%);
  //       max-height: var(--max-height, 100%);
  //       padding: 16px;
  //       display: flex;
  //       flex: 1 1 auto;
  //       flex-direction: column;
  //       justify-content: var(--align, flex-start);
  //       align-items: var(--align, stretch);
  //       box-sizing: border-box;
  //       border: 1px solid #3D3AB8;
  //       position: relative;
  //       overflow: auto;
  //       background-color: var(--background-color, transparent);

  //       /* Для лучшего визуального отображения ресайза */
  //       resize: both;
  //       overflow: auto;
  //     }

  //     /* Стили для ресайзеров */
  //     .container-wrapper .gjs-resizer {
  //       background-color: #4170FF !important;
  //       border: 2px solid #FFFFFF !important;
  //       z-index: 10000 !important;
  //       width: 10px !important;
  //       height: 10px !important;
  //       border-radius: 50% !important;
  //       box-shadow: 0 2px 4px rgba(0,0,0,0.3) !important;
  //     }

  //     .container-wrapper .gjs-resizer-h {
  //       cursor: col-resize !important;
  //     }

  //     .container-wrapper .gjs-resizer-v {
  //       cursor: row-resize !important;
  //     }

  //     /* Угловые ресайзеры */
  //     .container-wrapper .gjs-resizer-tl,
  //     .container-wrapper .gjs-resizer-tr,
  //     .container-wrapper .gjs-resizer-bl,
  //     .container-wrapper .gjs-resizer-br {
  //       cursor: nwse-resize !important;
  //     }

  //     @media (max-width: 600px) {
  //       .container-wrapper {
  //         width: 100% !important;
  //         min-width: 100% !important;
  //         max-width: 100% !important;
  //       }
  //     }
  //   `,
  //   script: `
  //     function updateContainer(model) {
  //       console.log('updateContainer called');
  //       const wrapper = model.getEl();
  //       if (!wrapper) {
  //         console.warn('Container wrapper not found');
  //         return;
  //       }

  //       const styles = model.getStyle() || {};

  //       // Применяем стили из styleConfig
  //       wrapper.style.setProperty('--width', styles.width || '100%');
  //       wrapper.style.setProperty('--height', styles.height || '100%');
  //       wrapper.style.setProperty('--min-width', styles['min-width'] || '50px');
  //       wrapper.style.setProperty('--min-height', styles['min-height'] || '100%');
  //       wrapper.style.setProperty('--max-width', styles['max-width'] || '100%');
  //       wrapper.style.setProperty('--max-height', styles['max-height'] || '100%');
  //       wrapper.style.setProperty('--background-color', styles['background-color'] || 'transparent');

  //       // Устанавливаем flex свойства для заполнения пространства
  //       wrapper.style.flex = '1 1 auto';
  //       wrapper.style.alignSelf = 'stretch';

  //       console.log('Container updated with styles:', {
  //         width: styles.width,
  //         height: styles.height,
  //         flex: wrapper.style.flex
  //       });
  //     }

  //     // Инициализация при загрузке
  //     model.on('loaded', () => {
  //       console.log('Container loaded');
  //       setTimeout(() => updateContainer(model), 10);
  //     });

  //     // Обновление при изменении стилей
  //     model.on('change:style', () => {
  //       console.log('Container style changed');
  //       updateContainer(model);
  //     });

  //     // Обновление при рендере
  //     model.on('render', () => {
  //       console.log('Container rendered');
  //       setTimeout(() => updateContainer(model), 10);
  //     });

  //     // Обработка ресайза
  //     model.on('resize', () => {
  //       console.log('Container resized');
  //       updateContainer(model);
  //     });
  //   `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'dimension',
  //         name: 'Dimension',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw', 'auto'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vh', 'auto'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw'],
  //             default: '350px'
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vh'],
  //             default: '50px'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vw'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             units: ['%', 'px', 'rem', 'vh'],
  //             default: '100%'
  //           }
  //         ]
  //       }
  //     ]
  //   }
  // },

  {
    id: 'container',
    type: 'container',
    label: 'Container',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'container-wrapper',
        'data-container-width': '100%',
        'data-container-height': '100%'
      },
      components: [],
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        tl: true,
        tr: true,
        bl: true,
        br: true,
        tc: true,
        bc: true,
        cr: true,
        cl: true,
        minDim: 50,
        maxDim: 1500,
        updateTarget: (el, rect) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;

          console.log('Resizing container to:', width + 'px', height + 'px');

          // Применяем стили к DOM
          el.style.width = width + 'px';
          el.style.height = height + 'px';
          el.style.minWidth = '50px';
          el.style.minHeight = '50px';
          el.style.flex = '0 0 auto'; // Отключаем flex растяжение при ресайзе

          // Получаем компонент через редактор
          const editor = (window as any).editor;
          if (editor) {
            const component = editor.getSelected();
            if (component && component.getEl() === el) {
              // Сохраняем стили в модель GrapesJS
              const styles = {
                width: width + 'px',
                height: height + 'px',
                'min-width': '50px',
                'min-height': '50px',
                flex: '0 0 auto'
              };

              component.setStyle(styles);
              component.trigger('change:style');

              // Сохраняем размер в пользовательских атрибутах
              component.addAttributes({
                'data-custom-width': width + 'px',
                'data-custom-height': height + 'px'
              });

              console.log('Container styles saved to model:', styles);
            }
          }
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.07989 4 7.2V8M4 11V13M4 16V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.07989 20 7.2 20H8M11 20H13M16 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V16M20 13V11M20 8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H16M13 4H11" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    traits: [],
    styles: `
      .container-wrapper {
        width: var(--width, 100%);
        height: var(--height, 100%);
        min-width: var(--min-width, 50px);
        min-height: var(--min-height, 50px);
        max-width: var(--max-width, 100%);
        max-height: var(--max-height, 100%);
        padding: 16px;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        justify-content: var(--align, flex-start);
        align-items: var(--align, stretch);
        box-sizing: border-box;
        border: 1px solid #3D3AB8;
        position: relative;
        overflow: auto;
        background-color: var(--background-color, transparent);
        
        /* Для автоматического заполнения пространства */
        align-self: stretch;
        flex-grow: 1;
        flex-shrink: 1;
        flex-basis: auto;
      }
      
      /* Стили для ресайзеров */
      .container-wrapper .gjs-resizer {
        background-color: #4170FF !important;
        border: 2px solid #FFFFFF !important;
        z-index: 10000 !important;
        width: 10px !important;
        height: 10px !important;
        border-radius: 50% !important;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3) !important;
      }
      
      .container-wrapper .gjs-resizer-h {
        cursor: col-resize !important;
      }
      
      .container-wrapper .gjs-resizer-v {
        cursor: row-resize !important;
      }
      
      /* Угловые ресайзеры */
      .container-wrapper .gjs-resizer-tl,
      .container-wrapper .gjs-resizer-tr,
      .container-wrapper .gjs-resizer-bl,
      .container-wrapper .gjs-resizer-br {
        cursor: nwse-resize !important;
      }
      
      /* Стиль для контейнера при ресайзе */
      .container-wrapper.resizing {
        flex: 0 0 auto !important;
      }
      
      @media (max-width: 600px) {
        .container-wrapper {
          width: 100% !important;
          min-width: 100% !important;
          max-width: 100% !important;
        }
      }
    `,
    script: `
      function initializeContainer(model) {
        console.log('initializeContainer called');
        const wrapper = model.getEl();
        if (!wrapper) {
          console.warn('Container wrapper not found');
          return;
        }

        // Устанавливаем начальные стили для заполнения пространства
        const initialStyles = {
          'width': '100%',
          'height': '100%',
          'min-width': '50px',
          'min-height': '50px',
          'max-width': '100%',
          'max-height': '100%',
          'flex': '1 1 auto',
          'align-self': 'stretch'
        };

        // Применяем стили к модели
        model.setStyle(initialStyles);
        
        // Применяем стили к DOM
        Object.keys(initialStyles).forEach(property => {
          const value = initialStyles[property];
          if (property === 'flex') {
            wrapper.style.flex = value;
          } else {
            wrapper.style[property] = value;
          }
        });

        console.log('Container initialized with full space styles');
      }

      function updateContainer(model) {
        console.log('updateContainer called');
        const wrapper = model.getEl();
        if (!wrapper) {
          console.warn('Container wrapper not found');
          return;
        }

        const styles = model.getStyle() || {};
        
        // Применяем стили из styleConfig с приоритетом на flex свойства
        wrapper.style.setProperty('--width', styles.width || '100%');
        wrapper.style.setProperty('--height', styles.height || '100%');
        wrapper.style.setProperty('--min-width', styles['min-width'] || '50px');
        wrapper.style.setProperty('--min-height', styles['min-height'] || '50px');
        wrapper.style.setProperty('--max-width', styles['max-width'] || '100%');
        wrapper.style.setProperty('--max-height', styles['max-height'] || '100%');
        wrapper.style.setProperty('--background-color', styles['background-color'] || 'transparent');

        // Устанавливаем flex свойства для заполнения пространства (если не в режиме ресайза)
        if (!wrapper.classList.contains('resizing')) {
          wrapper.style.flex = styles.flex || '1 1 auto';
          wrapper.style.alignSelf = styles.alignSelf || 'stretch';
        }
        
        console.log('Container updated with styles:', {
          width: styles.width,
          height: styles.height,
          flex: wrapper.style.flex
        });
      }

      // Инициализация при загрузке
      model.on('loaded', () => {
        console.log('Container loaded');
        setTimeout(() => {
          initializeContainer(model);
          updateContainer(model);
        }, 10);
      });

      // Обновление при изменении стилей
      model.on('change:style', () => {
        console.log('Container style changed');
        updateContainer(model);
      });

      // Обновление при рендере
      model.on('render', () => {
        console.log('Container rendered');
        setTimeout(() => updateContainer(model), 10);
      });

      // Обработка начала ресайза
      model.on('resize:start', () => {
        const wrapper = model.getEl();
        if (wrapper) {
          wrapper.classList.add('resizing');
          wrapper.style.flex = '0 0 auto';
        }
      });

      // Обработка окончания ресайза
      model.on('resize:end', () => {
        const wrapper = model.getEl();
        if (wrapper) {
          wrapper.classList.remove('resizing');
          // После ресайза возвращаем flex свойства, если не установлены фиксированные размеры
          const styles = model.getStyle() || {};
          if (!styles.width || styles.width === '100%') {
            wrapper.style.flex = '1 1 auto';
          }
        }
      });

      // Обработка ресайза
      model.on('resize', () => {
        console.log('Container resized');
        updateContainer(model);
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
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vh', 'auto'],
              default: '100%'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw'],
              default: '50px'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vh'],
              default: '50px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw'],
              default: '100%'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vh'],
              default: '100%'
            }
          ]
        }
      ]
    }
  },

  //   {
  //     id: 'section',
  //     type: 'section',
  //     label: 'Section',
  //     category: 'Templates',
  //     content: {
  //       tagName: 'div',
  //       attributes: { class: 'section-wrapper' },
  //       components: [
  //         {
  //           tagName: 'section',
  //           attributes: { class: 'section-inner', 'data-section-id': 'section1' },
  //           components: [
  //             {
  //               tagName: 'div',
  //               attributes: {
  //                 class: 'section-header',
  //                 'data-section-id': 'section1'
  //               },
  //               content: `
  //               <span class="section-title">Section 1</span>
  //               <span class="section-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  //             `,
  //               droppable: false,
  //               selectable: true,
  //               draggable: false
  //             },
  //             {
  //               tagName: 'div',
  //               attributes: {
  //                 class: 'section-content',
  //                 'data-section-id': 'section1'
  //               },
  //               draggable: false,
  //               droppable: true,
  //               selectable: true,
  //               resizable: {
  //                 tl: false,
  //                 tr: false,
  //                 cl: false,
  //                 cr: false,
  //                 bl: false,
  //                 br: false,
  //                 tc: false,
  //                 bc: true,
  //                 minDim: 50,
  //                 maxDim: 800,
  //                 updateTarget: (el, rect) => {
  //                   const width = rect.width || rect.w;
  //                   const height = rect.height || rect.h;

  //                   console.log(
  //                     'Resizing container to:',
  //                     width + 'px',
  //                     height + 'px'
  //                   );

  //                   // Применяем стили к DOM
  //                   el.style.width = width + 'px';
  //                   el.style.height = height + 'px';
  //                   el.style.minWidth = '50px';
  //                   el.style.minHeight = '50px';
  //                   el.style.flex = '0 0 auto'; // Отключаем flex растяжение при ресайзе

  //                   // Получаем компонент через редактор
  //                   const editor = (window as any).editor;
  //                   if (editor) {
  //                     const component = editor.getSelected();
  //                     if (component && component.getEl() === el) {
  //                       // Сохраняем стили в модель GrapesJS
  //                       const styles = {
  //                         width: width + 'px',
  //                         height: height + 'px',
  //                         'min-width': '50px',
  //                         'min-height': '50px',
  //                         flex: '0 0 auto'
  //                       };

  //                       component.setStyle(styles);
  //                       component.trigger('change:style');

  //                       // Сохраняем размер в пользовательских атрибутах
  //                       component.addAttributes({
  //                         'data-custom-width': width + 'px',
  //                         'data-custom-height': height + 'px'
  //                       });

  //                       console.log('Container styles saved to model:', styles);
  //                     }
  //                   }
  //                 }
  //               }
  //             }
  //           ]
  //         }
  //       ],
  //       droppable: false,
  //       editable: true,
  //       selectable: true,
  //       draggable: false
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M21.9699 13.4769H18.2776C17.6776 13.4769 17.1699 12.9692 17.1699 12.3692V11.6308C17.1699 11.0308 17.6776 10.5231 18.2776 10.5231H21.9699C22.5699 10.5231 23.0776 11.0308 23.0776 11.6308V12.3692C23.0776 12.9692 22.5699 13.4769 21.9699 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8469 13.4769H10.1546C9.55457 13.4769 9.04688 12.9692 9.04688 12.3692V11.6308C9.04688 11.0308 9.55457 10.5231 10.1546 10.5231H13.8469C14.4469 10.5231 14.9546 11.0308 14.9546 11.6308V12.3692C14.9546 12.9692 14.4469 13.4769 13.8469 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M5.72383 13.4769H2.03152C1.38537 13.4769 0.923828 12.9692 0.923828 12.3692V11.6308C0.923828 11.0308 1.43152 10.5231 2.03152 10.5231H5.72383C6.32383 10.5231 6.83152 11.0308 6.83152 11.6308V12.3692C6.83152 12.9692 6.32383 13.4769 5.72383 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 15.6923H3.87731C3.04654 15.6923 2.40039 16.3384 2.40039 17.1692V20.8615C2.40039 21.6923 3.04654 22.3384 3.87731 22.3384H20.1235C20.9542 22.3384 21.6004 21.6923 21.6004 20.8615V17.1692C21.6004 16.3384 20.9081 15.6923 20.1235 15.6923ZM19.385 19.7538C19.385 19.9384 19.2004 20.123 19.0158 20.123H4.98501C4.80039 20.123 4.61578 19.9384 4.61578 19.7538V18.2769C4.61578 18.0923 4.80039 17.9076 4.98501 17.9076H19.0158C19.2004 17.9076 19.385 18.0923 19.385 18.2769V19.7538Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 1.6615H3.87731C3.04654 1.6615 2.40039 2.30765 2.40039 3.13842V6.83073C2.40039 7.6615 3.04654 8.30765 3.87731 8.30765H20.1235C20.9542 8.30765 21.6004 7.6615 21.6004 6.83073V3.13842C21.6004 2.30765 20.9081 1.6615 20.1235 1.6615ZM19.385 5.72304C19.385 5.90765 19.2004 6.09227 19.0158 6.09227H4.98501C4.80039 6.09227 4.61578 5.90765 4.61578 5.72304V4.24611C4.61578 4.0615 4.80039 3.87688 4.98501 3.87688H19.0158C19.2004 3.87688 19.385 4.0615 19.385 4.24611V5.72304Z" fill="white"/>
  //   </svg>`,
  //     traits: [
  //       {
  //         id: 'sections',
  //         name: 'sections',
  //         type: 'list',
  //         label: 'Sections',
  //         changeProp: true,
  //         value: JSON.stringify([
  //           {
  //             id: 'section1',
  //             title: 'Option 1',
  //             value: 'option1',
  //             label: 'Option 1',
  //             collapsed: false,
  //             height: '100px'
  //           },
  //           {
  //             id: 'section2',
  //             title: 'Option 2',
  //             value: 'option2',
  //             label: 'Option 2',
  //             collapsed: false,
  //             height: '100px'
  //           }
  //         ]),
  //         options: {
  //           item: [
  //             {
  //               id: 'title',
  //               name: 'title',
  //               label: 'Section Title',
  //               type: 'text',
  //               changeProp: true
  //             },
  //             {
  //               id: 'collapsed',
  //               name: 'collapsed',
  //               label: 'Collapsed',
  //               type: 'checkbox',
  //               changeProp: true,
  //               value: false
  //             }
  //           ]
  //         }
  //       }
  //     ],
  //     styles: `
  //         @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
  //     .section-wrapper {
  //       display: flex;
  //       flex-direction: column;
  //       gap: 8px;
  //       padding: 16px;
  //       background-color: transparent !important;
  //       overflow-y: auto;
  //       width: 100%;
  //       box-sizing: border-box;
  //       position: relative; /* Для ресайзинга .section-wrapper, если нужно */
  //       font-family: Montserrat;
  //     }

  //     .section-inner {
  //       display: flex;
  //       flex-direction: column;
  //     }

  //     .section-header {
  //       display: flex;
  //       align-items: center;
  //       justify-content: space-between;
  //       padding: 8px;
  //     }

  //     .section-title {
  //       font-size: 20px;
  //       font-weight: bold;
  //       color: #FFFFFF;
  //     }

  //     .section-toggle {
  //       cursor: pointer;
  //     }

  //     .section-content {
  //       display: flex;
  //       flex-direction: column;
  //       padding: 16px;
  //       background-color: var(--bg-color, #3D3AB899);
  //       border-radius: 6px;
  //       min-height: 100px; /* Минимальная высота для пустого контента */
  //       position: relative; /* Необходимо для ресайзинга */
  //       width: 100%; /* По умолчанию полная ширина */
  //       box-sizing: border-box;
  //       overflow: visible; /* Убедитесь, что маркеры не обрезаются */
  //       height:auto;
  //     }

  //     .section-content.collapsed {
  //       display: none !important;
  //     }

  //     /* Tablet (≤ 992px) */
  //     @media (max-width: 992px) {
  //       .section-wrapper {
  //         padding: 12px;
  //         gap: 6px;
  //       }
  //       .section-header {
  //         padding: 6px;
  //       }
  //       .section-title {
  //         font-size: 18px;
  //       }
  //       .section-content {
  //         padding: 12px;
  //       }
  //     }

  //     /* Mobile (≤ 768px) */
  //     @media (max-width: 768px) {
  //       .section-wrapper {
  //         padding: 8px;
  //         gap: 4px;
  //         border-radius: 6px;
  //         border: 1px solid #3D3AB8;
  //       }
  //       .section-header {
  //         padding: 4px;
  //       }
  //       .section-title {
  //         font-size: 16px;
  //       }
  //       .section-content {
  //         padding: 8px;
  //       }
  //       .section-toggle svg {
  //         width: 12px;
  //         height: 12px;
  //       }
  //     }

  //     /* Стилизация маркеров ресайзинга */
  //     .gjs-resizer {
  //       background-color: #3D3AB8;
  //       border: 2px solid #FFFFFF;
  //       z-index: 1000;
  //     }`,
  //     script: `function updateSection(model) {
  //   if (typeof window === 'undefined') {
  //     console.warn('updateSection: Skipping execution on server-side');
  //     return;
  //   }

  //   console.log('updateSection called:', model?.changed);
  //   const wrapper = model?.getEl?.();
  //   if (!wrapper || !(wrapper instanceof HTMLElement)) {
  //     console.error('No wrapper element or not an HTMLElement:', wrapper);
  //     return;
  //   }
  //   console.log('Wrapper element:', wrapper);

  //   // Получаем данные секций из атрибута data-sections
  //   let sections = [];
  //   try {
  //     const sectionsAttr = model.getAttributes?.()['data-sections'] || '[]';
  //     sections = JSON.parse(sectionsAttr);
  //   } catch (e) {
  //     console.error('Invalid JSON in data-sections attribute:', e);
  //     return;
  //   }

  //   // Если data-sections пуст, синхронизируем с начальной структурой
  //   if (sections.length === 0) {
  //     sections = [
  //       { id: 'section1', title: 'Section 1', value: 'section1', label: 'Section 1', collapsed: false, height: '100px' }
  //     ];
  //     model.set?.('attributes', {
  //       ...model.getAttributes?.(),
  //       'data-sections': JSON.stringify(sections)
  //     });
  //     console.log('Initialized data-sections:', sections);
  //   }

  //   // Нормализуем данные секций
  //   sections = sections.map((section, index) => ({
  //     ...section,
  //     id: section.id || \`section\${index + 1}\`,
  //     title: section.label || section.title || \`Section \${index + 1}\`,
  //     value: section.value || \`section\${index + 1}\`,
  //     label: section.label || section.title || \`Section \${index + 1}\`,
  //     collapsed: section.collapsed !== undefined ? section.collapsed : false,
  //     height: section.height || '100px' // Устанавливаем высоту по умолчанию
  //   }));
  //   console.log('Sections from data-sections:', sections);

  //   // Сохраняем существующий контент .section-content
  //   const contentMap = new Map();
  //   wrapper.querySelectorAll('.section-content').forEach(contentEl => {
  //     const sectionId = contentEl.getAttribute('data-section-id');
  //     if (sectionId) {
  //       contentMap.set(sectionId, Array.from(contentEl.childNodes));
  //       console.log(\`Saved content for section \${sectionId}\`, contentMap.get(sectionId));
  //     }
  //   });

  //   // Обновляем DOM
  //   const currentSections = Array.from(wrapper.querySelectorAll('.section-inner'));
  //   if (currentSections.length !== sections.length || sections.some((s, i) => s.id !== currentSections[i]?.getAttribute('data-section-id'))) {
  //     console.log('Rebuilding DOM due to missing or mismatched sections');
  //     wrapper.innerHTML = '';
  //     sections.forEach(section => {
  //       console.log(\`Creating section \${section.id}\`);
  //       const sectionEl = document.createElement('section');
  //       sectionEl.className = 'section-inner';
  //       sectionEl.setAttribute('data-section-id', section.id);
  //       sectionEl.setAttribute('draggable', 'false');
  //       sectionEl.setAttribute('data-gjs-draggable', 'false');
  //       sectionEl.innerHTML = \`
  //         <div class="section-header" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false">
  //           <span class="section-title">\${section.title}</span>
  //           <span class="section-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  //         </div>
  //         <div class="section-content \${section.collapsed ? 'collapsed' : ''}" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false" data-gjs-droppable="true" data-gjs-resizable="true" style="height: \${section.height};">
  //         </div>
  //       \`;
  //       wrapper.appendChild(sectionEl);

  //       // Восстанавливаем сохранённый контент
  //       const contentEl = sectionEl.querySelector('.section-content');
  //       if (contentEl && contentMap.has(section.id)) {
  //         const savedContent = contentMap.get(section.id);
  //         console.log(\`Restoring content for section \${section.id}\`, savedContent);
  //         savedContent.forEach(node => contentEl.appendChild(node));
  //       }

  //       // Применяем настройки resizable к .section-content
  //       if (contentEl && model?.editor) {
  //         model.editor.getWrapper().find(contentEl).forEach(comp => {
  //           comp.set({
  //             resizable: {
  //               tl: false,
  //               tr: false,
  //               cl: false,
  //               cr: false,
  //               bl: false,
  //               br: false,
  //               tc: false,
  //               bc: true,
  //               minDim: 50,
  //               maxDim: 800,
  //               updateTarget: (el, rect, component) => {
  //                 console.log('Resizing triggered for element:', el);
  //                 console.log('New dimensions:', rect);
  //                 el.style.height = \`\${rect.h}px\`;
  //                 console.log(\`Section-content resized to height: \${rect.h}px\`);

  //                 // Получаем родительский компонент (section-wrapper)
  //                 const parentModel = component?.closest?.(c => c.get('type') === 'section');
  //                 if (!parentModel || !parentModel.getAttributes) {
  //                   console.error('Parent model not found or getAttributes not available:', parentModel);
  //                   return;
  //                 }

  //                 // Обновляем высоту в data-sections
  //                 const sectionId = el.getAttribute('data-section-id');
  //                 let sectionsAttr = parentModel.getAttributes()['data-sections'] || '[]';
  //                 let sections = JSON.parse(sectionsAttr);
  //                 sections = sections.map(section =>
  //                   section.id === sectionId ? { ...section, height: \`\${rect.h}px\` } : section
  //                 );
  //                 parentModel.set('attributes', {
  //                   ...parentModel.getAttributes(),
  //                   'data-sections': JSON.stringify(sections)
  //                 });
  //                 console.log('Updated data-sections with new height:', sections);
  //               }
  //             }
  //           });
  //         });
  //       }
  //     });
  //   }

  //   // Обновляем состояние секций и добавляем обработчики
  //   wrapper.querySelectorAll('.section-inner').forEach(sectionEl => {
  //     const sectionId = sectionEl.getAttribute('data-section-id');
  //     const sectionData = sections.find(s => s.id === sectionId);
  //     if (sectionData) {
  //       const titleEl = sectionEl.querySelector('.section-title');
  //       const content = sectionEl.querySelector('.section-content');
  //       const toggle = sectionEl.querySelector('.section-toggle');

  //       if (titleEl && titleEl.textContent !== sectionData.title) {
  //         console.log(\`Updating title for section \${sectionId}: \${sectionData.title}\`);
  //         titleEl.textContent = sectionData.title;
  //       }

  //       if (content && toggle) {
  //         content.classList.toggle('collapsed', sectionData.collapsed);
  //         toggle.classList.toggle('collapsed', sectionData.collapsed);
  //         console.log(\`Section \${sectionId} collapsed state: \${sectionData.collapsed}\`);

  //         // Устанавливаем высоту из данных секции
  //         content.style.height = sectionData.height;

  //         // Запрещаем перетаскивание для дочерних компонентов
  //         content.querySelectorAll('[data-gjs-type]').forEach(child => {
  //           child.setAttribute('draggable', 'false');
  //           child.setAttribute('data-gjs-draggable', 'false');
  //           console.log(\`Set draggable=false for child component in section \${sectionId}\`, child);
  //         });

  //         // Удаляем старый обработчик
  //         if (toggle._clickHandler) {
  //           toggle.removeEventListener('click', toggle._clickHandler);
  //         }

  //         // Добавляем новый обработчик
  //         toggle._clickHandler = () => {
  //           console.log(\`Toggle clicked for section \${sectionId}\`);
  //           const newSections = sections.map(s =>
  //             s.id === sectionId ? { ...s, collapsed: !s.collapsed } : s
  //           );
  //           try {
  //             // Обновляем атрибут data-sections
  //             const currentAttributes = model.getAttributes?.();
  //             model.set?.('attributes', { ...currentAttributes, 'data-sections': JSON.stringify(newSections) });
  //             console.log('data-sections attribute updated:', newSections);
  //             console.log('New data-sections value:', model.getAttributes?.()['data-sections']);
  //             // Вызываем событие для обновления DOM
  //             model.trigger?.('change:attributes');
  //           } catch (e) {
  //             console.error('Error updating data-sections attribute:', e);
  //           }
  //         };
  //         toggle.addEventListener('click', toggle._clickHandler);
  //       } else {
  //         console.warn(\`Section \${sectionId} missing content or toggle element\`);
  //       }
  //     } else {
  //       console.log(\`Removing section \${sectionId} from DOM as it is not in trait\`);
  //       sectionEl.remove();
  //     }
  //   });
  // }

  // // Инициализация
  // if (typeof window !== 'undefined' && model && model.getEl?.()) {
  //   model.on?.('load', () => {
  //     console.log('Model loaded, initializing section');
  //     updateSection(model);
  //   });

  //   model.on?.('change:attributes', () => {
  //     console.log('Attributes changed, updating section');
  //     updateSection(model);
  //   });

  //   model.on?.('component:update component:add component:remove', () => {
  //     console.log('Component updated, added or removed, updating section');
  //     updateSection(model);
  //   });
  // } else {
  //   console.error('Model or element not available during initialization');
  // }`,
  //     styleConfig: {
  //       sectors: [
  //         {
  //           id: 'section-styles',
  //           name: 'Section Styles',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'width',
  //               name: 'Width',
  //               property: 'width',
  //               type: 'number',
  //               units: ['px', 'rem', 'vw', 'auto'],
  //               default: '100vw'
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min Width',
  //               property: 'min-width',
  //               type: 'number',
  //               units: ['px', 'rem', 'vw', 'auto'],
  //               default: '100vw'
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               units: ['px', 'rem', 'vh', 'auto'],
  //               default: '50vh'
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min Height',
  //               property: 'min-height',
  //               type: 'number',
  //               units: ['px', 'rem', 'vh', 'auto'],
  //               default: '50vh'
  //             },
  //             {
  //               id: 'padding',
  //               name: 'Padding',
  //               property: 'padding',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 16
  //             },
  //             {
  //               id: 'background-color',
  //               name: 'Background Color',
  //               property: 'background-color',
  //               type: 'color',
  //               default: '#3D3AB899',
  //               selector: '.section-content'
  //             },
  //             {
  //               id: 'border-color',
  //               name: 'Border Color',
  //               property: 'border-color',
  //               type: 'color',
  //               default: '#3D3AB8',
  //               selector: '.section-wrapper'
  //             },
  //             {
  //               id: 'border-width',
  //               name: 'Border Width',
  //               property: 'border-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 1,
  //               selector: '.section-wrapper'
  //             },
  //             {
  //               id: 'border-radius',
  //               name: 'Border Radius',
  //               property: 'border-radius',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 6,
  //               selector: '.section-wrapper'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
  //   {
  //     id: 'section',
  //     type: 'section',
  //     label: 'Section',
  //     category: 'Templates',
  //     content: {
  //       tagName: 'div',
  //       attributes: { class: 'section-wrapper' },
  //       components: [
  //         {
  //           tagName: 'section',
  //           attributes: { class: 'section-inner', 'data-section-id': 'section1' },
  //           components: [
  //             {
  //               tagName: 'div',
  //               attributes: {
  //                 class: 'section-header',
  //                 'data-section-id': 'section1'
  //               },
  //               content: `
  //               <span class="section-title">Section 1</span>
  //               <span class="section-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  //             `,
  //               droppable: false,
  //               selectable: true,
  //               draggable: false
  //             },
  //             {
  //               tagName: 'div',
  //               attributes: {
  //                 class: 'section-content',
  //                 'data-section-id': 'section1'
  //               },
  //               draggable: false,
  //               droppable: true,
  //               selectable: true,
  //               resizable: {
  //                 tl: true,
  //                 tr: true,
  //                 cl: true,
  //                 cr: true,
  //                 bl: true,
  //                 br: true,
  //                 tc: true,
  //                 bc: true,
  //                 minDim: 50,
  //                 maxDim: 800,
  //                 updateTarget: (el, rect) => {
  //                   const height = rect.height || rect.h;

  //                   console.log(
  //                     'Resizing section content to height:',
  //                     height + 'px'
  //                   );

  //                   el.style.height = height + 'px';
  //                   el.style.minHeight = '50px';

  //                   // Получаем компонент через редактор
  //                   const editor = (window as any).editor;
  //                   if (editor) {
  //                     const component = editor.getSelected();
  //                     if (component && component.getEl() === el) {
  //                       // Сохраняем высоту в стилях
  //                       const styles = {
  //                         height: height + 'px',
  //                         'min-height': '50px'
  //                       };

  //                       component.setStyle(styles);
  //                       component.trigger('change:style');

  //                       // Обновляем высоту в data-sections
  //                       const sectionId = el.getAttribute('data-section-id');
  //                       const parentModel = component.parent().parent();
  //                       if (parentModel) {
  //                         let sectionsAttr =
  //                           parentModel.getAttributes()['data-sections'] || '[]';
  //                         let sections = JSON.parse(sectionsAttr);
  //                         sections = sections.map((section) =>
  //                           section.id === sectionId
  //                             ? { ...section, height: height + 'px' }
  //                             : section
  //                         );
  //                         parentModel.set('attributes', {
  //                           ...parentModel.getAttributes(),
  //                           'data-sections': JSON.stringify(sections)
  //                         });
  //                         console.log(
  //                           'Updated data-sections with new height:',
  //                           sections
  //                         );
  //                       }
  //                     }
  //                   }
  //                 }
  //               }
  //             }
  //           ]
  //         }
  //       ],
  //       droppable: false,
  //       editable: true,
  //       selectable: true,
  //       draggable: false
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M21.9699 13.4769H18.2776C17.6776 13.4769 17.1699 12.9692 17.1699 12.3692V11.6308C17.1699 11.0308 17.6776 10.5231 18.2776 10.5231H21.9699C22.5699 10.5231 23.0776 11.0308 23.0776 11.6308V12.3692C23.0776 12.9692 22.5699 13.4769 21.9699 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8469 13.4769H10.1546C9.55457 13.4769 9.04688 12.9692 9.04688 12.3692V11.6308C9.04688 11.0308 9.55457 10.5231 10.1546 10.5231H13.8469C14.4469 10.5231 14.9546 11.0308 14.9546 11.6308V12.3692C14.9546 12.9692 14.4469 13.4769 13.8469 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M5.72383 13.4769H2.03152C1.38537 13.4769 0.923828 12.9692 0.923828 12.3692V11.6308C0.923828 11.0308 1.43152 10.5231 2.03152 10.5231H5.72383C6.32383 10.5231 6.83152 11.0308 6.83152 11.6308V12.3692C6.83152 12.9692 6.32383 13.4769 5.72383 13.4769Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 15.6923H3.87731C3.04654 15.6923 2.40039 16.3384 2.40039 17.1692V20.8615C2.40039 21.6923 3.04654 22.3384 3.87731 22.3384H20.1235C20.9542 22.3384 21.6004 21.6923 21.6004 20.8615V17.1692C21.6004 16.3384 20.9081 15.6923 20.1235 15.6923ZM19.385 19.7538C19.385 19.9384 19.2004 20.123 19.0158 20.123H4.98501C4.80039 20.123 4.61578 19.9384 4.61578 19.7538V18.2769C4.61578 18.0923 4.80039 17.9076 4.98501 17.9076H19.0158C19.2004 17.9076 19.385 18.0923 19.385 18.2769V19.7538Z" fill="white"/>
  //     <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 1.6615H3.87731C3.04654 1.6615 2.40039 2.30765 2.40039 3.13842V6.83073C2.40039 7.6615 3.04654 8.30765 3.87731 8.30765H20.1235C20.9542 8.30765 21.6004 7.6615 21.6004 6.83073V3.13842C21.6004 2.30765 20.9081 1.6615 20.1235 1.6615ZM19.385 5.72304C19.385 5.90765 19.2004 6.09227 19.0158 6.09227H4.98501C4.80039 6.09227 4.61578 5.90765 4.61578 5.72304V4.24611C4.61578 4.0615 4.80039 3.87688 4.98501 3.87688H19.0158C19.2004 3.87688 19.385 4.0615 19.385 4.24611V5.72304Z" fill="white"/>
  //   </svg>`,
  //     traits: [
  //       {
  //         id: 'sections',
  //         name: 'sections',
  //         type: 'list',
  //         label: 'Sections',
  //         changeProp: true,
  //         value: JSON.stringify([
  //           {
  //             id: 'section1',
  //             title: 'Section 1',
  //             value: 'section1',
  //             label: 'Section 1',
  //             collapsed: false,
  //             height: '200px'
  //           }
  //         ]),
  //         options: {
  //           item: [
  //             {
  //               id: 'title',
  //               name: 'title',
  //               label: 'Section Title',
  //               type: 'text',
  //               changeProp: true
  //             },
  //             {
  //               id: 'height',
  //               name: 'height',
  //               label: 'Height',
  //               type: 'text',
  //               changeProp: true,
  //               value: '200px'
  //             },
  //             {
  //               id: 'collapsed',
  //               name: 'collapsed',
  //               label: 'Collapsed',
  //               type: 'checkbox',
  //               changeProp: true,
  //               value: false
  //             }
  //           ],
  //           // Кнопки для добавления/удаления секций
  //           buttons: [
  //             {
  //               id: 'add',
  //               label: '+ Add Section',
  //               className: 'gjs-btn-primary',
  //               command: 'trait:add:section'
  //             },
  //             {
  //               id: 'delete',
  //               label: 'Delete',
  //               className: 'gjs-btn-danger',
  //               command: 'trait:delete:section'
  //             }
  //           ]
  //         }
  //       }
  //     ],
  //     styles: `
  //         @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
  //     .section-wrapper {
  //       display: flex;
  //       flex-direction: column;
  //       gap: 8px;
  //       padding: 16px;
  //       background-color: transparent !important;
  //       overflow-y: auto;
  //       width: 100%;
  //       box-sizing: border-box;
  //       position: relative;
  //       font-family: Montserrat;
  //     }

  //     .section-inner {
  //       display: flex;
  //       flex-direction: column;
  //       border: 1px solid #3D3AB8;
  //       border-radius: 6px;
  //       overflow: hidden;
  //     }

  //     .section-header {
  //       display: flex;
  //       align-items: center;
  //       justify-content: space-between;
  //       padding: 12px 16px;
  //       background-color: #3D3AB8;
  //       cursor: pointer;
  //       user-select: none;
  //     }

  //     .section-title {
  //       font-size: 16px;
  //       font-weight: 500;
  //       color: #FFFFFF;
  //     }

  //     .section-toggle {
  //       cursor: pointer;
  //       transition: transform 0.3s ease;
  //     }

  //     .section-toggle.collapsed {
  //       transform: rotate(-90deg);
  //     }

  //     .section-content {
  //       display: flex;
  //       flex-direction: column;
  //       padding: 16px;
  //       background-color: var(--bg-color, #3D3AB899);
  //       min-height: 50px;
  //       position: relative;
  //       width: 100%;
  //       box-sizing: border-box;
  //       overflow: visible;
  //       transition: height 0.3s ease;
  //     }

  //     .section-content.collapsed {
  //       display: none !important;
  //     }

  //     /* Стили для ресайзеров */
  //     .section-content .gjs-resizer {
  //       background-color: #4170FF !important;
  //       border: 2px solid #FFFFFF !important;
  //       z-index: 1000 !important;
  //       width: 12px !important;
  //       height: 12px !important;
  //       border-radius: 50% !important;
  //       box-shadow: 0 2px 4px rgba(0,0,0,0.3) !important;
  //     }

  //     .section-content .gjs-resizer-bc {
  //       bottom: -6px !important;
  //       left: 50% !important;
  //       transform: translateX(-50%) !important;
  //       cursor: ns-resize !important;
  //     }

  //     /* Tablet (≤ 992px) */
  //     @media (max-width: 992px) {
  //       .section-wrapper {
  //         padding: 12px;
  //         gap: 6px;
  //       }
  //       .section-header {
  //         padding: 10px 14px;
  //       }
  //       .section-title {
  //         font-size: 15px;
  //       }
  //       .section-content {
  //         padding: 14px;
  //       }
  //     }

  //     /* Mobile (≤ 768px) */
  //     @media (max-width: 768px) {
  //       .section-wrapper {
  //         padding: 8px;
  //         gap: 4px;
  //       }
  //       .section-header {
  //         padding: 8px 12px;
  //       }
  //       .section-title {
  //         font-size: 14px;
  //       }
  //       .section-content {
  //         padding: 12px;
  //       }
  //       .section-toggle svg {
  //         width: 14px;
  //         height: 14px;
  //       }
  //     }`,
  //     script: `
  // function updateSection(model) {
  //   if (typeof window === 'undefined') {
  //     console.warn('updateSection: Skipping execution on server-side');
  //     return;
  //   }

  //   console.log('updateSection called');
  //   const wrapper = model?.getEl?.();
  //   if (!wrapper || !(wrapper instanceof HTMLElement)) {
  //     console.error('No wrapper element or not an HTMLElement:', wrapper);
  //     return;
  //   }

  //   // Получаем данные секций из trait
  //   let sections = [];
  //   try {
  //     const sectionsValue = model.get?.('sections') || '[]';
  //     sections = JSON.parse(sectionsValue);
  //     console.log('Sections from trait:', sections);
  //   } catch (e) {
  //     console.error('Invalid JSON in sections trait:', e);
  //     sections = [];
  //   }

  //   // Сохраняем существующий контент .section-content
  //   const contentMap = new Map();
  //   wrapper.querySelectorAll('.section-content').forEach(contentEl => {
  //     const sectionId = contentEl.getAttribute('data-section-id');
  //     if (sectionId) {
  //       contentMap.set(sectionId, Array.from(contentEl.childNodes));
  //       console.log(\`Saved content for section \${sectionId}\`, contentMap.get(sectionId).length);
  //     }
  //   });

  //   // Очищаем wrapper и перестраиваем секции
  //   wrapper.innerHTML = '';

  //   sections.forEach((section, index) => {
  //     console.log(\`Creating section \${section.id}\`);
  //     const sectionEl = document.createElement('section');
  //     sectionEl.className = 'section-inner';
  //     sectionEl.setAttribute('data-section-id', section.id);
  //     sectionEl.setAttribute('draggable', 'false');
  //     sectionEl.setAttribute('data-gjs-draggable', 'false');

  //     sectionEl.innerHTML = \`
  //       <div class="section-header" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false">
  //         <span class="section-title">\${section.title || \`Section \${index + 1}\`}</span>
  //         <span class="section-toggle \${section.collapsed ? 'collapsed' : ''}">
  //           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //             <path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  //           </svg>
  //         </span>
  //       </div>
  //       <div class="section-content \${section.collapsed ? 'collapsed' : ''}"
  //            data-section-id="\${section.id}"
  //            draggable="false"
  //            data-gjs-draggable="false"
  //            data-gjs-droppable="true"
  //            data-gjs-resizable="true"
  //            style="height: \${section.height || '200px'}; min-height: 50px;">
  //       </div>
  //     \`;

  //     wrapper.appendChild(sectionEl);

  //     // Восстанавливаем сохранённый контент
  //     const contentEl = sectionEl.querySelector('.section-content');
  //     if (contentEl && contentMap.has(section.id)) {
  //       const savedContent = contentMap.get(section.id);
  //       console.log(\`Restoring \${savedContent.length} nodes for section \${section.id}\`);
  //       savedContent.forEach(node => contentEl.appendChild(node.cloneNode(true)));
  //     }

  //     // Настраиваем ресайзинг для секции
  //     setupSectionResizing(model, sectionEl, section.id);

  //     // Добавляем обработчик toggle
  //     setupSectionToggle(model, sectionEl, section.id);
  //   });

  //   console.log('Section update completed');
  // }

  // function setupSectionResizing(parentModel, sectionEl, sectionId) {
  //   const contentEl = sectionEl.querySelector('.section-content');
  //   if (!contentEl) return;

  //   // Настраиваем ресайзинг через GrapesJS API
  //   const editor = parentModel.editor;
  //   if (!editor) return;

  //   const contentComponent = editor.getWrapper().find(contentEl)[0];
  //   if (!contentComponent) return;

  //   contentComponent.set({
  //     resizable: {
  //       tl: false,
  //       tr: false,
  //       cl: false,
  //       cr: false,
  //       bl: false,
  //       br: false,
  //       tc: false,
  //       bc: true,
  //       minDim: 50,
  //       maxDim: 800,
  //       updateTarget: (el, rect) => {
  //         const height = rect.height || rect.h;
  //         console.log(\`Resizing section \${sectionId} to height: \${height}px\`);

  //         // Применяем высоту к элементу
  //         el.style.height = height + 'px';

  //         // Обновляем высоту в trait
  //         updateSectionHeightInTrait(parentModel, sectionId, height + 'px');
  //       }
  //     }
  //   });
  // }

  // function updateSectionHeightInTrait(parentModel, sectionId, newHeight) {
  //   try {
  //     const sectionsValue = parentModel.get?.('sections') || '[]';
  //     let sections = JSON.parse(sectionsValue);

  //     sections = sections.map(section =>
  //       section.id === sectionId ? { ...section, height: newHeight } : section
  //     );

  //     parentModel.set('sections', JSON.stringify(sections));
  //     console.log('Updated section height in trait:', sections);
  //   } catch (e) {
  //     console.error('Error updating section height in trait:', e);
  //   }
  // }

  // function setupSectionToggle(parentModel, sectionEl, sectionId) {
  //   const toggleEl = sectionEl.querySelector('.section-toggle');
  //   const contentEl = sectionEl.querySelector('.section-content');

  //   if (!toggleEl || !contentEl) return;

  //   // Удаляем старый обработчик
  //   if (toggleEl._clickHandler) {
  //     toggleEl.removeEventListener('click', toggleEl._clickHandler);
  //   }

  //   // Добавляем новый обработчик
  //   toggleEl._clickHandler = () => {
  //     console.log(\`Toggle clicked for section \${sectionId}\`);

  //     try {
  //       const sectionsValue = parentModel.get?.('sections') || '[]';
  //       let sections = JSON.parse(sectionsValue);

  //       sections = sections.map(section =>
  //         section.id === sectionId ? { ...section, collapsed: !section.collapsed } : section
  //       );

  //       parentModel.set('sections', JSON.stringify(sections));
  //       console.log('Updated collapsed state in trait:', sections);

  //       // Применяем изменения к DOM
  //       const isCollapsed = sections.find(s => s.id === sectionId)?.collapsed;
  //       contentEl.classList.toggle('collapsed', isCollapsed);
  //       toggleEl.classList.toggle('collapsed', isCollapsed);

  //     } catch (e) {
  //       console.error('Error updating collapsed state:', e);
  //     }
  //   };

  //   toggleEl.addEventListener('click', toggleEl._clickHandler);
  // }

  // // Инициализация
  // if (typeof window !== 'undefined' && model) {
  //   model.on('load', () => {
  //     console.log('Section model loaded');
  //     setTimeout(() => updateSection(model), 100);
  //   });

  //   model.on('change:sections', () => {
  //     console.log('Sections trait changed');
  //     updateSection(model);
  //   });

  //   // Обработка изменений в дочерних компонентах
  //   model.on('component:update component:add component:remove', () => {
  //     console.log('Component structure changed');
  //     setTimeout(() => updateSection(model), 50);
  //   });
  // }`,
  //     styleConfig: {
  //       sectors: [
  //         {
  //           id: 'section-styles',
  //           name: 'Section Styles',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'width',
  //               name: 'Width',
  //               property: 'width',
  //               type: 'number',
  //               units: ['px', 'rem', 'vw', 'auto'],
  //               default: '100%'
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min Width',
  //               property: 'min-width',
  //               type: 'number',
  //               units: ['px', 'rem', 'vw', 'auto'],
  //               default: '100%'
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               units: ['px', 'rem', 'vh', 'auto'],
  //               default: 'auto'
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min Height',
  //               property: 'min-height',
  //               type: 'number',
  //               units: ['px', 'rem', 'vh', 'auto'],
  //               default: 'auto'
  //             },
  //             {
  //               id: 'padding',
  //               name: 'Padding',
  //               property: 'padding',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 16
  //             },
  //             {
  //               id: 'gap',
  //               name: 'Gap between sections',
  //               property: 'gap',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 8,
  //               selector: '.section-wrapper'
  //             },
  //             {
  //               id: 'background-color',
  //               name: 'Background Color',
  //               property: 'background-color',
  //               type: 'color',
  //               default: '#3D3AB899',
  //               selector: '.section-content'
  //             },
  //             {
  //               id: 'header-bg-color',
  //               name: 'Header Background',
  //               property: 'background-color',
  //               type: 'color',
  //               default: '#3D3AB8',
  //               selector: '.section-header'
  //             },
  //             {
  //               id: 'border-color',
  //               name: 'Border Color',
  //               property: 'border-color',
  //               type: 'color',
  //               default: '#3D3AB8',
  //               selector: '.section-inner'
  //             },
  //             {
  //               id: 'border-width',
  //               name: 'Border Width',
  //               property: 'border-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 1,
  //               selector: '.section-inner'
  //             },
  //             {
  //               id: 'border-radius',
  //               name: 'Border Radius',
  //               property: 'border-radius',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 6,
  //               selector: '.section-inner'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },

  {
    id: 'section',
    type: 'section',
    label: 'Section',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: { class: 'section-wrapper' },
      components: [
        // Начальная секция будет создаваться динамически
      ],
      droppable: false,
      editable: false,
      selectable: true,
      draggable: false
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M21.9699 13.4769H18.2776C17.6776 13.4769 17.1699 12.9692 17.1699 12.3692V11.6308C17.1699 11.0308 17.6776 10.5231 18.2776 10.5231H21.9699C22.5699 10.5231 23.0776 11.0308 23.0776 11.6308V12.3692C23.0776 12.9692 22.5699 13.4769 21.9699 13.4769Z" fill="white"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8469 13.4769H10.1546C9.55457 13.4769 9.04688 12.9692 9.04688 12.3692V11.6308C9.04688 11.0308 9.55457 10.5231 10.1546 10.5231H13.8469C14.4469 10.5231 14.9546 11.0308 14.9546 11.6308V12.3692C14.9546 12.9692 14.4469 13.4769 13.8469 13.4769Z" fill="white"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.72383 13.4769H2.03152C1.38537 13.4769 0.923828 12.9692 0.923828 12.3692V11.6308C0.923828 11.0308 1.43152 10.5231 2.03152 10.5231H5.72383C6.32383 10.5231 6.83152 11.0308 6.83152 11.6308V12.3692C6.83152 12.9692 6.32383 13.4769 5.72383 13.4769Z" fill="white"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 15.6923H3.87731C3.04654 15.6923 2.40039 16.3384 2.40039 17.1692V20.8615C2.40039 21.6923 3.04654 22.3384 3.87731 22.3384H20.1235C20.9542 22.3384 21.6004 21.6923 21.6004 20.8615V17.1692C21.6004 16.3384 20.9081 15.6923 20.1235 15.6923ZM19.385 19.7538C19.385 19.9384 19.2004 20.123 19.0158 20.123H4.98501C4.80039 20.123 4.61578 19.9384 4.61578 19.7538V18.2769C4.61578 18.0923 4.80039 17.9076 4.98501 17.9076H19.0158C19.2004 17.9076 19.385 18.0923 19.385 18.2769V19.7538Z" fill="white"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1235 1.6615H3.87731C3.04654 1.6615 2.40039 2.30765 2.40039 3.13842V6.83073C2.40039 7.6615 3.04654 8.30765 3.87731 8.30765H20.1235C20.9542 8.30765 21.6004 7.6615 21.6004 6.83073V3.13842C21.6004 2.30765 20.9081 1.6615 20.1235 1.6615ZM19.385 5.72304C19.385 5.90765 19.2004 6.09227 19.0158 6.09227H4.98501C4.80039 6.09227 4.61578 5.90765 4.61578 5.72304V4.24611C4.61578 4.0615 4.80039 3.87688 4.98501 3.87688H19.0158C19.2004 3.87688 19.385 4.0615 19.385 4.24611V5.72304Z" fill="white"/>
  </svg>`,
    traits: [
      {
        id: 'sections-count',
        name: 'sections-count',
        type: 'number',
        label: 'Number of Sections',
        min: 1,
        max: 12,
        value: 1,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Gap between sections',
        min: 0,
        max: 32,
        value: 8,
        changeProp: true
      },
      {
        id: 'default-height',
        name: 'default-height',
        type: 'number',
        label: 'Default Section Height',
        min: 50,
        max: 800,
        value: 200,
        changeProp: true
      },
      {
        id: 'collapsible',
        name: 'collapsible',
        type: 'switch',
        label: 'Collapsible Sections',
        value: true,
        changeProp: true
      }
    ],
    styles: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .section-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--section-gap, 8px);
      padding: 16px;
      background-color: transparent !important;
      overflow-y: auto;
      width: 100%;
      box-sizing: border-box;
      position: relative;
      font-family: Montserrat;
    }

    .section-inner {
      display: flex;
      flex-direction: column;
      border: 1px solid #3D3AB8;
      border-radius: 6px;
      overflow: hidden;
      background: transparent;
      transition: all 0.3s ease;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background-color: #3D3AB8;
      cursor: pointer;
      user-select: none;
      min-height: 44px;
      box-sizing: border-box;
      transition: background-color 0.2s ease;
    }

    .section-header:hover {
      background-color: #2A2880;
    }

    .section-title {
      font-size: 16px;
      font-weight: 500;
      color: #FFFFFF;
      pointer-events: none;
    }

    .section-toggle {
      cursor: pointer;
      transition: transform 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .section-toggle.collapsed {
      transform: rotate(-90deg);
    }

    .section-content {
      display: flex;
      flex-direction: column;
      padding: 16px;
      background-color: var(--bg-color, #3D3AB899);
      min-height: 50px;
      position: relative;
      width: 100%;
      box-sizing: border-box;
      overflow: auto;
      transition: height 0.3s ease;
    }

    .section-content.collapsed {
      display: none !important;
    }

    /* Стили для ресайзеров */
    .section-content .gjs-resizer {
      background-color: #4170FF !important;
      border: 2px solid #FFFFFF !important;
      z-index: 1000 !important;
      width: 12px !important;
      height: 12px !important;
      border-radius: 50% !important;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3) !important;
    }

    .section-content .gjs-resizer-bc {
      bottom: -6px !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      cursor: ns-resize !important;
    }

    /* Убедимся, что контент внутри секции можно редактировать */
    .section-content [data-gjs-type] {
      pointer-events: all !important;
    }

    .section-content [data-gjs-droppable="true"] {
      min-height: 20px;
    }

    /* Tablet (≤ 992px) */
    @media (max-width: 992px) {
      .section-wrapper {
        padding: 12px;
        gap: 6px;
      }
      .section-header {
        padding: 10px 14px;
      }
      .section-title {
        font-size: 15px;
      }
      .section-content {
        padding: 14px;
      }
    }

    /* Mobile (≤ 768px) */
    @media (max-width: 768px) {
      .section-wrapper {
        padding: 8px;
        gap: 4px;
      }
      .section-header {
        padding: 8px 12px;
      }
      .section-title {
        font-size: 14px;
      }
      .section-content {
        padding: 12px;
      }
      .section-toggle svg {
        width: 14px;
        height: 14px;
      }
    }`,
    script: `
let sectionCounter = 0;
let isResizing = false;

function updateSection(model) {
  if (isResizing) return;
  
  const wrapper = model.getEl();
  if (!wrapper) return;
  
  // Получаем значения трейтов
  const sectionsCount = parseInt(model.getTrait('sections-count')?.getValue() || '1', 10);
  const spacing = parseInt(model.getTrait('spacing')?.getValue() || '8', 10);
  const defaultHeight = parseInt(model.getTrait('default-height')?.getValue() || '200', 10);
  const collapsible = model.getTrait('collapsible')?.getValue() !== false;

  // Устанавливаем gap для wrapper
  wrapper.style.setProperty('--section-gap', spacing + 'px');

  // Обновляем секции
  updateSections(model, sectionsCount, defaultHeight, collapsible);
}

function updateSections(model, targetCount, defaultHeight, collapsible) {
  const currentSections = model.find('.section-inner');
  const currentCount = currentSections.length;

  if (targetCount > currentCount) {
    addSections(model, targetCount - currentCount, defaultHeight, collapsible);
  } else if (targetCount < currentCount) {
    removeSections(model, currentCount - targetCount);
  }
  
  // Обновляем существующие секции
  currentSections.forEach((section, index) => {
    updateSectionContent(section, defaultHeight, collapsible, index + 1);
  });
}

function addSections(model, count, defaultHeight, collapsible) {
  for (let i = 0; i < count; i++) {
    sectionCounter++;
    const sectionId = 'section-' + sectionCounter;
    const sectionNumber = model.find('.section-inner').length + 1;
    
    const newSection = model.append({
      tagName: 'section',
      attributes: { 
        class: 'section-inner',
        'data-section-id': sectionId
      },
      components: [
        {
          tagName: 'div',
          attributes: {
            class: 'section-header',
            'data-section-id': sectionId
          },
          content: \`
            <span class="section-title">Section \${sectionNumber}</span>
            <span class="section-toggle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          \`,
          droppable: false,
          selectable: true,
          draggable: false,
          editable: false
        },
        {
          tagName: 'div',
          attributes: {
            class: 'section-content',
            'data-section-id': sectionId
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            tl: false,
            tr: false,
            cl: false,
            cr: false,
            bl: false,
            br: false,
            tc: false,
            bc: true,
            minDim: 50,
            maxDim: 800,
            updateTarget: (el, rect) => {
              const height = rect.height || rect.h;
              console.log('Resizing section content to height:', height + 'px');

              el.style.height = height + 'px';
              el.style.minHeight = '50px';

              const editor = (window).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  const styles = {
                    height: height + 'px',
                    'min-height': '50px'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем кастомную высоту
                  component.addAttributes({
                    'data-custom-height': height + 'px'
                  });
                }
              }
            }
          }
        }
      ],
      draggable: false,
      droppable: false,
      editable: false,
      selectable: true
    });
    
    // Настраиваем новую секцию
    setTimeout(() => {
      setupSectionBehavior(newSection, sectionId, collapsible);
      updateSectionHeight(newSection, defaultHeight, false);
    }, 50);
  }
}

function removeSections(model, count) {
  const sections = model.find('.section-inner');
  const toRemove = sections.slice(-count);
  toRemove.forEach(section => section.remove());
}

function updateSectionContent(section, defaultHeight, collapsible, sectionNumber) {
  const header = section.find('.section-header')[0];
  const content = section.find('.section-content')[0];
  
  if (header && content) {
    // Обновляем заголовок если нужно
    const titleEl = header.getEl()?.querySelector('.section-title');
    if (titleEl && !titleEl.textContent.includes('Section')) {
      titleEl.textContent = \`Section \${sectionNumber}\`;
    }
    
    // Настраиваем поведение
    setupSectionBehavior(section, section.getAttributes()['data-section-id'], collapsible);
    
    // Обновляем высоту если нет кастомной
    const customHeight = content.getAttributes()['data-custom-height'];
    if (!customHeight) {
      updateSectionHeight(section, defaultHeight, false);
    }
  }
}

function setupSectionBehavior(section, sectionId, collapsible) {
  const header = section.find('.section-header')[0];
  const content = section.find('.section-content')[0];
  
  if (!header || !content) return;

  const headerEl = header.getEl();
  const contentEl = content.getEl();
  const toggleEl = headerEl?.querySelector('.section-toggle');
  
  if (!headerEl || !contentEl || !toggleEl) return;

  // Удаляем старые обработчики
  if (headerEl._clickHandler) {
    headerEl.removeEventListener('click', headerEl._clickHandler);
  }

  if (collapsible) {
    // Показываем toggle и добавляем обработчик
    toggleEl.style.display = 'flex';
    
    headerEl._clickHandler = (e) => {
      e.stopPropagation();
      const isCollapsed = contentEl.classList.contains('collapsed');
      
      contentEl.classList.toggle('collapsed', !isCollapsed);
      toggleEl.classList.toggle('collapsed', !isCollapsed);
      
      console.log(\`Section \${sectionId} \${!isCollapsed ? 'collapsed' : 'expanded'}\`);
    };
    
    headerEl.addEventListener('click', headerEl._clickHandler);
    headerEl.style.cursor = 'pointer';
  } else {
    // Скрываем toggle и убираем обработчик
    toggleEl.style.display = 'none';
    headerEl.style.cursor = 'default';
    contentEl.classList.remove('collapsed');
    toggleEl.classList.remove('collapsed');
  }
}

function updateSectionHeight(section, height, forceSave = true) {
  const content = section.find('.section-content')[0];
  if (!content) return;

  const contentEl = content.getEl();
  if (!contentEl) return;

  const styles = {
    'height': height + 'px',
    'min-height': '50px'
  };

  // Применяем к DOM
  Object.entries(styles).forEach(([prop, value]) => {
    contentEl.style[prop] = value;
  });

  // Сохраняем в модель только если forceSave = true
  if (forceSave) {
    content.setStyle(styles);
  }
}

// Функция для принудительного сохранения высоты при ресайзе
function forceSaveSectionHeight(section) {
  const content = section.find('.section-content')[0];
  if (!content) return;

  const contentEl = content.getEl();
  if (!contentEl) return;

  const computedStyle = window.getComputedStyle(contentEl);
  const height = computedStyle.height;

  if (height) {
    const styles = {
      'height': height,
      'min-height': '50px'
    };

    // Сохраняем в модель
    content.setStyle(styles);
    
    // Сохраняем в атрибуты для надежности
    content.addAttributes({
      'data-custom-height': height
    });

    console.log('Force saved section height:', height);
  }
}

// Инициализация
if (model && model.getEl()) {
  // Устанавливаем начальное значение счетчика
  sectionCounter = model.find('.section-inner').length;
  updateSection(model);
}

// Слушатели изменений трейтов
const traitsToWatch = ['sections-count', 'spacing', 'default-height', 'collapsible'];

traitsToWatch.forEach(traitName => {
  const trait = model.getTrait(traitName);
  if (trait) {
    trait.on('change', () => {
      console.log('Section trait changed:', traitName, trait.getValue());
      setTimeout(() => updateSection(model), 10);
    });
  }
});

// Слушатель для начала ресайза
model.on('component:resize:start', (resizedComponent) => {
  isResizing = true;
  console.log('Section resize started');
});

// Слушатель для завершения ресайза
model.on('component:resize:end', (resizedComponent) => {
  isResizing = false;
  
  if (resizedComponent && resizedComponent.getEl && resizedComponent.getEl().classList.contains('section-content')) {
    console.log('Section resize ended, forcing save...');
    const section = resizedComponent.parent();
    if (section) {
      setTimeout(() => {
        forceSaveSectionHeight(section);
      }, 100);
    }
  }
});

// Слушатель для любых изменений в секциях
model.on('component:update', (updatedComponent) => {
  if (isResizing) return;
  
  if (updatedComponent && updatedComponent.getEl && updatedComponent.getEl().classList.contains('section-content')) {
    console.log('Section content updated, checking styles...');
    const section = updatedComponent.parent();
    if (section) {
      setTimeout(() => {
        forceSaveSectionHeight(section);
      }, 50);
    }
  }
});

// Слушатель изменения самого компонента section
model.on('change:attributes', () => {
  if (isResizing) return;
  setTimeout(() => updateSection(model), 10);
});
`,
    styleConfig: {
      sectors: [
        {
          id: 'section-styles',
          name: 'Section Styles',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', 'rem', 'vh', 'auto'],
              default: 'auto'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem', 'vh', 'auto'],
              default: 'auto'
            },
            {
              id: 'padding',
              name: 'Padding',
              property: 'padding',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB899',
              selector: '.section-content'
            },
            {
              id: 'header-bg-color',
              name: 'Header Background',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB8',
              selector: '.section-header'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#3D3AB8',
              selector: '.section-inner'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 1,
              selector: '.section-inner'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 6,
              selector: '.section-inner'
            }
          ]
        }
      ]
    }
  },

  //Row
  {
    id: 'row',
    type: 'row',
    label: 'Row',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-row-wrapper',
        'data-component-id': 'row',
        'data-row-height': '120px'
      },
      components: [
        {
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: {
            class: 'mui-column-subcolumn',
            'data-subcolumn-id': 'subcolumn-1'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing subcolumn to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: {
            class: 'mui-column-subcolumn',
            'data-subcolumn-id': 'subcolumn-2'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing subcolumn to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: {
            class: 'mui-column-subcolumn',
            'data-subcolumn-id': 'subcolumn-3'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing subcolumn to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: {
            class: 'mui-column-subcolumn',
            'data-subcolumn-id': 'subcolumn-4'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing subcolumn to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        }
      ],
      droppable: true,
      editable: true,
      selectable: true,
      draggable: '.container-wrapper, div',
      resizable: {
        cr: true,
        bc: true,
        minDim: 50,
        maxDim: 2000,
        updateTarget: (el: HTMLElement, rect: any) => {
          el.style.height = `${rect.h}px`;
          el.style.width = `${rect.w}px`;
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path opacity="0.4" d="M10.5 19.9V4.1C10.5 2.6 9.86 2 8.27 2H4.23C2.64 2 2 2.6 2 4.1V19.9C2 21.4 2.64 22 4.23 22H8.27C9.86 22 10.5 21.4 10.5 19.9Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 19.9V4.1C22 2.6 21.36 2 19.77 2H15.73C14.14 2 13.5 2.6 13.5 4.1V19.9C13.5 21.4 14.14 22 15.73 22H19.77C21.36 22 22 21.4 22 19.9Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
    traits: [
      {
        id: 'subcolumns',
        name: 'subcolumns',
        type: 'number',
        label: 'Number of Cell in Row',
        min: 1,
        max: 12,
        value: 4,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Gap',
        min: 0,
        max: 32,
        value: 16,
        changeProp: true
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        type: 'switch',
        label: 'Scrollable',
        value: false,
        changeProp: true
      },
      {
        id: 'minMax',
        name: 'minMax',
        type: 'select',
        label: 'Size',
        options: [
          { id: 'min', name: 'min', value: 'min' },
          { id: 'max', name: 'max', value: 'max' }
        ],
        value: 'min',
        changeProp: true
      },
      {
        id: 'main-axis-alignment',
        name: 'main-axis-alignment',
        type: 'select',
        label: 'Main Axis Alignment',
        options: [
          {
            value: 'flex-start',
            label: 'Start',
            icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 22V2H4V22H2ZM13 17V7H16V17H13ZM7 17V7H10V17H7Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'space-between',
            label: 'Space Between',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'space-around',
            label: 'Space Around',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          }
        ],
        value: 'flex-start',
        changeProp: true
      },
      {
        id: 'cross-axis-alignment',
        name: 'cross-axis-alignment',
        type: 'select',
        label: 'Cross Axis Alignment',
        options: [
          {
            value: 'flex-start',
            label: 'Start',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
                <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
                <path d="M9 2L9 7V12H6L6 7V2H9ZM13 2L13 7V12H10V7L10 2H13Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 19H0L0 17H20V19Z" fill="white"/>
                <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
                <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
                <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
                <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'stretch',
            label: 'Stretch',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
                <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
                <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
              </svg>`,
            id: '',
            name: ''
          }
        ],
        value: 'stretch',
        changeProp: true
      }
    ],
    styles: `
    .mui-row-wrapper {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  padding: 16px;
  background-color: #3D3AB84D;
  border: 2px solid #3D3AB8;
  border-radius: 8px;
  min-height: 120px;
  box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  font-family: 'Roboto', sans-serif;
  overflow-y: visible !important;
  position: relative;
  -webkit-overflow-scrolling: touch;
}

/* Стили для скролла */
.scrollable-row {
  overflow-x: auto !important;
  flex-wrap: nowrap !important;
  width: 100% !important;
  max-width: 100% !important;
}

.non-scrollable-row {
  overflow-x: hidden !important;
  flex-wrap: wrap !important;
  width: fit-content !important;
  max-width: none !important;
}

/* Полностью скрываем скроллбар */
.scrollable-row::-webkit-scrollbar {
  display: none !important;
}

.scrollable-row {
  -ms-overflow-style: none !important;  /* IE and Edge */
  scrollbar-width: none !important;     /* Firefox */
}

.mui-column-subcolumn {
  background-color: #3D3AB84D;
  border: 2px solid #3D3AB8;
  color: #ffffff;
  padding: 16px;
  border-radius: 4px;
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
  flex: 0 0 auto;
  width: 135px;
  height: 135px;
  min-width: 135px;
  min-height: 135px;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.mui-column-subcolumn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
}

.gjs-resizer {
  background-color: red !important;
  border: 2px solid yellow !important;
  z-index: 10000 !important;
  width: 12px !important;
  height: 12px !important;
  cursor: ns-resize !important;
}

@media (max-width: 600px) {
  .mui-row-wrapper {
    flex-direction: column;
    width: auto !important;
  }
  .mui-column-subcolumn {
    width: 135px;
    height: 135px;
    min-width: 135px;
    min-height: 135px;
  }
}
    `,

    script: `
    let subcolumnCounter = 4;
let isResizing = false;

function updateRow(model) {
  if (isResizing) return;
  
  const wrapper = model.getEl();
  if (!wrapper) return;
  
  // Получаем значения трейтов
  const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '4', 10);
  const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
  const scrollable = model.getTrait('scrollable')?.getValue() || false;
  const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  const minMax = model.getTrait('minMax')?.getValue() || 'min';
  const cellSize = minMax === 'min' ? 135 : 270;

  // Управление overflow и шириной
  let overflowX = 'visible';
  let overflowY = 'visible';
  let widthStyle = 'fit-content';
  
  if (scrollable) {
    overflowX = 'auto';
    widthStyle = '100%';
    wrapper.classList.add('scrollable-row');
    wrapper.classList.remove('non-scrollable-row');
  } else {
    overflowX = 'hidden';
    widthStyle = 'fit-content';
    wrapper.classList.add('non-scrollable-row');
    wrapper.classList.remove('scrollable-row');
  }

  // Сохраняем стили wrapper в модель
  const wrapperStyles = {
    'gap': spacing + 'px',
    'overflow-x': overflowX,
    'overflow-y': overflowY,
    'justify-content': mainAxisAlignment,
    'align-items': crossAxisAlignment,
    'height': 'auto',
    'width': widthStyle,
    'min-width': scrollable ? 'auto' : 'fit-content',
    'max-width': scrollable ? '100%' : 'none',
    'min-height': (cellSize + 32) + 'px',
    'flex-wrap': scrollable ? 'nowrap' : 'wrap'
  };

  // Применяем и сохраняем стили
  Object.entries(wrapperStyles).forEach(([prop, value]) => {
    wrapper.style[prop] = value;
  });
  model.setStyle(wrapperStyles);

  // Обновляем subcolumns
  updateSubcolumns(model, subcolumns, cellSize);
}

function updateSubcolumns(model, targetCount, cellSize) {
  const currentSubcolumns = model.find('.mui-column-subcolumn');
  const currentCount = currentSubcolumns.length;

  if (targetCount > currentCount) {
    addSubcolumns(model, targetCount - currentCount, cellSize);
  } else if (targetCount < currentCount) {
    removeSubcolumns(model, currentCount - targetCount);
  }
  
  // Обновляем размеры существующих subcolumns, но СОХРАНЯЕМ кастомные размеры
  currentSubcolumns.forEach(subcol => {
    const customWidth = subcol.getAttributes()['data-custom-width'];
    const customHeight = subcol.getAttributes()['data-custom-height'];
    
    if (customWidth && customHeight) {
      updateSubcolumnSize(subcol, parseInt(customWidth), false);
    } else {
      updateSubcolumnSize(subcol, cellSize, false);
    }
  });
}

function addSubcolumns(model, count, cellSize) {
  for (let i = 0; i < count; i++) {
    subcolumnCounter++;
    const newSubcolumn = model.append({
      type: 'column-subcolumn',
      tagName: 'div',
      attributes: {
        class: 'mui-column-subcolumn',
        'data-subcolumn-id': 'subcolumn-' + subcolumnCounter
      },
      draggable: false,
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 50,
        maxDim: 1200,
        updateTarget: (el, rect) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;
          const size = Math.max(width, height);
          const clampedSize = Math.max(50, Math.min(1200, size));

          console.log('Resizing new subcolumn to:', clampedSize + 'px');

          // Применяем стили к DOM
          el.style.width = clampedSize + 'px';
          el.style.height = clampedSize + 'px';
          el.style.minWidth = clampedSize + 'px';
          el.style.minHeight = clampedSize + 'px';
          el.style.aspectRatio = '1/1';

          // Получаем компонент через редактор
          const editor = (window).editor;
          if (editor) {
            const component = editor.getSelected();
            if (component && component.getEl() === el) {
              // Сохраняем стили в модель GrapesJS
              const styles = {
                width: clampedSize + 'px',
                height: clampedSize + 'px',
                'min-width': clampedSize + 'px',
                'min-height': clampedSize + 'px',
                'aspect-ratio': '1/1'
              };

              component.setStyle(styles);
              component.trigger('change:style');

              // Сохраняем размер в пользовательских атрибутах
              component.addAttributes({
                'data-custom-width': clampedSize + 'px',
                'data-custom-height': clampedSize + 'px'
              });

              console.log('Styles saved to model:', styles);
            }
          }
        }
      }
    });
    
    setTimeout(() => {
      updateSubcolumnSize(newSubcolumn, cellSize, false);
    }, 50);
  }
}

function removeSubcolumns(model, count) {
  const subcolumns = model.find('.mui-column-subcolumn');
  const toRemove = subcolumns.slice(-count);
  toRemove.forEach(subcol => subcol.remove());
}

function updateSubcolumnSize(subcol, cellSize, forceSave = true) {
  const el = subcol.getEl();
  if (!el) return;

  const styles = {
    'width': cellSize + 'px',
    'height': cellSize + 'px',
    'min-width': cellSize + 'px',
    'min-height': cellSize + 'px',
    'aspect-ratio': '1/1'
  };

  // Применяем к DOM
  Object.entries(styles).forEach(([prop, value]) => {
    el.style[prop] = value;
  });

  // Сохраняем в модель только если forceSave = true
  if (forceSave) {
    subcol.setStyle(styles);
  }
}

// Функция для принудительного сохранения размеров при ресайзе
function forceSaveSubcolumnSize(subcol) {
  const el = subcol.getEl();
  if (!el) return;

  const computedStyle = window.getComputedStyle(el);
  const width = computedStyle.width;
  const height = computedStyle.height;

  if (width && height) {
    const styles = {
      'width': width,
      'height': height,
      'min-width': width,
      'min-height': height,
      'aspect-ratio': '1/1'
    };

    // Сохраняем в модель
    subcol.setStyle(styles);
    
    // Сохраняем в атрибуты для надежности
    subcol.addAttributes({
      'data-custom-width': width,
      'data-custom-height': height
    });

    console.log('Force saved subcolumn size:', width, height);
  }
}

// Инициализация
if (model && model.getEl()) {
  updateRow(model);
}

// Слушатели изменений трейтов
const traitsToWatch = [
  'subcolumns', 'spacing', 'scrollable', 
  'main-axis-alignment', 'cross-axis-alignment', 'minMax'
];

traitsToWatch.forEach(traitName => {
  const trait = model.getTrait(traitName);
  if (trait) {
    trait.on('change', () => {
      console.log('Trait changed:', traitName, trait.getValue());
      setTimeout(() => updateRow(model), 10);
    });
  }
});

// Слушатель для начала ресайза
model.on('component:resize:start', (resizedComponent) => {
  isResizing = true;
  console.log('Resize started');
});

// Слушатель для завершения ресайза
model.on('component:resize:end', (resizedComponent) => {
  isResizing = false;
  
  if (resizedComponent && resizedComponent.getEl && resizedComponent.getEl().classList.contains('mui-column-subcolumn')) {
    console.log('Resize ended, forcing save...');
    setTimeout(() => {
      forceSaveSubcolumnSize(resizedComponent);
    }, 100);
  }
});

// Слушатель для любых изменений subcolumns
model.on('component:update', (updatedComponent) => {
  if (isResizing) return;
  
  if (updatedComponent && updatedComponent.getEl && updatedComponent.getEl().classList.contains('mui-column-subcolumn')) {
    console.log('Subcolumn updated, checking styles...');
    setTimeout(() => {
      forceSaveSubcolumnSize(updatedComponent);
    }, 50);
  }
});

// Слушатель изменения самого компонента row
model.on('change:attributes', () => {
  if (isResizing) return;
  setTimeout(() => updateRow(model), 10);
});
    `,
    styleConfig: {
      sectors: []
    }
  },

  //Column
  {
    id: 'column',
    type: 'column',
    label: 'Column',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-column-wrapper',
        'data-component-id': 'column',
        'data-column-height': '300px'
      },
      components: [
        {
          type: 'row-column',
          tagName: 'div',
          attributes: {
            class: 'mui-row-column',
            'data-column-id': 'column-1'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing row-column to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'row-column',
          tagName: 'div',
          attributes: {
            class: 'mui-row-column',
            'data-column-id': 'column-2'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing row-column to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'row-column',
          tagName: 'div',
          attributes: {
            class: 'mui-row-column',
            'data-column-id': 'column-3'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing row-column to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'row-column',
          tagName: 'div',
          attributes: {
            class: 'mui-row-column',
            'data-column-id': 'column-4'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 50,
            maxDim: 1200,
            updateTarget: (el, rect) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;
              const size = Math.max(width, height);
              const clampedSize = Math.max(50, Math.min(1200, size));

              console.log('Resizing row-column to:', clampedSize + 'px');

              // Применяем стили к DOM
              el.style.width = clampedSize + 'px';
              el.style.height = clampedSize + 'px';
              el.style.minWidth = clampedSize + 'px';
              el.style.minHeight = clampedSize + 'px';
              el.style.aspectRatio = '1/1';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: clampedSize + 'px',
                    height: clampedSize + 'px',
                    'min-width': clampedSize + 'px',
                    'min-height': clampedSize + 'px',
                    'aspect-ratio': '1/1'
                  };

                  component.setStyle(styles);
                  component.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': clampedSize + 'px',
                    'data-custom-height': clampedSize + 'px'
                  });

                  console.log('Styles saved to model:', styles);
                }
              }
            }
          }
        }
      ],
      droppable: true,
      editable: true,
      selectable: true,
      draggable: '.container-wrapper, div',
      resizable: {
        cr: true,
        bc: true,
        minDim: 50,
        maxDim: 2000,
        updateTarget: (el: HTMLElement, rect: any) => {
          el.style.height = `${rect.h}px`;
          el.style.width = `${rect.w}px`;
        }
      }
    },
    // content: {
    //   tagName: 'div',
    //   attributes: {
    //     class: 'mui-column-wrapper',
    //     'data-component-id': 'column'
    //   },
    //   components: [
    //     {
    //       type: 'row-column',
    //       tagName: 'div',
    //       attributes: {
    //         class: 'mui-row-column',
    //         'data-column-id': 'column-1'
    //       },
    //       draggable: true,
    //       droppable: true,
    //       editable: true,
    //       selectable: true,
    //       resizable: {
    //         cr: true,
    //         bc: true,
    //         minDim: 50,
    //         maxDim: 2000,
    //         updateTarget: (el, rect) => {
    //           const width = rect.width || rect.w;
    //           const height = rect.height || rect.h;
    //           const size = Math.max(width, height);
    //           const clampedSize = Math.max(50, Math.min(2000, size));

    //           console.log('Resizing row-column to:', clampedSize + 'px');

    //           el.style.width = clampedSize + 'px';
    //           el.style.height = clampedSize + 'px';
    //           el.style.minWidth = clampedSize + 'px';
    //           el.style.minHeight = clampedSize + 'px';
    //           el.style.aspectRatio = '1/1';

    //           const editor = (window as any).editor;
    //           if (editor) {
    //             const component = editor.getSelected();
    //             if (component && component.getEl() === el) {
    //               const styles = {
    //                 width: clampedSize + 'px',
    //                 height: clampedSize + 'px',
    //                 'min-width': clampedSize + 'px',
    //                 'min-height': clampedSize + 'px',
    //                 'aspect-ratio': '1/1'
    //               };

    //               component.setStyle(styles);
    //               component.trigger('change:style');

    //               component.addAttributes({
    //                 'data-custom-width': clampedSize + 'px',
    //                 'data-custom-height': clampedSize + 'px'
    //               });

    //               console.log('Styles saved to model:', styles);
    //             }
    //           }
    //         }
    //       }
    //     },
    //     {
    //       type: 'row-column',
    //       tagName: 'div',
    //       attributes: {
    //         class: 'mui-row-column',
    //         'data-column-id': 'column-2'
    //       },
    //       draggable: true,
    //       droppable: true,
    //       editable: true,
    //       selectable: true,
    //       resizable: {
    //         cr: true,
    //         bc: true,
    //         minDim: 50,
    //         maxDim: 2000,
    //         updateTarget: (el, rect) => {
    //           const width = rect.width || rect.w;
    //           const height = rect.height || rect.h;
    //           const size = Math.max(width, height);
    //           const clampedSize = Math.max(50, Math.min(2000, size));

    //           console.log('Resizing row-column to:', clampedSize + 'px');

    //           el.style.width = clampedSize + 'px';
    //           el.style.height = clampedSize + 'px';
    //           el.style.minWidth = clampedSize + 'px';
    //           el.style.minHeight = clampedSize + 'px';
    //           el.style.aspectRatio = '1/1';

    //           const editor = (window as any).editor;
    //           if (editor) {
    //             const component = editor.getSelected();
    //             if (component && component.getEl() === el) {
    //               const styles = {
    //                 width: clampedSize + 'px',
    //                 height: clampedSize + 'px',
    //                 'min-width': clampedSize + 'px',
    //                 'min-height': clampedSize + 'px',
    //                 'aspect-ratio': '1/1'
    //               };

    //               component.setStyle(styles);
    //               component.trigger('change:style');

    //               component.addAttributes({
    //                 'data-custom-width': clampedSize + 'px',
    //                 'data-custom-height': clampedSize + 'px'
    //               });

    //               console.log('Styles saved to model:', styles);
    //             }
    //           }
    //         }
    //       }
    //     },
    //     {
    //       type: 'row-column',
    //       tagName: 'div',
    //       attributes: {
    //         class: 'mui-row-column',
    //         'data-column-id': 'column-3'
    //       },
    //       draggable: true,
    //       droppable: true,
    //       editable: true,
    //       selectable: true,
    //       resizable: {
    //         cr: true,
    //         bc: true,
    //         minDim: 50,
    //         maxDim: 2000,
    //         updateTarget: (el, rect) => {
    //           const width = rect.width || rect.w;
    //           const height = rect.height || rect.h;
    //           const size = Math.max(width, height);
    //           const clampedSize = Math.max(50, Math.min(2000, size));

    //           console.log('Resizing row-column to:', clampedSize + 'px');

    //           el.style.width = clampedSize + 'px';
    //           el.style.height = clampedSize + 'px';
    //           el.style.minWidth = clampedSize + 'px';
    //           el.style.minHeight = clampedSize + 'px';
    //           el.style.aspectRatio = '1/1';

    //           const editor = (window as any).editor;
    //           if (editor) {
    //             const component = editor.getSelected();
    //             if (component && component.getEl() === el) {
    //               const styles = {
    //                 width: clampedSize + 'px',
    //                 height: clampedSize + 'px',
    //                 'min-width': clampedSize + 'px',
    //                 'min-height': clampedSize + 'px',
    //                 'aspect-ratio': '1/1'
    //               };

    //               component.setStyle(styles);
    //               component.trigger('change:style');

    //               component.addAttributes({
    //                 'data-custom-width': clampedSize + 'px',
    //                 'data-custom-height': clampedSize + 'px'
    //               });

    //               console.log('Styles saved to model:', styles);
    //             }
    //           }
    //         }
    //       }
    //     },
    //     {
    //       type: 'row-column',
    //       tagName: 'div',
    //       attributes: {
    //         class: 'mui-row-column',
    //         'data-column-id': 'column-4'
    //       },
    //       draggable: true,
    //       droppable: true,
    //       editable: true,
    //       selectable: true,
    //       resizable: {
    //         cr: true,
    //         bc: true,
    //         minDim: 50,
    //         maxDim: 2000,
    //         updateTarget: (el, rect) => {
    //           const width = rect.width || rect.w;
    //           const height = rect.height || rect.h;
    //           const size = Math.max(width, height);
    //           const clampedSize = Math.max(50, Math.min(2000, size));

    //           console.log('Resizing row-column to:', clampedSize + 'px');

    //           el.style.width = clampedSize + 'px';
    //           el.style.height = clampedSize + 'px';
    //           el.style.minWidth = clampedSize + 'px';
    //           el.style.minHeight = clampedSize + 'px';
    //           el.style.aspectRatio = '1/1';

    //           const editor = (window as any).editor;
    //           if (editor) {
    //             const component = editor.getSelected();
    //             if (component && component.getEl() === el) {
    //               const styles = {
    //                 width: clampedSize + 'px',
    //                 height: clampedSize + 'px',
    //                 'min-width': clampedSize + 'px',
    //                 'min-height': clampedSize + 'px',
    //                 'aspect-ratio': '1/1'
    //               };

    //               component.setStyle(styles);
    //               component.trigger('change:style');

    //               component.addAttributes({
    //                 'data-custom-width': clampedSize + 'px',
    //                 'data-custom-height': clampedSize + 'px'
    //               });

    //               console.log('Styles saved to model:', styles);
    //             }
    //           }
    //         }
    //       }
    //     }
    //   ],
    //   droppable: true,
    //   editable: true,
    //   selectable: true,
    //   draggable: '.container-wrapper, div',
    //   resizable: {
    //     cr: true,
    //     bc: true,
    //     minDim: 50,
    //     maxDim: 2000,
    //     updateTarget: (el, rect) => {
    //       el.style.height = `${rect.h}px`;
    //       el.style.width = `${rect.w}px`;
    //     }
    //   }
    // },
    block: true,
    icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path opacity="0.4" d="M18.9 12.5L3.1 12.5C1.6 12.5 1 13.14 1 14.73L1 18.77C1 20.36 1.6 21 3.1 21H18.9C20.4 21 21 20.36 21 18.77V14.73C21 13.14 20.4 12.5 18.9 12.5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.9 1L3.1 1C1.6 1 1 1.64 1 3.23L1 7.27C1 8.86 1.6 9.5 3.1 9.5L18.9 9.5C20.4 9.5 21 8.86 21 7.27V3.23C21 1.64 20.4 1 18.9 1Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
    traits: [
      {
        id: 'columns',
        name: 'columns',
        type: 'number',
        label: 'Number of Rows',
        min: 1,
        max: 12,
        value: 4,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Gap',
        min: 0,
        max: 32,
        value: 16,
        changeProp: true
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        type: 'switch',
        label: 'Scrollable',
        value: false,
        changeProp: true
      },
      {
        id: 'minMax',
        name: 'minMax',
        type: 'select',
        label: 'Size',
        options: [
          { id: 'min', name: 'min', value: 'min' },
          { id: 'max', name: 'max', value: 'max' }
        ],
        value: 'min',
        changeProp: true
      },
      {
        id: 'main-axis-alignment',
        name: 'main-axis-alignment',
        type: 'select',
        label: 'Main Axis Alignment',
        options: [
          {
            value: 'flex-start',
            label: 'Start',
            icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 22V2H4V22H2ZM13 17V7H16V17H13ZM7 17V7H10V17H7Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'space-between',
            label: 'Space Between',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'space-around',
            label: 'Space Around',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          }
        ],
        value: 'flex-start',
        changeProp: true
      },
      {
        id: 'cross-axis-alignment',
        name: 'cross-axis-alignment',
        type: 'select',
        label: 'Cross Axis Alignment',
        options: [
          {
            value: 'flex-start',
            label: 'Start',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M9 2L9 7V12H6L6 7V2H9ZM13 2L13 7V12H10V7L10 2H13Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 19H0L0 17H20V19Z" fill="white"/>
              <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
              <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          },
          {
            value: 'stretch',
            label: 'Stretch',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
              <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
              <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
            </svg>`,
            id: '',
            name: ''
          }
        ],
        value: 'stretch',
        changeProp: true
      }
    ],
    styles: `
    .mui-column-wrapper {
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  padding: 16px;
  background-color: #3D3AB84D;
  border: 2px solid #3D3AB8;
  border-radius: 8px;
  min-height: 200px;
  box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  font-family: 'Roboto', sans-serif;
  overflow-x: hidden !important;
  position: relative;
  -webkit-overflow-scrolling: touch;
  width: fit-content !important; /* Важно: ширина по содержимому */
}

/* Стили для вертикального скролла */
.scrollable-column {
  overflow-y: auto !important;
  overflow-x: hidden !important;
  flex-wrap: nowrap !important;
  height: 100vh !important; /* Фиксированная высота для скролла */
  max-height: 100vh !important;
}

.non-scrollable-column {
  overflow-y: hidden !important;
  overflow-x: hidden !important;
  height: fit-content !important;
  max-height: none !important;
}

/* Полностью скрываем скроллбар */
.scrollable-column::-webkit-scrollbar {
  display: none !important;
}

.scrollable-column {
  -ms-overflow-style: none !important;
  scrollbar-width: none !important;
}

.mui-row-column {
  background-color: #3D3AB84D;
  border: 2px solid #3D3AB8;
  color: #ffffff;
  padding: 16px;
  border-radius: 4px;
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
  flex: 0 0 auto;
  width: 135px;
  height: 135px;
  min-width: 135px;
  min-height: 135px;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

/* Стили для режима max */
.column-max-mode .mui-row-column {
  width: 270px;
  height: 270px;
  min-width: 270px;
  min-height: 270px;
}

.mui-row-column:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
}

.gjs-resizer {
  background-color: red !important;
  border: 2px solid yellow !important;
  z-index: 10000 !important;
  width: 12px !important;
  height: 12px !important;
  cursor: ns-resize !important;
}

@media (max-width: 600px) {
  .mui-column-wrapper {
    flex-direction: row;
    width: auto !important;
    height: auto !important;
  }
  
  .scrollable-column {
    height: 300px !important;
    max-height: 300px !important;
  }
  
  .mui-row-column {
    width: 100px;
    height: 100px;
    min-width: 100px;
    min-height: 100px;
  }
  
  .column-max-mode .mui-row-column {
    width: 150px;
    height: 150px;
    min-width: 150px;
    min-height: 150px;
  }
}
    `,
    //     styles: `
    //     .mui-column-wrapper {
    //   display: flex;
    //   flex-direction: column;
    //   flex-wrap: nowrap;
    //   padding: 16px;
    //   background-color: #3D3AB84D;
    //   border: 2px solid #3D3AB8;
    //   border-radius: 8px;
    //   box-sizing: border-box;
    //   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    //   font-family: 'Roboto', sans-serif;
    //   overflow-x: visible !important;
    //   position: relative;
    //   -webkit-overflow-scrolling: touch;
    //   height: 100% !important;
    //   min-height: 300px;
    //   max-height: 100vh !important; /* Ограничение максимальной высоты */
    // }

    // /* Стили для режима min - уменьшенный контейнер */
    // .column-min-mode {
    //   height: 50% !important;
    //   min-height: 200px !important;
    //   max-height: 50vh !important; /* Половина высоты viewport */
    // }

    // /* Стили для режима max - полная высота с ограничением */
    // .column-max-mode {
    //   height: 100% !important;
    //   min-height: 300px !important;
    //   max-height: 100vh !important; /* Максимум высота viewport */
    // }

    // /* Стили для вертикального скролла */
    // .scrollable-column {
    //   overflow-y: auto !important;
    //   flex-wrap: nowrap !important;
    //   height: 100% !important;
    //   max-height: 100vh !important;
    //   min-height: 200px !important;
    // }

    // .non-scrollable-column {
    //   overflow-y: hidden !important;
    //   height: auto !important;
    //   max-height: none !important;
    //   min-height: auto !important;
    // }

    // /* Полностью скрываем скроллбар */
    // .scrollable-column::-webkit-scrollbar {
    //   display: none !important;
    // }

    // .scrollable-column {
    //   -ms-overflow-style: none !important;
    //   scrollbar-width: none !important;
    // }

    // .mui-row-column {
    //   background-color: #3D3AB84D;
    //   border: 2px solid #3D3AB8;
    //   color: #ffffff;
    //   padding: 16px;
    //   border-radius: 4px;
    //   box-sizing: border-box;
    //   box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    //   transition: transform 0.2s, box-shadow 0.2s;
    //   flex: 1 1 auto;
    //   width: 100% !important;
    //   min-width: 100px !important;
    //   aspect-ratio: 1/1;
    //   display: flex;
    //   align-items: center;
    //   justify-content: center;
    //   z-index: 1;
    // }

    // /* Адаптивные размеры ячеек для режима min */
    // .column-min-mode .mui-row-column {
    //   height: calc((100% - var(--column-gap, 16px) * (var(--column-count, 4) - 1)) / var(--column-count, 4)) !important;
    //   min-height: 60px !important;
    //   max-height: 120px !important;
    // }

    // /* Адаптивные размеры ячеек для режима max */
    // .column-max-mode .mui-row-column {
    //   height: calc((100% - var(--column-gap, 16px) * (var(--column-count, 4) - 1)) / var(--column-count, 4)) !important;
    //   min-height: 80px !important;
    //   max-height: 200px !important;
    // }

    // .mui-row-column:hover {
    //   transform: translateY(-2px);
    //   box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
    // }

    // .gjs-resizer {
    //   background-color: red !important;
    //   border: 2px solid yellow !important;
    //   z-index: 10000 !important;
    //   width: 12px !important;
    //   height: 12px !important;
    //   cursor: ns-resize !important;
    // }

    // @media (max-width: 600px) {
    //   .mui-column-wrapper {
    //     flex-direction: row;
    //     width: auto !important;
    //     height: auto !important;
    //     max-height: none !important;
    //   }

    //   .scrollable-column {
    //     height: auto !important;
    //     max-height: none !important;
    //   }

    //   .mui-row-column {
    //     width: 100px;
    //     height: 100px;
    //     min-width: 100px;
    //     min-height: 100px;
    //     max-height: none !important;
    //   }

    //   .column-min-mode,
    //   .column-max-mode {
    //     height: auto !important;
    //     max-height: none !important;
    //   }
    // }
    //     `,
    script: `
    let columnCounter = 4;
let isResizing = false;

function updateColumn(model) {
  if (isResizing) return;
  
  const wrapper = model.getEl();
  if (!wrapper) return;
  
  // Получаем значения трейтов
  const columns = parseInt(model.getTrait('columns')?.getValue() || '4', 10);
  const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
  const scrollable = model.getTrait('scrollable')?.getValue() || false;
  const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  const minMax = model.getTrait('minMax')?.getValue() || 'min';
  const cellSize = minMax === 'min' ? 135 : 270;

  // Сохраняем режим в атрибуты компонента
  model.addAttributes({
    'data-column-mode': minMax,
    'data-cell-size': cellSize
  });

  // Управление классами min/max
  wrapper.classList.remove('column-min-mode', 'column-max-mode');
  wrapper.classList.add(minMax === 'min' ? 'column-min-mode' : 'column-max-mode');

  // Рассчитываем ширину контейнера на основе размера ячеек
  const containerWidth = cellSize + 32; // cellSize + padding

  // Управление overflow и размерами
  let overflowY = 'visible';
  let heightStyle = 'fit-content';
  let widthStyle = containerWidth + 'px';
  
  if (scrollable) {
    overflowY = 'auto';
    heightStyle = '100vh';
    wrapper.classList.add('scrollable-column');
    wrapper.classList.remove('non-scrollable-column');
  } else {
    overflowY = 'hidden';
    heightStyle = 'fit-content';
    wrapper.classList.add('non-scrollable-column');
    wrapper.classList.remove('scrollable-column');
  }

  // Сохраняем стили wrapper в модель
  const wrapperStyles = {
    'gap': spacing + 'px',
    'overflow-y': overflowY,
    'overflow-x': 'hidden',
    'justify-content': mainAxisAlignment,
    'align-items': crossAxisAlignment,
    'width': widthStyle,
    'height': heightStyle,
    'min-height': '200px',
    'min-width': containerWidth + 'px',
    'flex-wrap': 'nowrap'
  };

  // Применяем и сохраняем стили
  Object.entries(wrapperStyles).forEach(([prop, value]) => {
    wrapper.style[prop] = value;
  });
  model.setStyle(wrapperStyles);

  // Обновляем row-columns
  updateRowColumns(model, columns, cellSize);
}

function updateRowColumns(model, targetCount, cellSize) {
  const currentRowColumns = model.find('.mui-row-column');
  const currentCount = currentRowColumns.length;

  if (targetCount > currentCount) {
    addRowColumns(model, targetCount - currentCount, cellSize);
  } else if (targetCount < currentCount) {
    removeRowColumns(model, currentCount - targetCount);
  }
  
  // Обновляем размеры существующих row-columns
  currentRowColumns.forEach(rowCol => {
    const customWidth = rowCol.getAttributes()['data-custom-width'];
    const customHeight = rowCol.getAttributes()['data-custom-height'];
    
    // Если есть кастомные размеры - используем их, иначе используем размер из трейта
    if (customWidth && customHeight) {
      updateRowColumnSize(rowCol, parseInt(customWidth), false);
    } else {
      // Принудительно устанавливаем размер из текущего режима min/max
      updateRowColumnSize(rowCol, cellSize, true); // forceSave = true чтобы сохранить в модель
    }
  });
}

function addRowColumns(model, count, cellSize) {
  for (let i = 0; i < count; i++) {
    columnCounter++;
    const newRowColumn = model.append({
      type: 'row-column',
      tagName: 'div',
      attributes: {
        class: 'mui-row-column',
        'data-column-id': 'column-' + columnCounter
      },
      draggable: false,
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 50,
        maxDim: 1200,
        updateTarget: (el, rect) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;
          const size = Math.max(width, height);
          const clampedSize = Math.max(50, Math.min(1200, size));

          console.log('Resizing new row-column to:', clampedSize + 'px');

          // Применяем стили к DOM
          el.style.width = clampedSize + 'px';
          el.style.height = clampedSize + 'px';
          el.style.minWidth = clampedSize + 'px';
          el.style.minHeight = clampedSize + 'px';
          el.style.aspectRatio = '1/1';

          // Получаем компонент через редактор
          const editor = (window).editor;
          if (editor) {
            const component = editor.getSelected();
            if (component && component.getEl() === el) {
              // Сохраняем стили в модель GrapesJS
              const styles = {
                width: clampedSize + 'px',
                height: clampedSize + 'px',
                'min-width': clampedSize + 'px',
                'min-height': clampedSize + 'px',
                'aspect-ratio': '1/1'
              };

              component.setStyle(styles);
              component.trigger('change:style');

              // Сохраняем размер в пользовательских атрибутах
              component.addAttributes({
                'data-custom-width': clampedSize + 'px',
                'data-custom-height': clampedSize + 'px'
              });

              console.log('Styles saved to model:', styles);
            }
          }
        }
      }
    });
    
    setTimeout(() => {
      // При создании новой ячейки принудительно сохраняем размер из текущего режима
      updateRowColumnSize(newRowColumn, cellSize, true);
    }, 50);
  }
}

function removeRowColumns(model, count) {
  const rowColumns = model.find('.mui-row-column');
  const toRemove = rowColumns.slice(-count);
  toRemove.forEach(rowCol => rowCol.remove());
}

function updateRowColumnSize(rowCol, cellSize, forceSave = true) {
  const el = rowCol.getEl();
  if (!el) return;

  const styles = {
    'width': cellSize + 'px',
    'height': cellSize + 'px',
    'min-width': cellSize + 'px',
    'min-height': cellSize + 'px',
    'aspect-ratio': '1/1'
  };

  // Применяем к DOM
  Object.entries(styles).forEach(([prop, value]) => {
    el.style[prop] = value;
  });

  // Сохраняем в модель только если forceSave = true
  if (forceSave) {
    rowCol.setStyle(styles);
  }
}

// Функция для принудительного сохранения размеров при ресайзе
function forceSaveRowColumnSize(rowCol) {
  const el = rowCol.getEl();
  if (!el) return;

  const computedStyle = window.getComputedStyle(el);
  const width = computedStyle.width;
  const height = computedStyle.height;

  if (width && height) {
    const styles = {
      'width': width,
      'height': height,
      'min-width': width,
      'min-height': height,
      'aspect-ratio': '1/1'
    };

    // Сохраняем в модель
    rowCol.setStyle(styles);
    
    // Сохраняем в атрибуты для надежности
    rowCol.addAttributes({
      'data-custom-width': width,
      'data-custom-height': height
    });

    console.log('Force saved row-column size:', width, height);
  }
}

// Инициализация
if (model && model.getEl()) {
  updateColumn(model);
}

// Слушатели изменений трейтов
const traitsToWatch = [
  'columns', 'spacing', 'scrollable', 
  'main-axis-alignment', 'cross-axis-alignment', 'minMax'
];

// В массиве traitsToWatch обновите обработчик для minMax
traitsToWatch.forEach(traitName => {
  const trait = model.getTrait(traitName);
  if (trait) {
    trait.on('change', () => {
      console.log('Trait changed:', traitName, trait.getValue());
      
      // Для minMax принудительно обновляем все ячейки
      if (traitName === 'minMax') {
        const minMax = trait.getValue();
        const cellSize = minMax === 'min' ? 135 : 270;
        const columns = parseInt(model.getTrait('columns')?.getValue() || '4', 10);
        
        // Сбрасываем кастомные размеры при изменении режима
        const currentRowColumns = model.find('.mui-row-column');
        currentRowColumns.forEach(rowCol => {
          rowCol.addAttributes({
            'data-custom-width': '',
            'data-custom-height': ''
          });
        });
        
        updateRowColumns(model, columns, cellSize);
      }
      
      setTimeout(() => updateColumn(model), 10);
    });
  }
});

// Слушатель для начала ресайза
model.on('component:resize:start', (resizedComponent) => {
  isResizing = true;
  console.log('Resize started');
});

// Слушатель для завершения ресайза
model.on('component:resize:end', (resizedComponent) => {
  isResizing = false;
  
  if (resizedComponent && resizedComponent.getEl && resizedComponent.getEl().classList.contains('mui-row-column')) {
    console.log('Resize ended, forcing save...');
    setTimeout(() => {
      forceSaveRowColumnSize(resizedComponent);
    }, 100);
  }
});

// Слушатель для любых изменений row-columns
model.on('component:update', (updatedComponent) => {
  if (isResizing) return;
  
  if (updatedComponent && updatedComponent.getEl && updatedComponent.getEl().classList.contains('mui-row-column')) {
    console.log('Row-column updated, checking styles...');
    setTimeout(() => {
      forceSaveRowColumnSize(updatedComponent);
    }, 50);
  }
});

// Слушатель изменения самого компонента column
model.on('change:attributes', () => {
  if (isResizing) return;
  setTimeout(() => updateColumn(model), 10);
});    
    `,
    styleConfig: {
      sectors: []
    }
  },

  {
    id: 'grid',
    type: 'grid',
    label: 'Grid',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-grid-wrapper',
        'data-component-id': 'grid',
        'data-grid-width': '100%',
        'data-grid-height': 'auto'
      },
      components: [
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-1'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-2'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-3'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-4'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-5'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        },
        {
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': 'cell-6'
          },
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true,
          resizable: {
            cr: true,
            bc: true,
            minDim: 100,
            maxDim: 1200,
            updateTarget: (el, rect, component) => {
              const width = rect.width || rect.w;
              const height = rect.height || rect.h;

              console.log(
                'Resizing grid cell to:',
                width + 'px',
                height + 'px'
              );

              // Применяем стили к DOM
              el.style.width = width + 'px';
              el.style.height = height + 'px';
              el.style.minWidth = width + 'px';
              el.style.minHeight = height + 'px';

              // Получаем компонент через редактор
              const editor = (window as any).editor;
              if (editor) {
                const cellComponent = editor.getSelected();
                if (cellComponent && cellComponent.getEl() === el) {
                  // Сохраняем стили в модель GrapesJS
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  cellComponent.setStyle(styles);
                  cellComponent.trigger('change:style');

                  // Сохраняем размер в пользовательских атрибутах
                  cellComponent.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          }
        }
      ],
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 100,
        maxDim: 2000,
        updateTarget: (el: HTMLElement, rect: any, component: Component) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;

          console.log('Resizing grid wrapper to:', width + 'px', height + 'px');

          // Применяем стили к DOM
          el.style.width = width + 'px';
          el.style.height = height + 'px';
        }
      }
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/></svg>',
    traits: [
      {
        id: 'axis',
        name: 'axis',
        type: 'select',
        label: 'Axis',
        options: [
          { id: 'row', name: 'Row', value: 'row' },
          { id: 'column', name: 'Column', value: 'column' }
        ],
        value: 'row',
        changeProp: true
      },
      {
        id: 'mainAxisCount',
        name: 'mainAxisCount',
        type: 'number',
        label: 'Main Axis Count',
        min: 1,
        max: 12,
        value: 3,
        changeProp: true
      },
      {
        id: 'crossAxisCount',
        name: 'crossAxisCount',
        type: 'number',
        label: 'Cross Axis Count',
        min: 1,
        max: 12,
        value: 2,
        changeProp: true
      },
      {
        id: 'gapX',
        name: 'gapX',
        type: 'number',
        label: 'Gap X',
        min: 0,
        max: 32,
        value: 16,
        units: ['px', '%', 'auto'],
        changeProp: true
      },
      {
        id: 'gapY',
        name: 'gapY',
        type: 'number',
        label: 'Gap Y',
        min: 0,
        max: 32,
        value: 32,
        units: ['px', '%', 'auto'],
        changeProp: true
      },
      {
        id: 'childAspectRatio',
        name: 'childAspectRatio',
        type: 'number',
        label: 'Child Aspect Ratio',
        min: 0.1,
        step: 0.1,
        value: 1,
        changeProp: true
      },
      {
        id: 'minMax',
        name: 'minMax',
        type: 'select',
        label: 'Size',
        options: [
          { id: 'min', name: 'min', value: 'min' },
          { id: 'max', name: 'max', value: 'max' }
        ],
        value: 'min',
        changeProp: true
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        type: 'switch',
        label: 'Scrollable',
        value: false,
        changeProp: true
      }
    ],
    styles: `
    .mui-grid-wrapper {
      display: grid;
      grid-template-columns: var(--grid-template-columns, repeat(3, minmax(100px, 1fr)));
      grid-template-rows: var(--grid-template-rows, repeat(2, minmax(100px, auto)));
      row-gap: var(--gap-y, 32px);
      column-gap: var(--gap-x, 16px);
      padding: 16px;
      background-color: #3D3AB899;
      border-radius: 8px;
      min-height: 120px;
      height: var(--grid-height, auto);
      width: var(--grid-width, 100%);
      box-sizing: border-box;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      font-family: 'Roboto', sans-serif;
      position: relative;
      overflow: var(--overflow, visible);
      z-index: 1;
    }
    .mui-grid-cell {
      background-color: #3D3AB899;
      color: #fff;
      padding: 16px;
      border-radius: 4px;
      aspect-ratio: var(--child-aspect-ratio, 1);
      box-sizing: border-box;
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      transition: transform 0.2s, box-shadow 0.2s;
      z-index: 1;
    }
    .mui-grid-cell:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
    }
    .gjs-resizer {
      background-color: red !important;
      border: 2px solid yellow !important;
      z-index: 100000 !important;
      width: 16px !important;
      height: 16px !important;
      cursor: move !important;
      opacity: 1 !important;
      display: block !important;
    }
    @media (max-width: 600px) {
      .mui-grid-wrapper {
        grid-template-columns: repeat(1, 1fr);
        row-gap: var(--gap-y, 32px);
        column-gap: var(--gap-x, 16px);
      }
    }
  `,
    styleConfig: { sectors: [] },
    script: `
    let cellCounter = 6;
    
    function parseUnitValue(value) {
      if (!value || typeof value !== 'string' || value === 'auto') {
        return { value: value === 'auto' ? 'auto' : '0', unit: value === 'auto' ? 'auto' : 'px' };
      }
      const match = value.match(/^(\\d*\\.?\\d+)?([a-zA-Z%]*)$/);
      if (!match) return { value: '0', unit: 'px' };
      const [, num, unit] = match;
      return { value: num || '0', unit: unit || 'px' };
    }

    function validateUnitValue(trait, value, unit) {
      if (unit === 'auto') return 'auto';
      const min = trait.attributes.min ?? 0;
      const max = trait.attributes.max ?? Infinity;
      const numValue = parseFloat(value) || 0;
      const clampedValue = Math.max(min, Math.min(max, numValue));
      return \`\${clampedValue}\${unit}\`;
    }

    function updateGrid(model) {
      console.log('updateGrid called');
      const wrapper = model.getEl();
      if (!wrapper) {
        console.error('Wrapper element not found');
        return;
      }

      const axis = model.getTrait('axis')?.getValue() || 'row';
      const mainAxisCount = parseInt(model.getTrait('mainAxisCount')?.getValue() || '3');
      const crossAxisCount = parseInt(model.getTrait('crossAxisCount')?.getValue() || '2');
      const gapXData = parseUnitValue(model.getTrait('gapX')?.getValue() || '16px');
      const gapYData = parseUnitValue(model.getTrait('gapY')?.getValue() || '32px');
      const gapX = gapXData.unit === 'auto' ? 'auto' : validateUnitValue(model.getTrait('gapX'), gapXData.value, gapXData.unit);
      const gapY = gapYData.unit === 'auto' ? 'auto' : validateUnitValue(model.getTrait('gapY'), gapYData.value, gapYData.unit);
      const childAspectRatio = parseFloat(model.getTrait('childAspectRatio')?.getValue() || '1');
      const scrollable = model.getTrait('scrollable')?.getValue() || false;
      const minMax = model.getTrait('minMax')?.getValue() || 'min';

      const cellSize = minMax === 'min' ? 100 : 300;
      console.log('Grid config:', { axis, mainAxisCount, crossAxisCount, gapX, gapY, childAspectRatio, scrollable, minMax, cellSize });

      wrapper.style.setProperty('--gap-x', gapX);
      wrapper.style.setProperty('--gap-y', gapY);
      wrapper.style.setProperty('--child-aspect-ratio', childAspectRatio);
      wrapper.style.overflow = scrollable ? 'auto' : 'visible';

      let rows, columns;
      if (axis === 'row') {
        columns = mainAxisCount;
        rows = crossAxisCount;
      } else {
        rows = mainAxisCount;
        columns = crossAxisCount;
      }

      wrapper.style.gridTemplateColumns = \`repeat(\${columns}, minmax(\${cellSize}px, 1fr))\`;
      wrapper.style.gridTemplateRows = \`repeat(\${rows}, minmax(\${cellSize}px, auto))\`;

      const gapXValue = gapX === 'auto' ? 16 : parseFloat(gapX) || 16;
      const gapYValue = gapY === 'auto' ? 32 : parseFloat(gapY) || 32;
      const padding = 16;
      const calculatedWidth = columns * cellSize + (columns - 1) * gapXValue + 2 * padding;
      const calculatedHeight = rows * cellSize + (rows - 1) * gapYValue + 2 * padding;

      wrapper.style.minWidth = \`\${calculatedWidth}px\`;
      wrapper.style.minHeight = scrollable ? '0' : \`\${calculatedHeight}px\`;

      const resized = model.get('resized') || false;
      const currentWidth = model.getAttributes()['data-grid-width'] || '100%';
      const currentHeight = model.getAttributes()['data-grid-height'] || 'auto';

      const width = resized ? currentWidth : 'fit-content';
      const height = resized ? currentHeight : (scrollable ? \`\${calculatedHeight}px\` : 'fit-content');

      wrapper.style.width = width;
      wrapper.style.height = height;

      if (model.changed && (model.changed.gapX || model.changed.gapY || model.changed.mainAxisCount || model.changed.crossAxisCount || model.changed.minMax || model.changed.axis)) {
        model.set('resized', false);
      }

      const minDim = Math.min(calculatedWidth, calculatedHeight);
      model.set('resizable', { ...model.get('resizable'), minDim });

      const currentCells = model.find('.mui-grid-cell').length;
      const requiredCells = mainAxisCount * crossAxisCount;
      
      if (requiredCells > currentCells) {
        for (let i = currentCells; i < requiredCells; i++) {
          cellCounter++;
          const newCell = model.append({
            type: 'grid-cell',
            tagName: 'div',
            attributes: {
              class: 'mui-grid-cell',
              'data-cell-id': 'cell-' + cellCounter
            },
            components: [],
            draggable: false,
            droppable: true,
            editable: true,
            selectable: true,
            resizable: {
              cr: true,
              bc: true,
              minDim: 100,
              maxDim: 1200,
              updateTarget: (el, rect, component) => {
                const width = rect.width || rect.w;
                const height = rect.height || rect.h;
                
                console.log('Resizing grid cell to:', width + 'px', height + 'px');

                el.style.width = width + 'px';
                el.style.height = height + 'px';
                el.style.minWidth = width + 'px';
                el.style.minHeight = height + 'px';

                // Сохраняем стили в модель компонента
                if (component && component.setStyle) {
                  const styles = {
                    width: width + 'px',
                    height: height + 'px',
                    'min-width': width + 'px',
                    'min-height': height + 'px'
                  };

                  component.setStyle(styles);

                  // Сохраняем размер в пользовательских атрибутах
                  component.addAttributes({
                    'data-custom-width': width + 'px',
                    'data-custom-height': height + 'px'
                  });

                  console.log('Grid cell styles saved to model:', styles);
                }
              }
            }
          });
        }
      } else if (requiredCells < currentCells) {
        const cellsToRemove = model.find('.mui-grid-cell').slice(requiredCells);
        cellsToRemove.forEach(cell => cell.remove());
      }

      // Обновляем размеры существующих ячеек, сохраняя кастомные размеры
      const cells = model.find('.mui-grid-cell');
      cells.forEach(cell => {
        const customWidth = cell.getAttributes()['data-custom-width'];
        const customHeight = cell.getAttributes()['data-custom-height'];
        
        if (customWidth && customHeight) {
          // Используем кастомные размеры если они есть
          updateGridCellSize(cell, parseInt(customWidth), parseInt(customHeight));
        } else {
          // Иначе используем размер из трейта
          updateGridCellSize(cell, cellSize, cellSize);
        }
      });
    }

    function updateGridCellSize(cell, width, height) {
      const el = cell.getEl();
      if (!el) return;

      const styles = {
        'width': width + 'px',
        'height': height + 'px',
        'min-width': width + 'px',
        'min-height': height + 'px'
      };

      Object.entries(styles).forEach(([prop, value]) => {
        el.style[prop] = value;
      });

      cell.setStyle(styles);
    }

    // Функция для принудительного сохранения размеров ячеек при ресайзе
    function forceSaveGridCellSize(cell) {
      const el = cell.getEl();
      if (!el) return;

      const computedStyle = window.getComputedStyle(el);
      const width = computedStyle.width;
      const height = computedStyle.height;

      if (width && height) {
        const styles = {
          'width': width,
          'height': height,
          'min-width': width,
          'min-height': height
        };

        cell.setStyle(styles);
        
        cell.addAttributes({
          'data-custom-width': width,
          'data-custom-height': height
        });

        console.log('Force saved grid cell size:', width, height);
      }
    }

    // Инициализация грида
    if (model && model.getEl) {
      const wrapper = model.getEl();
      if (wrapper) {
        console.log('Grid component initialized');
        updateGrid(model);
      }
    }

    // Слушатели изменений трейтов
    if (model && model.on) {
      model.on('change:axis change:mainAxisCount change:crossAxisCount change:gapX change:gapY change:childAspectRatio change:minMax change:scrollable', () => {
        console.log('Trait changed, updating grid');
        updateGrid(model);
      });

      model.on('change:attributes', () => {
        console.log('Attributes changed, updating grid dimensions');
        const wrapper = model.getEl();
        if (wrapper) {
          const width = model.getAttributes()['data-grid-width'] || '100%';
          const height = model.getAttributes()['data-grid-height'] || 'auto';
          wrapper.style.width = width;
          wrapper.style.height = height;
          console.log('Updated grid dimensions:', { width, height });
        }
      });

      // Слушатель для завершения ресайза ячеек
      model.on('component:resize:end', (component) => {
        if (component && component.get && component.get('type') === 'grid-cell') {
          console.log('Grid cell resize ended, forcing save...');
          setTimeout(() => {
            forceSaveGridCellSize(component);
          }, 100);
        }
      });

      // Слушатель для любых изменений ячеек
      model.on('component:update', (component) => {
        if (component && component.get && component.get('type') === 'grid-cell') {
          console.log('Grid cell updated, checking styles...');
          setTimeout(() => {
            forceSaveGridCellSize(component);
          }, 50);
        }
      });
    }
  `
  },
  // Button Component

  {
    id: 'button',
    type: 'custom-button',
    label: 'Button',
    category: 'Main',
    content: {
      tagName: 'button',
      content: 'Enter text',
      attributes: {
        class: 'component-button',
        'data-component-id': 'button'
      },
      components: [
        {
          type: 'image-icon',
          tagName: 'img',
          attributes: {
            class: 'button-icon',
            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K',
            style:
              'display: inline-block; width: 20px; height: 20px; object-fit: contain;'
          },
          droppable: false,
          editable: true,
          selectable: true,
          draggable: false
        },
        {
          type: 'label-text',
          attributes: {
            class: 'button-label'
          },
          content: 'Enter text',
          droppable: false,
          editable: false,
          selectable: true,
          draggable: false
        }
      ],
      droppable: false,
      editable: true,
      selectable: true
    },
    styleConfig: {
      sectors: [
        {
          id: 'style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'active-border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#2563eb'
            },
            {
              id: 'background-color',
              name: 'Color',
              property: 'background-color',
              type: 'color',
              default: '#4170FF'
            },
            {
              id: 'gap-x',
              name: 'Gap X',
              property: 'gap-x',
              type: 'number',
              default: 10,
              units: ['px', '%', 'auto', 'vw']
            },
            {
              id: 'gap-y',
              name: 'Gap Y',
              property: 'gap-y',
              type: 'number',
              default: 10,
              units: ['px', '%', 'auto', 'vh']
            }
          ]
        },
        {
          id: 'size',
          name: 'Size',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: 'auto',
              units: ['px', '%', 'auto', 'vw']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: 44,
              units: ['px', '%', 'auto', 'vh']
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              default: 131,
              units: ['px', '%', 'vw']
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              default: 40,
              units: ['px', '%', 'vh']
            }
          ]
        },
        {
          id: 'header-text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: 16,
              units: ['px', '%', 'auto', 'vw']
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
    traits: [
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Button Text',
        changeProp: true,
        value: 'Enter text'
      },
      {
        id: 'axis',
        name: 'Axis',
        type: 'select',
        label: 'Axis',
        changeProp: true,
        value: 'row',
        options: [
          {
            id: 'row',
            name: 'Horizontal',
            value: 'row'
          },
          {
            id: 'column',
            name: 'Vertical',
            value: 'column'
          }
        ]
      },
      {
        id: 'button-position',
        name: 'buttonPosition',
        label: 'Text Position',
        type: 'select',
        changeProp: true,
        value: 'left',
        options: [
          {
            id: 'left',
            name: 'Left',
            value: 'left'
          },
          {
            id: 'right',
            name: 'Right',
            value: 'right'
          }
        ]
      },
      {
        id: 'select-icon',
        name: 'selectIcon',
        label: 'Select Icon',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDUuMzMzMzRDMCAyLjM4NzgxIDIuMzg3ODEgMCA1LjMzMzM0IDBDOC4yNzg4NSAwIDEwLjY2NjcgMi4zODc4MSAxMC42NjY3IDUuMzMzMzRDMTAuNjY2NyA4LjI3ODg1IDguMjc4ODUgMTAuNjY2NyA1LjMzMzM0IDEwLjY2NjdDMi4zODc4MSAxMC42NjY3IDAgOC4yNzg4NSAwIDUuMzMzMzRaTTUuMzMzMzQgOS4zMzMzNEMzLjEyNDIgOS4zMzMzNCAxLjMzMzM0IDcuNTQyNDggMS4zMzMzNCA1LjMzMzM0QzEuMzMzMzQgMy4xMjQyIDMuMTI0MiAxLjMzMzM0IDUuMzMzMzQgMS4zMzMzNEM3LjU0MjQ4IDEuMzMzMzQgOS4zMzMzNCAzLjEyNDIgOS4zMzMzNCA1LjMzMzM0QzkuMzMzMzQgNy41NDI0OCA3LjU0MjQ4IDkuMzMzMzQgNS4zMzMzNCA5LjMzMzM0Wk0wIDI0VjEzLjMzMzRIMTAuNjY2N1YyNEgwWk0xLjMzMzM0IDIyLjY2NjZWMTE0LjY2NjZIOS4zMzMzNFYyMi42NjY2SDEuMzMzMzRaTTE0IDEwLjY2NjdMMTE4IDAgMTIgMTAuNjY2N0gyNFoyMS43MjAzIDkuMzMzMzRMMTE4IDIuNzE5NjRMMTE0LjI3OTcgOS4zMzMzNEgyMS43MjAzWk0xNy4zMzM0IDI0VjE5LjMzMzRIMTIuNjY2NlYxOEgxNy4zMzM0VjEzLjMzMzRIMTE4LjY2NjZWMThIMjMuMzMzNFYxOS4zMzM0SDE4LjY2NjZWMjRIMTI3LjMzMzRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4='
      }
    ],
    styles: `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
.component-button {
  padding: 8px 16px;
  border: 1px solid #4170FF;
  display: flex;
  text-align: center;
  justify-content: center;
  align-items: center;
  border-radius: 6px;
  background-color: #4170FF;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s;
  font-family: 'Montserrat', sans-serif;
}
.component-button:hover {
  background-color: #1d4ed8;
}
.button-icon {
  object-fit: contain;
  display: inline-block;
}
.button-label {
  margin: 0;
  padding: 0;
  pointer-events: none;
}
`,
    script: `
function updateButton(model) {
  console.log('updateButton called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or button element');
    return;
  }
  
  const buttonEl = model.getEl();
  const traits = model.getTraits();
  const styles = model.getStyle() || {};

  try {
    // === СИНХРОНИЗАЦИЯ ТЕКСТА ===
    const labelEl = buttonEl.querySelector('.button-label, .label-text');
    const labelTrait = traits.find(t => t.getName() === 'text');
    
    if (labelEl && labelTrait) {
      const finalText = labelTrait.getValue() || 'Enter text';
      labelEl.textContent = finalText;
      
      const labelComponent = model.findType('label-text')?.[0];
      if (labelComponent) {
        labelComponent.set('content', finalText);
        const childTextTrait = labelComponent.getTrait('text');
        if (childTextTrait) {
          childTextTrait.setValue(finalText);
        }
      }
      model.set('content', finalText);
    }

    // === СИНХРОНИЗАЦИЯ ИКОНКИ ===
    const iconEl = buttonEl.querySelector('.button-icon');
    const selectIconTrait = traits.find(t => t.getName() === 'selectIcon');
    
    if (iconEl && selectIconTrait) {
      const iconSrc = selectIconTrait.getValue();
      const defaultIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxMi4xNjk0IDcuNzg0MTYgMTIuMTQwN0wxMy4zODc4IDYuNTAyNDhDMTMuNjA3MiA2LjI4MjgzIDEzLjYwNzIgNS45MjY3NiAxMy4zODc4IDUuNzA2ODRDMTMuMTY3OCA1LjQ4NzE5IDEyLjgxMTggNS40ODcxOSAxMi41OTE4IDUuNzA2ODRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K';
      
      const finalIconSrc = iconSrc && typeof iconSrc === 'string' && iconSrc.startsWith('data:image') 
        ? iconSrc 
        : defaultIcon;

      iconEl.src = finalIconSrc;
      
      const iconComponent = model.findType('image-icon')?.[0];
      if (iconComponent) {
        iconComponent.addAttributes({ 
          src: finalIconSrc
        });
      }
    }

    // === ОСНОВНЫЕ INLINE СТИЛИ ДЛЯ КНОПКИ ===
    const buttonStyles = {
      // Размеры
      'width': styles['width'] || 'auto',
      'height': styles['height'] || '44px',
      'min-width': styles['min-width'] || '131px',
      'min-height': styles['min-height'] || '40px',
      
      // Цвета
      'border-color': styles['border-color'] || '#2563eb',
      'background-color': styles['background-color'] || '#4170FF',
      'color': styles['color'] || '#FFFFFF',
      
      // Текст
      'font-size': styles['font-size'] || '16px',
      'font-family': "'Montserrat', sans-serif",
      
      // Flex свойства
      'display': 'flex',
      'flex-direction': 'row',
      'align-items': 'center',
      'justify-content': 'center',
      'text-align': 'center',
      
      // Отступы и границы
      'padding': '8px 16px',
      'border': '1px solid',
      'border-radius': '6px',
      'border-width': '1px',
      'border-style': 'solid',
      
      // Прочие
      'cursor': 'pointer',
      'transition': 'background-color 0.2s',
      'box-sizing': 'border-box'
    };

    // === ОБРАБОТКА GAP ===
    const gapX = styles['gap-x'] || '10px';
    const gapY = styles['gap-y'] || '10px';
    const axisTrait = traits.find(t => t.getName() === 'axis');
    const isColumn = axisTrait && axisTrait.getValue() === 'column';
    
    // Устанавливаем gap и flex-direction
    buttonStyles['gap'] = isColumn ? gapY + ' ' + gapX : gapY + ' ' + gapX;
    buttonStyles['flex-direction'] = isColumn ? 'column' : 'row';

    // === ПОЗИЦИЯ ИКОНКИ ===
    const positionTrait = traits.find(t => t.getName() === 'buttonPosition');
    if (iconEl && positionTrait) {
      const position = positionTrait.getValue() || 'left';
      iconEl.style.order = position === 'left' ? '0' : '1';
    }

    // ПРИМЕНЯЕМ ВСЕ СТИЛИ К КНОПКЕ
    Object.entries(buttonStyles).forEach(([prop, value]) => {
      buttonEl.style[prop] = value;
    });

    // === ОБНОВЛЯЕМ СТИЛИ ИКОНКИ ===
    if (iconEl) {
      const iconStyles = {
        'display': 'inline-block',
        'width': '20px',
        'height': '20px',
        'object-fit': 'contain'
      };
      
      Object.entries(iconStyles).forEach(([prop, value]) => {
        iconEl.style[prop] = value;
      });
    }

    // === ОБНОВЛЯЕМ СТИЛИ ТЕКСТА ===
    if (labelEl) {
      const labelStyles = {
        'margin': '0',
        'padding': '0',
        'pointer-events': 'none',
        'font-size': styles['font-size'] || '16px',
        'color': styles['color'] || '#FFFFFF',
        'font-family': "'Montserrat', sans-serif"
      };
      
      Object.entries(labelStyles).forEach(([prop, value]) => {
        labelEl.style[prop] = value;
      });
    }

    // === СОХРАНЯЕМ СТИЛИ В АТРИБУТ ДЛЯ ЭКСПОРТА ===
    const inlineStyles = Object.entries(buttonStyles)
      .map(([key, value]) => \`\${key}: \${value}\`)
      .join('; ');
    
    buttonEl.setAttribute('style', inlineStyles);

    console.log('Button styles applied inline:', buttonStyles);

  } catch (e) {
    console.error('Error updating button:', e);
  }
}

// Функция для принудительного сохранения текста при изменении
function saveTextToComponents(model, text) {
  const labelComponent = model.findType('label-text')?.[0];
  if (labelComponent) {
    labelComponent.set('content', text);
    const childTextTrait = labelComponent.getTrait('text');
    if (childTextTrait) {
      childTextTrait.setValue(text);
    }
  }
  model.set('content', text);
}

// Инициализация при загрузке
if (model && model.getEl()) {
  const selectIconTrait = model.getTrait('selectIcon');
  if (selectIconTrait && !selectIconTrait.getValue()) {
    selectIconTrait.setValue('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxMi4xNjk0IDcuNzg0MTYgMTIuMTQwN0wxMy4zODc4IDYuNTAyNDhDMTMuNjA3MiA2LjI4MjgzIDEzLjYwNzIgNS45MjY3NiAxMy4zODc4IDUuNzA2ODRDMTMuMTY3OCA1LjQ4NzE5IDEyLjgxMTggNS40ODcxOSAxMi41OTE4IDUuNzA2ODRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K');
  }
  
  // При загрузке синхронизируем текст из трейта в компоненты
  const labelTrait = model.getTrait('text');
  if (labelTrait) {
    const text = labelTrait.getValue() || 'Enter text';
    saveTextToComponents(model, text);
  }
  
  updateButton(model);
}

// Слушатели изменений
model.on('change:attributes change:style change:traits load', () => {
  setTimeout(() => updateButton(model), 10);
});

// Особый слушатель для изменения текста - принудительно сохраняем
model.on('change:traits', (model, changed) => {
  if (changed && changed.text) {
    const labelTrait = model.getTrait('text');
    if (labelTrait) {
      const text = labelTrait.getValue() || 'Enter text';
      saveTextToComponents(model, text);
    }
    setTimeout(() => updateButton(model), 10);
  }
});
`,
    //     script: `
    // function updateButton(model) {
    //   console.log('updateButton called:', model.changed);
    //   if (!model || !model.getEl()) {
    //     console.error('No model or button element');
    //     return;
    //   }

    //   const buttonEl = model.getEl();
    //   const traits = model.getTraits();
    //   const styles = model.getStyle() || {};

    //   try {
    //     // === СИНХРОНИЗАЦИЯ ТЕКСТА ===
    //     const labelEl = buttonEl.querySelector('.button-label, .label-text');
    //     const labelTrait = traits.find(t => t.getName() === 'text');

    //     if (labelEl && labelTrait) {
    //       const finalText = labelTrait.getValue() || 'Enter text';
    //       labelEl.textContent = finalText;

    //       const labelComponent = model.findType('label-text')?.[0];
    //       if (labelComponent) {
    //         labelComponent.set('content', finalText);
    //         const childTextTrait = labelComponent.getTrait('text');
    //         if (childTextTrait) {
    //           childTextTrait.setValue(finalText);
    //         }
    //       }
    //       model.set('content', finalText);
    //     }

    //     // === СИНХРОНИЗАЦИЯ ИКОНКИ ===
    //     const iconEl = buttonEl.querySelector('.button-icon');
    //     const selectIconTrait = traits.find(t => t.getName() === 'selectIcon');

    //     if (iconEl && selectIconTrait) {
    //       const iconSrc = selectIconTrait.getValue();
    //       const defaultIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxMi4xNjk0IDcuNzg0MTYgMTIuMTQwN0wxMy4zODc4IDYuNTAyNDhDMTMuNjA3MiA2LjI4MjgzIDEzLjYwNzIgNS45MjY3NiAxMy4zODc4IDUuNzA2ODRDMTMuMTY3OCA1LjQ4NzE5IDEyLjgxMTggNS40ODcxOSAxMi41OTE4IDUuNzA2ODRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K';

    //       const finalIconSrc = iconSrc && typeof iconSrc === 'string' && iconSrc.startsWith('data:image')
    //         ? iconSrc
    //         : defaultIcon;

    //       iconEl.src = finalIconSrc;

    //       const iconComponent = model.findType('image-icon')?.[0];
    //       if (iconComponent) {
    //         iconComponent.addAttributes({
    //           src: finalIconSrc
    //         });
    //       }
    //     }

    //     // === ОСНОВНЫЕ INLINE СТИЛИ ДЛЯ КНОПКИ ===
    //     const buttonStyles = {
    //       // Размеры
    //       'width': styles['width'] || 'auto',
    //       'height': styles['height'] || '44px',
    //       'min-width': styles['min-width'] || '131px',
    //       'min-height': styles['min-height'] || '40px',

    //       // Цвета
    //       'border-color': styles['border-color'] || '#2563eb',
    //       'background-color': styles['background-color'] || '#4170FF',
    //       'color': styles['color'] || '#FFFFFF',

    //       // Текст
    //       'font-size': styles['font-size'] || '16px',

    //       // Flex свойства
    //       'display': 'flex',
    //       'flex-direction': 'row',
    //       'align-items': 'center',
    //       'justify-content': 'center',
    //       'text-align': 'center',

    //       // Отступы и границы
    //       'padding': '8px 16px',
    //       'border': '1px solid',
    //       'border-radius': '6px',

    //       // Прочие
    //       'cursor': 'pointer',
    //       'transition': 'background-color 0.2s',
    //       'font-family': "'Montserrat', sans-serif"
    //     };

    //     // === ОБРАБОТКА GAP ===
    //     const gapX = styles['gap-x'] || '10px';
    //     const gapY = styles['gap-y'] || '10px';
    //     const axisTrait = traits.find(t => t.getName() === 'axis');
    //     const isColumn = axisTrait && axisTrait.getValue() === 'column';

    //     // Устанавливаем gap и flex-direction
    //     buttonStyles['gap'] = isColumn ? gapY + ' ' + gapX : gapY + ' ' + gapX;
    //     buttonStyles['flex-direction'] = isColumn ? 'column' : 'row';

    //     // === ПОЗИЦИЯ ИКОНКИ ===
    //     const positionTrait = traits.find(t => t.getName() === 'buttonPosition');
    //     if (iconEl && positionTrait) {
    //       const position = positionTrait.getValue() || 'left';
    //       iconEl.style.order = position === 'left' ? '0' : '1';
    //     }

    //     // ПРИМЕНЯЕМ ВСЕ СТИЛИ К КНОПКЕ
    //     Object.entries(buttonStyles).forEach(([prop, value]) => {
    //       buttonEl.style[prop] = value;
    //     });

    //     // === ОБНОВЛЯЕМ СТИЛИ ИКОНКИ ===
    //     if (iconEl) {
    //       const iconStyles = {
    //         'display': 'inline-block',
    //         'width': '20px',
    //         'height': '20px',
    //         'object-fit': 'contain'
    //       };

    //       Object.entries(iconStyles).forEach(([prop, value]) => {
    //         iconEl.style[prop] = value;
    //       });
    //     }

    //     // === ОБНОВЛЯЕМ СТИЛИ ТЕКСТА ===
    //     if (labelEl) {
    //       const labelStyles = {
    //         'margin': '0',
    //         'padding': '0',
    //         'pointer-events': 'none',
    //         'font-size': styles['font-size'] || '16px',
    //         'color': styles['color'] || '#FFFFFF'
    //       };

    //       Object.entries(labelStyles).forEach(([prop, value]) => {
    //         labelEl.style[prop] = value;
    //       });
    //     }

    //     console.log('Button styles applied inline:', buttonStyles);

    //   } catch (e) {
    //     console.error('Error updating button:', e);
    //   }
    // }

    // // Функция для принудительного сохранения текста при изменении
    // function saveTextToComponents(model, text) {
    //   const labelComponent = model.findType('label-text')?.[0];
    //   if (labelComponent) {
    //     labelComponent.set('content', text);
    //     const childTextTrait = labelComponent.getTrait('text');
    //     if (childTextTrait) {
    //       childTextTrait.setValue(text);
    //     }
    //   }
    //   model.set('content', text);
    // }

    // // Инициализация при загрузке
    // if (model && model.getEl()) {
    //   const selectIconTrait = model.getTrait('selectIcon');
    //   if (selectIconTrait && !selectIconTrait.getValue()) {
    //     selectIconTrait.setValue('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTkgMEM0LjAyOTQ3IDAgMCA0LjAyOTQ3IDAgOUMwIDEzLjk3MDggNC4wMjk0NyAxOCA5IDE4QzEzLjk3MDggMTggMTggMTMuOTcwOCAxOCA5QzE4IDQuMDI5NDcgMTMuOTcwOCAwIDkgMFpNOSAxNi44OTI3QzQuNjU3NzggMTYuODkyNyAxLjEyNSAxMy4zNDIyIDEuMTI1IDguOTk5OTZDMS4xMjUgNC42NTc3NSA0LjY1Nzc4IDEuMTI0OTYgOSAxLjEyNDk2QzEzLjM0MjIgMS4xMjQ5NiAxNi44NzUgNC42NTc3NiAxNi44NzUgOC45OTk5NkMxNi44NzUgMTMuMzQyMiAxMy4zNDIyIDE2Ljg5MjcgOSAxNi44OTI3Wk0xMi41OTE4IDUuNzA2ODRMNy4zMTEzNiAxMS4wMjA1TDQuOTMzMzkgOC42NDI1M0M0LjcxMzczIDguNDIyODggNC4zNTc2NyA4LjQyMjg4IDQuMTM3NzMgOC42NDI1M0MzLjkxODA4IDguODYyMTkgMy45MTgwOCA5LjIxODI1IDQuMTM3NzMgOS40Mzc5MUw2LjkyMTgzIDEyLjIyMjNDNy4xNDE0OCAxMi40NDE3IDcuNDk3NTQgMTIuNDQxNyA3LjcxNzQ4IDEyLjIyMjNDNy43NDI3OSAxMi4xOTcgNy43NjQ0NyAxMi4xNjk0IDcuNzg0MTYgMTIuMTQwN0wxMy4zODc4IDYuNTAyNDhDMTMuNjA3MiA2LjI4MjgzIDEzLjYwNzIgNS45MjY3NiAxMy4zODc4IDUuNzA2ODRDMTMuMTY3OCA1LjQ4NzE5IDEyLjgxMTggNS40ODcxOSAxMi41OTE4IDUuNzA2ODRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K');
    //   }

    //   // При загрузке синхронизируем текст из трейта в компоненты
    //   const labelTrait = model.getTrait('text');
    //   if (labelTrait) {
    //     const text = labelTrait.getValue() || 'Enter text';
    //     saveTextToComponents(model, text);
    //   }

    //   updateButton(model);
    // }

    // // Слушатели изменений
    // model.on('change:attributes change:style change:traits load', () => {
    //   setTimeout(() => updateButton(model), 10);
    // });

    // // Особый слушатель для изменения текста - принудительно сохраняем
    // model.on('change:traits', (model, changed) => {
    //   if (changed && changed.text) {
    //     const labelTrait = model.getTrait('text');
    //     if (labelTrait) {
    //       const text = labelTrait.getValue() || 'Enter text';
    //       saveTextToComponents(model, text);
    //     }
    //     setTimeout(() => updateButton(model), 10);
    //   }
    // });
    // `,
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M0 5.33334C0 2.38781 2.38781 0 5.33334 0C8.27885 0 10.6667 2.38781 10.6667 5.33334C10.6667 8.27885 8.27885 10.6667 5.33334 10.6667C2.38781 10.6667 0 8.27885 0 5.33334ZM5.33334 9.33334C3.1242 9.33334 1.33334 7.54248 1.33334 5.33334C1.33334 3.1242 3.1242 1.33334 5.33334 1.33334C7.54248 1.33334 9.33334 3.1242 9.33334 5.33334C9.33334 7.54248 7.54248 9.33334 5.33334 9.33334ZM0 24V13.3334H10.6667V24H0ZM1.33334 22.6666V14.6666H9.33334V22.6666H1.33334ZM24 10.6667L18 0L12 10.6667H24ZM21.7203 9.33334L18 2.71964L14.2797 9.33334H21.7203ZM17.3334 24V19.3334H12.6666V18H17.3334V13.3334H18.6666V18H23.3334V19.3334H18.6666V24H17.3334Z" fill="white"/>
</svg>`
  },

  {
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
  },
  // Select Component
  {
    id: 'custom-select',
    type: 'custom-select',
    label: 'Select',
    category: 'Components',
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
  },

  {
    id: 'number-input',
    type: 'Number',
    label: 'Number',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-number-input-wrapper'
      },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'number',
            placeholder: 'Enter number',
            class: 'mui-number-input',
            'data-component-id': 'number-input'
          },
          draggable: false,
          droppable: false,
          editable: true,
          selectable: true
        },
        {
          tagName: 'button',
          attributes: {
            class: 'mui-number-arrow mui-number-arrow-up',
            type: 'button'
          },
          draggable: false,
          content: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 7L6 4.5L3.5 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          tagName: 'button',
          attributes: {
            class: 'mui-number-arrow mui-number-arrow-down',
            type: 'button'
          },
          draggable: false,
          content: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 5L6 7.5L8.5 5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 9L12 5L16 9M16 15L12 19L8 15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [
      {
        id: 'value',
        name: 'value',
        type: 'number',
        label: 'Value',
        changeProp: true
      },
      {
        id: 'min',
        name: 'min',
        type: 'number',
        label: 'Min Value',
        changeProp: true
      },
      {
        id: 'max',
        name: 'max',
        type: 'number',
        label: 'Max Value',
        changeProp: true
      },
      {
        id: 'step',
        name: 'step',
        type: 'number',
        label: 'Step',
        changeProp: true,
        value: 1
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        type: 'text',
        label: 'Text Mask',
        changeProp: true,
        value: 'Enter number'
      }
    ],
    styles: `
.mui-number-input-wrapper {
  position: relative;
  display: inline-block;
  width: var(--width, 140px);
  height: var(--height, 34px);
}

.mui-number-input {
  display: block;
  padding: 8px 32px 8px 12px;
  border: none;
  border-radius: 4px; /* Всегда применяем border-radius */
  background-color: var(--background-color, rgba(255, 255, 255, 0.1));
  color: var(--color, #000000);
  font-size: var(--font-size, 16px);
  font-family: 'Roboto', sans-serif;
  width: 100%;
  height: 100%;
  min-width: var(--min-width, 0px);
  min-height: var(--min-height, 0px);
  max-width: var(--max-width, none);
  max-height: var(--max-height, none);
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.1s ease-in-out, box-shadow 0.1s ease-in-out;
  appearance: none;
}

/* Граница появляется, если задан --border-color */
.mui-number-input[style*="--border-color"] {
  border: 1px solid var(--border-color);
  border-radius: 4px; /* Уточняем для случая с границей */
}

.mui-number-input::-webkit-inner-spin-button,
.mui-number-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.mui-number-input[type='number'] {
  -moz-appearance: textfield;
}

.mui-number-arrow {
  position: absolute;
  right: 4px;
  width: 20px;
  height: 14px;
  background: transparent;
  border: none;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

.mui-number-arrow-up {
  top: 3px;
}

.mui-number-arrow-down {
  bottom: 3px;
}

.mui-number-arrow:hover {
  background: transparent;
}

.mui-number-input:focus {
  border: 1px solid transparent;
  border-radius: 4px; /* Уточняем для фокуса */
  box-shadow: 0px 0px 0px 3px rgba(61, 58, 184, 0.2);
}

.mui-number-input:disabled {
  background-color: rgba(245, 245, 245, 0.5);
  border: none;
  border-radius: 4px; /* Уточняем для disabled */
  cursor: not-allowed;
}
.mui-number-input:disabled + .mui-number-arrow,
.mui-number-arrow:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .mui-number-input {
    padding: 6px 28px 6px 10px;
    font-size: 14px;
    border-radius: 4px; /* Уточняем для мобильных */
  }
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
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '' // Пустое значение, чтобы граница не отображалась
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: 'rgba(255, 255, 255, 0.1)'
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
              default: 140,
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
              default: 0,
              units: ['px']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 0,
              units: ['px']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: 0,
              units: ['px', '%']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 0,
              units: ['px']
            }
          ]
        },
        {
          id: 'number-text',
          name: 'Number Text',
          open: false,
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
              name: 'Text Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF'
            }
          ]
        }
      ]
    },
    script: `
function updateNumberInput(model) {
  console.log('updateNumberInput called:', model.changed);
  const wrapper = model.getEl();
  const input = wrapper.querySelector('.mui-number-input');
  if (!input) {
    console.error('Input element not found');
    return;
  }
  const traits = model.getTraits();
  const value = traits.find(t => t.getName() === 'value')?.getValue() || 0;
  const min = traits.find(t => t.getName() === 'min')?.getValue() || 0;
  const max = traits.find(t => t.getName() === 'max')?.getValue() || 100;
  const step = traits.find(t => t.getName() === 'step')?.getValue() || 1;
  const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter placeholder';
  const disabled = traits.find(t => t.getName() === 'disabled')?.getValue() || false;
  
  if (value !== undefined && !isNaN(value)) input.value = value;
  if (min !== undefined) input.setAttribute('min', min);
  else input.removeAttribute('min');
  if (max !== undefined) input.setAttribute('max', max);
  else input.removeAttribute('max');
  input.setAttribute('step', step);
  input.setAttribute('placeholder', placeholder);
  input.toggleAttribute('disabled', disabled);
  
  const arrows = wrapper.querySelectorAll('.mui-number-arrow');
  arrows.forEach(arrow => arrow.toggleAttribute('disabled', disabled));
  
  const styles = model.getStyle();
  if (styles['border-color']) input.style.setProperty('--border-color', styles['border-color']);
  if (styles['background-color']) input.style.setProperty('--background-color', styles['background-color']);
  if (styles['font-size']) input.style.setProperty('--font-size', styles['font-size']);
  if (styles['color']) input.style.setProperty('--color', styles['color']);
  if (styles['width']) wrapper.style.setProperty('--width', styles['width']);
  if (styles['height']) wrapper.style.setProperty('--height', styles['height']);
  if (styles['min-width']) wrapper.style.setProperty('--min-width', styles['min-width']);
  if (styles['min-height']) wrapper.style.setProperty('--min-height', styles['min-height']);
  if (styles['max-width']) wrapper.style.setProperty('--max-width', styles['max-width']);
  if (styles['max-height']) wrapper.style.setProperty('--max-height', styles['max-height']);
  
  console.log('Updated number input:', { value, min, max, step, placeholder, disabled });
}

function handleInputChange(event, model, editor) {
  const value = event.target.valueAsNumber;
  console.log('Input changed:', value);
  if (!isNaN(value)) {
    model.getTrait('value')?.setValue(value);
    // editor.Modal.open({ title: 'Input Updated', content: \`New value: \${value}\` });
  }
}

function handleArrowClick(direction, model, input, event) {
  event.preventDefault();
  event.stopPropagation();
  if (input.disabled) return;
  const step = parseFloat(input.getAttribute('step') || '1');
  const min = parseFloat(input.getAttribute('min'));
  const max = parseFloat(input.getAttribute('max'));
  let currentValue = parseFloat(input.value) || 0;
  
  if (direction === 'up') {
    currentValue = currentValue + step;
    if (max !== undefined && currentValue > max) currentValue = max;
  } else if (direction === 'down') {
    currentValue = currentValue - step;
    if (min !== undefined && currentValue < min) currentValue = min;
  }
  
  input.value = currentValue;
  if (!isNaN(currentValue)) {
    model.getTrait('value')?.setValue(currentValue);
    input.dispatchEvent(new Event('input')); // Вызываем событие input для синхронизации
  }
  console.log('Arrow clicked:', { direction, newValue: currentValue });
}

if (model && model.getEl()) {
  console.log('Initial updateNumberInput call');
  updateNumberInput(model);
  const wrapper = model.getEl();
  const input = wrapper.querySelector('.mui-number-input');
  
  // Удаляем существующие слушатели, чтобы избежать дублирования
  const newInput = input.cloneNode(true);
  input.replaceWith(newInput);
  
  newInput.addEventListener('input', (event) => handleInputChange(event, model, editor));
  
  const upArrow = wrapper.querySelector('.mui-number-arrow-up');
  const downArrow = wrapper.querySelector('.mui-number-arrow-down');
  
  // Удаляем старые слушатели
  const newUpArrow = upArrow.cloneNode(true);
  const newDownArrow = downArrow.cloneNode(true);
  upArrow.replaceWith(newUpArrow);
  downArrow.replaceWith(newDownArrow);
  
  newUpArrow.addEventListener('click', (event) => handleArrowClick('up', model, newInput, event));
  newDownArrow.addEventListener('click', (event) => handleArrowClick('down', model, newInput, event));
}

model.on('change:value change:min change:max change:step change:placeholder change:disabled', () => {
  console.log('Trait changed, updating number input');
  updateNumberInput(model);
});
model.on('style:property:change', () => {
  console.log('Style property changed');
  updateNumberInput(model);
});
`
  },

  {
    id: 'custom-link',
    type: 'mui-link',
    label: 'Link',
    category: 'Main',
    content: {
      tagName: 'a',
      attributes: {
        href: '#',
        class: 'mui-link',
        'data-component-id': 'custom-link',
        target: '_self'
      },
      content: 'Link', // Этот текст должен отображаться
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="22" height="14" viewBox="0 0 22 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7 13C4.17157 13 2.75736 13 1.87868 12.1213C1 11.2426 1 9.8284 1 7C1 4.17157 1 2.75736 1.87868 1.87868C2.75736 1 4.17157 1 7 1C9.8284 1 11.2426 1 12.1213 1.87868C13 2.75736 13 4.17157 13 7" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 7C9 9.8284 9 11.2426 9.8787 12.1213C10.7574 13 12.1716 13 15 13C17.8284 13 19.2426 13 20.1213 12.1213C21 11.2426 21 9.8284 21 7C21 4.17157 21 2.75736 20.1213 1.87868C19.2426 1 17.8284 1 15 1" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [
      {
        id: 'href',
        name: 'href',
        type: 'text',
        label: 'URL',
        changeProp: true,
        value: '#'
      },
      // {
      //   id: 'text',
      //   name: 'text',
      //   type: 'text',
      //   label: 'Text',
      //   changeProp: true,
      //   value: 'Link'
      // },
      {
        id: 'target',
        name: 'target',
        type: 'select',
        label: 'Open Where',
        changeProp: true,
        value: '_self',
        options: [
          { id: '_self', name: 'Current Tab', value: '_self' },
          { id: '_blank', name: 'New Tab', value: '_blank' },
          { id: '_parent', name: 'Parent Frame', value: '_parent' },
          { id: '_top', name: 'Top Frame', value: '_top' }
        ]
      }
    ],
    styles: `
    .mui-link {
      display: inline-block;
      height: fit-content;
      font-size: var(--font-size, 16px);
      font-weight: var(--font-weight, 400);
      color: var(--color, #4170FF);
      text-decoration: none;
      font-family: 'Roboto', sans-serif;
      transition: color 0.2s, text-decoration 0.2s;
      padding: 4px 8px;
      border-radius: 4px;
    }
    .mui-link:hover {
      color: #4170FF;
      text-decoration: underline;
    }
    .mui-link:visited {
      color: #4170FF;
    }
    .mui-link:active {
      color: #4170FF;
    }
    @media (max-width: 600px) {
      .mui-link {
        font-size: 14px;
        padding: 3px 6px;
      }
    }
  `,
    styleConfig: {
      sectors: [
        {
          id: 'link-style',
          name: 'Link Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#4170FF'
            }
          ]
        }
      ]
    },
    script: `
function updateLink(model) {
  const link = model.getEl();
  if (!link) {
    console.warn('Link element not found yet');
    return;
  }

  try {
    // Получаем значения traits с дефолтами
    const href = model.getTrait('href')?.getValue() || '#';
    const text = model.getTrait('text')?.getValue() || 'Link';
    const target = model.getTrait('target')?.getValue() || '_self';

    // Устанавливаем атрибуты и текст
    link.setAttribute('href', href);
    link.textContent = 'Link'; // Это перезаписывает content из конфигурации
    link.setAttribute('target', target);

    // Обновляем стили из styleConfig с дефолтами
    const styles = model.getStyle() || {};
    const defaultStyles = {
      'font-size': '16px',
      'color': '#4170FF'
    };
    link.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
    link.style.setProperty('--color', styles['color'] || defaultStyles['color']);

    console.log('Updated link:', { href, text, target });
  } catch (error) {
    console.error('Error updating link:', error);
  }
}

// Ждем полной инициализации компонента
model.on('loaded', () => {
  console.log('Component loaded, updating link');
  updateLink(model);
});

// Слушаем изменения traits и стилей
model.on('change:attributes:href change:attributes:text change:attributes:target change:style', () => {
  console.log('Attributes or styles changed, updating link');
  updateLink(model);
});

// Обновление при рендере элемента на канвасе
model.on('render', () => {
  console.log('Render event fired, updating link');
  setTimeout(() => updateLink(model), 10); // Небольшая задержка для гарантии рендера
});

// Инициализация при создании
setTimeout(() => updateLink(model), 0);
`
  },

  {
    id: '10',
    type: 'mui-download',
    label: 'Download',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: { class: 'mui-download-wrapper', 'data-component-id': '10' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'mui-download-file-row' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'mui-download-file-container' },
              components: [
                {
                  tagName: 'span',
                  attributes: { class: 'mui-download-file-name' },
                  content: 'File name',
                  draggable: false
                },
                {
                  tagName: 'button',
                  attributes: {
                    class: 'mui-download-remove-btn',
                    type: 'button'
                  },
                  content: 'x',
                  draggable: false,
                  droppable: false
                }
              ],
              draggable: false
            },
            {
              tagName: 'span',
              attributes: { class: 'mui-download-file-size' },
              content: '',
              draggable: false
            },
            {
              tagName: 'button',
              attributes: {
                class: 'mui-download-add-btn',
                type: 'button',
                disabled: 'true'
              },
              draggable: false,
              droppable: false
            }
          ],
          draggable: false
        },
        {
          tagName: 'div',
          attributes: { class: 'mui-download-button-row' },
          components: [
            {
              tagName: 'button',
              attributes: { class: 'mui-download-choose-btn', type: 'button' },
              content: 'Choose a File',
              draggable: false,
              droppable: false
            },
            {
              tagName: 'input',
              attributes: {
                class: 'mui-download-input',
                type: 'file',
                style: 'display: none;'
              },
              draggable: false,
              droppable: false
            }
          ],
          draggable: false
        }
      ],
      draggable: false,
      editable: true,
      selectable: true,
      droppable: false
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 9L3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3L19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5L21 9M7 16L12 21M12 21L17 16M12 21L12 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [
      {
        id: 'multiple',
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Files',
        changeProp: true,
        value: false
      }
    ],
    styles: `
    .mui-download-wrapper {
      display: flex;
      flex-direction: column;
      gap: 35px;
      padding: 16px;
      background: transparent;
      border-radius: 8px;
      width: 100%;
      min-width: 252px;
      max-width: 100vw;
      box-sizing: border-box;
      font-family: 'Roboto', sans-serif;
      border: none !important;
    }
    .mui-download-file-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width:252px;
      width: auto;
      background: transparent;
      justify-content: space-between;
    }
    .mui-download-file-container {
      display: flex;
      align-items: center;
      border: 1px solid #FFFFFF26;
      border-radius: 4px;
      padding: 4px 8px;
      background: transparent;
      height:34px;
      gap: 0px;
    }
    .mui-download-file-name {
      flex-grow: 1;
      font-size: 16px;
      color: #ffffff;
      background: transparent;
      max-width: 80px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mui-download-file-size {
      font-size: 14px;
      color: #cccccc;
      background: transparent;
    }
    .mui-download-remove-btn {
      background: transparent;
      color: #ffffff;
      padding: 4px 8px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-family: 'Roboto', sans-serif;
    }
    .mui-download-remove-btn:hover {
      background: #ffffff1a;
    }
    .mui-download-add-btn {
      background: transparent;
      width: 48px;
      height: 38px;
      border: 1px solid #FFFFFF26;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0;
      font-family: 'Roboto', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      background-image: url('data:image/svg+xml;utf8,<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.7498 0C9.1295 0 9.4434 0.28201 9.4931 0.64808L9.5 0.74985L9.5012 8H16.7543C17.1685 8 17.5043 8.3358 17.5043 8.75C17.5043 9.1297 17.2221 9.4435 16.8561 9.4932L16.7543 9.5H9.5012L9.5032 16.7491C9.5033 17.1633 9.1676 17.4993 8.7534 17.4993C8.3737 17.4993 8.0598 17.2173 8.0101 16.8512L8.0032 16.7494L8.0012 9.5H0.752197C0.337977 9.5 0.00219727 9.1642 0.00219727 8.75C0.00219727 8.3703 0.284347 8.0565 0.650427 8.0068L0.752197 8H8.0012L8 0.75015C7.9999 0.33594 8.3356 0 8.7498 0Z" fill="%23596471"/></svg>');
      background-position: center;
      background-repeat: no-repeat;
      background-size: 18px 18px;
    }
    .mui-download-add-btn:disabled {
      background: transparent;
      border: 1px solid #FFFFFF26;
      cursor: not-allowed;
      background-image: url('data:image/svg+xml;,<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.7498 0C9.1295 0 9.4434 0.28201 9.4931 0.64808L9.5 0.74985L9.5012 8H16.7543C17.1685 8 17.5043 8.3358 17.5043 8.75C17.5043 9.1297 17.2221 9.4435 16.8561 9.4932L16.7543 9.5H9.5012L9.5032 16.7491C9.5033 17.1633 9.1676 17.4993 8.7534 17.4993C8.3737 17.4993 8.0598 17.2173 8.0101 16.8512L8.0032 16.7494L8.0012 9.5H0.752197C0.337977 9.5 0.00219727 9.1642 0.00219727 8.75C0.00219727 8.3703 0.284347 8.0565 0.650427 8.0068L0.752197 8H8.0012L8 0.75015C7.9999 0.33594 8.3356 0 8.7498 0Z" fill="%23596471"/></svg>');
      background-position: center;
      background-repeat: no-repeat;
      background-size: 18px 18px;
    }
    .mui-download-button-row {
      display: flex;
      justify-content: flex-start;
    }
    .mui-download-choose-btn {
  background: transparent;
  color: #ffffff;
  padding: 10px 20px;
  border: 1px solid #FFFFFF26;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-family: 'Roboto', sans-serif;
  transition: background-color 0.2s, transform 0.2s;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
}
    .mui-download-choose-btn:hover {
      background: #ffffff1a;
      transform: translateY(-2px);
    }
    @media (max-width: 600px) {
      .mui-download-wrapper {
        padding: 12px;
        min-width: 252px;
      }
      .mui-download-choose-btn {
        width: 100%;
      }
    }
  `,
    styleConfig: {
      sectors: [
        {
          id: 'file-style',
          name: 'File Style',
          open: true,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px', 'rem'],
              default: 1,
              selector:
                '.mui-download-file-container, .mui-download-add-btn, .mui-download-choose-btn'
            },
            {
              id: 'border-style',
              name: 'Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { value: 'solid', name: 'Solid', id: 'solid' },
                { value: 'dashed', name: 'Dashed', id: 'dashed' },
                { value: 'dotted', name: 'Dotted', id: 'dotted' },
                { value: 'none', name: 'None', id: 'none' }
              ],
              default: 'solid',
              selector:
                '.mui-download-file-container, .mui-download-add-btn, .mui-download-choose-btn'
            },
            {
              id: 'file-name-max-width',
              name: 'File Name Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'auto'],
              default: 'auto',
              selector: '.mui-download-file-name'
            }
          ]
        },
        {
          id: 'button-style',
          name: 'Button Style',
          properties: [
            {
              id: 'button-background-color',
              name: 'Background Color',
              property: 'background',
              type: 'color',
              default: 'transparent',
              selector:
                '.mui-download-choose-btn, .mui-download-add-btn, .mui-download-remove-btn'
            },
            {
              id: 'button-border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#FFFFFF26',
              selector: '.mui-download-choose-btn, .mui-download-add-btn'
            },
            {
              id: 'button-border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 1,
              selector: '.mui-download-choose-btn, .mui-download-add-btn'
            }
          ]
        },
        {
          id: 'button-dimension',
          name: 'Button Dimension',
          open: false,
          properties: [
            {
              id: 'button-width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%'],
              default: 200,
              selector: '.mui-download-choose-btn'
            },
            {
              id: 'button-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 34,
              selector: '.mui-download-choose-btn'
            },
            {
              id: 'add-button-width',
              name: 'Add Button Width',
              property: 'width',
              type: 'number',
              units: ['px'],
              default: 48,
              selector: '.mui-download-add-btn'
            },
            {
              id: 'add-button-height',
              name: 'Add Button Height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 38,
              selector: '.mui-download-add-btn'
            }
          ]
        },
        {
          id: 'file-dimension',
          name: 'File Dimension',
          open: false,
          properties: [
            {
              id: 'file-row-width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%'],
              default: 'auto',
              selector: '.mui-download-file-row'
            },
            {
              id: 'file-row-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', 'auto'],
              default: 'auto',
              selector: '.mui-download-file-row'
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
              units: ['px', '%', 'auto'],
              default: 'auto'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', 'auto'],
              default: 'auto'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px'],
              default: 252
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px'],
              default: 80
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%', 'auto'],
              default: 'auto'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'auto'],
              default: 200
            }
          ]
        },
        {
          id: 'text',
          name: 'Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-download-file-name, .mui-download-choose-btn'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff',
              selector: '.mui-download-file-name, .mui-download-choose-btn'
            }
          ]
        }
      ]
    }
  },
  // Upload Component
  {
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
  },

  {
    id: 'view-document',
    type: 'view-document',
    label: 'View Doc',
    category: 'Basic',
    icon: `<svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 11H7M14 11H10" stroke="white" stroke-linecap="round"/>
<path d="M14 7H13M10 7H6" stroke="white" stroke-linecap="round"/>
<path d="M6 15H11" stroke="white" stroke-linecap="round"/>
<path d="M1 13V9C1 5.22876 1 3.34315 2.17157 2.17157C3.34315 1 5.22876 1 9 1H11C14.7712 1 16.6569 1 17.8284 2.17157C18.4816 2.82476 18.7706 3.69989 18.8985 5M19 9V13C19 16.7712 19 18.6569 17.8284 19.8284C16.6569 21 14.7712 21 11 21H9C5.22876 21 3.34315 21 2.17157 19.8284C1.51839 19.1752 1.22937 18.3001 1.10149 17" stroke="white" stroke-linecap="round"/>
</svg>
`,
    content: {
      tagName: 'div',
      attributes: { class: 'view-document' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'file',
            class: 'view-document-input',
            accept:
              'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif',
            style: 'display: none;'
          },
          draggable: false,
          editable: false,
          selectable: false
        },
        {
          tagName: 'div',
          attributes: { class: 'view-document-header' },
          components: [
            {
              tagName: 'img',
              attributes: {
                class: 'view-document-icon',
                src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDYiIGhlaWdodD0iNDYiIHZpZXdCb3g9IjAgMCA0NiA0NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMu b3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzEwMF8xMjg4NykiPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaX AtcnVsZT0iZXZlbm9kZCIgZD0iTTEwLjQ1NzIgMC4wMDEyNTg4NUgzMi4yMTA5TDQ2LjAwMDEgMTIuMjc3NVY0MC44Mjk4QzQ2LjAwMDEgNDMuNjY 1NyA0My4xNjM1IDQ2IDM5LjcxNzIgNDZIMTAuNDU3MkM3LjAwOTkzIDQ2IDQuMTc0MzIgNDMuNjczNyA0LjE3NDMyIDQwLjgyOThWNS4xNzEzNUM0 LjE3NDMyIDIuMzI3NDkgNy4wMDEzIDAuMDAxMjU4ODUgMTAuNDU3MiAwLjAwMTI1ODg1WiIgZmlsbD0iI0U0NEI0RCIvPgo8cGF0aCBmaWxsLXJ1 bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTM3LjI2MjEgMTEuOTk1MUgzNy4yTDQ2LjAwMDEgMTYuOTczVjEyLjI5MTZIND AuMDYwOUMzOS4wMjc1IDEyLjI3ODEgMzguMDk0MyAxMi4xNzcgMzcuMjYyMSAxMS45OTUxWiIgZmlsbD0iI0NENDQ0NSIvPgo8cGF0aCBmaWxs LXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTMyLjIxMDkgMEw0NiAxMi4yNzYxVjEyLjI5MTZINDAuMDYwOEMzNS4xMzY1 IDEyLjIyNyAzMi40ODU1IDEwLjE4NzkgMzIuMjEwOSA2Ljc3MjM1VjBaIiBmaWxsPSIjRkJDRkQwIi8+CjxwYXRoIGQ9Ik0wIDM4LjgzMzZWMjIu Nzg0M0wwLjAwMzA1OTM4IDIzLjY3MTBDMC4wNzYwNDc1IDIxLjE5MjIgMS41NjkxNCAyMCAzLjM4MzI0IDIwSDQuMTc0MDlWMjQuNTQ4Nkg0MS42 NDg4QzQzLjA1NDEgMjQuNTQ4NiA0NC4yMDI2IDI1LjQ5MzYgNDQuMjAyNiAyNi42NVYzOC44MzM2QzQ0LjIwMjYgMzkuOTg3MSA0My4wNTA2IDQ wLjkzNTEgNDEuNjQ4OCA0MC45MzUxSDIuNTUzODJDMS4xNTE3NSAzOS45ODg5IDAgMzkuOTg4OSAwIDM4LjgzMzZaIiBmaWxsPSIjQ0Q0NDQ1Ii 8+CjxwYXRoIGQ9Ik0xNS42NzM3IDIxLjYxMTlDMTUuNTUxOCAyMS42MTE5IDE1LjQzMTEgMjEuNTkyMSAxNS4zMTg0IDIxLjU1MzdDMTUuMjA1O CAyMS41MTUzIDE1LjEwMzUgMjEuNDU5IDE1LjAxNzMgMjEuMzg4MUMxNC45MzExIDIxLjMxNzIgMTQuODYyNyAyMS4yMzI5IDE0LjgxNiAyMS4x NDAyQzE0Ljc2OTQgMjEuMDQ3NiAxNC43NDU0IDIwLjk0ODIgMTQuNzQ1NCAyMC44NDc5QzE0Ljc0NTQgMjAuNzQ3NiAxNC43Njk0IDIwLjY0ODIg MTQuODE2IDIwLjU1NTVDMTQuODYyNyAyMC40NjI4IDE0LjkzMTEgMjAuMzc4NiAxNS4wMTczIDIwLjMwNzdDMTUuMTAzNSAyMC4yMzY3IDE1LjIw NTggMjAuMTgwNCAxNS4zMTg0IDIwLjE0MjBDMTUuNDMxMSAyMC4xMDM3IDE1LjU1MTggMjAuMDgzOSAxNS42NzM3IDIwLjA4MzlaTTMzLjUwMjkg MjEuNjExOUMzMy42MjQ4IDIxLjYxMTkgMzMuNzQ1NiAyMS41OTIxIDMzLjg1ODIgMjEuNTUzN0MzMy45NzA4IDIxLjUxNTMgMzQuMDczMiAyMS 40NTkgMzQuMTU5NCAyMS4zODgxQzM0LjI0NTYgMjEuMzE3MiAzNC4zMTQgMjEuMjMyOSAzNC4zNjA2IDIxLjE0MDJDMzQuNDA3MiAyMS4wNDc2 IDM0LjQzMTIgMjAuOTQ4MiAzNC40MzEyIDIwLjg0NzlDMzQuNDMxMiAyMC43NDc2IDM0LjQwNzIgMjAuNjQ4MiAzNC4zNjA2IDIwLjU1NTVDMz QuMzE0IDIwLjQ2MjggMzQuMjQ1NiAyMC4zNzg2IDM0LjE1OTQgMjAuMzA3N0MzNC4wNzMyIDIwLjIzNjcgMzMuOTcwOCAyMC4xODA0IDMzLjg1 ODIgMjAuMTQyMEMzMy43NDU2IDIwLjEwMzcgMzMuNjI0OCAyMC4wODM5IDMzLjUwMjkgMjAuMDgzOUgxNS42NzM3WiBNMTUuNjczNyAxNi4yOTEy QzE1LjQyNzUgMTYuMjkxMiAxNS4xOTE0IDE2LjIxMDcgMTUuMDE3MyAxNi4wNjc0QzE0Ljg0MzIgMTUuOTI0MiAxNC43NDU0IDE1LjcyOTggMT QuNzQ1NCAxNS41MjcyQzE0Ljc0NTQgMTUuMzI0NiAxNC44NDMyIDE1LjEzMDMgMTUuMDE3MyAxNC45ODcwQzE1LjE5MTQgMTQuODQzOCAxNS40 Mjc1IDE0Ljc2MzMgMTUuNjczNyAxNC43NjMzSDM0LjUwMDNDMzQuNzQ2NSAxNC43NjMzIDM0Ljk4MjYgMTQuODQzOCAzNS4xNTY3IDE0Ljk4Nz BDMzUuMzMwOCAxNS4xMzAzIDM1LjQyODYgMTUuMzI0NiAzNS40Mjg2IDE1LjUyNzJDMzUuNDI4NiAxNS43Mjk4IDM1LjMzMDggMTUuOTI0MiAz NS4xNTY3IDE2LjA2NzRDMzQuOTgyNiAxNi4yMTA3IDM0Ljc0NjUgMTYuMjkxMiAzNC41MDAzIDE2LjI5MTJIMTUuNjczN1oiIGZpbGw9IiM5Nj MyMzIiLz4KPHBhdGggZD0iTTEuMjM3NzkgMjQuODMxNFYzOC43NDM1QzEuMjM3NzkgMzkuNDQ0MiAxLjkzNDkgNDAuMDE4MyAyLjc4NzA0IDQw LjAxODNINDEuNTM5M0M0Mi4zOTE0IDQwLjAxODMgNDMuMDg4NCAzOS40NDQ3IDQzLjA4ODQgMzguNzQzNVYyNi43NDA2QzQzLjA4ODQgMjYuMDM5 NSA0Mi4zOTA0IDI1LjQ2NTggNDEuNTM5MyAyNS40NjU4SDQuMTQwMTZDMi43NjE0NyAyNS40NTcyIDIuMDAwMTMgMjUuMzE4NSAxLjIzNzc5IDI0 LjgzMTRaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTQuODk3NCAzNC4zMjc3SDEzLjAzNjFWMzYuMTA2NkgxMC4xNzI5VjI4Ljc0MzJIMT Qu NjgyNkMxNi43MzQ4IDI4Ljc0MzIgMTcuNzYwNyAyOS42NTA1IDE3Ljc2MDcgMzEuNDY0OEMxNy43NjA3IDMyLjQ2MjMgMTcuNDkzNSAzMy4yMDA3 IDE2Ljk1OTEgMzMuNjc5N0MxNi43NTg2IDMzLjg2MDMgMTYuNDgyIDM0LjAxMzUgMTYuMTI4NyAzNC4xMzkxQzE1Ljc3NTUgMzQuMjY0NyAxNS 4zNjUyIDM0LjMyNzcgMTQuODk3NCAzNC4zMjc3Wk0xMy4wMzYxIDMwLjYyODNWMzIuNDQyNkgxMy42OTQ5QzE0LjAzODUgMzIuNDQyNiAxNC4yO DkwIDMyLjQxMzIgMTQuNDQ2NCAzMi4zNTQzQzE0LjYwNDAgMzIuMjk1NCAxNC42ODI2IDMyLjE1OTkgMTQuNjgyNiAzMS45NDc4VjMxLjEyMzJD MTQuNjgyNiAzMC45MTEgMTQuNjA0MCAzMC43NzU2IDE0LjQ0NjQgMzAuNzE2N0MxNC4yODkwIDMwLjY1NzggMTQuMDM4NSAzMC42MjgzIDEzLjY 5NDkgMzAuNjI4M0gxMy4wMzYxWk0xOC44MzQ2IDM2LjEwNjZWMjguNzQzMkg yMi44NDM0QzI0LjQ1NjMgMjguNzQzMiAyNS41NjM1IDI5LjAyNi AyNi4xNjQ5IDI5LjU5MTZD MjYuNzY2MSAzMC4xNTcgMjcuMDY2OSAzMS4xMDE2IDI3LjA2NjkgMzIuNDI0OUMyNy4wNjY5IDMzLjc0ODQgMjYuNzY2MSAzNC42OTI4IDI2LjE 2NDkgMzUuMjU4NEMyNS41NjM1IDM1LjgyMzkgMjQuNDU2MyAzNi4xMDY2IDIyLjg0MzQgMzYuMTA2NkgxOC44MzQ2Wk0yMi44ODY0IDMwLjYyOD NIMjEuNjk3OVYzNC4yMjE3SDIyLjg4NjRDMjMuMjc3NyAzNC4yMjE3IDIzLjU2MTUgMzQuMTg0MyAyMy43MzgwIDM0LjEwOThDMjMuOTE0NiAz NC4wMzUxIDI0LjAwMzEgMzMuODY0MiAyNC4wMDMxIDMzLjU5NzJWMzEuMjUyN0MyNC4wMDMxIDMwLjk4NTggMjMuOTE0NiAzMC44MTQ4IDIzLj czODAgMzAuNzQwM0MyMy41NjE1IDMwLjY2NTcgMjMuMjc3NyAzMC42MjgzIDIyLjg4NjQgMzAuNjI4M1pNMzMuNTgxMSAzMy4zNzMzSDMxLjE0Nz BW MzYuMTA2Nkg yOC4yODM2VjI4Ljc0MzJIMzQuMTUzN0wzMy43OTU4IDMwLjYyODNIMzEuMTQ3VjMxLjYxOEgzMy41ODExVjMzLjM3MzNaIiBmaWxsPSIjMUE xQTFBIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTAwXzEyODg3Ij4KPHJlY3Qgd2lkdGg9IjQ2IiBoZWlnaHQ9IjQ2IiBmaWxs PSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo='
              },
              draggable: false,
              editable: false,
              selectable: false
            },
            {
              tagName: 'span',
              attributes: { class: 'file-name' },
              content: 'No file selected',
              draggable: false,
              editable: false,
              selectable: false
            },
            {
              tagName: 'img',
              attributes: {
                class: 'upload-button',
                src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iMjMiIHZpZXdCb3g9IjAgMCAyNSAyMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEuNjcxNDcgMTQuNjI4OUMxLjg3MTA1IDE0LjYyODkgMi4wNjI0NiAxNC43MTU1IDIuMjAzNTkgMTQuODY5NkMyLjM0NDcxIDE1LjAyMzggMi40MjQgMTUuMjMyOSAyLjQyNCAxNS40NTA4VjE5LjU2MDZDMi40MjQgMTkuOTk2NSAyLjU4MjU2IDIwLjQxNDcgMi44NjQ4MSAyMC43MjMwQzMuMTQ3MDcgMjEuMDMxMyAzLjUyOTg4IDIxLjIwNDQgMy45MjkwNSAyMS4yMDQ0SDIxLjk4OTdDMjIuMzg4OCAyMS4yMDQ0IDIyLjc3MTYgMjEuMDMxMyAyMy4wNTM5IDIwLjcyMzBDMjMuMzM2MSAyMC40MTQ3IDIzLjQ5NDcgMTkuOTk2NSAyMy40OTQ3IDE5LjU2MDZWMTUuNDUwOEMyMy40OTQ3IDE1LjIzMjkgMjMuNTc0IDE1LjAyMzggMjMuNzE1MSAxNC44Njk2QzIzLjg1NjIgMTQuNzE1NSAyNC4wNDc2IDE0LjYyODkgMjQuMjQ3MiAxNC42Mjg5QzI0LjQ0NjggMTQuNjI4OSAyNC42MzgyIDE0LjcxNTUgMjQuNzc5MyAxNC44Njk2QzI0LjkyMDUgMTUuMDIzOCAyNC45OTk4IDE1LjIzMjkgMjQuOTk5OCAxNS40NTA4VjE5LjU2MDZDMjQuOTk5OCAyMC40MzI1IDI0LjY4MjYgMjEuMjY4OCAyNC4xMTgxIDIxLjg4NTRDMjMuNTUzNiAyMi41MDE5IDIyLjc4ODAgMjIuODQ4MyAyMS45ODk3IDIyLjg0ODNIMy45MjkwNUMzLjEzMDcyIDIyLjg0ODMgMi4zNjUwOSAyMi41MDE5IDEuODAwNTggMjEuODg1NEMxLjIzNjA4IDIxLjI2ODggMC45MTg5NDUgMjAuNDMyNSAwLjkxODk0NSAxOS41NjA2VjE1LjQ1MDhDMC45MTg5NDUgMTUuMjMyOSAwLjk5ODIyOSAxNS4wMjM4IDEuMTM5MzUgMTQuODY5NkMxLjI4MDQ4IDE0LjcxNTUgMS40NzE4OSAxNC42Mjg5IDEuNjcxNDcgMTQuNjI4OVoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xMi40Mjc1IDE3Ljg0MjdDMTIuNDk3NCAxNy45MTkzIDEyLjU4MDQgMTcuOTggMTIuNjcxOSAxOC4wMjE0QzEyLjc2MzMgMTguMDYyOSAxMi44NjEzIDE4LjA4NDIgMTIuOTYwMyAxOC4wODQyQzEzLjA1OTMgMTguMDg0MiAxMy4xNTczIDE4LjA2MjkgMTMuMjQ4NyAxOC4wMjE0QzEzLjM0MDEgMTcuOTgwIDEzLjQzMjEgMTcuOTE5MyAxMy40OTMxIDE3Ljg0MjdMMTguMDA4MiAxMi45MTExQzE4LjE0OTUgMTIuNzU2NyAxOC4yMjg5IDEyLjU0NzQgMTguMjI4OSAxMi4zMjkxQzE4LjIyODkgMTIuMTEwOSAxOC4xNDk1IDExLjkwMTUgMTguMDA4MiAxMS43NDcyQzE3Ljg2NjkgMTEuNTkyOSAxNy42NzUzIDExLjUwNjIgMTcuNDc1NCAxMS41MDYyQzE3LjI3NTYgMTEuNTA2MiAxNy4wODM5IDExLjU5MjkgMTYuOTQyNiAxMS43NDcyTDEzLjcxMjggMTUuMjc2NlYwLjgyMTk0M0MxMy43MTI4IDAuNjAzOTUgMTMuNjMzNSAwLjM5NDg4NSAxMy40OTI0IDAuMjQwNzQxQzEzLjM1MTMgMC4wODY1OTcyIDEzLjE1OTkgMCAxMi45NjAzIDBDMTIuNzYwNyAwIDEyLjU2OTMgMC4wODY1OTcyIDEyLjQyODIgMC4yNDA3NDFDMTIuMjg3IDAuMzk0ODg1IDEyLjIwNzggMC42MDM5NSAxMi4yMDc4IDAuODIxOTQzVjE1LjI3NjZMOS45Nzc5MSAxMS43NDcyQzguODM2MTEgMTEuNTkyOSA4LjY0NDk2IDExLjUwNjIgOC40NDUxMyAxMS41MDYyQzguMjQ1MjkgMTEuNTA2MiA4LjA1MzY0IDExLjU5MjkgNy45MTIzNCAxMS43NDcyQzcuNzcxMDMgMTEuOTAxNSA3LjY5MTY1IDEyLjExMDkgNy42OTE2NSAxMi4zMjkxQzcuNjkxNjUgMTIuNTQ3NCA3Ljc3MTAzIDEyLjc1NjcgNy45MTIzNCAxMi45MTExTDEyLjQyNzUgMTcuODQyN1oiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
              }
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'fileType',
        name: 'fileType',
        label: 'Type',
        type: 'select',
        options: [
          {
            id: 'pdf-docs-xlsx-images',
            value:
              'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif',
            name: 'PDF, DOCX, XLSX & Images'
          },
          {
            id: 'pdf',
            value: 'application/pdf',
            name: 'PDF Only'
          },
          {
            id: 'docx',
            value:
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            name: 'DOCX Only'
          },
          {
            id: 'xlsx',
            value:
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            name: 'XLSX Only'
          },
          {
            id: 'images',
            value: 'image/png,image/jpeg,image/gif',
            name: 'Images Only'
          }
        ],
        changeProp: true,
        value:
          'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif'
      },
      {
        id: 'button-position',
        name: 'button-position',
        label: 'Button Position',
        type: 'select',
        options: [
          { id: 'left', value: 'left', name: 'Left' },
          { id: 'right', value: 'right', name: 'Right' },
          { id: 'center', value: 'center', name: 'Center' }
        ],
        changeProp: true,
        value: 'right'
      },
      {
        id: 'file-icon',
        name: 'file-icon',
        label: 'File Icon',
        type: 'file',
        changeProp: true,
        accept: 'image/*'
      },
      {
        id: 'download-icon',
        name: 'download-icon',
        label: 'Download Icon',
        type: 'file',
        changeProp: true,
        accept: 'image/*'
      }
    ],
    styles: `
  .view-document {
    width: fit-content;
    padding: 16px;
    box-sizing: border-box;
    border-radius: 4px;
  }
  .view-document-header {
    display: flex;
    align-items: center;
    width: 250px;
    gap: 12px;
    margin-bottom: 12px;
  }
  .view-document-header.left {
    flex-direction: row;
    justify-content: flex-start;
  }
  .view-document-header.right {
    flex-direction: row;
    justify-content: flex-end;
  }
  .view-document-header.center {
    flex-direction: row;
    justify-content: center;
  }
  .view-document-icon svg,
  .view-document-icon img {
    width: 46px;
    height: 46px;
    display: block;
  }
  .file-name {
    flex-grow: 1;
    font-size: 16px;
    color: #FFFFFF;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .upload-button {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    background-color: transparent;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  .upload-button:hover {
    background-color: transparent;
  }
  .upload-button svg,
  .upload-button img {
    width: 25px;
    height: 23px;
    display: block;
  }
  .view-document-preview {
    margin-top: 8px;
    width: 100%;
  }
  .view-document-preview iframe {
    width: 100%;
    height: 500px;
    border: none;
    background-color: #f3f4f6;
  }
  .view-document-preview img {
    max-width: 100%;
    height: auto;
    background-color: #f3f4f6;
  }
  .view-document-preview .preview-container {
    width: 100%;
    max-height: 500px;
    overflow: auto;
    border: 1px solid #ccc;
    box-sizing: border-box;
    background-color: #f3f4f6;
  }
`,
    script: `
// Требуются библиотеки mammoth.js и xlsx.js (подключите через CDN или бандлер)
// Пример: 
// <script src="https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"></script>
// <script src="https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js"></script>

function initializeViewDocument(model) {
  if (model.get('script-initialized')) {
    console.log('view-document script already initialized');
    return;
  }
  model.set('script-initialized', true);
  console.log('Initializing view-document script');

  let input, button, header, fileNameSpan, previewContainer, fileIconSpan, downloadIconSpan;
  const defaultFileIcon = \`<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_100_12887)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.4572 0.00125885H32.2109L46.0001 12.2775V40.8298C46.0001 43.6657 43.1635 46 39.7172 46H10.4572C7.00993 46 4.17432 43.6737 4.17432 40.8298V5.17135C4.17432 2.32749 7.0013 0.00125885 10.4572 0.00125885Z" fill="#E44B4D"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M37.2621 11.9951H37.26L46.0001 16.973V12.2916H40.0609C39.0275 12.2781 38.0943 12.177 37.2621 11.9951Z" fill="#CD4445"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M32.2109 0L46 12.2761V12.2916H40.0608C35.1365 12.227 32.4855 10.1879 32.2109 6.77235V0Z" fill="#FBCFD0"/>
<path d="M0 38.8336V22.7843L0.00305938 22.671C0.0760475 21.1922 1.56914 20 3.38324 20H4.17409V24.5486H41.6488C43.0541 24.5486 44.2026 25.4936 44.2026 26.65V38.8336C44.2026 39.9871 43.0506 40.9351 41.6488 40.9351H2.55382C1.15175 40.9351 0 39.9889 0 38.8336Z" fill="#CD4445"/>
<path d="M15.6737 21.6119C15.5518 21.6119 15.4311 21.5921 15.3184 21.5537C15.2058 21.5153 15.1035 21.459 15.0173 21.3881C14.9311 21.3172 14.8627 21.2329 14.816 21.1402C14.7694 21.0476 14.7454 20.9482 14.7454 20.8479C14.7454 20.7476 14.7694 20.6482 14.816 20.5555C14.8627 20.4628 14.9311 20.3786 15.0173 20.3077C15.1035 20.2367 15.2058 20.1804 15.3184 20.142C15.4311 20.1037 15.5518 20.0839 15.6737 20.0839H33.5029C33.6248 20.0839 33.7456 20.1037 33.8582 20.142C33.9708 20.1804 34.0732 20.2367 34.1594 20.3077C34.2456 20.3786 34.314 20.4628 34.3606 20.5555C34.4072 20.6482 34.4312 20.7476 34.4312 20.8479C34.4312 20.9482 34.4072 21.0476 34.3606 21.1402C34.314 21.2329 34.2456 21.3172 34.1594 21.3881C34.0732 21.459 33.9708 21.5153 33.8582 21.5537C33.7456 21.5921 33.6248 21.6119 33.5029 21.6119H15.6737ZM15.6737 16.2912C15.4275 16.2912 15.1914 16.2107 15.0173 16.0674C14.8432 15.9242 14.7454 15.7298 14.7454 15.5272C14.7454 15.3246 14.8432 15.1303 15.0173 14.987C15.1914 14.8438 15.4275 14.7633 15.6737 14.7633H34.5003C34.7465 14.7633 34.9826 14.8438 35.1567 14.987C35.3308 15.1303 35.4286 15.3246 35.4286 15.5272C35.4286 15.7298 35.3308 15.9242 35.1567 16.0674C34.9826 16.2107 34.7465 16.2912 34.5003 16.2912H15.6737Z" fill="#963232"/>
<path d="M1.23779 24.8314V38.7435C1.23779 39.4442 1.9349 40.0183 2.78704 40.0183H41.5393C42.3914 40.0183 43.0884 39.4447 43.0884 38.7435V26.7406C43.0884 26.0395 42.3904 25.4658 41.5393 25.4658H4.14016C2.76147 25.4572 2.00013 25.3185 1.23779 24.8314Z" fill="white"/>
<path d="M14.8974 34.3277H13.0361V36.1066H10.1729V28.7432H14.6826C16.7348 28.7432 17.7607 29.6505 17.7607 31.4648C17.7607 32.4623 17.4935 33.2007 16.9591 33.6797C16.7586 33.8603 16.482 34.0135 16.1287 34.1392C15.7755 34.2647 15.3652 34.3277 14.8974 34.3277ZM13.0361 30.6283V32.4426H13.6949C14.0385 32.4426 14.289 32.4132 14.4464 32.3543C14.604 32.2954 14.6826 32.1599 14.6826 31.9478V31.1232C14.6826 30.9111 14.604 30.7756 14.4464 30.7167C14.289 30.6578 14.0385 30.6283 13.6949 30.6283H13.0361ZM18.8346 36.1066V28.7432H22.8434C24.4563 28.7432 25.5635 29.026 26.1649 29.5916C26.7661 30.157 27.0669 31.1016 27.0669 32.4249C27.0669 33.7484 26.7661 34.6928 26.1649 35.2584C25.5635 35.8239 24.4563 36.1066 22.8434 36.1066H18.8346ZM22.8864 30.6283H21.6979V34.2217H22.8864C23.2777 34.2217 23.5615 34.1843 23.738 34.1098C23.9146 34.0351 24.0031 33.8642 24.0031 33.5972V31.2527C24.0031 30.9858 23.9146 30.8148 23.738 30.7403C23.5615 30.6657 23.2777 30.6283 22.8864 30.6283ZM33.5811 33.3733H31.147V36.1066H28.2836V28.7432H34.1537L33.7958 30.6283H31.147V31.618H33.5811V33.3733Z" fill="#1A1A1A"/>
</g>
<defs>
<clipPath id="clip0_100_12887">
<rect width="46" height="46" fill="white"/>
</clipPath>
</defs>
</svg>\`;
  const defaultDownloadIcon = \`<svg width="25" height="23" viewBox="0 0 25 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.67147 14.6289C1.87105 14.6289 2.06246 14.7155 2.20359 14.8696C2.34471 15.0238 2.424 15.2329 2.424 15.4508V19.5606C2.424 19.9965 2.58256 20.4147 2.86481 20.723C3.14707 21.0313 3.52988 21.2044 3.92905 21.2044H21.9897C22.3888 21.2044 22.7716 21.0313 23.0539 20.723C23.3361 20.4147 23.4947 19.9965 23.4947 19.5606V15.4508C23.4947 15.2329 23.574 15.0238 23.7151 14.8696C23.8562 14.7155 24.0476 14.6289 24.2472 14.6289C24.4468 14.6289 24.6382 14.7155 24.7793 14.8696C24.9205 15.0238 24.9998 15.2329 24.9998 15.4508V19.5606C24.9998 20.4325 24.6826 21.2688 24.1181 21.8854C23.5536 22.5019 22.788 22.8483 21.9897 22.8483H3.92905C3.13072 22.8483 2.36509 22.5019 1.80058 21.8854C1.23608 21.2688 0.918945 20.4325 0.918945 19.5606V15.4508C0.918945 15.2329 0.998229 15.0238 1.13935 14.8696C1.28048 14.7155 1.47189 14.6289 1.67147 14.6289Z" fill="white"/>
<path d="M12.4275 17.8427C12.4974 17.9193 12.5804 17.98 12.6719 18.0214C12.7633 18.0629 12.8613 18.0842 12.9603 18.0842C13.0593 18.0842 13.1573 18.0629 13.2487 18.0214C13.3401 17.98 13.4232 17.9193 13.4931 17.8427L18.0082 12.9111C18.1495 12.7567 18.2289 12.5474 18.2289 12.3291C18.2289 12.1109 18.1495 11.9015 18.0082 11.7472C17.8669 11.5929 17.6753 11.5062 17.4754 11.5062C17.2756 11.5062 17.0839 11.5929 16.9426 11.7472L13.7128 15.2766V0.821943C13.7128 0.60395 13.6335 0.394885 13.4924 0.240741C13.3513 0.0865972 13.1599 0 12.9603 0C12.7607 0 12.5693 0.0865972 12.4282 0.240741C12.287 0.394885 12.2078 0.60395 12.2078 0.821943V15.2766L8.97791 11.7472C8.83661 11.5929 8.64496 11.5062 8.44513 11.5062C8.24529 11.5062 8.05364 11.5929 7.91234 11.7472C7.77103 11.9015 7.69165 12.1109 7.69165 12.3291C7.69165 12.5474 7.77103 12.7567 7.91234 12.9111L12.4275 17.8427Z" fill="white"/>
</svg>\`;

  const updateElements = () => {
    const el = model.getEl();
    if (!el) {
      console.warn('Model element not found');
      return false;
    }
    input = el.querySelector('.view-document-input');
    button = el.querySelector('.upload-button');
    header = el.querySelector('.view-document-header');
    fileNameSpan = el.querySelector('.file-name');
    fileIconSpan = el.querySelector('.view-document-icon');
    downloadIconSpan = button?.querySelector('span');
    previewContainer = el.querySelector('.view-document-preview');
    if (!input || !button || !header || !fileNameSpan || !fileIconSpan || !downloadIconSpan) {
      console.error('Required elements not found:', {
        input: !!input,
        button: !!button,
        header: !!header,
        fileNameSpan: !!fileNameSpan,
        fileIconSpan: !!fileIconSpan,
        downloadIconSpan: !!downloadIconSpan
      });
      return false;
    }
    return true;
  };

  if (!updateElements()) return;

  input.multiple = model.get('multiple') || false;
  input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';

  let lastUrl = null;
  const cleanupUrl = () => {
    if (lastUrl) {
      URL.revokeObjectURL(lastUrl);
      lastUrl = null;
      console.log('Revoked last URL');
    }
  };

  const updateButtonPosition = () => {
    if (!updateElements()) return;
    const position = model.get('button-position') || 'right';
    header.classList.remove('left', 'right', 'center');
    header.classList.add(position);
    header.innerHTML = '';
    if (position === 'left') {
      header.appendChild(button);
      header.appendChild(fileIconSpan);
      header.appendChild(fileNameSpan);
    } else if (position === 'center') {
      header.appendChild(fileIconSpan);
      header.appendChild(button);
      header.appendChild(fileNameSpan);
    } else { // right
      header.appendChild(fileIconSpan);
      header.appendChild(fileNameSpan);
      header.appendChild(button);
    }
  };

  const updateFileIcon = () => {
    if (!updateElements()) return;
    const fileIconTrait = model.getTrait('file-icon');
    const file = fileIconTrait?.getValue();
    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fileIconSpan.innerHTML = \`<img src="\${e.target.result}" alt="File Icon" />\`;
        console.log('File icon updated with new file:', e.target.result);
      };
      reader.onerror = (e) => {
        console.error('Error reading file icon:', e);
        fileIconSpan.innerHTML = defaultFileIcon;
      };
      reader.readAsDataURL(file);
    } else {
      fileIconSpan.innerHTML = defaultFileIcon;
      console.log('Using default file icon');
    }
  };

  const updateDownloadIcon = () => {
    if (!updateElements()) return;
    const downloadIconTrait = model.getTrait('download-icon');
    const file = downloadIconTrait?.getValue();
    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        downloadIconSpan.innerHTML = \`<img src="\${e.target.result}" alt="Download Icon" />\`;
        console.log('Download icon updated with new file:', e.target.result);
      };
      reader.onerror = (e) => {
        console.error('Error reading download icon:', e);
        downloadIconSpan.innerHTML = defaultDownloadIcon;
      };
      reader.readAsDataURL(file);
    } else {
      downloadIconSpan.innerHTML = defaultDownloadIcon;
      console.log('Using default download icon');
    }
  };

  const setupButtonHandler = () => {
    if (!updateElements()) return;
    const newButton = button.cloneNode(true);
    newButton.innerHTML = button.innerHTML;
    button.parentNode.replaceChild(newButton, button);
    button = newButton;
    downloadIconSpan = button.querySelector('span');

    button.addEventListener('click', (event) => {
      console.log('Upload button clicked');
      event.preventDefault();
      const testInput = document.createElement('input');
      testInput.type = 'file';
      testInput.accept = input.accept;
      testInput.multiple = input.multiple;
      document.body.appendChild(testInput);

      testInput.addEventListener('change', (event) => {
        const files = event.target.files;
        if (files.length > 0) {
          input.files = files;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
        testInput.remove();
      });
      testInput.click();
    });
  };

  const removePreview = () => {
    if (previewContainer) {
      previewContainer.remove();
      previewContainer = null;
      console.log('Removed preview container');
    }
  };

  const setupInputHandler = () => {
    if (!updateElements()) return;
    input.removeEventListener('change', input.changeHandler);
    input.changeHandler = (event) => {
      console.log('File input changed', event.target.files);
      const file = event.target.files[0];
      const el = model.getEl();
      if (file) {
        cleanupUrl();
        const url = URL.createObjectURL(file);
        lastUrl = url;
        model.set('selectedFile', { name: file.name, url, type: file.type });
        fileNameSpan.textContent = file.name;
        model.set('file-name', file.name);

        removePreview();
        previewContainer = document.createElement('div');
        previewContainer.className = 'view-document-preview';
        el.insertBefore(previewContainer, header.nextSibling);

        if (file.type.startsWith('image/')) {
          const img = document.createElement('img');
          img.src = url;
          previewContainer.appendChild(img);
        } else if (file.type === 'application/pdf') {
          const iframe = document.createElement('iframe');
          iframe.src = url;
          previewContainer.appendChild(iframe);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          const reader = new FileReader();
          reader.onload = async (e) => {
            try {
              const result = await mammoth.convertToHtml({ arrayBuffer: e.target.result });
              const container = document.createElement('div');
              container.className = 'preview-container';
              container.innerHTML = result.value;
              previewContainer.appendChild(container);
            } catch (err) {
              console.error('Error rendering DOCX:', err);
              fileNameSpan.textContent = file.name + ' (Preview failed)';
            }
          };
          reader.readAsArrayBuffer(file);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const workbook = XLSX.read(e.target.result, { type: 'array' });
              const sheet = workbook.Sheets[workbook.SheetNames[0]];
              const html = XLSX.utils.sheet_to_html(sheet);
              const container = document.createElement('div');
              container.className = 'preview-container';
              container.innerHTML = html;
              previewContainer.appendChild(container);
            } catch (err) {
              console.error('Error rendering XLSX:', err);
              fileNameSpan.textContent = file.name + ' (Preview failed)';
            }
          };
          reader.readAsArrayBuffer(file);
        } else {
          fileNameSpan.textContent = file.name + ' (Preview not available)';
        }
      } else {
        cleanupUrl();
        removePreview();
        model.set('selectedFile', null);
        fileNameSpan.textContent = 'No file selected';
        model.set('file-name', 'No file selected');
      }
    };
    input.addEventListener('change', input.changeHandler);
  };

  setupButtonHandler();
  setupInputHandler();
  updateButtonPosition();
  updateFileIcon();
  updateDownloadIcon();

  model.on('change:multiple', () => {
    if (updateElements()) {
      input.multiple = model.get('multiple') || false;
      console.log('Multiple changed to:', input.multiple);
      setupButtonHandler();
    }
  });

  model.on('change:fileType', () => {
    if (updateElements()) {
      input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
      console.log('FileType changed to:', input.accept);
      setupButtonHandler();
    }
  });

  model.on('change:file-name', () => {
    if (updateElements()) {
      fileNameSpan.textContent = model.get('file-name') || 'No file selected';
      console.log('File name changed to:', fileNameSpan.textContent);
    }
  });

  model.on('change:button-position', () => {
    console.log('Button position changed to:', model.get('button-position'));
    updateButtonPosition();
  });

  model.on('change:file-icon', () => {
    console.log('File icon changed');
    updateFileIcon();
  });

  model.on('change:download-icon', () => {
    console.log('Download icon changed');
    updateDownloadIcon();
  });

  model.on('update', () => {
    if (updateElements()) {
      input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
      input.multiple = model.get('multiple') || false;
      setupButtonHandler();
      setupInputHandler();
      updateButtonPosition();
      updateFileIcon();
      updateDownloadIcon();
    }
  });
}

initializeViewDocument(model);
`,
    styleConfig: {
      sectors: [
        {
          id: 'file-icon-dimension',
          name: 'File Icon Dimension',
          open: true,
          properties: [
            {
              id: 'file-icon-width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%'],
              default: 46,
              selector: '.view-document-icon svg, .view-document-icon img'
            },
            {
              id: 'file-icon-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 46,
              selector: '.view-document-icon svg, .view-document-icon img'
            }
          ]
        },
        {
          id: 'download-icon-dimension',
          name: 'Download Icon Dimension',
          open: true,
          properties: [
            {
              id: 'download-icon-width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%'],
              default: 25,
              selector: '.upload-button svg, .upload-button img'
            },
            {
              id: 'download-icon-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 23,
              selector: '.upload-button svg, .upload-button img'
            }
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
              units: ['px', '%'],
              default: 'fit-content',
              selector: '.view-document'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 'auto',
              selector: '.view-document'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%'],
              default: 250,
              selector: '.view-document'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%'],
              default: 100,
              selector: '.view-document'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%'],
              default: 500,
              selector: '.view-document'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%'],
              default: 600,
              selector: '.view-document'
            }
          ]
        },
        {
          id: 'header-text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'header-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: 16,
              selector: '.view-document-header'
            },
            {
              id: 'header-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF',
              selector: '.view-document-header'
            }
          ]
        },
        {
          id: 'sub-header-text',
          name: 'Sub-Header Text',
          open: true,
          properties: [
            {
              id: 'sub-header-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: 16,
              selector: '.file-name'
            },
            {
              id: 'sub-header-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF',
              selector: '.file-name'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'chart',
    type: 'chart',
    label: 'Chart',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'chart-container w-full h-auto',
        'data-component-id': 'chart',
        'data-chart-type': 'line', // ← ДОБАВЬТЕ ЭТО
        'data-title': 'My Chart' // ← ДОБАВЬТЕ ЭТО
      },
      components: [
        {
          tagName: 'canvas',
          attributes: {
            class: 'chart-canvas',
            'data-chart-element': 'true'
          }
        }
      ],
      droppable: false,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 200,
        maxDim: 1200,
        updateTarget: (el, rect, component) => {
          const canvas = el.querySelector('canvas');
          if (canvas) {
            canvas.style.maxWidth = `${rect.w}px`;
            canvas.style.maxHeight = `${rect.h}px`;
          }
        }
      }
    },
    block: true,
    icon: '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.76 19.24L11.56 10.6L16.36 15.4L23.08 3.88M1 1V25H25" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    traits: [
      {
        id: 'chart-type',
        name: 'chart-type',
        label: 'Chart Type',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'line', name: 'Line Chart with Text', value: 'line' },
          { id: 'bar', name: 'Chart with Values', value: 'bar' },
          { id: 'bar-bg', name: 'Background Chart', value: 'bar-bg' },
          { id: 'table', name: 'Chart for Table', value: 'table' },
          { id: 'main-text', name: 'Chart for Main Text', value: 'main-text' }
        ],
        value: 'line'
      },
      {
        id: 'title',
        name: 'title',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: 'My Chart'
      },
      {
        id: 'chart-data',
        name: 'chart-data',
        label: 'Chart Data',
        type: 'json',
        changeProp: true,
        value:
          '[{"id":"layer-1","name":"Layer 1","color":"#4170FF","points":[{"label":"Jan","value":40,"color":"#4170FF"},{"label":"Feb","value":30,"color":"#4170FF"},{"label":"Mar","value":50,"color":"#4170FF"}]},{"id":"layer-2","name":"Layer 2","color":"#FF6B6B","points":[{"label":"Jan","value":20,"color":"#FF6B6B"},{"label":"Feb","value":25,"color":"#FF6B6B"},{"label":"Mar","value":15,"color":"#FF6B6B"}]}]'
      },
      {
        id: 'add-layer',
        name: 'add-layer',
        label: 'Add Layer',
        type: 'button',
        command: 'chart:add-layer'
      },
      {
        id: 'remove-layer',
        name: 'remove-layer',
        label: 'Remove Layer',
        type: 'button',
        command: 'chart:remove-layer'
      },
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'chart:add-point'
      },
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Point',
        type: 'button',
        command: 'chart:remove-point'
      }
    ],
    styles: `
  .chart-container {
    background-color: #10161C;
    border: 1px solid #4a5568;
    border-radius: 8px;
    padding: 20px;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    font-family: 'Inter', sans-serif;
    overflow: hidden;
  }
  .chart-canvas {
    width: 100% !important;
    height: 300px !important;
    max-width: 100%;
  }
  .gjs-resizer {
    background-color: #FF2D55 !important;
    border: 2px solid #FFD700 !important;
    z-index: 1000 !important;
    width: 16px !important;
    height: 16px !important;
    cursor: move !important;
    opacity: 1 !important;
    display: block !important;
  }
  @media (max-width: 600px) {
    .chart-container {
      padding: 12px;
    }
    .chart-canvas {
      height: 250px !important;
    }
  }
`,

    script: `
// Load Chart.js with fallback
const loadScripts = [
  {
    src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js',
    global: 'Chart',
    fallback: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js'
  }
];

let scriptsLoaded = false;
let chartInstance = null;

function loadScript(script) {
  return new Promise((resolve, reject) => {
    if (window[script.global]) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    el.src = script.src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      if (script.fallback) {
        console.warn('Primary CDN failed for Chart, trying fallback...');
        el.src = script.fallback;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error('Both CDNs failed for Chart'));
        document.head.appendChild(el);
      } else {
        reject(new Error('Failed to load ' + script.src));
      }
    };
    document.head.appendChild(el);
  });
}

function loadLibraries() {
  if (scriptsLoaded) return Promise.resolve();
  return Promise.all(loadScripts.map(loadScript))
    .then(() => {
      scriptsLoaded = true;
      console.log('Chart.js loaded successfully');
    })
    .catch(err => {
      console.error('Chart.js loading error:', err.message);
      if (typeof editor !== 'undefined') {
        editor.Modal.open({
          title: 'Error',
          content: 'Failed to load Chart.js. Check your internet connection.'
        });
      }
      throw err;
    });
}

// Initialize chart in editor
function initChartEditor(model) {
  const container = model.getEl();
  if (!container) {
    console.warn('Chart container not found');
    return;
  }

  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Chart canvas not found');
    return;
  }

  // Get traits data
  const traits = model.getTraits();
  const chartType = traits.find(t => t.getName() === 'chart-type')?.getValue() || 'line';
  const title = traits.find(t => t.getName() === 'title')?.getValue() || 'My Chart';

  let chartData = [];
  try {
    const chartDataValue = traits.find(t => t.getName() === 'chart-data')?.getValue() || '[]';
    chartData = JSON.parse(chartDataValue);
    console.log('Chart data loaded:', chartData);
  } catch (e) {
    console.error('Invalid JSON in chart-data:', e);
    // Default fallback data
    chartData = [{
      id: 'layer-1',
      name: 'Layer 1',
      color: '#4170FF',
      points: [
        { label: 'Jan', value: 40, color: '#4170FF' },
        { label: 'Feb', value: 30, color: '#4170FF' },
        { label: 'Mar', value: 50, color: '#4170FF' }
      ]
    }];
    // Update trait with valid data
    const chartDataTrait = traits.find(t => t.getName() === 'chart-data');
    if (chartDataTrait) {
      chartDataTrait.setValue(JSON.stringify(chartData));
    }
  }

  // CRITICAL: Force save ALL attributes for export
  container.setAttribute('data-chart-type', chartType);
  container.setAttribute('data-title', title);
  container.setAttribute('data-chart-data', JSON.stringify(chartData));
  
  // Also save to canvas for redundancy
  canvas.setAttribute('data-chart-type', chartType);
  canvas.setAttribute('data-title', title);
  canvas.setAttribute('data-chart-data', JSON.stringify(chartData));

  console.log('Chart attributes FORCE SAVED:', {
    type: chartType,
    title: title,
    dataLength: chartData.length
  });

  // Load and render chart
  loadLibraries().then(() => {
    renderChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to initialize chart:', err);
  });
}
  
// Render chart function
function renderChart(canvas, chartData, chartType, title) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.error('Canvas context not available');
    return;
  }

  // Destroy existing chart
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  const validLayers = chartData.filter(layer =>
    layer.points && Array.isArray(layer.points) && layer.points.length > 0
  );

  if (validLayers.length === 0) {
    console.warn('No valid data for chart');
    // Draw placeholder
    ctx.fillStyle = '#4a5568';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
    return;
  }

  const labels = validLayers[0].points.map(p => p.label);
  const datasets = validLayers.map(layer => ({
    label: layer.name,
    data: layer.points.map(p => p.value),
    backgroundColor: layer.points.map(p =>
      chartType === 'bar-bg' ? p.color + '80' :
      (chartType === 'bar' ? layer.color + '80' : layer.color + '40')
    ),
    borderColor: layer.color,
    borderWidth: chartType === 'line' ? 3 : 2,
    fill: chartType === 'line' || chartType === 'bar-bg',
    tension: chartType === 'line' ? 0.4 : 0,
    pointBackgroundColor: layer.color,
    pointBorderColor: '#ffffff',
    pointBorderWidth: 2
  }));

  const config = {
    type: chartType === 'line' ? 'line' : 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: chartType !== 'table' && chartType !== 'main-text',
          position: 'top',
          labels: {
            color: '#ffffff',
            pointStyle: 'circle',
            usePointStyle: true,
            padding: 20,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: true,
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        },
        y: {
          display: true,
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        }
      },
      elements: {
        line: {
          tension: chartType === 'line' ? 0.4 : 0
        }
      }
    }
  };

  try {
    chartInstance = new window.Chart(ctx, config);
    console.log('Chart rendered successfully, type:', chartType, 'tension:', config.options.elements.line.tension);
  } catch (error) {
    console.error('Error creating chart:', error);
  }
}

// Runtime initialization (for exported HTML)
function initChartRuntime(container) {
  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Chart canvas not found in runtime');
    return;
  }

  // Check attributes from container first, then canvas
  const chartType = container.getAttribute('data-chart-type') || canvas.getAttribute('data-chart-type') || 'line';
  const title = container.getAttribute('data-title') || canvas.getAttribute('data-title') || 'My Chart';
  const chartDataAttr = container.getAttribute('data-chart-data') || canvas.getAttribute('data-chart-data');

  if (!chartDataAttr) {
    console.warn('No chart data found in runtime');
    return;
  }

  let chartData = [];
  try {
    // Decode HTML entities
    const decodedData = chartDataAttr
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    chartData = JSON.parse(decodedData);
    console.log('Runtime chart data loaded, type:', chartType, 'data:', chartData);
  } catch (e) {
    console.error('Invalid chart data in runtime:', e);
    return;
  }

  loadLibraries().then(() => {
    renderChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to load chart in runtime:', err);
  });
}

// Helper function to generate sequential point labels
function generatePointLabel(existingPoints) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const numeric = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  
  // Try to detect pattern from existing points
  if (existingPoints.length > 0) {
    const firstLabel = existingPoints[0].label;
    
    // Check if using months
    if (months.includes(firstLabel)) {
      const usedMonths = existingPoints.map(p => p.label);
      const availableMonth = months.find(m => !usedMonths.includes(m));
      return availableMonth || 'New';
    }
    
    // Check if using quarters
    if (quarters.includes(firstLabel)) {
      const usedQuarters = existingPoints.map(p => p.label);
      const availableQuarter = quarters.find(q => !usedQuarters.includes(q));
      return availableQuarter || 'QNew';
    }
    
    // Check if using numeric
    if (numeric.includes(firstLabel)) {
      const usedNumbers = existingPoints.map(p => p.label);
      const availableNumber = numeric.find(n => !usedNumbers.includes(n));
      return availableNumber || (existingPoints.length + 1).toString();
    }
  }
  
  // Default to sequential numbers
  return (existingPoints.length + 1).toString();
}

// Commands (only in editor)
if (typeof editor !== 'undefined') {
  // Add layer command
  editor.Commands.add('chart:add-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length >= 5) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 5 layers allowed.' });
        return;
      }

      // Get existing points structure from first layer to maintain consistency
      const basePoints = chartData.length > 0 ? chartData[0].points : [
        { label: 'Jan', value: 30, color: '#4170FF' },
        { label: 'Feb', value: 45, color: '#4170FF' },
        { label: 'Mar', value: 25, color: '#4170FF' }
      ];

      const newLayerId = 'layer-' + (chartData.length + 1);
      const newLayerColor = getSequentialColor(chartData.length);
      
      const newPoints = basePoints.map(point => ({
        label: point.label,
        value: 30, // Fixed default value
        color: newLayerColor
      }));

      chartData.push({
        id: newLayerId,
        name: 'Layer ' + (chartData.length + 1),
        color: newLayerColor,
        points: newPoints
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer added successfully!' });
    }
  });

  // Remove layer command
  editor.Commands.add('chart:remove-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length <= 1) {
        editor.Modal.open({ title: 'Error', content: 'At least one layer must remain.' });
        return;
      }

      chartData.pop();
      chartDataTrait.setValue(JSON.stringify(chartData));
      initChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer removed successfully!' });
    }
  });

  // Add point command - FIXED: no random values
  editor.Commands.add('chart:add-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available. Add a layer first.' });
        return;
      }

      // Check if we can add more points
      if (chartData[0].points.length >= 12) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 12 points per layer allowed.' });
        return;
      }

      // Generate consistent label for all layers
      const newLabel = generatePointLabel(chartData[0].points);

      // Add point to all layers with FIXED DEFAULT value (30)
      chartData.forEach(layer => {
        layer.points.push({
          label: newLabel,
          value: 30, // Fixed value instead of random
          color: layer.color
        });
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point added to all layers!' });
    }
  });

  // Remove point command
  editor.Commands.add('chart:remove-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available.' });
        return;
      }

      // Check if we can remove points
      let canRemove = true;
      chartData.forEach(layer => {
        if (layer.points.length <= 1) {
          canRemove = false;
        }
      });

      if (!canRemove) {
        editor.Modal.open({ title: 'Error', content: 'At least one point must remain in each layer.' });
        return;
      }

      // Remove last point from all layers
      chartData.forEach(layer => {
        layer.points.pop();
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point removed from all layers!' });
    }
  });

  // Helper function for sequential colors
  function getSequentialColor(index) {
    const colors = [
      '#4170FF', '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0',
      '#118AB2', '#EF476F', '#073B4C', '#7209B7', '#F72585'
    ];
    return colors[index % colors.length];
  }
}

// Initialize based on context
if (typeof model !== 'undefined') {
  // In editor
  if (model.getEl()) {
    // Initial render
    setTimeout(() => initChartEditor(model), 100);

    // Listen for trait changes
    model.on('change:traits', () => {
      setTimeout(() => initChartEditor(model), 100);
    });

    // Also listen for attribute changes
    model.on('change:attributes', () => {
      setTimeout(() => initChartEditor(model), 100);
    });
  }
} else {
  // In runtime (exported HTML)
  const container = this;
  if (container && container.getAttribute('data-component-id') === 'chart') {
    setTimeout(() => initChartRuntime(container), 100);
  }
}
`,
    styleConfig: {
      sectors: []
    }
  },

  {
    id: 'table',
    type: 'table',
    label: 'Table',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: { class: 'table-wrapper' },
      components: [
        {
          tagName: 'h3',
          attributes: { class: 'table-header' },
          content: 'Table',
          droppable: false,
          draggable: false,
          selectable: true
        },
        {
          tagName: 'div',
          attributes: { class: 'table-content' },
          components: [
            {
              tagName: 'table',
              components: [
                {
                  tagName: 'thead',
                  components: [
                    {
                      tagName: 'tr',
                      components: [
                        {
                          tagName: 'th',
                          content: 'Header 1',
                          droppable: true,
                          draggable: false,
                          selectable: true,
                          resizable: {
                            cr: true, // Resize right (width/column)
                            bc: true, // Resize bottom (height/row)
                            minDim: 20,
                            maxDim: 1000,
                            updateTarget: (el, rect, component) => {
                              el.style.width = `${rect.w}px`;
                              el.style.height = `${rect.h}px`;
                              component.setAttributes({
                                ...component.getAttributes(),
                                style: `width: ${rect.w}px; height: ${rect.h}px;`
                              });
                            }
                          }
                        },
                        {
                          tagName: 'th',
                          content: 'Header 2',
                          droppable: true,
                          draggable: false,
                          selectable: true,

                          resizable: {
                            cr: true, // Resize right (width/column)
                            bc: true, // Resize bottom (height/row)
                            minDim: 20,
                            maxDim: 1000,
                            updateTarget: (el, rect, component) => {
                              el.style.width = `${rect.w}px`;
                              el.style.height = `${rect.h}px`;
                              component.setAttributes({
                                ...component.getAttributes(),
                                style: `width: ${rect.w}px; height: ${rect.h}px;`
                              });
                            }
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  tagName: 'tbody',
                  components: [
                    {
                      tagName: 'tr',
                      components: [
                        {
                          tagName: 'td',
                          content: 'Row 1, Col 1',
                          droppable: true,
                          draggable: false,
                          selectable: true,
                          resizable: {
                            cr: true, // Resize right (width/column)
                            bc: true, // Resize bottom (height/row)
                            minDim: 20,
                            maxDim: 1000,
                            updateTarget: (el, rect, component) => {
                              el.style.width = `${rect.w}px`;
                              el.style.height = `${rect.h}px`;
                              component.setAttributes({
                                ...component.getAttributes(),
                                style: `width: ${rect.w}px; height: ${rect.h}px;`
                              });
                            }
                          }
                        },
                        {
                          tagName: 'td',
                          content: 'Row 1, Col 2',
                          droppable: true,
                          draggable: false,
                          selectable: true,
                          resizable: {
                            cr: true, // Resize right (width/column)
                            bc: true, // Resize bottom (height/row)
                            minDim: 20,
                            maxDim: 1000,
                            updateTarget: (el, rect, component) => {
                              el.style.width = `${rect.w}px`;
                              el.style.height = `${rect.h}px`;
                              component.setAttributes({
                                ...component.getAttributes(),
                                style: `width: ${rect.w}px; height: ${rect.h}px;`
                              });
                            }
                          }
                        }
                      ]
                    }
                  ],
                  droppable: true,
                  draggable: false,
                  selectable: true,
                  resizable: {
                    cr: true, // Resize right (width/column)
                    bc: true,
                    minDim: 20,
                    maxDim: 1000,
                    updateTarget: (el, rect, component) => {
                      el.style.width = `${rect.w}px`;
                      el.style.height = `${rect.h}px`;
                      component.setAttributes({
                        ...component.getAttributes(),
                        style: `width: ${rect.w}px; height: ${rect.h}px;`
                      });
                    }
                  }
                }
              ],
              attributes: { class: 'table' },
              droppable: true,
              draggable: false,
              selectable: true,
              resizable: {
                cr: true, // Resize right (width/column)
                bc: true, // Resize bottom (height/row)
                minDim: 20,
                maxDim: 2000,
                updateTarget: (el, rect, component) => {
                  el.style.width = `${rect.w}px`;
                  el.style.height = `${rect.h}px`;
                  component.setAttributes({
                    ...component.getAttributes(),
                    style: `width: ${rect.w}px; height: ${rect.h}px;`
                  });
                }
              }
            }
          ],
          droppable: true,
          draggable: false,
          selectable: true,
          resizable: {
            cr: true, // Resize right (width/column)
            bc: true, // Resize bottom (height/row)
            minDim: 20,
            maxDim: 2000,
            updateTarget: (el, rect, component) => {
              el.style.width = `${rect.w}px`;
              el.style.height = `${rect.h}px`;
              component.setAttributes({
                ...component.getAttributes(),
                style: `width: ${rect.w}px; height: ${rect.h}px;`
              });
            }
          }
        }
      ],
      droppable: true,
      draggable: false,
      selectable: true,
      resizable: {
        cr: true, // Resize right (width/column)
        bc: true, // Resize bottom (height/row)
        minDim: 20,
        maxDim: 2000,
        updateTarget: (el, rect, component) => {
          el.style.width = `${rect.w}px`;
          el.style.height = `${rect.h}px`;
          component.setAttributes({
            ...component.getAttributes(),
            style: `width: ${rect.w}px; height: ${rect.h}px;`
          });
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 18.385V5.615C4 5.171 4.15833 4.791 4.475 4.475C4.791 4.15833 5.171 4 5.615 4H18.385C18.829 4 19.209 4.15833 19.525 4.475C19.8417 4.791 20 5.171 20 5.615V18.385C20 18.829 19.8417 19.209 19.525 19.525C19.209 19.8417 18.829 20 18.385 20H5.615C5.171 20 4.791 19.8417 4.475 19.525C4.15833 19.209 4 18.829 4 18.385ZM5 9.154H19V5.615C19 5.43567 18.9423 5.28833 18.827 5.173C18.7117 5.05767 18.5643 5 18.385 5H5.615C5.43567 5 5.28833 5.05767 5.173 5.173C5.05767 5.28833 5 5.43567 5 5.615V9.154ZM9.998 14.077H14.002V10.154H9.998V14.077ZM9.998 19H14.002V15.077H9.998V19ZM5 14.077H8.998V10.154H5V14.077ZM15.002 14.077H19V10.154H15.002V14.077ZM5.615 19H8.998V15.077H5V18.385C5 18.5643 5.05767 18.7117 5.173 18.827C5.28833 18.9423 5.43567 19 5.615 19ZM15.002 19H18.385C18.5643 19 18.7117 18.9423 18.827 18.827C18.9423 18.7117 19 18.5643 19 18.385V15.077H15.002V19Z" fill="white"/>
  </svg>`,
    traits: [
      {
        id: 'table-data',
        name: 'table-data',
        type: 'json',
        label: 'Table Data',
        changeProp: true,
        value: JSON.stringify([
          ['Header 1', 'Header 2'],
          ['Row 1, Col 1', 'Row 1, Col 2']
        ])
      },
      {
        id: 'orientation',
        name: 'orientation',
        type: 'select',
        label: 'Type',
        options: [
          {
            id: 'horizontal',
            value: 'horizontal',
            label: 'Horizontal',
            name: ''
          },
          {
            id: 'vertical',
            value: 'vertical',
            label: 'Vertical',
            name: ''
          }
        ],
        value: 'horizontal',
        changeProp: true
      },
      {
        id: 'header',
        name: 'header',
        type: 'text',
        label: 'Header Text',
        changeProp: true,
        value: 'Table'
      },
      {
        id: 'stickyHeader',
        name: 'stickyHeader',
        type: 'checkbox',
        label: 'Sticky Header',
        changeProp: true,
        value: false
      },
      {
        id: 'showHeader',
        name: 'showHeader',
        type: 'checkbox',
        label: 'Show Header',
        changeProp: true,
        value: true
      },
      {
        id: 'headerColor',
        name: 'headerColor',
        type: 'color',
        label: 'Header Background Color',
        changeProp: true,
        value: '#10161C'
      },
      {
        id: 'headerBorderColor',
        name: 'headerBorderColor',
        type: 'color',
        label: 'Header Border Color',
        changeProp: true,
        value: '#3D3AB8'
      },
      {
        id: 'headerBorderWidth',
        name: 'headerBorderWidth',
        type: 'number',
        label: 'Header Border Width',
        changeProp: true,
        value: 1,
        units: ['px']
      },
      {
        id: 'headerFontSize',
        name: 'headerFontSize',
        type: 'number',
        label: 'Header Font Size',
        changeProp: true,
        value: 20,
        units: ['px']
      },
      {
        id: 'headerFontColor',
        name: 'headerFontColor',
        type: 'color',
        label: 'Header Font Color',
        changeProp: true,
        value: '#ffffff'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Table Style',
          name: 'Table Style',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '50%',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: '752px',
              units: ['px', '%']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF26'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#3D3AB8'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              default: '2',
              units: ['px']
            }
          ]
        },
        {
          id: 'Table Text',
          name: 'Table Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '16',
              units: ['px']
            }
          ]
        }
      ]
    },
    styles: `
    .table-wrapper {
      width: var(--width, auto);
      min-width: var(--min-width, 50%);
      max-width: var(--max-width, 752px);
      height: var(--height, auto);
      min-height: var(--min-height, auto);
      max-height: var(--max-height, auto);
      padding: 0;
      background-color: var(--bg-color, #10161C80);
      border: var(--border-width, 2px) solid var(--border-color, #3D3AB8);
      border-radius: 12px;
      text-align: left;
      display: flex;
      flex-direction: var(--orientation, column);
    }
    .table-header {
      background-color: var(--header-color, #10161C);
      color: var(--header-font-color, #ffffff);
      font-size: var(--header-font-size, 20px);
      border: var(--header-border-width, 1px) solid var(--header-border-color, #3D3AB8);
      margin: 0;
      min-height: 44px;
      display: var(--header-display, flex);
      justify-content: center;
      align-items: center;
      position: var(--header-position, static);
      top: var(--header-top, auto);
      border-top-left-radius: 12px;
      border-top-right-radius: 12px;
    }
    .table-content {
      padding: 0;
      flex: 1;
      overflow-x: auto;
    }
    .table {
      width: 100%;
      border-collapse: separate; /* Используем separate для независимого ресайзинга ячеек */  
      color: var(--color, #FFFFFF26);
      font-size: var(--font-size, 16px);
    }
    .table th {
      background-color: #10161C;
      color: #ffffff;
      font-size: var(--font-size, 16px);
      border: 1px solid #FFFFFF26;
      padding: 8px 16px;
      text-align: left;
      max-width: 150px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .table td {
      background-color: #10161C80;
      border: 1px solid #FFFFFF26;
      padding: 8px 16px;
      text-align: left;
      max-width: 150px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .table th,
.table td {
  max-width: none; /* Убираем ограничение ширины */
  min-width: 100px; /* Минимальная ширина для удобства */
  min-height: 50px; /* Минимальная высота для удобства */
  overflow: visible; /* Разрешаем содержимому выходить за пределы */
  white-space: normal; /* Разрешаем перенос текста */
  padding: 8px 16px;
  text-align: left;
  box-sizing: border-box; /* Учитываем padding и border в размерах */
  display: table-cell; /* Сохраняем поведение ячейки таблицы */
  vertical-align: middle; /* Выравнивание содержимого */
}
    .table tbody tr:last-child td:first-child {
      border-bottom-left-radius: 12px;
    }
    .table tbody tr:last-child td:last-child {
      border-bottom-right-radius: 12px;
    }
    @media (max-width: 600px) {
      .table-wrapper {
        flex-direction: column;
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .table th,
      .table td {
        max-width: 100px;
        font-size: var(--font-size, 14px);
      }
    }
  `,
    script: `
  function updateTable(model, editor) {
    console.log('updateTable called:', model.changed);
    if (!model || !model.getEl() || !editor) {
      console.error('No model, editor, or wrapper element');
      return;
    }
    const wrapper = model.getEl();
    const traits = model.getTraits();
    try {
      const tableModel = model.find('.table')[0];
      const headerEl = wrapper.querySelector('.table-header');
      if (tableModel && headerEl) {
        const tableTrait = traits.find(t => t.getName() === 'table-data');
        const headerText = traits.find(t => t.getName() === 'header')?.getValue() || 'Table';
        const stickyHeader = traits.find(t => t.getName() === 'stickyHeader')?.getValue() || false;
        const showHeader = traits.find(t => t.getName() === 'showHeader')?.getValue() !== false;
        const headerColor = traits.find(t => t.getName() === 'headerColor')?.getValue() || '#10161C';
        const headerBorderColor = traits.find(t => t.getName() === 'headerBorderColor')?.getValue() || '#3D3AB8';
        const headerBorderWidth = traits.find(t => t.getName() === 'headerBorderWidth')?.getValue() || '1';
        const headerFontSize = traits.find(t => t.getName() === 'headerFontSize')?.getValue() || '20';
        const headerFontColor = traits.find(t => t.getName() === 'headerFontColor')?.getValue() || '#ffffff';
        const orientation = traits.find(t => t.getName() === 'orientation')?.getValue() || 'horizontal';

        // Set orientation
        wrapper.style.setProperty('--orientation', orientation === 'vertical' ? 'row' : 'column');

        // Set styles from styleConfig
        const styles = model.getStyle() || {};
        wrapper.style.setProperty('--width', styles.width || 'auto');
        wrapper.style.setProperty('--height', styles.height || 'auto');
        wrapper.style.setProperty('--min-width', styles['min-width'] || '50%');
        wrapper.style.setProperty('--min-height', styles['min-height'] || 'auto');
        wrapper.style.setProperty('--max-width', styles['max-width'] || '752px');
        wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
        wrapper.style.setProperty('--bg-color', '#10161C80');
        wrapper.style.setProperty('--border-color', styles['border-color'] || '#3D3AB8');
        wrapper.style.setProperty('--border-width', styles['border-width'] || '2px');
        wrapper.style.setProperty('--color', styles.color || '#FFFFFF26');
        wrapper.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '16px');

        // Set table header styles
        wrapper.style.setProperty('--header-color', headerColor);
        wrapper.style.setProperty('--header-border-color', headerBorderColor);
        wrapper.style.setProperty('--header-border-width', \`\${headerBorderWidth}px\`);
        wrapper.style.setProperty('--header-font-size', \`\${headerFontSize}px\`);
        wrapper.style.setProperty('--header-font-color', headerFontColor);
        wrapper.style.setProperty('--header-position', stickyHeader ? 'sticky' : 'static');
        wrapper.style.setProperty('--header-top', stickyHeader ? '0' : 'auto');
        wrapper.style.setProperty('--header-display', showHeader && headerText ? 'flex' : 'none');
        headerEl.textContent = headerText;

        // Parse table data (handle backward compatibility for strings)
        let tableData = [];
        try {
          tableData = tableTrait?.getValue() ? JSON.parse(tableTrait.getValue()) : [
            [{ content: 'Header 1' }, { content: 'Header 2' }],
            [{ content: 'Row 1, Col 1' }, { content: 'Row 1, Col 2' }]
          ];
          // Normalize to objects if strings
          tableData = tableData.map(row => row.map(cell => typeof cell === 'string' ? { content: cell } : cell));
        } catch (e) {
          console.error('Invalid JSON in table-data trait:', e);
        }

        // Clear and rebuild thead using GrapesJS API
        const theadModel = tableModel.find('thead')[0];
        theadModel.components('');
        const headerTrModel = theadModel.append({ tagName: 'tr' })[0];
        tableData[0].forEach(cellData => {
          const thConfig = {
            type: 'table-header-cell',
            content: cellData.content || ''
          };
          if (cellData.components) {
            thConfig.components = cellData.components;
          }
          headerTrModel.append(thConfig);
        });

        // Clear and rebuild tbody
        const tbodyModel = tableModel.find('tbody')[0];
        tbodyModel.components('');
        tableData.slice(1).forEach(rowData => {
          const trModel = tbodyModel.append({ tagName: 'tr' })[0];
          rowData.forEach(cellData => {
            const tdConfig = {
              type: 'table-cell',
              content: cellData.content || ''
            };
            if (cellData.components) {
              tdConfig.components = cellData.components;
            }
            trModel.append(tdConfig);
          });
        });

        console.log('Table updated:', { tableData, orientation });
      } else {
        console.error('Missing table elements');
      }
    } catch (e) {
      console.error('Error updating table:', e);
    }
  }

  // Listener to save updated table data when components change inside the table
  editor.on('component:add component:remove component:update', (component) => {
    const tableModel = component.closest('[type="table"]');
    if (!tableModel) return;

    const tableTrait = tableModel.getTrait('table-data');
    const theadModel = tableModel.find('thead')[0];
    const tbodyModel = tableModel.find('tbody')[0];

    // Save header row
    const headerRow = theadModel.find('th').map(th => {
      const comps = th.components();
      return comps.length > 0 ? { components: comps.models.map(m => m.toJSON()) } : { content: th.get('content') || th.getEl().textContent };
    });

    // Save body rows
    const bodyRows = [];
    tbodyModel.find('tr').forEach(tr => {
      const row = tr.find('td').map(td => {
        const comps = td.components();
        return comps.length > 0 ? { components: comps.models.map(m => m.toJSON()) } : { content: td.get('content') || td.getEl().textContent };
      });
      bodyRows.push(row);
    });

    const updatedData = [headerRow, ...bodyRows];
    tableTrait.setValue(JSON.stringify(updatedData));
    console.log('Table data updated:', updatedData);
  });

  // Trait change listener (for manual JSON edits, etc.)
  editor.on('trait:change', (trait) => {
    if (trait.getName() === 'table-data') {
      let tableData = [];
      try {
        tableData = JSON.parse(trait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing table-data JSON:', e);
      }
      if (tableData.length > 20) {
        tableData = tableData.slice(0, 20);
        editor.Modal.open({ title: 'Warning', content: 'Maximum 20 rows allowed.' });
      }
      if (tableData.length > 0 && tableData[0].length > 10) {
        tableData = tableData.map(row => row.slice(0, 10));
        editor.Modal.open({ title: 'Warning', content: 'Maximum 10 columns allowed.' });
      }
      trait.setValue(JSON.stringify(tableData));
    }
    updateTable(model, editor);
    console.log('Trait updated:', trait.getName());
  });

  // Command to add row
  editor.Commands.add('add-row', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'table') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
        return;
      }
      const tableTrait = component.getTrait('table-data');
      let tableData = [];
      try {
        tableData = JSON.parse(tableTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing table-data JSON:', e);
      }
      if (tableData.length >= 20) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 20 rows allowed.' });
        return;
      }
      const numCols = tableData[0]?.length || 2;
      const newRow = Array(numCols).fill().map(() => ({ content: 'New Cell' }));
      tableData.push(newRow);
      tableTrait.setValue(JSON.stringify(tableData));
      console.log('Row added:', tableData);
      updateTable(component, editor);
      editor.Modal.open({ title: 'Success', content: 'Row added successfully!' });
    }
  });

  // Command to remove last row
  editor.Commands.add('remove-last-row', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'table') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
        return;
      }
      const tableTrait = component.getTrait('table-data');
      let tableData = [];
      try {
        tableData = JSON.parse(tableTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing table-data JSON:', e);
      }
      if (tableData.length <= 1) {
        editor.Modal.open({ title: 'Error', content: 'At least one row must remain.' });
        return;
      }
      tableData.pop();
      tableTrait.setValue(JSON.stringify(tableData));
      console.log('Last row removed:', tableData);
      updateTable(component, editor);
      editor.Modal.open({ title: 'Success', content: 'Last row removed successfully!' });
    }
  });

  // Command to add column
  editor.Commands.add('add-column', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'table') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
        return;
      }
      const tableTrait = component.getTrait('table-data');
      let tableData = [];
      try {
        tableData = JSON.parse(tableTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing table-data JSON:', e);
      }
      if (tableData[0]?.length >= 10) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 10 columns allowed.' });
        return;
      }
      tableData = tableData.map((row, i) => [...row, { content: i === 0 ? 'New Header' : 'New Cell' }]);
      tableTrait.setValue(JSON.stringify(tableData));
      console.log('Column added:', tableData);
      updateTable(component, editor);
      editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
    }
  });

  // Command to remove last column
  editor.Commands.add('remove-last-column', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'table') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
        return;
      }
      const tableTrait = component.getTrait('table-data');
      let tableData = [];
      try {
        tableData = JSON.parse(tableTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing table-data JSON:', e);
      }
      if (tableData[0]?.length <= 1) {
        editor.Modal.open({ title: 'Error', content: 'At least one column must remain.' });
        return;
      }
      tableData = tableData.map(row => row.slice(0, -1));
      tableTrait.setValue(JSON.stringify(tableData));
      console.log('Last column removed:', tableData);
      updateTable(component, editor);
      editor.Modal.open({ title: 'Success', content: 'Last column removed successfully!' });
    }
  });

  if (model && model.getEl()) {
    console.log('Initial updateTable call');
    updateTable(model, editor);
  }
  model.on('change', () => {
    console.log('Model changed:', model.changed);
    updateTable(model, editor);
  });
`
  },

  // {
  //   id: 'pie-chart-json',
  //   type: 'pie-chart-json',
  //   label: 'Pie Chart',
  //   category: 'Main',
  //   content: {
  //     tagName: 'canvas',
  //     attributes: {
  //       class: 'pie-chart-canvas w-full h-[300px]',
  //       'data-component-id': 'pie-chart-json',
  //       'data-chart-width': '100%',
  //       'data-chart-height': '300px'
  //     },
  //     droppable: false,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true,
  //       bc: true,
  //       minDim: 200,
  //       maxDim: 1200,
  //       updateTarget: (el: HTMLElement, rect: any, component: Component) => {
  //         el.style.width = `${rect.w}px`;
  //         el.style.height = `${rect.h}px`;
  //         component.setStyle({
  //           ...component.getStyle(),
  //           width: `${rect.w}px`,
  //           height: `${rect.h}px`
  //         });
  //         component.setAttributes({
  //           ...component.getAttributes(),
  //           'data-chart-width': `${rect.w}px`,
  //           'data-chart-height': `${rect.h}px`
  //         });
  //         component.set('resized', true);
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.25 0V12.975L23.2103 16.563C23.676 15.4072 24 14.016 24 12.4282C24 5.56425 17.5898 0 11.25 0ZM9.75 2.25C4.52175 2.796 0 7.5195 0 13.125C0 19.131 4.869 24 10.875 24C15.2977 24 19.0973 21.3555 20.7968 17.5635L9.75 14.25V2.25Z" fill="white"/></svg>',
  //   traits: [
  //     {
  //       id: 'chart-data',
  //       name: 'chart-data',
  //       type: 'json',
  //       label: 'Chart Data',
  //       changeProp: true,
  //       value:
  //         '[{"id":"layer1","name":"Layer 1","color":"#ff6384","points":[{"label":"Red","value":30,"color":"#ff6384"},{"label":"Green","value":20,"color":"#36a2eb"},{"label":"Blue","value":25,"color":"#4bc0c0"}]},{"id":"layer2","name":"Layer 2","color":"#ffcd56","points":[{"label":"Yellow","value":15,"color":"#ffcd56"},{"label":"Magenta","value":10,"color":"#c678dd"},{"label":"Cyan","value":20,"color":"#4bc0c0"}]}]'
  //     },
  //     {
  //       id: 'chart-type',
  //       name: 'chart-type',
  //       label: 'Chart Type',
  //       type: 'select',
  //       changeProp: true,
  //       options: [
  //         { id: 'pie', name: 'Pie Chart', value: 'pie' },
  //         { id: 'doughnut', name: 'Doughnut Chart', value: 'doughnut' }
  //       ],
  //       value: 'pie'
  //     },
  //     {
  //       id: 'title',
  //       name: 'title',
  //       label: 'Header',
  //       type: 'text',
  //       changeProp: true,
  //       value: 'My Pie Chart'
  //     },
  //     {
  //       id: 'add-layer',
  //       name: 'add-layer',
  //       label: 'Add Layer',
  //       type: 'button',
  //       command: 'add-layer'
  //     },
  //     {
  //       id: 'remove-layer',
  //       name: 'remove-layer',
  //       label: 'Remove Layer',
  //       type: 'button',
  //       command: 'remove-layer'
  //     },
  //     {
  //       id: 'add-point',
  //       name: 'add-point',
  //       label: 'Add Point',
  //       type: 'button',
  //       command: 'add-point'
  //     },
  //     {
  //       id: 'remove-point',
  //       name: 'remove-point',
  //       label: 'Remove Point',
  //       type: 'button',
  //       command: 'remove-point'
  //     }
  //   ],
  //   styles: `
  //   .pie-chart-canvas {
  //     background-color: #10161C80;
  //     border: 1px solid #4a5568;
  //     border-radius: 8px;
  //     padding: 16px;
  //     box-sizing: border-box;
  //     max-width: 100vw;
  //     max-height: calc(100vh - 32px);
  //     min-width: 300px;
  //     min-height: 200px;
  //     width: 100%;
  //     height: 300px;
  //     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  //     font-family: 'Inter', sans-serif;
  //     position: relative;
  //     overflow: hidden;
  //   }
  //   .gjs-resizer {
  //     background-color: #FF2D55 !important;
  //     border: 2px solid #FFD700 !important;
  //     z-index: 1000 !important;
  //     width: 16px !important;
  //     height: 16px !important;
  //     cursor: move !important;
  //     opacity: 1 !important;
  //     display: block !important;
  //   }
  //   @media (max-width: 600px) {
  //     .pie-chart-canvas {
  //       padding: 12px;
  //       height: 250px;
  //       min-height: 200px;
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'styles',
  //         name: 'Styles',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'background-color',
  //             name: 'Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#10161C80'
  //           },
  //           {
  //             id: 'border-color',
  //             name: 'Border Color',
  //             property: 'border-color',
  //             type: 'color',
  //             default: '#4a5568'
  //           },
  //           {
  //             id: 'border-radius',
  //             name: 'Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px'],
  //             default: 8
  //           }
  //         ]
  //       },
  //       {
  //         id: 'dimensions',
  //         name: 'Dimensions',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: '100%'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: 800
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['px'],
  //             default: 300
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             units: ['px', 'vh'],
  //             default: 600
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['px', 'vw'],
  //             default: 300
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             units: ['px', 'vh'],
  //             default: 200
  //           }
  //         ]
  //       },
  //       {
  //         id: 'header-text',
  //         name: 'Header Text',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             units: ['px'],
  //             default: 14
  //           },
  //           {
  //             id: 'color',
  //             name: 'Color',
  //             property: 'color',
  //             type: 'color',
  //             default: '#ffffff'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   // Load Chart.js with fallback
  //   const loadScripts = [
  //     { src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js', global: 'Chart', fallback: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js' }
  //   ];

  //   let scriptsLoaded = false;

  //   function loadScript(script) {
  //     return new Promise((resolve, reject) => {
  //       if (window[script.global]) {
  //         resolve();
  //         return;
  //       }
  //       const el = document.createElement('script');
  //       el.src = script.src;
  //       el.async = true;
  //       el.onload = () => resolve();
  //       el.onerror = () => {
  //         if (script.fallback) {
  //           console.warn('Primary CDN failed for Chart, trying fallback...');
  //           el.src = script.fallback;
  //           el.onload = () => resolve();
  //           el.onerror = () => reject(new Error('Both CDNs failed for Chart'));
  //           document.head.appendChild(el);
  //         } else {
  //           reject(new Error('Failed to load ' + script.src));
  //         }
  //       };
  //       document.head.appendChild(el);
  //     });
  //   }

  //   function loadLibraries() {
  //     if (scriptsLoaded || window.Chart) return Promise.resolve();
  //     return Promise.all(loadScripts.map(loadScript))
  //       .then(() => {
  //         scriptsLoaded = true;
  //         console.log('Chart.js loaded successfully');
  //       })
  //       .catch(err => {
  //         console.error(err.message);
  //         editor.Modal.open({ title: 'Error', content: 'Failed to load Chart.js. Check your internet connection.' });
  //         throw err;
  //       });
  //   }

  //   // Memoized chart data and dimensions to prevent cyclic updates
  //   let lastChartData = null;
  //   let lastDimensions = null;

  //   // Add layer command
  //   editor.Commands.add('add-layer', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'pie-chart-json') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart (JSON) component.' });
  //         return;
  //       }
  //       const chartTrait = component.getTrait('chart-data');
  //       let chartData = [];
  //       try {
  //         chartData = JSON.parse(chartTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing chart-data JSON:', e);
  //         editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
  //         return;
  //       }
  //       if (chartData.length >= 5) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 5 layers allowed.' });
  //         return;
  //       }
  //       chartData.push({
  //         id: crypto.randomUUID(),
  //         name: 'Layer ' + (chartData.length + 1),
  //         color: '#ffffff',
  //         points: [{ label: 'New', value: 10, color: '#ffffff' }]
  //       });
  //       chartTrait.setValue(JSON.stringify(chartData));
  //       updatePieChart.call(component.getEl(), component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Layer added successfully!' });
  //     }
  //   });

  //   // Remove layer command
  //   editor.Commands.add('remove-layer', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'pie-chart-json') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart (JSON) component.' });
  //         return;
  //       }
  //       const chartTrait = component.getTrait('chart-data');
  //       let chartData = [];
  //       try {
  //         chartData = JSON.parse(chartTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing chart-data JSON:', e);
  //         editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
  //         return;
  //       }
  //       if (chartData.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one layer must remain.' });
  //         return;
  //       }
  //       const { layerIndex } = options;
  //       if (typeof layerIndex === 'number' && layerIndex >= 0 && layerIndex < chartData.length) {
  //         chartData.splice(layerIndex, 1);
  //       } else {
  //         chartData.pop();
  //       }
  //       chartTrait.setValue(JSON.stringify(chartData));
  //       updatePieChart.call(component.getEl(), component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Layer ' + (typeof layerIndex === 'number' ? layerIndex + 1 : 'last') + ' removed successfully!' });
  //     }
  //   });

  //   // Add point command
  //   editor.Commands.add('add-point', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'pie-chart-json') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart (JSON) component.' });
  //         return;
  //       }
  //       const chartTrait = component.getTrait('chart-data');
  //       let chartData = [];
  //       try {
  //         chartData = JSON.parse(chartTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing chart-data JSON:', e);
  //         editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
  //         return;
  //       }
  //       const { layerIndex } = options;
  //       if (typeof layerIndex !== 'number' || layerIndex < 0 || layerIndex >= chartData.length) {
  //         editor.Modal.open({ title: 'Error', content: 'Invalid layer index.' });
  //         return;
  //       }
  //       if (chartData[layerIndex].points.length >= 10) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 10 points per layer allowed.' });
  //         return;
  //       }
  //       chartData[layerIndex].points.push({
  //         label: 'Point ' + (chartData[layerIndex].points.length + 1),
  //         value: 10,
  //         color: chartData[layerIndex].color || '#ffffff'
  //       });
  //       chartTrait.setValue(JSON.stringify(chartData));
  //       updatePieChart.call(component.getEl(), component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Point added successfully!' });
  //     }
  //   });

  //   // Remove point command
  //   editor.Commands.add('remove-point', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'pie-chart-json') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart (JSON) component.' });
  //         return;
  //       }
  //       const chartTrait = component.getTrait('chart-data');
  //       let chartData = [];
  //       try {
  //         chartData = JSON.parse(chartTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing chart-data JSON:', e);
  //         editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
  //         return;
  //       }
  //       const { layerIndex, pointIndex } = options;
  //       if (typeof layerIndex !== 'number' || layerIndex < 0 || layerIndex >= chartData.length) {
  //         editor.Modal.open({ title: 'Error', content: 'Invalid layer index.' });
  //         return;
  //       }
  //       if (chartData[layerIndex].points.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one point must remain in a layer.' });
  //         return;
  //       }
  //       if (typeof pointIndex === 'number' && pointIndex >= 0 && pointIndex < chartData[layerIndex].points.length) {
  //         chartData[layerIndex].points.splice(pointIndex, 1);
  //       } else {
  //         chartData[layerIndex].points.pop();
  //       }
  //       chartTrait.setValue(JSON.stringify(chartData));
  //       updatePieChart.call(component.getEl(), component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Point ' + (typeof pointIndex === 'number' ? pointIndex + 1 : 'last') + ' removed successfully!' });
  //     }
  //   });

  //   function updatePieChart(model, editor) {
  //     const canvas = this;
  //     const ctx = canvas.getContext('2d');
  //     if (!ctx) {
  //       console.warn('Canvas context not available');
  //       return;
  //     }

  //     if (!window.Chart) {
  //       console.warn('Chart.js not loaded, loading...');
  //       loadLibraries().then(() => updatePieChart.call(canvas, model, editor));
  //       return;
  //     }

  //     const attributes = model.getAttributes();
  //     const styles = getComputedStyle(canvas);
  //     const traits = model.getTraits();

  //     const chartType = attributes['data-chart-type'] || traits.find(t => t.getName() === 'chart-type')?.getValue() || 'pie';
  //     const title = attributes['data-title'] || traits.find(t => t.getName() === 'title')?.getValue() || 'My Pie Chart';

  //     // Use current styles if available, otherwise fall back to attributes or defaults
  //     const currentWidth = canvas.style.width || attributes['data-chart-width'] || styles.width || '100%';
  //     const currentHeight = canvas.style.height || attributes['data-chart-height'] || styles.height || '300px';

  //     // Memoize dimensions to prevent unnecessary updates
  //     const currentDimensions = JSON.stringify({ width: currentWidth, height: currentHeight });

  //     let chartData = [];
  //     try {
  //       const chartTrait = traits.find(t => t.getName() === 'chart-data');
  //       chartData = chartTrait?.getValue() ? JSON.parse(chartTrait.getValue()) : [
  //         {
  //           id: 'layer1',
  //           name: 'Layer 1',
  //           color: '#ff6384',
  //           points: [
  //             { label: 'Red', value: 30, color: '#ff6384' },
  //             { label: 'Green', value: 20, color: '#36a2eb' },
  //             { label: 'Blue', value: 25, color: '#4bc0c0' }
  //           ]
  //         }
  //       ];
  //       // Memoize chart data to prevent cyclic updates
  //       if (lastDimensions === currentDimensions && lastChartData && JSON.stringify(chartData) === lastChartData) {
  //         console.log('No changes in chart data or dimensions, skipping update');
  //         return;
  //       }
  //       lastChartData = JSON.stringify(chartData);
  //       lastDimensions = currentDimensions;
  //     } catch (e) {
  //       console.error('Invalid JSON in chart-data trait:', e);
  //       editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
  //       chartData = [
  //         {
  //           id: 'layer1',
  //           name: 'Layer 1',
  //           color: '#ff6384',
  //           points: [{ label: 'Default', value: 1, color: '#ff6384' }]
  //         }
  //       ];
  //       const chartTrait = traits.find(t => t.getName() === 'chart-data');
  //       chartTrait.setValue(JSON.stringify(chartData));
  //     }

  //     // Validate and limit to 5 layers
  //     if (chartData.length > 5) {
  //       chartData = chartData.slice(0, 5);
  //       const chartTrait = traits.find(t => t.getName() === 'chart-data');
  //       chartTrait.setValue(JSON.stringify(chartData));
  //       editor.Modal.open({ title: 'Warning', content: 'Maximum 5 layers allowed.' });
  //     }

  //     // Validate each layer and ensure at least one point
  //     chartData = chartData.map(layer => {
  //       const validPoints = (layer.points || []).filter(p => p.label && p.value >= 0 && p.color);
  //       return {
  //         ...layer,
  //         points: validPoints.length > 0 ? validPoints : [{ label: 'Default', value: 1, color: layer.color || '#ff6384' }]
  //       };
  //     });

  //     // Use first layer's labels as reference
  //     const labels = chartData[0]?.points.map(p => p.label) || ['Default'];

  //     // Apply styles
  //     const modelStyles = model.getStyle() || {};
  //     canvas.style.backgroundColor = modelStyles['background-color'] || '#10161C80';
  //     canvas.style.borderColor = modelStyles['border-color'] || '#4a5568';
  //     canvas.style.borderRadius = modelStyles['border-radius'] ? modelStyles['border-radius'] + 'px' : '8px';
  //     canvas.style.padding = modelStyles['padding'] || '16px';
  //     canvas.style.width = currentWidth;
  //     canvas.style.height = currentHeight;
  //     canvas.style.maxWidth = modelStyles['max-width'] ? modelStyles['max-width'] + 'px' : '100vw';
  //     canvas.style.maxHeight = modelStyles['max-height'] ? modelStyles['max-height'] + 'px' : 'calc(100vh - 32px)';
  //     canvas.style.minWidth = modelStyles['min-width'] ? modelStyles['min-width'] + 'px' : '300px';
  //     canvas.style.minHeight = modelStyles['min-height'] ? modelStyles['min-height'] + 'px' : '200px';

  //     if (canvas.chart) {
  //       canvas.chart.destroy();
  //     }

  //     const config = {
  //       type: chartType,
  //       data: {
  //         labels: labels,
  //         datasets: chartData.map(layer => ({
  //           label: layer.name || 'Layer ' + (chartData.indexOf(layer) + 1),
  //           data: layer.points.map(p => p.value),
  //           backgroundColor: layer.points.map(p => p.color || layer.color || '#ff6384'),
  //           borderColor: layer.color || '#ffffff',
  //           borderWidth: 1
  //         }))
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false,
  //         plugins: {
  //           title: {
  //             display: true,
  //             text: title,
  //             color: modelStyles['color'] || '#ffffff',
  //             font: {
  //               size: modelStyles['font-size'] ? parseInt(modelStyles['font-size']) : 14,
  //               family: 'Inter, sans-serif'
  //             }
  //           },
  //           legend: {
  //             display: true,
  //             position: 'bottom',
  //             labels: {
  //               color: modelStyles['color'] || '#ffffff',
  //               font: { family: 'Inter, sans-serif' },
  //               pointStyle: 'circle',
  //               usePointStyle: true,
  //               padding: 20
  //             }
  //           }
  //         }
  //       }
  //     };

  //     try {
  //       canvas.chart = new Chart(ctx, config);
  //       console.log('Pie chart rendered with dimensions:', { width: currentWidth, height: currentHeight });
  //     } catch (error) {
  //       console.error('Error creating pie chart:', error);
  //       editor.Modal.open({ title: 'Error', content: 'Failed to create chart.' });
  //     }
  //   }

  //   // Initialize chart
  //   if (model && model.getEl()) {
  //     loadLibraries().then(() => updatePieChart.call(model.getEl(), model, editor));
  //   }

  //   // Update chart on model or trait changes
  //   if (model && typeof editor !== 'undefined') {
  //     let updateTimeout;
  //     model.on('change change:traits change:attributes', () => {
  //       clearTimeout(updateTimeout);
  //       updateTimeout = setTimeout(() => {
  //         loadLibraries().then(() => updatePieChart.call(model.getEl(), model, editor));
  //       }, 100);
  //     });
  //   }
  // `
  // },

  {
    id: 'pie-chart-json',
    type: 'pie-chart-json',
    label: 'Pie Chart',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'pie-chart-container w-full h-auto',
        'data-component-id': 'pie-chart-json',
        'data-chart-type': 'pie',
        'data-title': 'My Pie Chart'
      },
      components: [
        {
          tagName: 'canvas',
          attributes: {
            class: 'pie-chart-canvas',
            'data-chart-element': 'true'
          }
        }
      ],
      droppable: false,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 200,
        maxDim: 1200,
        updateTarget: (el: HTMLElement, rect: any, component: Component) => {
          const canvas = el.querySelector('canvas');
          if (canvas) {
            canvas.style.maxWidth = `${rect.w}px`;
            canvas.style.maxHeight = `${rect.h}px`;
          }
        }
      }
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.25 0V12.975L23.2103 16.563C23.676 15.4072 24 14.016 24 12.4282C24 5.56425 17.5898 0 11.25 0ZM9.75 2.25C4.52175 2.796 0 7.5195 0 13.125C0 19.131 4.869 24 10.875 24C15.2977 24 19.0973 21.3555 20.7968 17.5635L9.75 14.25V2.25Z" fill="white"/></svg>',
    traits: [
      {
        id: 'chart-type',
        name: 'chart-type',
        label: 'Chart Type',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'pie', name: 'Pie Chart', value: 'pie' },
          { id: 'doughnut', name: 'Doughnut Chart', value: 'doughnut' }
        ],
        value: 'pie'
      },
      {
        id: 'title',
        name: 'title',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: 'My Pie Chart'
      },
      {
        id: 'chart-data',
        name: 'chart-data',
        label: 'Chart Data',
        type: 'json',
        changeProp: true,
        value: JSON.stringify([
          {
            id: 'layer-1',
            name: 'Layer 1',
            color: '#ff6384',
            points: [
              { label: 'Red', value: 30, color: '#ff6384' },
              { label: 'Green', value: 20, color: '#36a2eb' },
              { label: 'Blue', value: 25, color: '#4bc0c0' }
            ]
          }
        ])
      },
      {
        id: 'add-layer',
        name: 'add-layer',
        label: 'Add Layer',
        type: 'button',
        command: 'pie-chart:add-layer'
      },
      {
        id: 'remove-layer',
        name: 'remove-layer',
        label: 'Remove Layer',
        type: 'button',
        command: 'pie-chart:remove-layer'
      },
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'pie-chart:add-point'
      },
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Point',
        type: 'button',
        command: 'pie-chart:remove-point'
      }
    ],
    styles: `
  .pie-chart-container {
    background-color: #10161C;
    border: 1px solid #4a5568;
    border-radius: 8px;
    padding: 20px;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    font-family: 'Inter', sans-serif;
    overflow: hidden;
  }
  .pie-chart-canvas {
    width: 100% !important;
    height: 300px !important;
    max-width: 100%;
  }
  .gjs-resizer {
    background-color: #FF2D55 !important;
    border: 2px solid #FFD700 !important;
    z-index: 1000 !important;
    width: 16px !important;
    height: 16px !important;
    cursor: move !important;
    opacity: 1 !important;
    display: block !important;
  }
  @media (max-width: 600px) {
    .pie-chart-container {
      padding: 12px;
    }
    .pie-chart-canvas {
      height: 250px !important;
    }
  }
`,

    script: `
// Load Chart.js with fallback (same as other chart components)
const loadScripts = [
  {
    src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js',
    global: 'Chart',
    fallback: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js'
  }
];

let scriptsLoaded = false;
let chartInstance = null;

function loadScript(script) {
  return new Promise((resolve, reject) => {
    if (window[script.global]) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    el.src = script.src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      if (script.fallback) {
        console.warn('Primary CDN failed for Chart, trying fallback...');
        el.src = script.fallback;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error('Both CDNs failed for Chart'));
        document.head.appendChild(el);
      } else {
        reject(new Error('Failed to load ' + script.src));
      }
    };
    document.head.appendChild(el);
  });
}

function loadLibraries() {
  if (scriptsLoaded) return Promise.resolve();
  return Promise.all(loadScripts.map(loadScript))
    .then(() => {
      scriptsLoaded = true;
      console.log('Chart.js loaded successfully for Pie Chart');
    })
    .catch(err => {
      console.error('Chart.js loading error for Pie Chart:', err.message);
      if (typeof editor !== 'undefined') {
        editor.Modal.open({
          title: 'Error',
          content: 'Failed to load Chart.js. Check your internet connection.'
        });
      }
      throw err;
    });
}

// Initialize chart in editor
function initPieChartEditor(model) {
  const container = model.getEl();
  if (!container) {
    console.warn('Pie Chart container not found');
    return;
  }

  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Pie Chart canvas not found');
    return;
  }

  // Get traits data
  const traits = model.getTraits();
  const chartType = traits.find(t => t.getName() === 'chart-type')?.getValue() || 'pie';
  const title = traits.find(t => t.getName() === 'title')?.getValue() || 'My Pie Chart';

  let chartData = [];
  try {
    const chartDataValue = traits.find(t => t.getName() === 'chart-data')?.getValue() || '[]';
    chartData = JSON.parse(chartDataValue);
    console.log('Pie Chart data loaded:', chartData);
  } catch (e) {
    console.error('Invalid JSON in pie-chart-data:', e);
    // Default fallback data
    chartData = [{
      id: 'layer-1',
      name: 'Layer 1',
      color: '#ff6384',
      points: [
        { label: 'Red', value: 30, color: '#ff6384' },
        { label: 'Green', value: 20, color: '#36a2eb' },
        { label: 'Blue', value: 25, color: '#4bc0c0' }
      ]
    }];
    // Update trait with valid data
    const chartDataTrait = traits.find(t => t.getName() === 'chart-data');
    if (chartDataTrait) {
      chartDataTrait.setValue(JSON.stringify(chartData));
    }
  }

  // CRITICAL: Force save ALL attributes for export (same as other chart components)
  container.setAttribute('data-chart-type', chartType);
  container.setAttribute('data-title', title);
  container.setAttribute('data-chart-data', JSON.stringify(chartData));
  
  // Also save to canvas for redundancy
  canvas.setAttribute('data-chart-type', chartType);
  canvas.setAttribute('data-title', title);
  canvas.setAttribute('data-chart-data', JSON.stringify(chartData));

  console.log('Pie Chart attributes FORCE SAVED:', {
    type: chartType,
    title: title,
    dataLength: chartData.length
  });

  // Load and render chart
  loadLibraries().then(() => {
    renderPieChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to initialize pie chart:', err);
  });
}
  
// Render pie chart function
function renderPieChart(canvas, chartData, chartType, title) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.error('Canvas context not available');
    return;
  }

  // Destroy existing chart
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  const validLayers = chartData.filter(layer =>
    layer.points && Array.isArray(layer.points) && layer.points.length > 0
  );

  if (validLayers.length === 0) {
    console.warn('No valid data for pie chart');
    // Draw placeholder
    ctx.fillStyle = '#4a5568';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
    return;
  }

  // For pie charts, we typically use the first layer
  const layer = validLayers[0];
  const data = {
    labels: layer.points.map(p => p.label),
    datasets: [{
      data: layer.points.map(p => p.value),
      backgroundColor: layer.points.map(p => p.color || layer.color),
      borderColor: '#ffffff',
      borderWidth: 2,
      hoverOffset: 8
    }]
  };

  const config = {
    type: chartType,
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#ffffff',
            padding: 20,
            font: { size: 12 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = Math.round((value / total) * 100);
              return \`\${label}: \${value} (\${percentage}%)\`;
            }
          }
        }
      }
    }
  };

  try {
    chartInstance = new window.Chart(ctx, config);
    console.log('Pie Chart rendered successfully, type:', chartType);
  } catch (error) {
    console.error('Error creating pie chart:', error);
  }
}

// Runtime initialization (for exported HTML)
function initPieChartRuntime(container) {
  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Pie Chart canvas not found in runtime');
    return;
  }

  // Check attributes from container first, then canvas
  const chartType = container.getAttribute('data-chart-type') || canvas.getAttribute('data-chart-type') || 'pie';
  const title = container.getAttribute('data-title') || canvas.getAttribute('data-title') || 'My Pie Chart';
  const chartDataAttr = container.getAttribute('data-chart-data') || canvas.getAttribute('data-chart-data');

  if (!chartDataAttr) {
    console.warn('No pie chart data found in runtime');
    return;
  }

  let chartData = [];
  try {
    // Decode HTML entities
    const decodedData = chartDataAttr
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
    chartData = JSON.parse(decodedData);
    console.log('Runtime pie chart data loaded, type:', chartType, 'data:', chartData);
  } catch (e) {
    console.error('Invalid pie chart data in runtime:', e);
    return;
  }

  loadLibraries().then(() => {
    renderPieChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to load pie chart in runtime:', err);
  });
}

// Helper function to generate sequential point labels (same as other chart components)
function generatePointLabel(existingPoints) {
  const colors = ['Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Orange', 'Pink', 'Cyan', 'Magenta', 'Teal'];
  const numeric = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  
  // Try to detect pattern from existing points
  if (existingPoints.length > 0) {
    const firstLabel = existingPoints[0].label;
    
    // Check if using colors
    if (colors.includes(firstLabel)) {
      const usedColors = existingPoints.map(p => p.label);
      const availableColor = colors.find(c => !usedColors.includes(c));
      return availableColor || 'New';
    }
    
    // Check if using numeric
    if (numeric.includes(firstLabel)) {
      const usedNumbers = existingPoints.map(p => p.label);
      const availableNumber = numeric.find(n => !usedNumbers.includes(n));
      return availableNumber || (existingPoints.length + 1).toString();
    }
  }
  
  // Default to sequential colors
  return colors[existingPoints.length % colors.length] || (existingPoints.length + 1).toString();
}

// Commands (only in editor)
if (typeof editor !== 'undefined') {
  // Add layer command
  editor.Commands.add('pie-chart:add-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'pie-chart-json') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length >= 5) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 5 layers allowed.' });
        return;
      }

      // For pie charts, create a new layer with default points
      const newLayerId = 'layer-' + (chartData.length + 1);
      const newLayerColor = getSequentialColor(chartData.length);
      
      const newPoints = [
        { label: 'Red', value: 30, color: newLayerColor },
        { label: 'Green', value: 20, color: newLayerColor },
        { label: 'Blue', value: 25, color: newLayerColor }
      ];

      chartData.push({
        id: newLayerId,
        name: 'Layer ' + (chartData.length + 1),
        color: newLayerColor,
        points: newPoints
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initPieChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer added successfully!' });
    }
  });

  // Remove layer command
  editor.Commands.add('pie-chart:remove-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'pie-chart-json') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length <= 1) {
        editor.Modal.open({ title: 'Error', content: 'At least one layer must remain.' });
        return;
      }

      chartData.pop();
      chartDataTrait.setValue(JSON.stringify(chartData));
      initPieChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer removed successfully!' });
    }
  });

  // Add point command - FIXED: no random values
  editor.Commands.add('pie-chart:add-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'pie-chart-json') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available. Add a layer first.' });
        return;
      }

      // Check if we can add more points
      if (chartData[0].points.length >= 10) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 10 points per layer allowed.' });
        return;
      }

      // Generate consistent label for all layers
      const newLabel = generatePointLabel(chartData[0].points);

      // Add point to all layers with FIXED DEFAULT value (20)
      chartData.forEach(layer => {
        layer.points.push({
          label: newLabel,
          value: 20, // Fixed value instead of random
          color: layer.color
        });
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initPieChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point added to all layers!' });
    }
  });

  // Remove point command
  editor.Commands.add('pie-chart:remove-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'pie-chart-json') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Pie Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available.' });
        return;
      }

      // Check if we can remove points
      let canRemove = true;
      chartData.forEach(layer => {
        if (layer.points.length <= 1) {
          canRemove = false;
        }
      });

      if (!canRemove) {
        editor.Modal.open({ title: 'Error', content: 'At least one point must remain in each layer.' });
        return;
      }

      // Remove last point from all layers
      chartData.forEach(layer => {
        layer.points.pop();
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initPieChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point removed from all layers!' });
    }
  });

  // Helper function for sequential colors
  function getSequentialColor(index) {
    const colors = [
      '#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0', '#9966ff',
      '#ff9f40', '#ff6384', '#c9cbcf', '#4bc0c0', '#ff6384'
    ];
    return colors[index % colors.length];
  }
}

// Initialize based on context
if (typeof model !== 'undefined') {
  // In editor
  if (model.getEl()) {
    // Initial render
    setTimeout(() => initPieChartEditor(model), 100);

    // Listen for trait changes
    model.on('change:traits', () => {
      setTimeout(() => initPieChartEditor(model), 100);
    });

    // Also listen for attribute changes
    model.on('change:attributes', () => {
      setTimeout(() => initPieChartEditor(model), 100);
    });
  }
} else {
  // In runtime (exported HTML)
  const container = this;
  if (container && container.getAttribute('data-component-id') === 'pie-chart-json') {
    setTimeout(() => initPieChartRuntime(container), 100);
  }
}
`,
    styleConfig: {
      sectors: []
    }
  },

  {
    id: 'bar-chart',
    type: 'bar-chart',
    label: 'Bar Chart',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'bar-chart-container w-full h-auto',
        'data-component-id': 'bar-chart',
        'data-chart-type': 'bar',
        'data-title': 'My Bar Chart'
      },
      components: [
        {
          tagName: 'canvas',
          attributes: {
            class: 'bar-chart-canvas',
            'data-chart-element': 'true'
          }
        }
      ],
      droppable: false,
      editable: true,
      selectable: true,
      resizable: {
        cr: true,
        bc: true,
        minDim: 200,
        maxDim: 1200,
        updateTarget: (el, rect, component) => {
          const canvas = el.querySelector('canvas');
          if (canvas) {
            canvas.style.maxWidth = `${rect.w}px`;
            canvas.style.maxHeight = `${rect.h}px`;
          }
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 4H14V20H10V4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 9H18V20H14V9Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6 13H10V20H6V13Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M3 20H21" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
    traits: [
      {
        id: 'chart-type',
        name: 'chart-type',
        label: 'Chart Type',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'bar', name: 'Vertical Bar', value: 'bar' },
          { id: 'horizontal', name: 'Horizontal Bar', value: 'horizontal' }
        ],
        value: 'bar'
      },
      {
        id: 'title',
        name: 'title',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: 'My Bar Chart'
      },
      {
        id: 'chart-data',
        name: 'chart-data',
        label: 'Chart Data',
        type: 'json',
        changeProp: true,
        value: JSON.stringify([
          {
            id: 'layer-1',
            name: 'Layer 1',
            color: '#4170FF',
            points: [
              { label: 'Jan', value: 40, color: '#4170FF' },
              { label: 'Feb', value: 30, color: '#4170FF' },
              { label: 'Mar', value: 50, color: '#4170FF' }
            ]
          },
          {
            id: 'layer-2',
            name: 'Layer 2',
            color: '#FF6B6B',
            points: [
              { label: 'Jan', value: 20, color: '#FF6B6B' },
              { label: 'Feb', value: 25, color: '#FF6B6B' },
              { label: 'Mar', value: 15, color: '#FF6B6B' }
            ]
          }
        ])
      },
      {
        id: 'add-layer',
        name: 'add-layer',
        label: 'Add Layer',
        type: 'button',
        command: 'bar-chart:add-layer'
      },
      {
        id: 'remove-layer',
        name: 'remove-layer',
        label: 'Remove Layer',
        type: 'button',
        command: 'bar-chart:remove-layer'
      },
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'bar-chart:add-point'
      },
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Point',
        type: 'button',
        command: 'bar-chart:remove-point'
      }
    ],
    styles: `
  .bar-chart-container {
    background-color: #10161C;
    border: 1px solid #4a5568;
    border-radius: 8px;
    padding: 20px;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    font-family: 'Inter', sans-serif;
    overflow: hidden;
  }
  .bar-chart-canvas {
    width: 100% !important;
    height: 300px !important;
    max-width: 100%;
  }
  .gjs-resizer {
    background-color: #FF2D55 !important;
    border: 2px solid #FFD700 !important;
    z-index: 1000 !important;
    width: 16px !important;
    height: 16px !important;
    cursor: move !important;
    opacity: 1 !important;
    display: block !important;
  }
  @media (max-width: 600px) {
    .bar-chart-container {
      padding: 12px;
    }
    .bar-chart-canvas {
      height: 250px !important;
    }
  }
`,

    script: `
// Load Chart.js with fallback (same as chart component)
const loadScripts = [
  {
    src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js',
    global: 'Chart',
    fallback: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js'
  }
];

let scriptsLoaded = false;
let chartInstance = null;

function loadScript(script) {
  return new Promise((resolve, reject) => {
    if (window[script.global]) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    el.src = script.src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      if (script.fallback) {
        console.warn('Primary CDN failed for Chart, trying fallback...');
        el.src = script.fallback;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error('Both CDNs failed for Chart'));
        document.head.appendChild(el);
      } else {
        reject(new Error('Failed to load ' + script.src));
      }
    };
    document.head.appendChild(el);
  });
}

function loadLibraries() {
  if (scriptsLoaded) return Promise.resolve();
  return Promise.all(loadScripts.map(loadScript))
    .then(() => {
      scriptsLoaded = true;
      console.log('Chart.js loaded successfully for Bar Chart');
    })
    .catch(err => {
      console.error('Chart.js loading error for Bar Chart:', err.message);
      if (typeof editor !== 'undefined') {
        editor.Modal.open({
          title: 'Error',
          content: 'Failed to load Chart.js. Check your internet connection.'
        });
      }
      throw err;
    });
}

// Initialize chart in editor
function initBarChartEditor(model) {
  const container = model.getEl();
  if (!container) {
    console.warn('Bar Chart container not found');
    return;
  }

  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Bar Chart canvas not found');
    return;
  }

  // Get traits data
  const traits = model.getTraits();
  const chartType = traits.find(t => t.getName() === 'chart-type')?.getValue() || 'bar';
  const title = traits.find(t => t.getName() === 'title')?.getValue() || 'My Bar Chart';

  let chartData = [];
  try {
    const chartDataValue = traits.find(t => t.getName() === 'chart-data')?.getValue() || '[]';
    chartData = JSON.parse(chartDataValue);
    console.log('Bar Chart data loaded:', chartData);
  } catch (e) {
    console.error('Invalid JSON in bar-chart-data:', e);
    // Default fallback data
    chartData = [{
      id: 'layer-1',
      name: 'Layer 1',
      color: '#4170FF',
      points: [
        { label: 'Jan', value: 40, color: '#4170FF' },
        { label: 'Feb', value: 30, color: '#4170FF' },
        { label: 'Mar', value: 50, color: '#4170FF' }
      ]
    }];
    // Update trait with valid data
    const chartDataTrait = traits.find(t => t.getName() === 'chart-data');
    if (chartDataTrait) {
      chartDataTrait.setValue(JSON.stringify(chartData));
    }
  }

  // CRITICAL: Force save ALL attributes for export (same as chart component)
  container.setAttribute('data-chart-type', chartType);
  container.setAttribute('data-title', title);
  container.setAttribute('data-chart-data', JSON.stringify(chartData));
  
  // Also save to canvas for redundancy
  canvas.setAttribute('data-chart-type', chartType);
  canvas.setAttribute('data-title', title);
  canvas.setAttribute('data-chart-data', JSON.stringify(chartData));

  console.log('Bar Chart attributes FORCE SAVED:', {
    type: chartType,
    title: title,
    dataLength: chartData.length
  });

  // Load and render chart
  loadLibraries().then(() => {
    renderBarChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to initialize bar chart:', err);
  });
}
  
// Render bar chart function
function renderBarChart(canvas, chartData, chartType, title) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.error('Canvas context not available');
    return;
  }

  // Destroy existing chart
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  const validLayers = chartData.filter(layer =>
    layer.points && Array.isArray(layer.points) && layer.points.length > 0
  );

  if (validLayers.length === 0) {
    console.warn('No valid data for bar chart');
    // Draw placeholder
    ctx.fillStyle = '#4a5568';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
    return;
  }

  const labels = validLayers[0].points.map(p => p.label);
  const datasets = validLayers.map(layer => ({
    label: layer.name,
    data: layer.points.map(p => p.value),
    backgroundColor: layer.points.map(p => layer.color + '80'), // 80 = 50% opacity
    borderColor: layer.color,
    borderWidth: 2,
    borderRadius: 4,
    borderSkipped: false,
  }));

  const config = {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: chartType === 'horizontal' ? 'y' : 'x',
      plugins: {
        title: {
          display: true,
          text: title,
          color: '#ffffff',
          font: { size: 16, weight: 'bold' }
        },
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#ffffff',
            pointStyle: 'circle',
            usePointStyle: true,
            padding: 20,
            font: { size: 12 }
          }
        }
      },
      scales: {
        x: {
          display: chartType !== 'horizontal',
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' }
        },
        y: {
          display: chartType === 'horizontal',
          ticks: { color: '#ffffff' },
          grid: { color: '#4a5568' },
          beginAtZero: true
        }
      },
      elements: {
        bar: {
          borderRadius: 4
        }
      }
    }
  };

  try {
    chartInstance = new window.Chart(ctx, config);
    console.log('Bar Chart rendered successfully, type:', chartType);
  } catch (error) {
    console.error('Error creating bar chart:', error);
  }
}

// Runtime initialization (for exported HTML)
function initBarChartRuntime(container) {
  const canvas = container.querySelector('canvas');
  if (!canvas) {
    console.warn('Bar Chart canvas not found in runtime');
    return;
  }

  // Check attributes from container first, then canvas
  const chartType = container.getAttribute('data-chart-type') || canvas.getAttribute('data-chart-type') || 'bar';
  const title = container.getAttribute('data-title') || canvas.getAttribute('data-title') || 'My Bar Chart';
  const chartDataAttr = container.getAttribute('data-chart-data') || canvas.getAttribute('data-chart-data');

  if (!chartDataAttr) {
    console.warn('No bar chart data found in runtime');
    return;
  }

  let chartData = [];
  try {
    // Decode HTML entities
    const decodedData = chartDataAttr
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    chartData = JSON.parse(decodedData);
    console.log('Runtime bar chart data loaded, type:', chartType, 'data:', chartData);
  } catch (e) {
    console.error('Invalid bar chart data in runtime:', e);
    return;
  }

  loadLibraries().then(() => {
    renderBarChart(canvas, chartData, chartType, title);
  }).catch(err => {
    console.error('Failed to load bar chart in runtime:', err);
  });
}

// Helper function to generate sequential point labels (same as chart component)
function generatePointLabel(existingPoints) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const numeric = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  
  // Try to detect pattern from existing points
  if (existingPoints.length > 0) {
    const firstLabel = existingPoints[0].label;
    
    // Check if using months
    if (months.includes(firstLabel)) {
      const usedMonths = existingPoints.map(p => p.label);
      const availableMonth = months.find(m => !usedMonths.includes(m));
      return availableMonth || 'New';
    }
    
    // Check if using quarters
    if (quarters.includes(firstLabel)) {
      const usedQuarters = existingPoints.map(p => p.label);
      const availableQuarter = quarters.find(q => !usedQuarters.includes(q));
      return availableQuarter || 'QNew';
    }
    
    // Check if using numeric
    if (numeric.includes(firstLabel)) {
      const usedNumbers = existingPoints.map(p => p.label);
      const availableNumber = numeric.find(n => !usedNumbers.includes(n));
      return availableNumber || (existingPoints.length + 1).toString();
    }
  }
  
  // Default to sequential numbers
  return (existingPoints.length + 1).toString();
}

// Commands (only in editor)
if (typeof editor !== 'undefined') {
  // Add layer command
  editor.Commands.add('bar-chart:add-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'bar-chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Bar Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length >= 5) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 5 layers allowed.' });
        return;
      }

      // Get existing points structure from first layer to maintain consistency
      const basePoints = chartData.length > 0 ? chartData[0].points : [
        { label: 'Jan', value: 30, color: '#4170FF' },
        { label: 'Feb', value: 45, color: '#4170FF' },
        { label: 'Mar', value: 25, color: '#4170FF' }
      ];

      const newLayerId = 'layer-' + (chartData.length + 1);
      const newLayerColor = getSequentialColor(chartData.length);
      
      const newPoints = basePoints.map(point => ({
        label: point.label,
        value: 30, // Fixed default value
        color: newLayerColor
      }));

      chartData.push({
        id: newLayerId,
        name: 'Layer ' + (chartData.length + 1),
        color: newLayerColor,
        points: newPoints
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initBarChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer added successfully!' });
    }
  });

  // Remove layer command
  editor.Commands.add('bar-chart:remove-layer', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'bar-chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Bar Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length <= 1) {
        editor.Modal.open({ title: 'Error', content: 'At least one layer must remain.' });
        return;
      }

      chartData.pop();
      chartDataTrait.setValue(JSON.stringify(chartData));
      initBarChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Layer removed successfully!' });
    }
  });

  // Add point command - FIXED: no random values
  editor.Commands.add('bar-chart:add-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'bar-chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Bar Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available. Add a layer first.' });
        return;
      }

      // Check if we can add more points
      if (chartData[0].points.length >= 12) {
        editor.Modal.open({ title: 'Error', content: 'Maximum 12 points per layer allowed.' });
        return;
      }

      // Generate consistent label for all layers
      const newLabel = generatePointLabel(chartData[0].points);

      // Add point to all layers with FIXED DEFAULT value (30)
      chartData.forEach(layer => {
        layer.points.push({
          label: newLabel,
          value: 30, // Fixed value instead of random
          color: layer.color
        });
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initBarChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point added to all layers!' });
    }
  });

  // Remove point command
  editor.Commands.add('bar-chart:remove-point', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'bar-chart') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Bar Chart component.' });
        return;
      }

      const chartDataTrait = component.getTrait('chart-data');
      let chartData = [];
      try {
        chartData = JSON.parse(chartDataTrait.getValue() || '[]');
      } catch (e) {
        console.error('Invalid JSON in chart-data:', e);
        editor.Modal.open({ title: 'Error', content: 'Invalid chart data format.' });
        return;
      }

      if (chartData.length === 0) {
        editor.Modal.open({ title: 'Error', content: 'No layers available.' });
        return;
      }

      // Check if we can remove points
      let canRemove = true;
      chartData.forEach(layer => {
        if (layer.points.length <= 1) {
          canRemove = false;
        }
      });

      if (!canRemove) {
        editor.Modal.open({ title: 'Error', content: 'At least one point must remain in each layer.' });
        return;
      }

      // Remove last point from all layers
      chartData.forEach(layer => {
        layer.points.pop();
      });

      chartDataTrait.setValue(JSON.stringify(chartData));
      initBarChartEditor(component);
      editor.Modal.open({ title: 'Success', content: 'Point removed from all layers!' });
    }
  });

  // Helper function for sequential colors
  function getSequentialColor(index) {
    const colors = [
      '#4170FF', '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0',
      '#118AB2', '#EF476F', '#073B4C', '#7209B7', '#F72585'
    ];
    return colors[index % colors.length];
  }
}

// Initialize based on context
if (typeof model !== 'undefined') {
  // In editor
  if (model.getEl()) {
    // Initial render
    setTimeout(() => initBarChartEditor(model), 100);

    // Listen for trait changes
    model.on('change:traits', () => {
      setTimeout(() => initBarChartEditor(model), 100);
    });

    // Also listen for attribute changes
    model.on('change:attributes', () => {
      setTimeout(() => initBarChartEditor(model), 100);
    });
  }
} else {
  // In runtime (exported HTML)
  const container = this;
  if (container && container.getAttribute('data-component-id') === 'bar-chart') {
    setTimeout(() => initBarChartRuntime(container), 100);
  }
}
`,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'progress-bar',
    type: 'progress-bar',
    label: 'Progress',
    category: 'Basic',
    block: true,
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.00002 18.777C7.12963 18.5796 6.2937 18.253 5.52002 17.808M12 1.22302C13.9882 1.67709 15.7633 2.79271 17.0347 4.38723C18.3061 5.98174 18.9985 7.96067 18.9985 10C18.9985 12.0394 18.3061 14.0183 17.0347 15.6128C15.7633 17.2073 13.9882 18.323 12 18.777M2.57902 15.093C2.03353 14.3005 1.61922 13.4253 1.35202 12.501M1.12402 8.50002C1.28402 7.55002 1.59202 6.65002 2.02402 5.82502L2.19302 5.52002M4.90702 2.57902C5.84268 1.93492 6.89234 1.47474 8.00002 1.22302" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    content: {
      tagName: 'div',
      attributes: {
        class: 'progress-bar-container type-1',
        'data-component-id': 'progress-bar',
        'data-value': '50'
      },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'progress-header' },
          content: 'Progress'
        },
        {
          tagName: 'div',
          attributes: { class: 'progress-bar-wrapper' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'progress-bar-container-inner' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'progress-bar' }
                }
              ]
            },
            {
              tagName: 'div',
              attributes: { class: 'progress-label visible' },
              content: '50%'
            }
          ]
        }
      ],
      droppable: false,
      editable: true,
      selectable: true
    },
    traits: [
      {
        id: 'type',
        name: 'type',
        label: 'Type',
        type: 'select',
        options: [
          {
            id: 'type-1',
            value: 'type-1',
            name: 'Header, Progress, Percent Right'
          },
          { id: 'type-2', value: 'type-2', name: 'Progress, Percent Right' },
          { id: 'type-3', value: 'type-3', name: 'Progress Only' }
        ],
        changeProp: true,
        value: 'type-1'
      },
      {
        id: 'header',
        name: 'header',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: 'Progress'
      },
      {
        id: 'color',
        name: 'color',
        label: 'Progress Color',
        type: 'color',
        changeProp: true,
        value: '#4caf50'
      }
    ],
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .progress-bar-container {
      background-color: #2d3748;
      border: 1px solid #4a5568;
      border-radius: 4px;
      box-sizing: border-box;
      width: 100%;
      position: relative;
    }
    .progress-bar-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .progress-bar-container-inner {
      flex-grow: 1;
      height: 24px;
      background-color: #4a5568;
      border-radius: 8px;
      overflow: hidden;
    }
    .progress-bar {
      width: 50%;
      height: 100%;
      background-color: #4170FF;
      transition: width 0.3s ease;
      max-width: 100%;
      border-radius: 8px;
    }
    .progress-header {
      font-size: 16px;
      color: #ffffff;
      margin-bottom: 8px;
      display: none;
      font-family: 'Montserrat', sans-serif;
      white-space: normal;
      overflow-wrap: break-word;
    }
    .progress-label {
      color: #ffffff;
      font-size: 12px;
      font-weight: 500;
      display: none;
      min-width: 40px;
      text-align: right;
      font-family: 'Montserrat', sans-serif;
    }
    .progress-label.visible {
      display: block;
    }
    .type-1 .progress-bar-container {
      width: 240px;
      height: auto;
      min-height: 40px;
    }
    .type-1 .progress-header {
      display: block;
      padding:8px;
    }
    .type-1 .progress-bar-wrapper {
      display: flex;
      margin:24px 0px;
      padding:8px;
    }
    .type-1 .progress-label {
      display: none;
    }
    .type-1 .progress-label.visible {
      display: block;
    }
    .type-1 .progress-bar-container-inner {
      height: 8px;
    }
    .type-2 .progress-bar-container {
      background-color: transparent;
      border: none;
      padding: 0;
      width: auto;
    }
    .type-2 .progress-header {
      display: none;
    }
    .type-2 .progress-bar-wrapper {
      display: flex;
      align-items: center;
    }
    .type-2 .progress-bar-container-inner {
      width: auto;
      height: 20px;
    }
    .type-2 .progress-bar {
      max-width: 130px;
    }
    .type-2 .progress-label {
      display: none;
      font-size: 24px;
      color: #4170FF;
      min-width: 60px;
    }
    .type-2 .progress-label.visible {
      display: block;
    }
    .type-3 .progress-bar-container {
      background-color: transparent;
      border: none;
      padding: 0;
      width: auto;
    }
    .type-3 .progress-header {
      display: none;
    }
    .type-3 .progress-label {
      display: none;
    }
    .type-3 .progress-bar-wrapper {
      display: flex;
    }
    .type-3 .progress-bar-container-inner {
      width: auto;
      height: 20px;
    }
    .type-3 .progress-bar {
      max-width: 130px;
    }
  }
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
              units: ['px', '%'],
              default: '100%',
              selector: '.progress-bar-container'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 'auto',
              selector: '.progress-bar-container'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%'],
              default: 100,
              selector: '.progress-bar-container'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              type: 'number',
              property: 'min-height',
              units: ['px', '%'],
              default: 20,
              selector: '.progress-bar-container'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              type: 'number',
              property: 'max-width',
              units: ['px', '%'],
              default: 240,
              selector: '.progress-bar-container'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              type: 'number',
              property: 'max-height',
              units: ['px', '%', 'auto'],
              default: 'auto',
              selector: '.progress-bar-container'
            }
          ]
        },
        {
          id: 'header-text',
          name: 'Header Text',
          open: false,
          properties: [
            {
              id: 'header-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: 16,
              selector: '.progress-header'
            },
            {
              id: 'header-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff',
              selector: '.progress-header'
            }
          ]
        },
        {
          id: 'percent-text',
          name: 'Percent Text',
          open: false,
          properties: [
            {
              id: 'percent-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem', 'em'],
              default: 12,
              selector: '.progress-label'
            },
            {
              id: 'percent-color',
              name: 'Color',
              type: 'color',
              property: 'color',
              default: '#ffffff',
              selector: '.progress-label'
            }
          ]
        }
      ]
    },
    script: `
    function updateProgressBar(model) {
      const value = parseFloat(model.getAttributes()['data-value']) || 30;
      const type = model.getTrait('type').getValue() || 'type-1';
      const headerText = model.getTrait('header').getValue() || 'Horem ipsum dolor sit amet, consectetur adipiscing elit.';
      const color = model.getTrait('color').getValue() || '#4170FF';

      const percentage = Math.min(Math.max(value, 0), 100);

      const container = model.getEl();
      const bar = model.find('.progress-bar')[0];
      const label = model.find('.progress-label')[0];
      const header = model.find('.progress-header')[0];

      if (container) {
        container.classList.remove('type-1', 'type-2', 'type-3');
        container.classList.add(type);
      }

      if (bar) {
        bar.setStyle({ width: \`\${percentage}%\`, 'background-color': color });
      }

      if (label) {
        label.set({ content: \`\${Math.round(percentage)}%\` });
        if (type === 'type-1' || type === 'type-2') {
          label.addClass('visible');
        } else {
          label.removeClass('visible');
        }
      }

      if (header) {
        header.set({ content: headerText });
      }
    }

    model.on('change:type change:header change:color', () => {
      updateProgressBar(model);
    });

    updateProgressBar(model);
  `
  },

  {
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
  },

  {
    id: 'image-icon',
    type: 'image-icon',
    label: 'Icon',
    category: 'Main',
    content: {
      tagName: 'img',
      attributes: {
        class: 'icon-element',
        src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+',
        alt: 'Icon',
        'data-icon-src':
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+'
      },
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true, // Правый край для ширины
        bc: true, // Нижний край для высоты
        minDim: 10,
        maxDim: 2000,
        updateTarget: (el, rect) => {
          const width = rect.width || rect.w;
          const height = rect.height || rect.h;
          const size = Math.max(width, height);
          const clampedSize = Math.max(50, Math.min(1200, size));

          console.log('Resizing subcolumn to:', clampedSize + 'px');

          // Применяем стили к DOM
          el.style.width = clampedSize + 'px';
          el.style.height = clampedSize + 'px';
          el.style.minWidth = clampedSize + 'px';
          el.style.minHeight = clampedSize + 'px';
          el.style.aspectRatio = '1/1';

          // Получаем компонент через редактор
          const editor = (window as any).editor;
          if (editor) {
            const component = editor.getSelected();
            if (component && component.getEl() === el) {
              // Сохраняем стили в модель GrapesJS
              const styles = {
                width: clampedSize + 'px',
                height: clampedSize + 'px',
                'min-width': clampedSize + 'px',
                'min-height': clampedSize + 'px',
                'aspect-ratio': '1/1'
              };

              component.setStyle(styles);
              component.trigger('change:style');

              // Сохраняем размер в пользовательских атрибутах
              component.addAttributes({
                'data-custom-width': clampedSize + 'px',
                'data-custom-height': clampedSize + 'px'
              });

              console.log('Styles saved to model:', styles);
            }
          }
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.0409 0L12.0941 2.46463L3.95909 0C1.77248 0 0 2.91155 0 6.50005V17.5C0 21.0885 1.77248 24 3.95909 24L12.0941 21.7698L20.0409 24C22.2275 24 24 21.0885 24 17.5V6.50005C24 2.91155 22.2275 0 20.0409 0ZM14.8003 13.401L11.0279 17.6007C10.4015 18.2996 9.52952 18.2952 8.89252 17.592L8.93619 6.41022C9.56717 5.71136 10.3593 5.92387 10.9963 6.63149L14.7927 10.8597C15.4282 11.5629 15.4313 12.7021 14.8003 13.401Z" fill="white"/>
</svg>`,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'File icon',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+'
      }
    ],
    styles: `
    .icon-wrapper {
      max-width: var(--wrapper-max-width, fit-content);
      padding: 16px;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .icon-element {
      display: inline-block;
      width: var(--image-width, 60px);
      height: var(--image-height, 60px);
      min-width: var(--image-min-width, 10px);
      min-height: var(--image-min-height, 10px);
      max-width: var(--image-max-width, 200px);
      max-height: var(--image-max-height, 200px);
      object-fit: contain;
    }
  `,

    script: `
function updateImage(model) {
  console.log('updateImage called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }
  
  const img = model.getEl();
  if (!img) {
    console.error('Image element not found');
    return;
  }
  
  const selectImageTrait = model.getTrait('selectImage');
  if (selectImageTrait) {
    let src = selectImageTrait.getValue();
    const defaultIcon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+'
    // Если трейт пустой, используем сохраненную иконку из атрибутов
    if (!src || src === defaultIcon) {
      const savedSrc = model.getAttributes()['data-icon-src'];
      if (savedSrc && savedSrc !== defaultIcon) {
        src = savedSrc;
        selectImageTrait.setValue(src);
      }
    }
    
    const finalSrc = src && typeof src === 'string' && src.startsWith('data:image') 
      ? src 
      : defaultIcon;

    // Обновляем src в DOM
    img.src = finalSrc;
    
    // Сохраняем в атрибуты для выгрузки
    model.addAttributes({
      'data-icon-src': finalSrc,
      'src': finalSrc // ВАЖНО: обновляем основной src атрибут
    });

    console.log('Image updated with data URL:', finalSrc);
  }
}

// Функция для восстановления иконки при загрузке
function restoreImage(model) {
  const img = model.getEl();
  if (!img) return;

  // Пытаемся восстановить из атрибутов
  const savedSrc = model.getAttributes()['data-icon-src'];
  if (savedSrc) {
    img.src = savedSrc;
    
    // Синхронизируем с трейтом
    const selectImageTrait = model.getTrait('selectImage');
    if (selectImageTrait && selectImageTrait.getValue() !== savedSrc) {
      selectImageTrait.setValue(savedSrc);
    }
    
    // Обновляем основной src атрибут
    model.addAttributes({
      'src': savedSrc
    });
  }
}

// Инициализация при загрузке
if (model && model.getEl()) {
  const selectImageTrait = model.getTrait('selectImage');
  
  // Проверяем, есть ли сохраненная иконка в атрибутах
  const savedSrc = model.getAttributes()['data-icon-src'];
  
  if (savedSrc && savedSrc !== 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+') {
    // Восстанавливаем сохраненную иконку
    if (selectImageTrait) {
      selectImageTrait.setValue(savedSrc);
    }
    updateImage(model);
  } else {
    // Устанавливаем дефолтную иконку если её нет
    if (selectImageTrait && !selectImageTrait.getValue()) {
      const defaultIcon =          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDUuNDk3OSAyOC42ODk5SDQwLjIxODVDNDAuMjE4NSAzMS40IDM5LjE0MTkgMzMuOTk5MSAzNy4yMjU2IDM1LjkxNTQgQzM1LjMwOTIgMzcuODMxNyAzMi43MTAyIDM4LjkwODMgMzAgMzguOTA4MyBDMjcuMjkgMzguOTA4MyAyNC42OTEgMzcuODMxNyAyMi43NzQ3IDM1LjkxNTQgQzIwLjg1ODQgMzMuOTk5MSAxOS43ODE4IDMxLjQgMTkuNzgxOCAyOC42ODk5SDUuNTAyMzNDNC4zNzYwOSAyOC43MTY0IDMuMzA1MzEgMjkuMTg0NSAyLjUyMTA3IDI5Ljk5MzIgQzEuNzM2ODMgMzAuODAyIDEuMzAxOTYgMzEuODg2NiAxLjMxMDE3IDMzLjAxMzFWMzMuMDEzMUMxLjMwMTk2IDU0Ljc3MjggMS43MzY4MyA1NS44NTc0IDIuNTIxMDcgNTYuNjY2MSBDMy4zMDUzMSA1Ny40NzQ5IDQuMzc2MDkgNTcuOTQzIDUuNTAyMzMgNTcuOTY5NEg1NC40OTc5QzU1LjYyNDIgNTcuOTQzIDU2LjY5NDkgNTcuNDc0OSA1Ny40NzkxIDU2LjY2NjEgQzU4LjI2MzMgNTUuODU3NCA1OC42OTgzIDU0Ljc3MjggNTguNjkwMSA1My42NDYzVjMzLjAxMzFDNTguNjk4MyAzMS44ODY2IDU4LjI2MzMgMzAuODAyIDU3LjQ3OTEgMjkuOTkzMiBDNTYuNjk0OSAyOS4xODQ1IDU1LjYyNDIgMjguNzE2NCA1NC40OTc5IDI4LjY4OTlaIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNTEuNTUwNCAyOC40Mjc5VjEzLjk1MTlDNTEuNTUwNCA2LjY4MTE2IDUyLjcyOTQgMi4yOTI1MyA0Ni41MDY3IDIuMDMwNTJIMTQuMTQ4NkM3LjY2MzkyIDIuMDMwNTIgOC4zODQ0MSA2LjM1MzY3IDguMzg0NDEgMTIuOTAzOVYyOC43NTU0IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTguMjA5NiAxMi43NzI5SDE3Ljk0NzZDMTcuNzU3MSAxMi43NzEyIDE3LjU3NDcgMTIuNjk0NyAxNy40NDAgMTIuNTYwMEMxNy4zMDUyIDEyLjQyNTIgMTcuMjI4OCAxMi4yNDI5IDE3LjIyNzEgMTIuMDUyNFYxMS43OTA0QzE3LjIyODggMTEuNTk5OCAxNy4zMDUyIDExLjQxNzUgMTcuNDQwIDExLjI4MjhDMTcuNTc0NyAxMS4xNDggMTcuNzU3MSAxMS4wNzE1IDE3Ljk0NzYgMTEuMDY5OEgxOC4yMDk2QzE4LjQwMDEgMTEuMDcxNSAxOC41ODI1IDExLjE0OCAxOC43MTcyIDExLjI4MjhDMTguODUyIDExLjQxNzUgMTguOTI4NSAxMS41OTk4IDE4LjkzMDIgMTEuNzkwNFYxMi4wNTI0QzE4LjkyODUgMTIuMjQyOSAxOC44NTIgMTIuNDI1MiAxOC43MTcyIDEyLjU2MDBDMTguNTgyNSAxMi42OTQ3IDE4LjQwMDEgMTIuNzcxMiAxOC4yMDk2IDEyLjc3MjlaIiBmaWxsPSIjNDE3MEZGIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMS4zMTAwNCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+PHBhdGggZD0iTTIyLjAwODkgMTkuMTI2NkgyMS43NDY5QzIxLjU1NjMgMTkuMTI0OSAyMS4zNzQxIDE5LjA0ODUgMjEuMjM5MyAxOC45MTM3QzIxLjEwNDUgMTguNzc5IDIxLjAyODEgMTguNTk2NyAyMS4wMjY0IDE4LjQwNjFWMTguMTQ0MUMyMS4wMjgxIDE3Ljk1MzUgMjEuMTA0NSAxNy43NzEzIDIxLjIzOTMgMTcuNjM2NUMyMS4zNzQxIDE3LjUwMTggMjEuNTU2MyAxNy40MjUzIDIxLjc0NjkgMTcuNDIzNkgxMi4wMDg5QzIyLjE5OTUgMTcuNDI1MyAyMi4zODE3IDE3LjUwMTggMjIuNTE2NSAxNy42MzY1QzIyLjY1MTIgMTcuNzcxMyAyMi43Mjc3IDE3Ljk1MzUgMjIuNzI5NCAxOC4xNDQxVjE4LjQwNjFDMjIuNzM5NyAxOC41MDMzIDIyLjcyODIgMTguNjAxNSAyMi42OTU3IDE4LjY5MzZDIDIyLjY2MzEgMTguNzg1NyAyMi42MTAzIDE4Ljg2OTQgMjIuNTQxMyAxOC45Mzg0QzIyLjQ3MjIgMTkuMDA3NSAyMi4zODg1IDE5LjA2MDMgMjIuMjk2NCAxOS4wOTI4QzIyLjIwNDIgMTkuMTI1NCAyMi4xMDYgMTkuMTM3IDIyLjAwODkgMTkuMTI2NloiIGZpbGw9IiM0MTcwRkYiIHN0cm9rZT0iIzQxNzBGRiIgc3Ryb2tlLXdpZHRoPSIxLjMxMDA0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz48cGF0aCBkPSJN NTEuNjgxNCAxMy4wMzQ5TDU4LjAzNTEgMzAuMzkzIiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMS44OTk2NiAzMC41ODk1TDguMTg3ODcgMTMuNjg5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTIzLjQ0OTcgMTEuOTIxNEgzNC45MTI2IiBzdHJva2U9IiM0MTcwRkYiIHN0cm9rZS13aWR0aD0iMi42MjAwOSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjYuOTg3MSAxOC4yNzVIMzguNDQ5OSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIuNjIwMDkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+'
      selectImageTrait.setValue(defaultIcon);
    }
    
    updateImage(model);
  }
  
  // Восстанавливаем иконку при загрузке
  setTimeout(() => restoreImage(model), 100);
}

// Слушатель изменения трейта
model.on('change:selectImage', () => {
  console.log('Trait selectImage changed:', model.changed);
  updateImage(model);
});

// Слушатель для загрузки и любых изменений
model.on('change:attributes change:traits load', () => {
  setTimeout(() => updateImage(model), 10);
});

// Особый слушатель для принудительного сохранения при изменении иконки
model.on('change:traits', (model, changed) => {
  if (changed && changed.selectImage) {
    console.log('Icon trait changed, forcing save...');
    setTimeout(() => updateImage(model), 10);
  }
});
`,
    //   script: `
    //   function updateImage(model) {
    //     console.log('updateImage called:', model.changed);
    //     if (!model || !model.getEl()) {
    //       console.error('No model or wrapper element');
    //       return;
    //     }
    //     const img = model.getEl();
    //     if (!img) {
    //       console.error('Image element not found');
    //       return;
    //     }
    //     const selectImageTrait = model.getTrait('selectImage');
    //     if (selectImageTrait && selectImageTrait.getValue()) {
    //       const src = selectImageTrait.getValue();
    //       if (typeof src === 'string' && src.startsWith('data:image')) {
    //         img.src = src;
    //         console.log('Image updated with data URL:', src);
    //       } else {
    //         console.error('Invalid image source:', src);
    //       }
    //     }
    //   }
    //   if (model && model.getEl()) {
    //     updateImage(model);
    //   } else {
    //     console.error('Model or element not available');
    //   }
    //   model.on('change:selectImage', () => {
    //     console.log('Trait selectImage changed:', model.changed);
    //     updateImage(model);
    //   });
    // `,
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
              property: '--image-width',
              type: 'number',
              units: ['px'],
              default: '60px',
              selector: '.icon-element'
            },
            {
              id: 'height',
              name: 'Height',
              property: '--image-height',
              type: 'number',
              units: ['px'],
              default: '60px',
              selector: '.icon-element'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: '--image-min-width',
              type: 'number',
              units: ['px'],
              default: '10px',
              selector: '.icon-element'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: '--image-min-height',
              type: 'number',
              units: ['px'],
              default: '10px',
              selector: '.icon-element'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: '--image-max-width',
              type: 'number',
              units: ['px'],
              default: '200',
              selector: '.icon-element'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: '--image-max-height',
              type: 'number',
              units: ['px'],
              default: '200',
              selector: '.icon-element'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'password',
    type: 'password',
    label: 'Password',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: {
        class: 'password-input-container'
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
          type: 'password-toggle-icon',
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
        },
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
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter password'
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
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
      },
      {
        id: 'footerText',
        name: 'footerText',
        label: 'Footer Text',
        type: 'text',
        changeProp: true,
        value: 'Forget Password?'
      }
    ],
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .password-input-container {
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
    .password-input {
      width: 100%;
      height: 48px;
      padding: 0 44px 0 16px;
      border: var(--border-width, 0px) solid var(--border-color, transparent);
      border-radius: 6px;
      font-size: var(--font-size, 16px);
      color: var(--color, #FFFFFF);
      background-color: var(--background-color, #FFFFFF1A);
      font-family: 'Montserrat', sans-serif;
      box-sizing: border-box;
    }
    .password-input:focus {
      outline: none;
      border-color: #3182ce;
      box-shadow: 0 0 0 2px #FFFFFF1A;
    }
    .password-toggle {
      position: absolute;
      right: 10px;
      top: 24px;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
    }
    .password-toggle-icon {
      width: 20px;
      height: 20px;
      object-fit: contain;
    }
    .password-toggle:hover {
      opacity: 0.8;
    }
    .password-footer-link {
      margin-top: 10px;
      color: #4170FF;
      font-size: 14px;
      font-family: 'Montserrat', sans-serif;
      text-decoration: none;
    }
    .password-footer-link:hover {
      text-decoration: underline;
    }
  `,
    script: `
    function updatePasswordField(model) {
      console.log('updatePasswordField called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }

      const container = model.getEl();
      const traits = model.getTraits();

      try {
        // Update input field
        const inputEl = container.querySelector('.password-input');
        if (inputEl) {
          const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter password';
          inputEl.placeholder = placeholder;
          console.log('Input updated: placeholder=', placeholder);
        } else {
          console.error('Input element (.password-input) not found');
        }

        // Update toggle button
        const toggleEl = container.querySelector('.password-toggle');
        if (toggleEl) {
          const showToggle = traits.find(t => t.getName() === 'showToggle')?.getValue() !== false;
          console.log('showToggle value:', showToggle);
          
          // Сохраняем состояние в data-атрибут для экспорта
          container.setAttribute('data-show-toggle', showToggle.toString());
          toggleEl.style.display = showToggle ? 'inline-block' : 'none';
          console.log('Toggle display set to:', toggleEl.style.display);

          // Update icon
          const iconEl = toggleEl.querySelector('.password-toggle-icon');
          const selectImageTrait = traits.find(t => t.getName() === 'selectImage');
          if (iconEl && selectImageTrait && selectImageTrait.getValue()) {
            const src = selectImageTrait.getValue();
            if (typeof src === 'string' && src.startsWith('data:image')) {
              iconEl.src = src;
              // Сохраняем иконку в data-атрибут для экспорта
              container.setAttribute('data-icon-src', src);
              console.log('Icon updated with data URL:', src);
            }
          }

          // Initialize toggle functionality - работает в редакторе и runtime
          function togglePasswordVisibility() {
            if (inputEl.type === 'password') {
              inputEl.type = 'text';
              console.log('Password field set to text');
            } else {
              inputEl.type = 'password';
              console.log('Password field set to password');
            }
          }

          // Remove existing listeners to prevent duplicates
          toggleEl.removeEventListener('click', togglePasswordVisibility);
          toggleEl.addEventListener('click', togglePasswordVisibility);
        } else {
          console.error('Toggle element (.password-toggle) not found');
        }

        // Update footer link text
        const footerLinkEl = container.querySelector('.password-footer-link');
        if (footerLinkEl) {
          const footerText = traits.find(t => t.getName() === 'footerText')?.getValue() || 'Forget Password?';
          footerLinkEl.textContent = footerText;
          // Сохраняем текст в data-атрибут для экспорта
          container.setAttribute('data-footer-text', footerText);
          console.log('Footer text updated:', footerText);
        } else {
          console.error('Footer link element (.password-footer-link) not found');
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
        console.error('Error updating password field:', e);
      }
    }

    // Runtime initialization for exported HTML
    function initPasswordRuntime() {
      console.log('Initializing password fields in runtime');
      const containers = document.querySelectorAll('.password-input-container');
      
      containers.forEach(container => {
        const inputEl = container.querySelector('.password-input');
        const toggleEl = container.querySelector('.password-toggle');
        
        if (!inputEl || !toggleEl) return;

        // Get settings from data attributes
        const showToggle = container.getAttribute('data-show-toggle') !== 'false';
        const iconSrc = container.getAttribute('data-icon-src');
        const footerText = container.getAttribute('data-footer-text');

        // Apply settings
        toggleEl.style.display = showToggle ? 'inline-block' : 'none';
        
        const iconEl = toggleEl.querySelector('.password-toggle-icon');
        if (iconEl && iconSrc) {
          iconEl.src = iconSrc;
        }

        const footerLinkEl = container.querySelector('.password-footer-link');
        if (footerLinkEl && footerText) {
          footerLinkEl.textContent = footerText;
        }

        // Add toggle functionality
        function togglePasswordVisibility() {
          if (inputEl.type === 'password') {
            inputEl.type = 'text';
          } else {
            inputEl.type = 'password';
          }
        }

        toggleEl.addEventListener('click', togglePasswordVisibility);
        
        console.log('Password field initialized in runtime');
      });
    }

    // Editor initialization
    if (model && model.getEl()) {
      console.log('Initializing password field in editor');
      updatePasswordField(model);

      // Set default icon if not set
      const selectImageTrait = model.getTrait('selectImage');
      if (selectImageTrait && !selectImageTrait.getValue()) {
        selectImageTrait.setValue('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4=');
      }

      // Listen for changes
      model.on('change:traits change:attributes change:style', () => {
        console.log('Password field changed, updating...');
        updatePasswordField(model);
      });
    } else {
      // Runtime mode - initialize when DOM is ready
      if (typeof window !== 'undefined') {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initPasswordRuntime);
        } else {
          initPasswordRuntime();
        }
      }
    }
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
              default: '#FFFFFF'
            }
          ]
        }
      ]
    }
  },

  //   {
  //     id: 'password',
  //     type: 'password',
  //     label: 'Password',
  //     category: 'Main',
  //     content: {
  //       tagName: 'div',
  //       attributes: {
  //         class: 'password-input-container'
  //       },
  //       components: [
  //         {
  //           tagName: 'input',
  //           attributes: {
  //             type: 'password',
  //             class: 'password-input',
  //             id: 'password-input',
  //             placeholder: 'Enter password'
  //           },
  //           draggable: false
  //         },
  //         {
  //           tagName: 'button',
  //           attributes: {
  //             type: 'button',
  //             class: 'password-toggle'
  //           },
  //           draggable: false,
  //           components: [
  //             {
  //               tagName: 'img',
  //               attributes: {
  //                 class: 'password-toggle-icon',
  //                 src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
  //               },
  //               draggable: false
  //             }
  //           ]
  //         },
  //         {
  //           tagName: 'a',
  //           attributes: {
  //             class: 'password-footer-link',
  //             href: '#'
  //           },
  //           content: 'Forget Password?',
  //           draggable: false
  //         }
  //       ]
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M11.9983 10V14M10.2659 11L13.73 13M13.7297 11L10.2656 13" stroke="white" stroke-linecap="round"/>
  // <path d="M6.73265 10V14M5.00023 11L8.46433 13M8.4641 11L5 13" stroke="white" stroke-linecap="round"/>
  // <path d="M17.2679 10V14M15.5354 11L18.9995 13M18.9993 11L15.5352 13" stroke="white" stroke-linecap="round"/>
  // <path d="M22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C21.4816 5.82475 21.7706 6.69989 21.8985 8" stroke="white" stroke-linecap="round"/>
  // </svg>
  // `,
  //     traits: [
  //       {
  //         id: 'placeholder',
  //         name: 'placeholder',
  //         label: 'Placeholder',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'Enter password'
  //       },
  //       {
  //         id: 'showToggle',
  //         name: 'showToggle',
  //         label: 'Show Toggle',
  //         type: 'checkbox',
  //         changeProp: true,
  //         value: true
  //       },
  //       {
  //         id: 'selectImage',
  //         name: 'selectImage',
  //         label: 'Select Icon',
  //         type: 'select-icon',
  //         changeProp: true,
  //         value:
  //           'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA9Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA9Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
  //       },
  //       {
  //         id: 'footerText',
  //         name: 'footerText',
  //         label: 'Footer Text',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'Forget Password ?'
  //       }
  //     ],
  //     styles: `
  //     @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

  //     .password-input-container {
  //       position: relative;
  //       display: flex;
  //       flex-direction: column;
  //       align-items: center;
  //       width: 365px;
  //       height: auto;
  //       min-height: unset;
  //       overflow: visible;
  //       background: none !important;
  //     }
  //     .password-input {
  //       width: 100%;
  //       height: 48px;
  //       padding: 0 44px 0 16px;
  //       border: var(--border-width, 0px) solid var(--border-color, transparent);
  //       border-radius: 6px;
  //       font-size: var(--font-size, 16px);
  //       color: var(--color, #FFFFFF);
  //       background-color: var(--background-color, #FFFFFF1A);
  //       font-family: 'Montserrat', sans-serif;
  //       box-sizing: border-box;
  //     }
  //     .password-input:focus {
  //       outline: none;
  //       border-color: #3182ce;
  //       box-shadow: 0 0 0 2px #FFFFFF1A;
  //     }
  //     .password-toggle {
  //       position: absolute;
  //       right: 10px;
  //       top: 24px;
  //       transform: translateY(-50%);
  //       background: none;
  //       border: none;
  //       cursor: pointer;
  //       padding: 0;
  //     }
  //     .password-toggle-icon {
  //       width: 20px;
  //       height: 20px;
  //       object-fit: contain;
  //     }
  //     .password-toggle:hover {
  //       opacity: 0.8;
  //     }
  //     .password-footer-link {
  //       margin-top: 10px;
  //       color: #4170FF;
  //       font-size: 14px;
  //       font-family: 'Montserrat', sans-serif;
  //       text-decoration: none;
  //     }
  //     .password-footer-link:hover {
  //       text-decoration: underline;
  //     }
  //   `,
  //     script: `
  //     function updatePasswordField(model) {
  //       console.log('updatePasswordField called:', model.changed);
  //       if (!model || !model.getEl()) {
  //         console.error('No model or wrapper element');
  //         return;
  //       }

  //       const container = model.getEl();
  //       const traits = model.getTraits();

  //       try {
  //         // Update input field
  //         const inputEl = container.querySelector('.password-input');
  //         if (inputEl) {
  //           const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter password';
  //           const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
  //           inputEl.placeholder = placeholder;
  //           inputEl.required = required;
  //           console.log('Input updated: placeholder=', placeholder, 'required=', required);
  //         } else {
  //           console.error('Input element (.password-input) not found');
  //         }

  //         // Update toggle button
  //         const toggleEl = container.querySelector('.password-toggle');
  //         if (toggleEl) {
  //           const showToggle = model.get('showToggle') !== undefined ? model.get('showToggle') : (traits.find(t => t.getName() === 'showToggle')?.getValue() || true);
  //           console.log('showToggle value from model:', showToggle);
  //           console.log('showToggle value from traits:', traits.find(t => t.getName() === 'showToggle')?.getValue());

  //           toggleEl.style.display = showToggle ? 'inline-block' : 'none';
  //           console.log('Toggle display set to:', toggleEl.style.display);

  //           const iconEl = toggleEl.querySelector('.password-toggle-icon');
  //           const selectImageTrait = traits.find(t => t.getName() === 'selectImage');
  //           if (iconEl && selectImageTrait && selectImageTrait.getValue()) {
  //             const src = selectImageTrait.getValue();
  //             if (typeof src === 'string' && src.startsWith('data:image')) {
  //               iconEl.src = src;
  //               console.log('Icon updated with data URL:', src);
  //             } else {
  //               console.error('Invalid image source:', src);
  //             }
  //           } else {
  //             console.error('Icon element (.password-toggle-icon) or selectImage trait not found');
  //           }

  //           // Remove existing listeners to prevent duplicates
  //           if (toggleEl._clickHandler) {
  //             toggleEl.removeEventListener('click', toggleEl._clickHandler);
  //           }
  //           toggleEl._clickHandler = () => {
  //             if (inputEl.type === 'password') {
  //               inputEl.type = 'text';
  //               console.log('Password field set to text');
  //             } else {
  //               inputEl.type = 'password';
  //               console.log('Password field set to password');
  //             }
  //           };
  //           toggleEl.addEventListener('click', toggleEl._clickHandler);
  //         } else {
  //           console.error('Toggle element (.password-toggle) not found');
  //         }

  //         // Update footer link text
  //         const footerLinkEl = container.querySelector('.password-footer-link');
  //         if (footerLinkEl) {
  //           const footerText = traits.find(t => t.getName() === 'footerText')?.getValue() || 'Forget Password ?';
  //           footerLinkEl.textContent = footerText;
  //           console.log('Footer text updated:', footerText);
  //         } else {
  //           console.error('Footer link element (.password-footer-link) not found');
  //         }

  //         // Update styles from model
  //         const styles = model.getStyle() || {};
  //         console.log('Styles from model:', styles);
  //         const defaultStyles = {
  //           'border-color': 'transparent',
  //           'background-color': '#FFFFFF1A',
  //           'border-width': '0px',
  //           'font-size': '16px',
  //           'color': '#FFFFFF'
  //         };
  //         Object.entries(defaultStyles).forEach(([prop, fallback]) => {
  //           const value = styles[prop] || fallback;
  //           inputEl.style.setProperty(\`--\${prop}\`, value);
  //           console.log(\`Style applied: --\${prop}=\${value}\`);
  //         });
  //       } catch (e) {
  //         console.error('Error updating password field:', e);
  //       }
  //     }

  //     if (model && model.getEl()) {
  //       console.log('Initializing password field');
  //       updatePasswordField(model);
  //     } else {
  //       console.error('Model or element not available');
  //     }

  //     model.on('change', () => {
  //       console.log('Model changed:', model.changed);
  //       console.log('Current showToggle value:', model.get('showToggle'));
  //       updatePasswordField(model);
  //     });
  //     model.on('change:style', () => {
  //       console.log('Style changed');
  //       updatePasswordField(model);
  //     });
  //     model.on('load', () => {
  //       console.log('Model loaded');
  //       updatePasswordField(model);
  //     });
  //   `,
  //     styleConfig: {
  //       sectors: [
  //         {
  //           id: 'dimension',
  //           name: 'Dimension',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'width',
  //               name: 'Width',
  //               property: 'width',
  //               type: 'number',
  //               default: 365,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               default: 'auto',
  //               units: ['px', '%', 'vh', 'auto']
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min-Width',
  //               property: 'min-width',
  //               type: 'number',
  //               default: 'fit-content',
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min-Height',
  //               property: 'min-height',
  //               type: 'number',
  //               default: '34px',
  //               units: ['px', '%', 'vh']
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: 'max-width',
  //               type: 'number',
  //               default: 365,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: 'max-height',
  //               type: 'number',
  //               default: 'auto',
  //               units: ['px', '%', 'vh', 'auto']
  //             }
  //           ]
  //         },
  //         {
  //           id: 'style',
  //           name: 'Style',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'border-color',
  //               name: 'Border Color',
  //               property: 'border-color',
  //               type: 'color',
  //               default: 'transparent'
  //             },
  //             {
  //               id: 'background-color',
  //               name: 'Background Color',
  //               property: 'background-color',
  //               type: 'color',
  //               default: '#FFFFFF1A'
  //             },
  //             {
  //               id: 'border-width',
  //               name: 'Border Width',
  //               property: 'border-width',
  //               type: 'number',
  //               default: 0,
  //               units: ['px']
  //             }
  //           ]
  //         },
  //         {
  //           id: 'text',
  //           name: 'Text',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'font-size',
  //               name: 'Font Size',
  //               property: 'font-size',
  //               type: 'number',
  //               default: 16,
  //               units: ['px']
  //             },
  //             {
  //               id: 'color',
  //               name: 'Color',
  //               property: 'color',
  //               type: 'color',
  //               default: '#FFFFFF'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },

  {
    id: 'email',
    type: 'email',
    label: 'Email Input',
    category: 'Main',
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
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter email'
      },
      {
        id: 'showIcon',
        name: 'showIcon',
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
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMiAxNC45Njg4TDAgNC4zNzg3OFYxOEgyNFY0LjM3ODc4TDEyIDE0Ljk2ODhaTTEyLjAwMTIgMTEuNzc0NEwwIDEuMTc3MjJWMEgyNFYxLjE3NzIyTDEyLjAwMTIgMTEuNzc0NFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
      }
    ],
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .email-input-container {
      position: relative;
      
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 365px;
      height: auto;
      border: none;
      border-radius: 6px;
      height: var(--button-height, auto);
      min-height: unset;
      overflow: visible;
    }
    .email-input {
      width: 100%;
      flex: 1;
      padding: 0 44px 0 16px;
      border: none;
      border-radius: 6px;
      font-family: 'Montserrat', sans-serif;
      background-color: var(--bg-color, #FFFFFF1A);
      font-size: var(--font-size, 16px);
      color: var(--color, #FFFFFF);
      box-sizing: border-box;
    }
    .email-input:focus {
      outline: none;
      border-color: #3182ce;
      box-shadow: 0 0 0 2px #FFFFFF1A;
    }
    .email-toggle {
      position: absolute;
      right: 10px;
      top: 24px;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      display: inline-block;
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
              default: '48px',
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
              property: 'font-size',
              type: 'number',
              default: 16,
              units: ['px', 'rem', 'em']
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
  },
  // Phone Component
  {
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
  },

  {
    id: 'range',
    type: 'range',
    label: 'Range',
    category: 'Form',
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
  },

  {
    id: 'single-radio',
    type: 'single-radio',
    label: 'Radio',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: { class: 'radio-wrapper label-position-right' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'radio',
            class: 'radio-input',
            id: 'radio-input'
          },
          selectable: true
        },
        {
          tagName: 'label',
          attributes: { class: 'radio-label' },
          content: 'Radio',
          selectable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 22.5C6.21 22.5 1.5 17.79 1.5 12C1.5 6.21 6.21 1.5 12 1.5C17.79 1.5 22.5 6.21 22.5 12C22.5 17.79 17.79 22.5 12 22.5ZM12 3C7.035 3 3 7.035 3 12C3 16.965 7.035 21 12 21C16.965 21 21 16.965 21 12C21 7.035 16.965 3 12 3Z" fill="white"/>
<path d="M12 18C15.3137 18 18 15.2727 18 12C18 8.72727 15.3137 6 12 6C8.68629 6 6 8.72727 6 12C6 15.2727 8.68629 18 12 18Z" fill="white"/>
</svg>`,
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Text',
        type: 'text',
        changeProp: true,
        value: 'Radio'
      },
      {
        id: 'gap-x',
        name: 'gapX',
        label: 'Gap X',
        type: 'number',
        changeProp: true,
        value: 10,
        units: ['px', '%', 'vh', 'auto']
      },
      {
        id: 'gap-y',
        name: 'gapY',
        label: 'Gap Y',
        type: 'number',
        changeProp: true,
        value: 10,
        units: ['px', '%', 'vh', 'auto']
      },
      {
        id: 'axis',
        name: 'axis',
        label: 'Axis',
        type: 'select',
        changeProp: true,
        value: 'horizontal',
        options: [
          { id: 'horizontal', name: 'Horizontal', value: 'horizontal' },
          { id: 'vertical', name: 'Vertical', value: 'vertical' }
        ]
      },
      {
        id: 'radio-position',
        name: 'radio-position',
        label: 'Radio Position',
        type: 'select',
        changeProp: true,
        value: 'left',
        options: [
          { id: 'left', name: 'Left', value: 'left' },
          { id: 'right', name: 'Right', value: 'right' },
          { id: 'top', name: 'Top', value: 'top' },
          { id: 'bottom', name: 'Bottom', value: 'bottom' }
        ]
      },
      {
        id: 'color',
        name: 'color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#3182ce'
      }
    ],
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .radio-wrapper {
      max-width: var(--max-width, 300px);
      width: var(--width, auto);
      height: var(--height, auto);
      min-width: var(--min-width, 150px);
      min-height: var(--min-height, 50px);
      max-height: var(--max-height, none);
      border-radius: 4px;
      text-align: left;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      font-family: 'Montserrat', sans-serif;
      row-gap: var(--gap-y, 10px);
      column-gap:var(--gap-x, 10px);
      --label-color: #FFFFFF;
      --radio-color: #3182ce;
      --radio-width: 20px;
      --radio-height: 20px;
      --radio-min-width: 16px;
      --radio-min-height: 16px;
      --radio-max-width: 24px;
      --radio-max-height: 24px;
      --radio-border-radius: 50%;
    }
    .radio-label {
      font-size: var(--font-size, 14px);
      font-weight: bold;
      color: var(--label-color);
      cursor: default;
    }
    .radio-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
      width: var(--radio-width, 20px);
      height: var(--radio-height, 20px);
      min-width: var(--radio-min-width, 16px);
      min-height: var(--radio-min-height, 16px);
      max-width: var(--radio-max-width, 24px);
      max-height: var(--radio-max-height, 24px);
      border-radius: var(--radio-border-radius, 50%);
      accent-color: var(--radio-color);
      z-index: 1;
    }
    .radio-input:focus {
      outline: 2px solid var(--radio-color);
    }
    .radio-wrapper.axis-vertical {
      flex-direction: column;
      align-items: flex-start;
    }

    .radio-wrapper.axis-horizontal {
      flex-direction: row;
      align-items: center;
    }

    .radio-wrapper.radio-position-left {
      flex-direction: row;
    }

    .radio-wrapper.radio-position-right {
      flex-direction: row-reverse;
    }

    .radio-wrapper.radio-position-top {
      flex-direction: column-reverse;
    }

    .radio-wrapper.radio-position-bottom {
      flex-direction: column;
    }
  `,
    script: `
function formatGapValue(value, defaultUnit = 'px') {
  if (value === 'auto') return 'auto';
  if (typeof value === 'string' && (value.endsWith('px') || value.endsWith('%') || value.endsWith('vh'))) {
    return value;
  }
  return \`\${value}\${defaultUnit}\`;
}

function updateRadioField(model) {
  console.log('updateRadioField called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }

  const wrapper = model.getEl();
  const traits = model.getTraits();

  try {
    // Обновление label (редактируемый вручную)
    const labelEl = wrapper.querySelector('.radio-label');
    if (labelEl) {
      labelEl.setAttribute('contenteditable', 'true');
      const labelTrait = traits.find(t => t.getName() === 'label');
      if (labelTrait) {
        const traitValue = labelTrait.getValue();
        if (traitValue && labelEl.textContent.trim() !== traitValue) {
          labelEl.textContent = traitValue;
        }
        // Обновляем trait при ручном редактировании текста
        labelEl.addEventListener('input', () => {
          labelTrait.setValue(labelEl.textContent.trim());
        });
      }
    }

    // Обновление input
    const inputEl = wrapper.querySelector('.radio-input');
    if (inputEl) {
      const gapX = formatGapValue(traits.find(t => t.getName() === 'gapX')?.getValue() || '10px');
      const gapY = formatGapValue(traits.find(t => t.getName() === 'gapY')?.getValue() || '10px');
      const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
      const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
      const axis = traits.find(t => t.getName() === 'axis')?.getValue() || 'x';
      const radioPosition = traits.find(t => t.getName() === 'radio-position')?.getValue() || 'start';
      
      // Восстанавливаем состояние checked из модели
      const checkedFromModel = model.get('checked') || false;
      inputEl.checked = checkedFromModel;
      if (checkedFromModel) {
        inputEl.setAttribute('checked', 'true');
      } else {
        inputEl.removeAttribute('checked');
      }

      // Удаляем старый обработчик клика (если был)
      if (inputEl._clickHandler) inputEl.removeEventListener('click', inputEl._clickHandler);

      // Новый обработчик клика
      inputEl._clickHandler = (e) => {
        e.preventDefault();
        const newChecked = !model.get('checked');

        // Сохраняем состояние в модель
        model.set('checked', newChecked);
        model.trigger('change:checked', newChecked);

        // Применяем к DOM
        inputEl.checked = newChecked;
        if (newChecked) {
          inputEl.setAttribute('checked', 'true');
        } else {
          inputEl.removeAttribute('checked');
        }

        console.log('Radio checked state (saved in model):', newChecked);
      };

      inputEl.addEventListener('click', inputEl._clickHandler);

      // Цвет акцента
      inputEl.style.accentColor = color;

      // Применение отступов и цветов
      wrapper.style.setProperty('--gap-x', gapX);
      wrapper.style.setProperty('--gap-y', gapY);
      wrapper.style.setProperty('--radio-color', color);

      // Позиция радио и label
      wrapper.classList.remove('radio-position-left', 'radio-position-right', 'radio-position-top', 'radio-position-bottom');
      wrapper.classList.add(\`radio-position-\${radioPosition}\`);

      // Добавляем направление (ось)
      wrapper.classList.remove('axis-horizontal', 'axis-vertical');
      wrapper.classList.add(axis === 'vertical' ? 'axis-vertical' : 'axis-horizontal');

      // Обновление стилей из styleConfig
      const styles = model.getStyle() || {};
      console.log('Styles from model:', styles);

      const defaultStyles = {
        'font-size': '14px',
        'text-color': '#FFFFFF',
        'width': 'fit-content',
        'height': 'auto',
        'min-width': '150px',
        'min-height': '50px',
        'max-width': '300px',
        'max-height': 'none',
        'radio-width': '20px',
        'radio-height': '20px',
        'radio-min-width': '16px',
        'radio-min-height': '16px',
        'radio-max-width': '24px',
        'radio-max-height': '24px',
        'radio-border-radius': '50%'
      };

      wrapper.style.setProperty('--width', formatGapValue(styles['width'] || defaultStyles['width']));
      wrapper.style.setProperty('--height', formatGapValue(styles['height'] || defaultStyles['height']));
      wrapper.style.setProperty('--min-width', formatGapValue(styles['min-width'] || defaultStyles['min-width']));
      wrapper.style.setProperty('--min-height', formatGapValue(styles['min-height'] || defaultStyles['min-height']));
      wrapper.style.setProperty('--max-width', formatGapValue(styles['max-width'] || defaultStyles['max-width']));
      wrapper.style.setProperty('--max-height', formatGapValue(styles['max-height'] || defaultStyles['max-height']));
      wrapper.style.setProperty('--font-size', formatGapValue(styles['font-size'] || defaultStyles['font-size']));
      wrapper.style.setProperty('--label-color', styles['text-color'] || defaultStyles['text-color']);
      wrapper.style.setProperty('--radio-width', formatGapValue(styles['radio-width'] || defaultStyles['radio-width']));
      wrapper.style.setProperty('--radio-height', formatGapValue(styles['radio-height'] || defaultStyles['radio-height']));
      wrapper.style.setProperty('--radio-min-width', formatGapValue(styles['radio-min-width'] || defaultStyles['radio-min-width']));
      wrapper.style.setProperty('--radio-min-height', formatGapValue(styles['radio-min-height'] || defaultStyles['radio-min-height']));
      wrapper.style.setProperty('--radio-max-width', formatGapValue(styles['radio-max-width'] || defaultStyles['radio-max-width']));
      wrapper.style.setProperty('--radio-max-height', formatGapValue(styles['radio-max-height'] || defaultStyles['radio-max-height']));
      wrapper.style.setProperty('--radio-border-radius', formatGapValue(styles['radio-border-radius'] || defaultStyles['radio-border-radius']));

      console.log('Radio updated:', { color, labelPosition, axis, radioPosition });
    } else {
      console.error('No .radio-input element found');
    }

  } catch (error) {
    console.error('Error updating radio field:', error);
  }
}

if (model && model.getEl()) {
  console.log('Initializing radio field');
  updateRadioField(model);
} else {
  console.error('Model or element not available');
}

model.on('change', () => {
  console.log('Model changed:', model.changed);
  updateRadioField(model);
});

model.on('change:styles', () => {
  console.log('Styles changed:', model.changed);
  updateRadioField(model);
});

model.on('load', () => {
  console.log('Model loaded');
  updateRadioField(model);
});
`,
    styleConfig: {
      sectors: [
        {
          id: 'radio-dimension',
          name: 'Radio Dimension',
          open: true,
          properties: [
            {
              id: 'radio-width',
              name: 'Box Width',
              property: 'radio-width',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'radio-height',
              name: 'Box Height',
              property: 'radio-height',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'radio-min-width',
              name: 'Min-Width',
              property: 'radio-min-width',
              type: 'number',
              default: 16,
              units: ['px']
            },
            {
              id: 'radio-min-height',
              name: 'Min-Height',
              property: 'radio-min-height',
              type: 'number',
              default: 16,
              units: ['px']
            },
            {
              id: 'radio-max-width',
              name: 'Max-Width',
              property: 'radio-max-width',
              type: 'number',
              default: 24,
              units: ['px']
            },
            {
              id: 'radio-max-height',
              name: 'Max-Height',
              property: 'radio-max-height',
              type: 'number',
              default: 24,
              units: ['px']
            },
            {
              id: 'radio-border-radius',
              name: 'Radius',
              property: 'radio-border-radius',
              type: 'number',
              default: 50,
              units: ['%']
            }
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
              default: 100,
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
              default: 150,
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
        },
        {
          id: 'radio-text',
          name: 'Radio Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: 14,
              units: ['px']
            },
            {
              id: 'text-color',
              name: 'Text Color',
              property: 'text-color',
              type: 'color',
              default: '#FFFFFF'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'single-checkbox',
    type: 'single-checkbox',
    label: 'Checkbox',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: { class: 'checkbox-wrapper label-position-right' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'checkbox',
            class: 'checkbox-input',
            id: 'checkbox-input'
          }
        },
        {
          tagName: 'label',
          attributes: { class: 'checkbox-label' },
          content: 'Check-box',
          selectable: false,
          resizable: {
            cr: true,
            bc: true,
            minDim: 10,
            maxDim: 2000,
            updateTarget: (el: HTMLElement, rect: any) => {
              el.style.height = `${rect.h}px`;
              el.style.width = `${rect.w}px`;
            }
          }
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 12L11 15L16 9M4 16.8002V7.2002C4 6.08009 4 5.51962 4.21799 5.0918C4.40973 4.71547 4.71547 4.40973 5.0918 4.21799C5.51962 4 6.08009 4 7.2002 4H16.8002C17.9203 4 18.4796 4 18.9074 4.21799C19.2837 4.40973 19.5905 4.71547 19.7822 5.0918C20 5.5192 20 6.07899 20 7.19691V16.8036C20 17.9215 20 18.4805 19.7822 18.9079C19.5905 19.2842 19.2837 19.5905 18.9074 19.7822C18.48 20 17.921 20 16.8031 20H7.19691C6.07899 20 5.5192 20 5.0918 19.7822C4.71547 19.5905 4.40973 19.2842 4.21799 18.9079C4 18.4801 4 17.9203 4 16.8002Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Text',
        type: 'text',
        changeProp: true,
        value: 'Check-box'
      },
      {
        id: 'gap-x',
        name: 'gapX',
        label: 'Gap X',
        type: 'number',
        changeProp: true,
        value: 10,
        units: ['px', '%', 'vh', 'auto']
      },
      {
        id: 'gap-y',
        name: 'gapY',
        label: 'Gap Y',
        type: 'number',
        changeProp: true,
        value: 10,
        units: ['px', '%', 'vh', 'auto']
      },
      {
        id: 'axis',
        name: 'Axis',
        type: 'select',
        label: 'Axis',
        changeProp: true,
        value: 'row',
        options: [
          {
            id: 'row',
            name: 'Horizontal',
            value: 'row'
          },
          {
            id: 'column',
            name: 'Vertical',
            value: 'column'
          }
        ]
      },
      {
        id: 'label-position',
        name: 'label-position',
        label: 'Checkbox Position',
        type: 'select',
        changeProp: true,
        value: 'right',
        options: [
          { id: 'left', name: 'Left', value: 'left' },
          { id: 'right', name: 'Right', value: 'right' },
          { id: 'top', name: 'Top', value: 'top' },
          { id: 'bottom', name: 'Bottom', value: 'bottom' }
        ]
      }
    ],
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .checkbox-wrapper {
      max-width: var(--max-width, 300px);
      width: var(--width, auto);
      height: var(--height, auto);
      min-width: var(--min-width, 150px);
      min-height: var(--min-height, 34px);
      max-height: var(--max-height, none);
      padding: 16px;
      border-radius: 4px;
      text-align: left;
      box-sizing: border-box;
      display: flex;
      font-family: 'Montserrat', sans-serif;
      align-items: center;
      row-gap: var(--gap-y, 10px);
      column-gap: var(--gap-x, 10px);
      --label-color: #FFFFFF;
      --checkbox-color: #4170FF;
      --checkbox-width: 20px;
      --checkbox-height: 20px;
      --checkbox-min-width: 16px;
      --checkbox-min-height: 16px;
      --checkbox-max-width: 24px;
      --checkbox-max-height: 24px;
      --checkbox-border-radius: 4px;
    }
    .checkbox-label {
      font-size: var(--font-size, 14px);
      font-weight: bold;
      color: var(--label-color, #FFFFFF);
      cursor: default;
    }
    .checkbox-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
      width: var(--checkbox-width, 20px);
      height: var(--checkbox-height, 20px);
      min-width: var(--checkbox-min-width, 16px);
      min-height: var(--checkbox-min-height, 16px);
      max-width: var(--checkbox-max-width, 24px);
      max-height: var(--checkbox-max-height, 24px);
      border-radius: var(--checkbox-border-radius, 4px);
      accent-color: var(--checkbox-color);
      z-index: 1;
    }
    .checkbox-input:focus {
      outline: 2px solid var(--checkbox-color);
    }
    .checkbox-wrapper.label-position-left {
      flex-direction: row-reverse;
    }
    .checkbox-wrapper.label-position-top {
      flex-direction: column;
      align-items: flex-start;
    }
    .checkbox-wrapper.label-position-bottom {
      flex-direction: column-reverse;
      align-items: flex-start;
    }
  `,
    script: `
    function formatGapValue(value, defaultUnit = 'px') {
      if (value === 'auto') return 'auto';
      if (typeof value === 'string' && (value.endsWith('px') || value.endsWith('%') || value.endsWith('vh'))) {
        return value;
      }
      return \`\${value}\${defaultUnit}\`;
    }

    function updateCheckboxField(model) {
      console.log('updateCheckboxField called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        // Обновление label
        const labelEl = wrapper.querySelector('.checkbox-label');
        if (labelEl) {
          labelEl.setAttribute('contenteditable', 'true');

          // обновляем trait при ручном редактировании
          labelEl.addEventListener('input', () => {
            const newText = labelEl.textContent.trim();
            const labelTrait = traits.find(t => t.getName() === 'label');
            if (labelTrait) labelTrait.setValue(newText);
          });

          // если изменился trait, обновляем текст
          const labelTrait = traits.find(t => t.getName() === 'label');
          if (labelTrait) {
            const traitValue = labelTrait.getValue();
            if (traitValue && labelEl.textContent.trim() !== traitValue) {
              labelEl.textContent = traitValue;
            }
          }
        }

        // Обновление input
        const inputEl = wrapper.querySelector('.checkbox-input');
        if (inputEl) {
          const gapX = formatGapValue(traits.find(t => t.getName() === 'gapX')?.getValue() || '10px');
          const gapY = formatGapValue(traits.find(t => t.getName() === 'gapY')?.getValue() || '10px');
          const checked = model.getAttributes().checked || false;
          const checkboxColor = traits.find(t => t.getName() === 'color')?.getValue() || '#4170FF';
          const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';

          // Синхронизация checked состояния
          inputEl.checked = checked;
          wrapper.style.setProperty('--checkbox-color', checkboxColor);
          wrapper.style.setProperty('--gap-x', gapX);
          wrapper.style.setProperty('--gap-y', gapY);
          wrapper.classList.remove('label-position-left', 'label-position-right', 'label-position-top', 'label-position-bottom');
          wrapper.classList.add(\`label-position-\${labelPosition}\`);

          // Обновление стилей из styleConfig
          const styles = model.getStyle() || {};
          console.log('Styles from model:', styles);
          const defaultStyles = {
            'font-size': '14px',
            'text-color': '#FFFFFF',
            'width': 'auto',
            'height': 'auto',
            'min-width': '150px',
            'min-height': '34px',
            'max-width': '300px',
            'max-height': 'none',
            'checkbox-width': '20px',
            'checkbox-height': '20px',
            'checkbox-min-width': '16px',
            'checkbox-min-height': '16px',
            'checkbox-max-width': '24px',
            'checkbox-max-height': '24px',
            'checkbox-border-radius': '4px'
          };
          wrapper.style.setProperty('--width', formatGapValue(styles['width'] || defaultStyles['width']));
          wrapper.style.setProperty('--height', formatGapValue(styles['height'] || defaultStyles['height']));
          wrapper.style.setProperty('--min-width', formatGapValue(styles['min-width'] || defaultStyles['min-width']));
          wrapper.style.setProperty('--min-height', formatGapValue(styles['min-height'] || defaultStyles['min-height']));
          wrapper.style.setProperty('--max-width', formatGapValue(styles['max-width'] || defaultStyles['max-width']));
          wrapper.style.setProperty('--max-height', formatGapValue(styles['max-height'] || defaultStyles['max-height']));
          wrapper.style.setProperty('--font-size', formatGapValue(styles['font-size'] || defaultStyles['font-size']));
          wrapper.style.setProperty('--label-color', styles['text-color'] || defaultStyles['text-color']);
          wrapper.style.setProperty('--checkbox-width', formatGapValue(styles['checkbox-width'] || defaultStyles['checkbox-width']));
          wrapper.style.setProperty('--checkbox-height', formatGapValue(styles['checkbox-height'] || defaultStyles['checkbox-height']));
          wrapper.style.setProperty('--checkbox-min-width', formatGapValue(styles['checkbox-min-width'] || defaultStyles['checkbox-min-width']));
          wrapper.style.setProperty('--checkbox-min-height', formatGapValue(styles['checkbox-min-height'] || defaultStyles['checkbox-min-height']));
          wrapper.style.setProperty('--checkbox-max-width', formatGapValue(styles['checkbox-max-width'] || defaultStyles['checkbox-max-width']));
          wrapper.style.setProperty('--checkbox-max-height', formatGapValue(styles['checkbox-max-height'] || defaultStyles['checkbox-max-height']));
          wrapper.style.setProperty('--checkbox-border-radius', formatGapValue(styles['checkbox-border-radius'] || defaultStyles['checkbox-border-radius']));

          // Удаление старых слушателей
          if (inputEl._changeHandler) {
            inputEl.removeEventListener('change', inputEl._changeHandler);
          }
          if (inputEl._clickHandler) {
            inputEl.removeEventListener('click', inputEl._clickHandler);
          }

          // Добавление нового обработчика для checked
          inputEl._changeHandler = () => {
            console.log('Input change event triggered, new state:', inputEl.checked);
            model.setAttributes({ ...model.getAttributes(), checked: inputEl.checked });
          };

          inputEl.addEventListener('change', inputEl._changeHandler);

          // Добавление обработчика клика
          inputEl._clickHandler = () => {
            console.log('Input clicked, current state:', inputEl.checked);
            inputEl.dispatchEvent(new Event('change'));
          };
          inputEl.addEventListener('click', inputEl._clickHandler);

          console.log('Checkbox updated:', { checked, checkboxColor, labelPosition, gapX, gapY });
        } else {
          console.error('No .checkbox-input element found');
        }
      } catch (error) {
        console.error('Error updating checkbox field:', error);
      }
    }

    if (model && model.getEl()) {
      console.log('Initializing checkbox');
      updateCheckboxField(model);
    } else {
      console.error('Model or element not available');
    }

    model.on('change change:style change:traits load', () => {
      console.log('Model changed:', model.changed);
      updateCheckboxField(model);
    });
  `,
    styleConfig: {
      sectors: [
        {
          id: 'checkbox-dimension',
          name: 'Checkbox Dimension',
          open: true,
          properties: [
            {
              id: 'checkbox-width',
              name: 'Box Width',
              property: 'checkbox-width',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'checkbox-height',
              name: 'Box Height',
              property: 'checkbox-height',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'checkbox-min-width',
              name: 'Min-Width',
              property: 'checkbox-min-width',
              type: 'number',
              default: 16,
              units: ['px']
            },
            {
              id: 'checkbox-min-height',
              name: 'Min-Height',
              property: 'checkbox-min-height',
              type: 'number',
              default: 16,
              units: ['px']
            },
            {
              id: 'checkbox-max-width',
              name: 'Max-Width',
              property: 'checkbox-max-width',
              type: 'number',
              default: 24,
              units: ['px']
            },
            {
              id: 'checkbox-max-height',
              name: 'Max-Height',
              property: 'checkbox-max-height',
              type: 'number',
              default: 24,
              units: ['px']
            },
            {
              id: 'checkbox-border-radius',
              name: 'Radius',
              property: 'checkbox-border-radius',
              type: 'number',
              default: 4,
              units: ['px']
            }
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
              default: '100',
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
              default: 150,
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
              units: ['px', '%']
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
        },
        {
          id: 'checkbox-text',
          name: 'Checkbox Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '14px',
              units: ['px']
            },
            {
              id: 'text-color',
              name: 'Text Color',
              property: 'text-color',
              type: 'color',
              default: '#FFFFFF'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'switch',
    type: 'switch',
    label: 'Switch',
    category: 'Form',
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
  },

  {
    id: 'circle-image',
    type: 'circle-image',
    label: 'Circle Image',
    category: 'Media',
    content: {
      tagName: 'div',
      attributes: { class: 'circle-image-wrapper' },
      components: [
        {
          tagName: 'img',
          attributes: {
            class: 'circle-image',
            src: '/images/CircleAltImage.svg',
            alt: 'Circle Image'
          },
          draggable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 13.5C14.0711 13.5 15.75 11.8211 15.75 9.75C15.75 7.67894 14.0711 6 12 6C9.92894 6 8.25 7.67894 8.25 9.75C8.25 11.8211 9.92894 13.5 12 13.5Z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 24C18.6275 24 24 18.6275 24 12C24 5.37258 18.6275 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6275 5.37258 24 12 24ZM9 15C7.20436 15 5.65436 16.0518 4.9324 17.5728C3.72227 16.0401 3 14.1044 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 14.1044 20.2778 16.0401 19.0676 17.5728C18.3456 16.0518 16.7957 15 15 15H9Z" fill="white"/>
  </svg>
  `,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Select Image',
        type: 'file',
        changeProp: true,
        accept: 'image/*'
      }
    ],
    styles: `
      .circle-image-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 16px;
        max-width: 200px;
        margin: 0 auto;
      }
      .circle-image {
        flex:1;
        max-width: 100%;
        max-height: 100%;
        object-fit: cover;
        border-radius: 50%;
        border: 2px solid #e2e8f0;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
    `,
    script: `
      function updateImage(model) {
        console.log('updateImage called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const img = wrapper.querySelector('.circle-image');
        if (!img) {
          console.error('Image element not found');
          return;
        }
        const selectImageTrait = model.getTrait('selectImage');
        const altTrait = model.getTrait('alt');
        if (selectImageTrait && selectImageTrait.getValue()) {
          const file = selectImageTrait.getValue();
          if (file instanceof File) {
            const reader = new FileReader();
            reader.onload = (e) => {
              img.src = e.target.result;
              console.log('Image updated with new file:', e.target.result);
            };
            reader.onerror = (e) => {
              console.error('Error reading file:', e);
            };
            reader.readAsDataURL(file);
          } else if (typeof file === 'string' && file.startsWith('data:image')) {
            img.src = file;
            console.log('Image updated with data URL:', file);
          }
        }
        if (altTrait) {
          img.alt = altTrait.getValue() || 'Circle Image';
          console.log('Alt text updated:', img.alt);
        }
      }
      if (model && model.getEl()) {
        updateImage(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change:selectImage change:alt', () => {
        console.log('Model traits changed:', model.changed);
        updateImage(model);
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
              units: ['px', '%'],
              default: 150,
              selector: '.circle-image'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 150,
              selector: '.circle-image'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%'],
              default: 100,
              selector: '.circle-image'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%'],
              default: 100,
              selector: '.circle-image'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%'],
              default: 200,
              selector: '.circle-image'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%'],
              default: 200,
              selector: '.circle-image'
            },
            {
              id: 'border-radius',
              name: 'Radius',
              property: 'border-radius',
              type: 'number',
              units: ['%', 'px'],
              default: 50,
              selector: '.circle-image'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'button-icon',
    type: 'button-icon',
    label: 'Button Icon',
    category: 'Main',
    content: {
      tagName: 'button',
      attributes: { class: 'button-icon' },
      components: [
        {
          type: 'image-icon',
          tagName: 'img',
          attributes: {
            class: 'icon-element',
            src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAKACAYAAAAMzckjAAAAAXNSR0IArs4c6QAAIABJREFUeF7t3Q/YplddH/jfJJPJv5lJJjOZ/5M0kVCpcWVXWJbKKrpbpAVdBEELCApUoQIKCCpagV5WWwW1RanKn61a6IIFWv9dFStiV5YV3S7VuGKwJJNJJpNkJpkkTCaZ/JnNPU68hjTzznOf53fu87zP+bzXlctcl/c5534+5/xyvtzve59nTfghQIAAAQIECBDoSmBNV5/WhyVAgAABAgQIEAgB0CIgQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwIC4GJN+NMjYmdE7Dr5fx/97+cu1u26GwIECBAg8EUC90XE/pP/3PQY//4JXoshIAC2nYdNEfGsiHh2RDwzIi5qeztGJ0CAAAECVQVuj4iPRsRvRMTHI+KuqqPp/LQCAuD0i2NbRDw/Ip5x8h9P9aafAyMSIECAQHuBe08Jgh+JiFva31I/dyAATjfX6yLiNSf/uXy6YY1EgAABAgQWXmBvRLzz5D/HFv5ul+AGBcBpJvFlJ4PfE6cZzigECBAgQGBVCnzmZAh836q8+1V00wJg3cl6bkS8OiK+tu4weidAgAABAksl8HsR8bMRMfxq2E8FAQGwAurJLt8eEW+o172eCRAgQIDA0gv83MkHKUv/Qaf+gAJgvvgFDx/h8osR8aL8rvVIgAABAgS6ExieBg6/UTvc3Sev+IEFwFzcKyPityPicbnd6o0AAQIECHQtMLwh/A0PH532R10rJH54ATAP86sf/lu/38/rTk8ECBAgQIDAowSG3659gMr8AgLg/IZDD2+NiLfkdKUXAgQIECBAYAWBt53cdyHNISAAzoF3sukLI+L983ejBwIECBAgQGBGga+JiP8047UuewwBAXC+ZfHkiPj0fF1oTYAAAQIECBQIfElEfL6gnSYRIQCWL4OLI+KzETF8tZsfAgQIECBAYFqBv3z4e4W/IiLumXbY5RhNACyfx+FLrB3wXO6nJQECBAgQmFdg+BOsF8/bSY/tBcCyWR9OJ//usqZaESBAgAABAokC74iI70vsr4uuBMDx0zwcRvnh8c20IECAAAECBCoJPM/Xxo2TFQDHeQ1X+9XveDMtCBAgQIBATYHh20K+ruYAy9a3ADhuRl8WEe8d12T81U9avz6+cv362HzOObFl+Gft2hP/fs4a0zVeUwsCBAgQmErg/uPH49D998fBBx6Ig/fff+Lf/+TIkfjU3XdPcQsvj4j3TTHQMowhUcw+i+si4g8j4omzN5n9yq3nnBNP27gxnnXJJbHn3HNnb+hKAgQIECCw4AIHjh2L373zzvidO+6I/ceO1brbz0TEUyKi2gC1brxFvwLg7OpviIi3z3757Fe+Yvv2eM7mzbHOE77Z0VxJgAABAqtOYHhC+KGDB+OXbhm+2rfKz/AyyPBSiJ8zCAiAsy2R4ay/4enf5bNdPvtVb7vssnjqxo2zN3AlAQIECBBY5QIfOXQofv7mm2t8ir0nnwJWS5g1brpFnwLgbOqvioh3zXbp7Fe996qr/Lp3di5XEiBAgMASCfzpkSPxhuuuq/GJXhMRw3FtflYQEABnWx6/GhHfPNuls131sauvnu1CVxEgQIAAgSUWeMY112R/ul+PiG/M7nTZ+hMAzzyjw+9nh0fJ55350tmueMcVV8SXX3jhbBe7igABAgQILLHAvvvui5d/7nOZn/C+iNgREXdkdrpsfQmAZ57R5zz8XYMfPfNls13xyh074rmbN892sasIECBAgEAHAp+66654yw03ZH7Sb4uIf53Z4bL1JQCeeUbfExHD2UJz/7x027Z40aWXzt2PDggQIECAwLIJDG8Hv+fAgayP9cGI+NaszpaxHwHwzLN6KCIuOfNlK1+xc926ePdVVznMeV5I7QkQIEBgKQWOHT8eL7v22rj1/vszPt+dEXFxRkfL2ocAuPLMPj0ihq+XmfvH07+5CXVAgAABAksuMBwNMxwRk/TztRHxiaS+lq4bAXDlKX1hRLw/Y9Z/+fGPj+3rhi8T8UOAAAECBAg8lkDyCyEviogPkH5sAQFw5ZXxxoj4iXkXz1M3bIi3XZ5+hvS8t6U9AQIECBBYOIE3X399/PEXvpBxX2+KiJ/M6GgZ+xAAV57Vn46I75134r9r+/Z43pYt83ajPQECBAgQWHqBDx88GL+Q8zLIz0TE65YerPADCoArww1vEb2g0Pavm715z554+kUXzduN9gQIECBAYOkFPnHnnfFj+/ZlfM4PRcS3ZHS0jH0IgCvP6h9ExFfNO/E/deWVcfUFF8zbjfYECBAgQGDpBa655554/ec/n/E5PxkRT8voaBn7EABXntVhBV4x78R7AWReQe0JECBAoBeBA8eOxUuuvTbj4w5fNHxlRkfL2IcAuPKs3hsR58478b/5ZV/m/L95EbUnQIAAgS4E7j9+PJ71Z3+W8VmHr4RL+xrXjBtapD4EwJVn43jGZH3s6qszutEHAQIECBDoQuAZ11yT9TnlnNNIghEAs4pMPwQIECBAIEVAAExhXLETAVAArL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcT21VwFQAKy/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nH1BHB2V28Bz27lSgIECBAgkCIgAKYwrtiJJ4CeANZfZUYgQIAAAQIjBATAEViFlwqAAmDh0tGMAAECBAjUERAA67ie2qsAKADWX2VGIECAAAECIwQEwBFYhZcKgAJg4dLRjAABAgQI1BEQAOu4egI4u6uXQGa3ciUBAgQIEEgREABTGFfsxBNATwDrrzIjECBAgACBEQIC4AiswksFQAGwcOloRoAAAQIE6ggIgHVcT+1VABQA668yIxAgQIAAgRECAuAIrMJLBUABsHDpaEaAAAECBOoICIB1XD0BnN3VSyCzW7mSAAECBAikCAiAKYwrduIJoCeA9VeZEQgQIECAwAgBAXAEVuGlAqAAWLh0NCNAgAABAnUEBMA6rqf2KgAKgPVXmREIECBAgMAIAQFwBFbhpQKgAFi4dDQjQIAAAQJ1BATAOq6eAM7u6iWQ2a1cSYAAAQIEUgQEwBTGFTvxBNATwPqrzAgECBAgQGCEgAA4AqvwUgFQACxcOpoRIECAAIE6AgJgHddTexUABcD6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB1XTwBnd/USyOxWriRAgAABAikCAmAK44qdeALoCWD9VWYEAgQIECAwQkAAHIFVeKkAKAAWLh3NCBAgQIBAHQEBsI7rqb0KgAJg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCOqyeAs7t6CWR2K1cSIECAAIEUAQEwhXHFTjwB9ASw/iozAgECBAgQGCEgAI7AKrxUABQAC5eOZgQIECBAoI6AAFjH9dReBUABsP4qMwIBAgQIEBghIACOwCq8VAAUAAuXjmYECBAgQKCOgABYx9UTwNldvQQyu5UrCRAgQIBAioAAmMK4YieeAHoCWH+VGYEAAQIECIwQEABHYBVeKgAKgIVLRzMCBAgQIFBHQACs43pqrwKgAFh/lRmBAAECBAiMEBAAR2AVXioACoCFS0czAgQIECBQR0AArOPqCeDsrl4Cmd3KlQQIECBAIEVAAExhXLETTwA9Aay/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nE9tVcBUACsv8qMQIAAAQIERggIgCOwCi8VAAXAwqWjGQECBAgQqCMgANZx9QRwdlcvgcxu5UoCBAgQIJAiIACmMK7YiSeAngDWX2VGIECAAAECIwQEwBFYhZcKgAJg4dLRjAABAgQI1BEQAOu4ntqrACgA1l9lRiBAgAABAiMEBMARWIWXCoACYOHS0YwAAQIECNQREADruHoCOLurl0Bmt3IlAQIECBBIERAAUxhX7MQTQE8A668yIxAgQIAAgRECAuAIrMJLBUABsHDpaEaAAAECBOoICIB1XE/tVQAUAOuvMiMQIECAAIERAgLgCKzCSwVAAbBw6WhGgAABAgTqCAiAdVw9AZzd1Usgs1u5kgABAgQIpAgIgCmMK3biCaAngPVXmREIECBAgMAIAQFwBFbhpQKgAFi4dDQjQIAAAQJ1BATAOq6n9ioACoD1V5kRCBAgQIDACAEBcARW4aUCoABYuHQ0I0CAAAECdQQEwDqungDO7uolkNmtXEmAAAECBFIEBMAUxhU78QTQE8D6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3f1EsjsVq4kQIAAAQIpAgJgCuOKnXgC6Alg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCO66m9CoACYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IrG6BG++7L85esyZ2rFu3uj+IuyewhAICYP1JFQAFwPqrzAgEFkTgV269Na49ejT+4ujROPzAAyfu6pK1a+MJF1wQV553Xnzb1q0Lcqdug0DfAgJg/fkXAAXA+qvMCAQaC+y977745zfdFNfcc8+Kd7Jr3bp47c6d8d+vX9/4jg1PoG8BAbD+/AuAAmD9VWYEAg0F/t2hQ/Gum28edQdv3L07/s7FF49q42ICBPIEBMA8y9P1JAAKgPVXmREINBK46dix+I5rry0a/YNf+qWxae3aorYaESAwn4AAOJ/fLK0FQAFwlnXiGgKrUuBN110XnzlypOje/9eLL4437d5d1FYjAgTmExAA5/ObpbUAKADOsk5cQ2DVCXzyrrvibTfcMNd9/6PLLov/eePGufrQmACB8QIC4HizsS0EQAFw7JpxPYFVITC88Tv8M8/Pt2zZEi/fvn2eLrQlQKBAQAAsQBvZRAAUAEcuGZcTWB0CP7x3b3z67rvnutknXnhh/MQVV8zVh8YECIwXEADHm41tIQAKgGPXjOsJrAqBb/rzP48jDz44171ecNZZ8e/+1t+aqw+NCRAYLyAAjjcb20IAFADHrhnXE1gVAlkbyMeuvnpVfF43SWCZBLLqNyLknNMsDDAC4DL9N8NnIfDXAlkbiABoURGYXiCrfgXA08+dACgATl/ZRiQwgUDWBiIATjBZhiDwKIGs+hUABcDS4jpe2vDUdjaQDEV9EBgnkLWBqN9x7q4mkCGQVb8CoABYuh4FwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACxFstP6AAAgAElEQVSV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTrorAg8ePx1/ee2/8xT33xH+99954MCL+5vnnxxPOPz8ed/75VcZcrZ1mbSAC4BevgL84ejSuPXo0Pn/vvXH0oYdOrL1hDX7pBRes1qXivhdQIKt+BUABsHR5C4ClctqlC3zu6NF43y23xN777ouD99//1/2vW7MmLlq7Nvace268dOvWeIKN+IRN1gYiAP7VUhvW3wduuy0+e/RoHHrU+tuwdm1cdd558fwtW+LLL7wwfe3rsD+BrPoVAAXA0uoRAEvltEsTuO+hh+K37rgjPnjbbXH7Aw+s2O8la9fG37/00vj6TZvivLPOSruH1dhR1gbSewC896GH4jduvz0+cujQF/0Pj8daE5vWro0Xb90af2/Tpjh7zZrVuGzc84IIZNWvACgAli5pAbBUTrsUgQeOH49fufXW+De33Taqv2+45JL49m3bYsPZZ49qt0wXZ20gPQfA4X98/Mz+/fHxw4djzH8MX7ZtW3zrpZcu03LyWSYWyKpfAVAALF26Y/6bd9oxet5ASuG1+yuBzxw5Ej90/fVx//HxS/EZmzbFP9yxIy7o9Elg1gbSa/0O4e+d+/fHxw4fHl2O56xZE2/cvTueftFFo9tqQGAQyKpfAVAALK2o8bvuY4zU6wZSiq7dXwkceuCB+P7rrosb7ruvmGTYgL9v9+4Y/k6wt5+sDaTH+h3C3z/fvz/+Y0H4e2Sd7Vi3Ln76yitj+LMEPwTGCmTVrwAoAI5de49cLwCWymk3t8DvHD4cP3njjXP387SNG+PNe/bE2s5CYNYG0lsAPHb8+Il19/t33jnX2hv+BvAV27bF87ZsmasfjfsUyKpfAVAALK0gAbBUTru5BX7xwIH4twcPzt3P0MEQAn9gz56ungRmbSA9BcDhTw3+6b598X/edVfKuhueQA//48MPgbECWfUrAAqAY9eeJ4ClYtqlCfyTffvmfgpz6s187UUXxffs2tXN3wRmbSC9BMDhhaMf27cv/iAp/A1r74rzzotfeNzj0mpCR/0IZNWvACgAllaNJ4ClctrNLfAje/fG/3333XP3c2oHw4sh37V9exdvB2dtID0EwOwnf4+sue3r1sUvP/7xqWtYZ30IZNWvACgAllaMAFgqp93cAj++b1/83px/h/VYN/HMTZviFdu3x8YlPyImawNZ9gA4vPDx9ptuSn3a/Mi6u+r88+PnvuRL5q4FHfQnkFW/AqAAWFo9AmCpnHZzC/zSrbfG+2+9de5+ThcC/8GSPwnM2kCWOQA+cs7f787xtu9KC/TvXHzxieNg/BAYK5BVvwKgADh27T1yvQBYKqfd3AKfvvvu+OG9e+fu53Qd/C8XX3zinMBlPSw6awNZ1gB44py/m2+Oj91xR5U1NpwF+OqdO+PvbtpUpX+dLrdAVv0KgAJgaaUIgKVy2s0tcPeDD8Zb9u6Na+65Z+6+TtfB3964Mb5/9+44fwkPi87aQJYxAGac83emRTm8APJTV1wRFy75nxqcycH/v0wgq34FQAGwbAXGqG8/Ou0Yy7iBlIJqN07gL48ejddfd10M38da6+dJ69fHWy+/fOmOiMnaQJatfrPO+VtpPQ7fPvMjl10W/8PDa8sPgRKBrPoVAAXAkvU3tPEEsFROuxSBIfZ9+ODBePeBAyn99fQkMGsDWaYAODz5e/PevfGnR45UXU+v2bkzhu+j9kOgVCCrfgVAAbB0DQqApXLapQkM57P98q23xv9x221pfT5WR1+1cWO8fteupfmbwKwNZFkC4HDUy3DO3ycTz/l7rHX04q1b44WXXtrdN89ULc4OO8+qXwFQACwtHwGwVE67VIEhBA7fDPJrhw5FvV8GRwzf3DC8GHLxEnx/a9YGsgwBsNY5f49e5EP4+5YtW+LcJfyb0tSC1tkZBbLqVwAUAM+42E5zgQBYKqddusCDx4/Hv7z55vjNO+6I4d9r/XzdxRefOCx60yoPgVkbyGoPgDXP+Tt1Db7o0kvj72/dunR/S1qrzvS7skBW/QqAAmBpraXssqt9AynF0y5fYHj693P798dvTRACX7l9+6p+Epi1gazm+q19zt8jK/xbL700XrJ1q1/75pd8tz1m1a8AKACWFpEAWCqnXTWBIQS+a//++I3bb6/66+CvueiieO3Onav2bwKzNpDVGgCH8Pcv9u+P36l0yPMjC/z5W7ac+GaZNdVWvI57FMiqXwFQACytHwGwVE67qgLDr4CHvwn86KFDVcd56saN8YO7d8d5q/BvurI2kNUYAKd68je86Tu88euHQLZAVv0KgAJg6doUAEvltKsuMLwY8q9uuSU+dPBg1bFW6zmBWRvIaguAQ/j7pzfeWP1t3+ds3nzib0XPXuPZX9UC7LTzrPoVAAXA0hISAEvltJtEYHi781cmOCLmyRs2xA/t2RPDAb+r5SdrA1lNAXAIf2+94Yb4f77wharT9LwtW+I7tm3zwkdV5b47z6pfAVAALK0kAbBUTrvJBIYQ+EsTPAkczgl83a5dsXGVfLVX1gayWgLgEP7ecsMN8Z8rh78XbNkSw3Evq/HPAiYrSgPNLZBVvwKgAFi6GAXAUjntJhWY8pzAV+7YEZesgiNisjaQ1RAAh/D3thtuiD+uHP6GFz6G8LeM3x09acEa7IwCWfUrAAqAZ1xsp7lAACyV025yganOCRzeDh6OiNl8zjmTf8YxA2ZtIIseAIfvif7Rffvi03ffPYZn9LXfvGXLiaNePPkbTadBgUBW/QqAAmDB8jvRRAAsldOuicBU5wQOIfBVC/4kMGsDWeQAePShh+Kf3Xhj/F+Vv95teOFjOOplnRc+mtR1j4Nm1a8AKACW1o8AWCqnXTOBqc4JfNrGjfE9O3fGRQv66+CsDWRRA+AQ/n7yxhvjDyqHv+Gol+HrAb3t26ykuxw4q34FQAGwtIAEwFI57ZoKTHVO4FM2bIgf2L07LlzAF0OyNpBFDIDDr31//MYb41OVw9+zT57z56CXpuXc5eBZ9SsACoClBSQAlspp11xgqnMCv3L9+viRyy5buBcDsjaQRQuAwwsf/3jfvvijyn/z55y/5iXc9Q1k1a8AKACWFpIAWCqn3UIITHVO4BAC37xnz0J9bVzWBrJIAXCqc/6GFz6+3Tl/C1HDvd5EVv0KgAJgaQ0JgKVy2i2MwCPnBP7qwYM5bzWd5pM9dcOG+N5du2LTgvxNYNYGsigB0Dl/C1NSbmQCgaz6FQAFwNLlKgCWymm3UAJTnRP41SffDt68ACEwawNZhADonL+FKic3M4FAVv0KgAJg6XIVAEvltFs4gd7OCczaQFoHwKnO+Ru+3u2lzvlbuLrt9Yay6lcAFABLa0gALJXTbiEFejonMGsDaRkA7zl51MsnK7/t65y/hSzXrm8qq34FQAGwtJAEwFI57RZWoJdzArM2kFYBcAh/P75vX/xh5bd9nfO3sKXa9Y1l1a8AKACWFpIAWCqn3UILTHpO4J49ceFZZ03ukbWBtAiAQ/j70Qm+23cIf6/euTOc8zf58jTgGQSy6lcAFABLi00ALJXTbuEFlv2cwKwNZOoAOHzDx1tvuCH+3y98oeoa+qbNm+M7t2/3DR9VlXVeKpBVvwKgAFi6BgXAUjntVoXAVOcEPmn9+vjBic8JzNpApgyAQ/h7y9698ZkjR6quH+f8VeXVeYJAVv0KgAJg6XIUAEvltFs1AkMI/Fe33BL/tvY5gRs3xmt37IjN55wziU3WBjJVABzC34/s3Rv/pXL4e8GWLfFib/tOsgYNUi6QVb8CoABYugoFwFI57VaVwFTnBP5PGzac+JuzrROEwKwNZIoAONWTvyH8vWjr1oX72r5VVSxudhKBrPoVAAXA0gUrAJbKabfqBIYXQ951883xW3fcEcO/1/r52xs3xqt27IhtlUNg1gZSOwAOL3z84xtuiP9c+W/+nPNXa0Xrt4ZAVv0KgAJg6fpM2QVrbyClH047Ao8WmOqcwOFJ4Gt27oxLK4bArA2kZv0eOXnUy6crH/XinD+1vtoEsupXABQAS9e+AFgqp92qFThxTuDNN8evHzpU9buDn7xhQ7xh1664pNLXxmVtILUC4JTn/H33jh1x1hqHvazaouzwxrPqVwAUAEvLRwAsldNuVQsMvwJ+94ED8ZFDh6p+jq+48ML4R5ddFhvPPjt9nKwNpEYAdM5f+nTrcMkEsupXABQAS0tDACyV027VC0x1TuCXX3hhvPWyy2JDcgjM2kCyA6Bz/lZ9afgAEwhk1a8AKACWLlcBsFROu6UQmOqcwCEE/vCePbEp8dfBWRtIZgC89+RRL875W4ry8CEqCmTVrwAoAJYuUwGwVE67pRGY6pzAr1y//sTfBG5JejEkawPJCoBTHfXy/C1b4tuc87c09dfrB8mqXwFQACytIQGwVE67pRIYfh184oiY22+P4SWRWj9POXlOYMYRMVkbSEYAPPLggye+3m2KQ56d81drdep3SoGs+hUABcDSdSsAlsppt3QCQwh85/798bHDh1fFOYFZG8i8AfALDz4YP7R3b/z5PfdUXRPO+avKq/OJBbLqVwAUAEuXrgBYKqfdUgoMbwcPIfA/HD4cD1U8LDrjnMCsDWSeADiEv7fccEP8aeWvdxvO+fsH27fHOY56Wcq66/FDZdWvACgAltaPAFgqp93SCgwh8GdP/jo4pUBOI/Xk4W8Cd+8uPicwawMpDYBD+HvbBL/2ffYll8SrnfO3tPXW6wfLql8BUAAsraGU/a10Aym9ae0I1BYYfh388zffHL92++1Vh5rnnMCsDaSkfofw98N798b/V/nXvt8whL+dO8MRz1WXoc4bCGTVrwAoAJYuXwGwVE67pRcY3g5+z4ED8dHKh0WXnhOYtYGMDYDD17v94HXXxWePHq26Br5p8+b4zu3b42y/9q3qrPM2Aln1KwAKgKUrWAAsldOuC4Fjx4/H/37LLfHhgwerft6ScwKzNpAxAXD4ho/vv+66+IvK4e+bt2yJb9+6NdaddVZVd50TaCWQVb8CoABYuoYFwFI57boRGELg8CTw31f+7uDh18Fv2r07Lp3xnMCsDWTWADgc9fID119fPfwN5/y9eOvWOF/466bGevygWfUrAAqApfUjAJbKadeVwPDr4H85wTmBT1q/Pl67c2dsX7fujL5ZG8gsAXCq8PeCLVvCOX9nnHoXLIFAVv0KgAJgaTkIgKVy2nUnMNU5gf/jcFj0jh1nDIFZG8iZAqBz/rpb6j7wBAJZ9SsACoCly1UALJXTrkuBqc4JHI6I+Z5du2LrCr8OztpAVgqAQ/gbvuHjTyqf8/e/nXzhwzl/XZZVlx86q34FQAGwtIAEwFI57boVmOqcwCdeeGH8wJ49pz0nMGsDOV0AnPScv507w+se3ZZUlx88q34FQAGwtIAEwFI57boWmOqcwCdccEH86OWXx4azz/5vvLM2kMcKgFOd8/fMTZvidbt2Oeev62rq88Nn1a8AKACWVpAAWCqnXfcCw9vB7ztwID5S+ZzALz3//Pgnf+Nv/DchMGsDeXQAHF74+MHrr69+zt9wyPOrduyItc75676WegTIql8BUAAsrR8BsFROOwIRMVUIHJ4EvuWyy77o18FZG8ipAXCqc/6G7/Z9+bZtca6jXtRRpwJZ9SsACoClJSQAlsppR+CkwJTnBL5x9+6/fjEkawN5JABOddTLczdvjpdu2+acPxXUtUBW/QqAAmBpIQmApXLaEThFoMU5gVkbyBAApwx/L9m2LS7w5E/9dC6QVb8CoABYWkoCYKmcdgQeJfDIETG/ffhwDP9e6+eRcwJfcu21KUN85AlPiDfv3RufveeelP5O18lw1Mvwa9/zhL+qzjpfHQICYP15WlN/iFU9QsoudaaDZFe1kJsnMEJgCH7/Yv/+GELgQxVD4JM3bIg/uvvuEXd2+kv/uwsvrH7O39/btCm+e+fOcM5fypTpZAkEBMD6kygArmwsANZfg0boTGCqcwJXC+szNm2K1+/a5Zy/1TJh7nMSAQGwPrMAKADWX2VGIPAogRPnBB44EL9W+YiYRYd3zt+iz5D7ayUgANaXFwAFwPqrzAgEHkNgeDHkvROcE7io+M75W9SZcV+LICAA1p8FAVAArL/KjEDgNAJTnRO4aBPgnL9FmxH3s2gCAmD9GREABcD6q8wIBFYQGELgu0/+Ojjlj24XXNs5fws+QW5vIQQEwPrTIAAKgPVXmREInEFgqnMCW0/EN5085Nk5f61nwviLLiAA1p8hAVAArL/KjEBgBoGpzgmc4VaqXOKcvyqsOl1SAQGw/sQKgAJg/VVmBAIzCkx1TuCMt5N22d/dtCle7Zy/NE8dLb+AAFh/jgVAAbD+KjMCgRECy3ZO4LMvueRE+DtrhIFLCfQuIADWXwECoABYf5UZgcBIgeFvAn/xwIH496v8nMCvP3nIs//QjlwALu9eQACsvwT8d0kArL/KjECgQGAIge+75Zb48MGDBa3bN/nGSy6JV+7YEWvX+M9s+9lwB6tNQACsP2P+yyQA1l9lRiBQKDAcETMcFv3RVfYkcHjb92XbtsW5Z/nFb+HUa9a5gABYfwEIgAJg/VVmBAJzCAwh8J3798dv33HHHL1M19Q5f9NZG2l5BQTA+nMrAAqA9VeZEQjMKTCEwJ+56ab43cOHY5EPi3bO35wTrTmBkwICYP2lIAAKgPVXmREIJAgMfxP4UzfdFL93+HA8lNBfdhfD277fuX17nOfXvtm0+utQQACsP+kCoABYf5UZgUCSwAPHj8fbT4bARXoSOJzz9w937PA3f0nzrBsCAmD9NSAACoD1V5kRCCQKDE8Cf/qmm+I/Hj6c2Gt5V884edSL1z3KDbUk8GgBAbD+mhAABcD6q8wIBJIFFuXFkGdu2hSv27Ur/Ic0eYJ1172AAFh/CfjvlgBYf5UZgUAFgfseeih+/sCB+M3bb6/Q+5m7dM7fmY1cQaBUQAAslZu9nQAoAM6+WlxJYMEEWoVA5/wt2EJwO0snIADWn1IBUACsv8qMQKCiwBAC33nzzfGxic4JHM75e8m2bXGBt30rzqquexcQAOuvAAFQAKy/yoxAoLLAVOcEOuev8kTqnsBJAQGw/lIQAAXA+qvMCAQmEKh9TuA3bt4cr9i2zTl/E8ylIQgIgPXXgAAoANZfZUYgMJHAcE7gO266KT6e/I0hwzl/r965M85Z4z+ZE02lYToXEADrLwD/NRMA668yIxCYUCD7nMDhnL83OOplwhk0FIEIAbD+KhAABcD6q8wIBCYWGP4m8Gf374//MOeLIc75m3jiDEfgpIAAWH8pCIACYP1VZgQCDQSGt4OHXwd/4s47i0b/+osvjtfu2uXXvkV6GhGYT0AAnM9vltYCoAA4yzpxDYFVKTCEwB/euzf+y5Ejo+7/KRs2xA/t2eOFj1FqLiaQJyAA5lmericBUACsv8qMQKChwPBiyAduuy0+eNttMfx94Eo/Z69ZE8M5f9+xbVus9cJHw1kzdO8CAmD9FSAACoD1V5kRCCyAwN777osf37cvDhw7Fvc+9FA8dPKezoqI888+Oy5duzbeuHt3XHX++Qtwt26BQN8CAmD9+RcABcD6q8wIBBZI4PADD8R/vffe+NzRozE8HXzCBRfEjnXrYue6dQt0l26FQN8CAmD9+RcABcD6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3dd+cyIGfv52NVXz3ilywgQIECAAAEBsP4a8ATQE8D6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3f1EsjsVq4kQIAAAQIpAgJgCuOKnXgC6Alg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCO66m9CoACYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IECBAgEAdAQGwjqsngLO7eglkditXEiBAgACBFAEBMIVxxU48AfQEsP4qMwIBAgQIEBghIACOwCq8VAAUAAuXjmYECBAgQKCOgABYx/XUXgVAAbD+KjMCAQIECBAYISAAjsAqvFQAFAALl45mBAgQIECgjoAAWMfVE8DZXb0EMruVKwkQIECAQIqAAJjCuGInngB6Alh/lRmBAAECBAiMEBAAR2AVXioACoCFS0czAgQIECBQR0AArON6aq8CoABYf5UZgQABAgQIjBAQAEdgFV4qAAqAhUtHMwIECBAgUEdAAKzj6gng7K5eApndypUECBAgQCBFQABMYVyxE08APQGsv8qMQIAAAQIERggIgCOwCi8VAAXAwqWjGQECBAgQqCMgANZxPbVXAVAArL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcfUEcHZXL4HMbuVKAgQIECCQIiAApjCu2IkngJ4A1l9lRiBAgAABAiMEBMARWIWXCoACYOHS0YwAAQIECNQREADruJ7aqwAoANZfZUYgQIAAAQIjBATAEViFlwqAAmDh0tGMAAECBAjUERAA67h6Aji7q5dAZrdyJQECBAgQSBEQAFMYV+zEE0BPAOuvMiMQIECAAIERAgLgCKzCSwVAAbBw6WhGgAABAgTqCAiAdVxP7VUAFADrrzIjECBAgACBEQIC4AiswksFQAGwcOloRoAAAQIE6ggIgHVcPQGc3dVLILNbuZIAAQIECKQICIApjCt24gmgJ4D1V5kRCBAgQIDACAEBcARW4aUCoABYuHQ0I0CAAAECdQQEwDqup/YqAAqA9VeZEQgQIECAwAgBAXAEVuGlAqAAWLh0NCNAgAABAnUEBMA6rp4Azu7qJZDZrVxJgAABAgRSBATAFMYVO/EE0BPA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAd11N7FQAFwAmmuTwAAAzQSURBVPqrzAgECBAgQGCEgAA4AqvwUgFQACxcOpoRIECAAIE6AgJgHVdPAGd39RLI7FauJECAAAECKQICYArjip14AugJYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IECBAgEAdAQGwjuupvQqAAmD9VWYEAgQIECAwQkAAHIFVeKkAKAAWLh3NCBAgQIBAHQEBsI6rJ4Czu3oJZHYrVxIgQIAAgRQBATCFccVOPAH0BLD+KjMCAQIECBAYISAAjsAqvFQAFAALl45mBAgQIECgjoAAWMf11F4FQAGw/iozAgECBAgQGCEgAI7AKrxUABQAC5eOZgQIECBAoI6AAFjH1RPA2V29BDK7lSsJECBAgECKgACYwrhiJ54AegJYf5UZgQABAgQIjBAQAEdgFV4qAAqAhUtHMwIECBAgUEdAAKzjemqvAqAAWH+VGYEAAQIECIwQEABHYBVeKgAKgIVLRzMCBAgQIFBHQACs4+oJ4OyuXgKZ3cqVBAgQIEAgRUAATGFcsRNPAD0BrL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcT21VwFQAKy/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nH1BHB2Vy+BzG7lSgIECBAgkCIgAKYwrtiJJ4ArG98bEefOOw2/+WVfFuesQT2vo/YECBAgsPwC9x8/Hs/6sz/L+KD3RcR5GR0tYx9Sycqz+vmIuGLeif/lxz8+tq9bN2832hMgQIAAgaUXOHDsWLzk2mszPud1EXFlRkfL2IcAuPKs/kFEfNW8E/9TV14ZV19wwbzdaE+AAAECBJZe4Jp77onXf354/jL3zycj4mlz97KkHQiAK0/sByPiBfPO/Zv37ImnX3TRvN1oT4AAAQIEll7gE3feGT+2b1/G5/xQRHxLRkfL2IcAuPKs/nREfO+8E/9d27fH87Zsmbcb7QkQIECAwNILfPjgwfiFAwcyPufPRMTrMjpaxj4EwJVn9Y0R8RPzTvxTN2yIt11++bzdaE+AAAECBJZe4M3XXx9//IUvZHzON0XET2Z0tIx9CIArz+oLI+L9GRPvRZAMRX0QIECAwDIL7Lvvvnj55z6X9RFfFBEfyOps2foRAFee0adHxO9lTPpLt22LF116aUZX+iBAgAABAksp8PM33xwfOXQo67N9bUR8IquzZetHADzzjA4r8ZIzX7byFTvXrYt3X3WV8wDnhdSeAAECBJZS4Njx4/Gya6+NW++/P+Pz3RkRF2d0tKx9CIBnntn3RMTLz3zZma/wFPDMRq4gQIAAgT4FPnTwYLwn5+WPAXA4xeNb+5Sc7VMLgGd2ek5EfPTMl812xSt37Ijnbt4828WuIkCAAAECHQh86q674i033JD5Sb8tIv51ZofL1pcAeOYZ3RgRt2R+ncw7rrgivvzCC888sisIECBAgMCSCyS/+DFoDV8BtyMi7lhyurk+ngA4G9+vRsQ3z3bpbFd97OqrZ7vQVQQIECBAYIkFnnHNNdmf7tcj4huzO122/gTA2Wb0VRHxrtkunf2q9151Vew599zZG7iSAAECBAgsicCfHjkSb7hu+Lre9J/XRMTPpve6ZB0KgLNN6LaI+MOISD/N+W2XXRZP3Tj8ltkPAQIECBDoQ2A46mU48qXCz96IeMrJP92q0P3ydCkAzj6Xb4iIt89++exXvmL79njO5s2xbo3pmF3NlQQIECCw2gTuP348hrd9f+mW4U/rq/x8X0S8o0rPS9apxDH7hK47+RTwibM3mf3KreecE0/buDGedcklfi08O5srCRAgQGAVCBw4dix+984743fuuCP2HztW644/c/LpX7UBat14i34FwHHqL4uI945rMv7qJ61fH1+5fn1sPuec2DL8s3btiX8/xxPC8ZhaECBAgMBkAsMTvkP33x8HH3ggDt5//4l//5MjR+JTd989xT0MZ/a+b4qBlmEMAXD8LH48Ioavl/FDgAABAgQILIbA8LWtX7cYt7I67kIAHD9Pz42ID49vpgUBAgQIECBQSeB5EfGRSn0vZbcCYNm0Dq+Xf3dZU60IECBAgACBRIHhpY/h5Q8/IwQEwBFYj7rUr4LL7bQkQIAAAQIZAu+PiBdndNRbHwJg+Yxf/PAXTX82IoYzAv0QIECAAAEC0wr8ZUR8RUTcM+2wyzGaADjfPD45Ij49XxdaEyBAgAABAgUCXxIRny9op0lECIDzL4MXRsTwCNoPAQIECBAgMI3A1zz81u9/mmao5RxFAMyZ17dGxFtyutILAQIECBAgsILA2x7+/w37rp85BATAOfAe1fSrHz4f8PfzutMTAQIECBAg8CiBF0XEB6jMLyAAzm94ag9XRsRvR8TjcrvVGwECBAgQ6Fpg+PLgb4iIP+paIfHDC4CJmCe7uiAifjEihv+V4ocAAQIECBCYT2D4lo/hSxgOz9eN1qcKCID11sPbI+IN9brXMwECBAgQWHqBn4uIVy/9p2zwAQXAuujD/2IZFq7vDq7rrHcCBAgQWC6B4anf8K1bvt6t0rwKgJVgH9XtyyLiNRHxxGmGMwoBAgQIEFiVAp+JiHdGxPtW5d2vopsWAKebrHUnQ+AQBC+fblgjESBAgACBhRfYezL4DeHv2MLf7RLcoAA4/SQOXx33/Ih4xsl/zp3+FoxIgAABAgSaC9wbEb8RER8/+ave4U1fPxMJCIATQZ9mmE0Pv9L+rIh4dkQ8MyIuans7RidAgAABAlUFbn/4+3s/ekrwu6vqaDo/rYAAuFiL4+kPHyGzMyJ2nfy/j/53TwsXa77cDQECBAh8scB9EbH/5D83Pca/fwLYYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJvD/AxLBq4DtIq7iAAAAAElFTkSuQmCC',
            alt: 'Icon'
          },
          draggable: false,
          selectable: true
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 0C5.38319 0 0 5.38319 0 12C0 15.3348 1.40487 18.5466 3.85435 20.8119C4.05239 20.9951 4.36139 20.9829 4.54454 20.785C4.72768 20.5868 4.71564 20.2779 4.51751 20.0948C2.2673 18.0137 0.976794 15.0633 0.976794 12C0.976794 5.92182 5.92182 0.976794 12 0.976794C18.0782 0.976794 23.0232 5.92182 23.0232 12C23.0232 18.0782 18.0782 23.0232 12 23.0232C11.7303 23.0232 11.5116 23.2419 11.5116 23.5116C11.5116 23.7813 11.7303 24 12 24C18.6169 24 24 18.6168 24 12C24 5.38319 18.6169 0 12 0Z" fill="white"/>
<path d="M6.85168 7.34093H17.1465C17.4162 7.34093 17.6349 7.12221 17.6349 6.85253C17.6349 6.58286 17.4162 6.36414 17.1465 6.36414H6.85168C6.582 6.36414 6.36328 6.58286 6.36328 6.85253C6.36328 7.12221 6.582 7.34093 6.85168 7.34093Z" fill="white"/>
<path d="M6.85168 12.4878H17.1465C17.4162 12.4878 17.6349 12.2691 17.6349 11.9994C17.6349 11.7297 17.4162 11.511 17.1465 11.511H6.85168C6.582 11.511 6.36328 11.7297 6.36328 11.9994C6.36328 12.2691 6.582 12.4878 6.85168 12.4878Z" fill="white"/>
<path d="M17.6349 17.1478C17.6349 16.8781 17.4162 16.6594 17.1465 16.6594H6.85168C6.582 16.6594 6.36328 16.8781 6.36328 17.1478C6.36328 17.4175 6.582 17.6362 6.85168 17.6362H17.1465C17.4162 17.6362 17.6349 17.4175 17.6349 17.1478Z" fill="white"/>
</svg>`,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Image',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAKACAYAAAAMzckjAAAAAXNSR0IArs4c6QAAIABJREFUeF7t3Q/YplddH/jfJJPJv5lJJjOZ/5M0kVCpcWVXWJbKKrpbpAVdBEELCApUoQIKCCpagV5WWwW1RanKn61a6IIFWv9dFStiV5YV3S7VuGKwJJNJJpNkJpkkTCaZ/JnNPU68hjTzznOf53fu87zP+bzXlctcl/c5534+5/xyvtzve59nTfghQIAAAQIECBDoSmBNV5/WhyVAgAABAgQIEAgB0CIgQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwICYGcT7uMSIECAAAECBARAa4AAAQIECBAg0JmAANjZhPu4BAgQIECAAAEB0BogQIAAAQIECHQmIAB2NuE+LgECBAgQIEBAALQGCBAgQIAAAQKdCQiAnU24j0uAAAECBAgQEACtAQIECBAgQIBAZwIC4GJN+NMjYmdE7Dr5fx/97+cu1u26GwIECBAg8EUC90XE/pP/3PQY//4JXoshIAC2nYdNEfGsiHh2RDwzIi5qeztGJ0CAAAECVQVuj4iPRsRvRMTHI+KuqqPp/LQCAuD0i2NbRDw/Ip5x8h9P9aafAyMSIECAQHuBe08Jgh+JiFva31I/dyAATjfX6yLiNSf/uXy6YY1EgAABAgQWXmBvRLzz5D/HFv5ul+AGBcBpJvFlJ4PfE6cZzigECBAgQGBVCnzmZAh836q8+1V00wJg3cl6bkS8OiK+tu4weidAgAABAksl8HsR8bMRMfxq2E8FAQGwAurJLt8eEW+o172eCRAgQIDA0gv83MkHKUv/Qaf+gAJgvvgFDx/h8osR8aL8rvVIgAABAgS6ExieBg6/UTvc3Sev+IEFwFzcKyPityPicbnd6o0AAQIECHQtMLwh/A0PH532R10rJH54ATAP86sf/lu/38/rTk8ECBAgQIDAowSG3659gMr8AgLg/IZDD2+NiLfkdKUXAgQIECBAYAWBt53cdyHNISAAzoF3sukLI+L983ejBwIECBAgQGBGga+JiP8047UuewwBAXC+ZfHkiPj0fF1oTYAAAQIECBQIfElEfL6gnSYRIQCWL4OLI+KzETF8tZsfAgQIECBAYFqBv3z4e4W/IiLumXbY5RhNACyfx+FLrB3wXO6nJQECBAgQmFdg+BOsF8/bSY/tBcCyWR9OJ//usqZaESBAgAABAokC74iI70vsr4uuBMDx0zwcRvnh8c20IECAAAECBCoJPM/Xxo2TFQDHeQ1X+9XveDMtCBAgQIBATYHh20K+ruYAy9a3ADhuRl8WEe8d12T81U9avz6+cv362HzOObFl+Gft2hP/fs4a0zVeUwsCBAgQmErg/uPH49D998fBBx6Ig/fff+Lf/+TIkfjU3XdPcQsvj4j3TTHQMowhUcw+i+si4g8j4omzN5n9yq3nnBNP27gxnnXJJbHn3HNnb+hKAgQIECCw4AIHjh2L373zzvidO+6I/ceO1brbz0TEUyKi2gC1brxFvwLg7OpviIi3z3757Fe+Yvv2eM7mzbHOE77Z0VxJgAABAqtOYHhC+KGDB+OXbhm+2rfKz/AyyPBSiJ8zCAiAsy2R4ay/4enf5bNdPvtVb7vssnjqxo2zN3AlAQIECBBY5QIfOXQofv7mm2t8ir0nnwJWS5g1brpFnwLgbOqvioh3zXbp7Fe996qr/Lp3di5XEiBAgMASCfzpkSPxhuuuq/GJXhMRw3FtflYQEABnWx6/GhHfPNuls131sauvnu1CVxEgQIAAgSUWeMY112R/ul+PiG/M7nTZ+hMAzzyjw+9nh0fJ55350tmueMcVV8SXX3jhbBe7igABAgQILLHAvvvui5d/7nOZn/C+iNgREXdkdrpsfQmAZ57R5zz8XYMfPfNls13xyh074rmbN892sasIECBAgEAHAp+66654yw03ZH7Sb4uIf53Z4bL1JQCeeUbfExHD2UJz/7x027Z40aWXzt2PDggQIECAwLIJDG8Hv+fAgayP9cGI+NaszpaxHwHwzLN6KCIuOfNlK1+xc926ePdVVznMeV5I7QkQIEBgKQWOHT8eL7v22rj1/vszPt+dEXFxRkfL2ocAuPLMPj0ihq+XmfvH07+5CXVAgAABAksuMBwNMxwRk/TztRHxiaS+lq4bAXDlKX1hRLw/Y9Z/+fGPj+3rhi8T8UOAAAECBAg8lkDyCyEviogPkH5sAQFw5ZXxxoj4iXkXz1M3bIi3XZ5+hvS8t6U9AQIECBBYOIE3X399/PEXvpBxX2+KiJ/M6GgZ+xAAV57Vn46I75134r9r+/Z43pYt83ajPQECBAgQWHqBDx88GL+Q8zLIz0TE65YerPADCoArww1vEb2g0Pavm715z554+kUXzduN9gQIECBAYOkFPnHnnfFj+/ZlfM4PRcS3ZHS0jH0IgCvP6h9ExFfNO/E/deWVcfUFF8zbjfYECBAgQGDpBa655554/ec/n/E5PxkRT8voaBn7EABXntVhBV4x78R7AWReQe0JECBAoBeBA8eOxUuuvTbj4w5fNHxlRkfL2IcAuPKs3hsR58478b/5ZV/m/L95EbUnQIAAgS4E7j9+PJ71Z3+W8VmHr4RL+xrXjBtapD4EwJVn43jGZH3s6qszutEHAQIECBDoQuAZ11yT9TnlnNNIghEAs4pMPwQIECBAIEVAAExhXLETAVAArL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcT21VwFQAKy/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nH1BHB2V28Bz27lSgIECBAgkCIgAKYwrtiJJ4CeANZfZUYgQIAAAQIjBATAEViFlwqAAmDh0tGMAAECBAjUERAA67ie2qsAKADWX2VGIECAAAECIwQEwBFYhZcKgAJg4dLRjAABAgQI1BEQAOu4egI4u6uXQGa3ciUBAgQIEEgREABTGFfsxBNATwDrrzIjECBAgACBEQIC4AiswksFQAGwcOloRoAAAQIE6ggIgHVcT+1VABQA668yIxAgQIAAgRECAuAIrMJLBUABsHDpaEaAAAECBOoICIB1XD0BnN3VSyCzW7mSAAECBAikCAiAKYwrduIJoCeA9VeZEQgQIECAwAgBAXAEVuGlAqAAWLh0NCNAgAABAnUEBMA6rqf2KgAKgPVXmREIECBAgMAIAQFwBFbhpQKgAFi4dDQjQIAAAQJ1BATAOq6eAM7u6iWQ2a1cSYAAAQIEUgQEwBTGFTvxBNATwPqrzAgECBAgQGCEgAA4AqvwUgFQACxcOpoRIECAAIE6AgJgHddTexUABcD6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB1XTwBnd/USyOxWriRAgAABAikCAmAK44qdeALoCWD9VWYEAgQIECAwQkAAHIFVeKkAKAAWLh3NCBAgQIBAHQEBsI7rqb0KgAJg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCOqyeAs7t6CWR2K1cSIECAAIEUAQEwhXHFTjwB9ASw/iozAgECBAgQGCEgAI7AKrxUABQAC5eOZgQIECBAoI6AAFjH9dReBUABsP4qMwIBAgQIEBghIACOwCq8VAAUAAuXjmYECBAgQKCOgABYx9UTwNldvQQyu5UrCRAgQIBAioAAmMK4YieeAHoCWH+VGYEAAQIECIwQEABHYBVeKgAKgIVLRzMCBAgQIFBHQACs43pqrwKgAFh/lRmBAAECBAiMEBAAR2AVXioACoCFS0czAgQIECBQR0AArOPqCeDsrl4Cmd3KlQQIECBAIEVAAExhXLETTwA9Aay/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nE9tVcBUACsv8qMQIAAAQIERggIgCOwCi8VAAXAwqWjGQECBAgQqCMgANZx9QRwdlcvgcxu5UoCBAgQIJAiIACmMK7YiSeAngDWX2VGIECAAAECIwQEwBFYhZcKgAJg4dLRjAABAgQI1BEQAOu4ntqrACgA1l9lRiBAgAABAiMEBMARWIWXCoACYOHS0YwAAQIECNQREADruHoCOLurl0Bmt3IlAQIECBBIERAAUxhX7MQTQE8A668yIxAgQIAAgRECAuAIrMJLBUABsHDpaEaAAAECBOoICIB1XE/tVQAUAOuvMiMQIECAAIERAgLgCKzCSwVAAbBw6WhGgAABAgTqCAiAdVw9AZzd1Usgs1u5kgABAgQIpAgIgCmMK3biCaAngPVXmREIECBAgMAIAQFwBFbhpQKgAFi4dDQjQIAAAQJ1BATAOq6n9ioACoD1V5kRCBAgQIDACAEBcARW4aUCoABYuHQ0I0CAAAECdQQEwDqungDO7uolkNmtXEmAAAECBFIEBMAUxhU78QTQE8D6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3f1EsjsVq4kQIAAAQIpAgJgCuOKnXgC6Alg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCO66m9CoACYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IrG6BG++7L85esyZ2rFu3uj+IuyewhAICYP1JFQAFwPqrzAgEFkTgV269Na49ejT+4ujROPzAAyfu6pK1a+MJF1wQV553Xnzb1q0Lcqdug0DfAgJg/fkXAAXA+qvMCAQaC+y977745zfdFNfcc8+Kd7Jr3bp47c6d8d+vX9/4jg1PoG8BAbD+/AuAAmD9VWYEAg0F/t2hQ/Gum28edQdv3L07/s7FF49q42ICBPIEBMA8y9P1JAAKgPVXmREINBK46dix+I5rry0a/YNf+qWxae3aorYaESAwn4AAOJ/fLK0FQAFwlnXiGgKrUuBN110XnzlypOje/9eLL4437d5d1FYjAgTmExAA5/ObpbUAKADOsk5cQ2DVCXzyrrvibTfcMNd9/6PLLov/eePGufrQmACB8QIC4HizsS0EQAFw7JpxPYFVITC88Tv8M8/Pt2zZEi/fvn2eLrQlQKBAQAAsQBvZRAAUAEcuGZcTWB0CP7x3b3z67rvnutknXnhh/MQVV8zVh8YECIwXEADHm41tIQAKgGPXjOsJrAqBb/rzP48jDz44171ecNZZ8e/+1t+aqw+NCRAYLyAAjjcb20IAFADHrhnXE1gVAlkbyMeuvnpVfF43SWCZBLLqNyLknNMsDDAC4DL9N8NnIfDXAlkbiABoURGYXiCrfgXA08+dACgATl/ZRiQwgUDWBiIATjBZhiDwKIGs+hUABcDS4jpe2vDUdjaQDEV9EBgnkLWBqN9x7q4mkCGQVb8CoABYuh4FwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACxFstP6AAAgAElEQVSV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTjkBjgawNRABsPJGG71Igq34FQAGwtIAEwFI57Qg0FsjaQATAxhNp+C4FsupXABQASwtIACyV045AY4GsDUQAbDyRhu9SIKt+BUABsLSABMBSOe0INBbI2kAEwMYTafguBbLqVwAUAEsLSAAsldOOQGOBrA1EAGw8kYbvUiCrfgVAAbC0gATAUjntCDQWyNpABMDGE2n4LgWy6lcAFABLC0gALJXTrorAg8ePx1/ee2/8xT33xH+99954MCL+5vnnxxPOPz8ed/75VcZcrZ1mbSAC4BevgL84ejSuPXo0Pn/vvXH0oYdOrL1hDX7pBRes1qXivhdQIKt+BUABsHR5C4ClctqlC3zu6NF43y23xN777ouD99//1/2vW7MmLlq7Nvace268dOvWeIKN+IRN1gYiAP7VUhvW3wduuy0+e/RoHHrU+tuwdm1cdd558fwtW+LLL7wwfe3rsD+BrPoVAAXA0uoRAEvltEsTuO+hh+K37rgjPnjbbXH7Aw+s2O8la9fG37/00vj6TZvivLPOSruH1dhR1gbSewC896GH4jduvz0+cujQF/0Pj8daE5vWro0Xb90af2/Tpjh7zZrVuGzc84IIZNWvACgAli5pAbBUTrsUgQeOH49fufXW+De33Taqv2+45JL49m3bYsPZZ49qt0wXZ20gPQfA4X98/Mz+/fHxw4djzH8MX7ZtW3zrpZcu03LyWSYWyKpfAVAALF26Y/6bd9oxet5ASuG1+yuBzxw5Ej90/fVx//HxS/EZmzbFP9yxIy7o9Elg1gbSa/0O4e+d+/fHxw4fHl2O56xZE2/cvTueftFFo9tqQGAQyKpfAVAALK2o8bvuY4zU6wZSiq7dXwkceuCB+P7rrosb7ruvmGTYgL9v9+4Y/k6wt5+sDaTH+h3C3z/fvz/+Y0H4e2Sd7Vi3Ln76yitj+LMEPwTGCmTVrwAoAI5de49cLwCWymk3t8DvHD4cP3njjXP387SNG+PNe/bE2s5CYNYG0lsAPHb8+Il19/t33jnX2hv+BvAV27bF87ZsmasfjfsUyKpfAVAALK0gAbBUTru5BX7xwIH4twcPzt3P0MEQAn9gz56ungRmbSA9BcDhTw3+6b598X/edVfKuhueQA//48MPgbECWfUrAAqAY9eeJ4ClYtqlCfyTffvmfgpz6s187UUXxffs2tXN3wRmbSC9BMDhhaMf27cv/iAp/A1r74rzzotfeNzj0mpCR/0IZNWvACgAllaNJ4ClctrNLfAje/fG/3333XP3c2oHw4sh37V9exdvB2dtID0EwOwnf4+sue3r1sUvP/7xqWtYZ30IZNWvACgAllaMAFgqp93cAj++b1/83px/h/VYN/HMTZviFdu3x8YlPyImawNZ9gA4vPDx9ptuSn3a/Mi6u+r88+PnvuRL5q4FHfQnkFW/AqAAWFo9AmCpnHZzC/zSrbfG+2+9de5+ThcC/8GSPwnM2kCWOQA+cs7f787xtu9KC/TvXHzxieNg/BAYK5BVvwKgADh27T1yvQBYKqfd3AKfvvvu+OG9e+fu53Qd/C8XX3zinMBlPSw6awNZ1gB44py/m2+Oj91xR5U1NpwF+OqdO+PvbtpUpX+dLrdAVv0KgAJgaaUIgKVy2s0tcPeDD8Zb9u6Na+65Z+6+TtfB3964Mb5/9+44fwkPi87aQJYxAGac83emRTm8APJTV1wRFy75nxqcycH/v0wgq34FQAGwbAXGqG8/Ou0Yy7iBlIJqN07gL48ejddfd10M38da6+dJ69fHWy+/fOmOiMnaQJatfrPO+VtpPQ7fPvMjl10W/8PDa8sPgRKBrPoVAAXAkvU3tPEEsFROuxSBIfZ9+ODBePeBAyn99fQkMGsDWaYAODz5e/PevfGnR45UXU+v2bkzhu+j9kOgVCCrfgVAAbB0DQqApXLapQkM57P98q23xv9x221pfT5WR1+1cWO8fteupfmbwKwNZFkC4HDUy3DO3ycTz/l7rHX04q1b44WXXtrdN89ULc4OO8+qXwFQACwtHwGwVE67VIEhBA7fDPJrhw5FvV8GRwzf3DC8GHLxEnx/a9YGsgwBsNY5f49e5EP4+5YtW+LcJfyb0tSC1tkZBbLqVwAUAM+42E5zgQBYKqddusCDx4/Hv7z55vjNO+6I4d9r/XzdxRefOCx60yoPgVkbyGoPgDXP+Tt1Db7o0kvj72/dunR/S1qrzvS7skBW/QqAAmBpraXssqt9AynF0y5fYHj693P798dvTRACX7l9+6p+Epi1gazm+q19zt8jK/xbL700XrJ1q1/75pd8tz1m1a8AKACWFpEAWCqnXTWBIQS+a//++I3bb6/66+CvueiieO3Onav2bwKzNpDVGgCH8Pcv9u+P36l0yPMjC/z5W7ac+GaZNdVWvI57FMiqXwFQACytHwGwVE67qgLDr4CHvwn86KFDVcd56saN8YO7d8d5q/BvurI2kNUYAKd68je86Tu88euHQLZAVv0KgAJg6doUAEvltKsuMLwY8q9uuSU+dPBg1bFW6zmBWRvIaguAQ/j7pzfeWP1t3+ds3nzib0XPXuPZX9UC7LTzrPoVAAXA0hISAEvltJtEYHi781cmOCLmyRs2xA/t2RPDAb+r5SdrA1lNAXAIf2+94Yb4f77wharT9LwtW+I7tm3zwkdV5b47z6pfAVAALK0kAbBUTrvJBIYQ+EsTPAkczgl83a5dsXGVfLVX1gayWgLgEP7ecsMN8Z8rh78XbNkSw3Evq/HPAiYrSgPNLZBVvwKgAFi6GAXAUjntJhWY8pzAV+7YEZesgiNisjaQ1RAAh/D3thtuiD+uHP6GFz6G8LeM3x09acEa7IwCWfUrAAqAZ1xsp7lAACyV025yganOCRzeDh6OiNl8zjmTf8YxA2ZtIIseAIfvif7Rffvi03ffPYZn9LXfvGXLiaNePPkbTadBgUBW/QqAAmDB8jvRRAAsldOuicBU5wQOIfBVC/4kMGsDWeQAePShh+Kf3Xhj/F+Vv95teOFjOOplnRc+mtR1j4Nm1a8AKACW1o8AWCqnXTOBqc4JfNrGjfE9O3fGRQv66+CsDWRRA+AQ/n7yxhvjDyqHv+Gol+HrAb3t26ykuxw4q34FQAGwtIAEwFI57ZoKTHVO4FM2bIgf2L07LlzAF0OyNpBFDIDDr31//MYb41OVw9+zT57z56CXpuXc5eBZ9SsACoClBSQAlspp11xgqnMCv3L9+viRyy5buBcDsjaQRQuAwwsf/3jfvvijyn/z55y/5iXc9Q1k1a8AKACWFpIAWCqn3UIITHVO4BAC37xnz0J9bVzWBrJIAXCqc/6GFz6+3Tl/C1HDvd5EVv0KgAJgaQ0JgKVy2i2MwCPnBP7qwYM5bzWd5pM9dcOG+N5du2LTgvxNYNYGsigB0Dl/C1NSbmQCgaz6FQAFwNLlKgCWymm3UAJTnRP41SffDt68ACEwawNZhADonL+FKic3M4FAVv0KgAJg6XIVAEvltFs4gd7OCczaQFoHwKnO+Ru+3u2lzvlbuLrt9Yay6lcAFABLa0gALJXTbiEFejonMGsDaRkA7zl51MsnK7/t65y/hSzXrm8qq34FQAGwtJAEwFI57RZWoJdzArM2kFYBcAh/P75vX/xh5bd9nfO3sKXa9Y1l1a8AKACWFpIAWCqn3UILTHpO4J49ceFZZ03ukbWBtAiAQ/j70Qm+23cIf6/euTOc8zf58jTgGQSy6lcAFABLi00ALJXTbuEFlv2cwKwNZOoAOHzDx1tvuCH+3y98oeoa+qbNm+M7t2/3DR9VlXVeKpBVvwKgAFi6BgXAUjntVoXAVOcEPmn9+vjBic8JzNpApgyAQ/h7y9698ZkjR6quH+f8VeXVeYJAVv0KgAJg6XIUAEvltFs1AkMI/Fe33BL/tvY5gRs3xmt37IjN55wziU3WBjJVABzC34/s3Rv/pXL4e8GWLfFib/tOsgYNUi6QVb8CoABYugoFwFI57VaVwFTnBP5PGzac+JuzrROEwKwNZIoAONWTvyH8vWjr1oX72r5VVSxudhKBrPoVAAXA0gUrAJbKabfqBIYXQ951883xW3fcEcO/1/r52xs3xqt27IhtlUNg1gZSOwAOL3z84xtuiP9c+W/+nPNXa0Xrt4ZAVv0KgAJg6fpM2QVrbyClH047Ao8WmOqcwOFJ4Gt27oxLK4bArA2kZv0eOXnUy6crH/XinD+1vtoEsupXABQAS9e+AFgqp92qFThxTuDNN8evHzpU9buDn7xhQ7xh1664pNLXxmVtILUC4JTn/H33jh1x1hqHvazaouzwxrPqVwAUAEvLRwAsldNuVQsMvwJ+94ED8ZFDh6p+jq+48ML4R5ddFhvPPjt9nKwNpEYAdM5f+nTrcMkEsupXABQAS0tDACyV027VC0x1TuCXX3hhvPWyy2JDcgjM2kCyA6Bz/lZ9afgAEwhk1a8AKACWLlcBsFROu6UQmOqcwCEE/vCePbEp8dfBWRtIZgC89+RRL875W4ry8CEqCmTVrwAoAJYuUwGwVE67pRGY6pzAr1y//sTfBG5JejEkawPJCoBTHfXy/C1b4tuc87c09dfrB8mqXwFQACytIQGwVE67pRIYfh184oiY22+P4SWRWj9POXlOYMYRMVkbSEYAPPLggye+3m2KQ56d81drdep3SoGs+hUABcDSdSsAlsppt3QCQwh85/798bHDh1fFOYFZG8i8AfALDz4YP7R3b/z5PfdUXRPO+avKq/OJBbLqVwAUAEuXrgBYKqfdUgoMbwcPIfA/HD4cD1U8LDrjnMCsDWSeADiEv7fccEP8aeWvdxvO+fsH27fHOY56Wcq66/FDZdWvACgAltaPAFgqp93SCgwh8GdP/jo4pUBOI/Xk4W8Cd+8uPicwawMpDYBD+HvbBL/2ffYll8SrnfO3tPXW6wfLql8BUAAsraGU/a10Aym9ae0I1BYYfh388zffHL92++1Vh5rnnMCsDaSkfofw98N798b/V/nXvt8whL+dO8MRz1WXoc4bCGTVrwAoAJYuXwGwVE67pRcY3g5+z4ED8dHKh0WXnhOYtYGMDYDD17v94HXXxWePHq26Br5p8+b4zu3b42y/9q3qrPM2Aln1KwAKgKUrWAAsldOuC4Fjx4/H/37LLfHhgwerft6ScwKzNpAxAXD4ho/vv+66+IvK4e+bt2yJb9+6NdaddVZVd50TaCWQVb8CoABYuoYFwFI57boRGELg8CTw31f+7uDh18Fv2r07Lp3xnMCsDWTWADgc9fID119fPfwN5/y9eOvWOF/466bGevygWfUrAAqApfUjAJbKadeVwPDr4H85wTmBT1q/Pl67c2dsX7fujL5ZG8gsAXCq8PeCLVvCOX9nnHoXLIFAVv0KgAJgaTkIgKVy2nUnMNU5gf/jcFj0jh1nDIFZG8iZAqBz/rpb6j7wBAJZ9SsACoCly1UALJXTrkuBqc4JHI6I+Z5du2LrCr8OztpAVgqAQ/gbvuHjTyqf8/e/nXzhwzl/XZZVlx86q34FQAGwtIAEwFI57boVmOqcwCdeeGH8wJ49pz0nMGsDOV0AnPScv507w+se3ZZUlx88q34FQAGwtIAEwFI57boWmOqcwCdccEH86OWXx4azz/5vvLM2kMcKgFOd8/fMTZvidbt2Oeev62rq88Nn1a8AKACWVpAAWCqnXfcCw9vB7ztwID5S+ZzALz3//Pgnf+Nv/DchMGsDeXQAHF74+MHrr69+zt9wyPOrduyItc75676WegTIql8BUAAsrR8BsFROOwIRMVUIHJ4EvuWyy77o18FZG8ipAXCqc/6G7/Z9+bZtca6jXtRRpwJZ9SsACoClJSQAlsppR+CkwJTnBL5x9+6/fjEkawN5JABOddTLczdvjpdu2+acPxXUtUBW/QqAAmBpIQmApXLaEThFoMU5gVkbyBAApwx/L9m2LS7w5E/9dC6QVb8CoABYWkoCYKmcdgQeJfDIETG/ffhwDP9e6+eRcwJfcu21KUN85AlPiDfv3RufveeelP5O18lw1Mvwa9/zhL+qzjpfHQICYP15WlN/iFU9QsoudaaDZFe1kJsnMEJgCH7/Yv/+GELgQxVD4JM3bIg/uvvuEXd2+kv/uwsvrH7O39/btCm+e+fOcM5fypTpZAkEBMD6kygArmwsANZfg0boTGCqcwJXC+szNm2K1+/a5Zy/1TJh7nMSAQGwPrMAKADWX2VGIPAogRPnBB44EL9W+YiYRYd3zt+iz5D7ayUgANaXFwAFwPqrzAgEHkNgeDHkvROcE7io+M75W9SZcV+LICAA1p8FAVAArL/KjEDgNAJTnRO4aBPgnL9FmxH3s2gCAmD9GREABcD6q8wIBFYQGELgu0/+Ojjlj24XXNs5fws+QW5vIQQEwPrTIAAKgPVXmREInEFgqnMCW0/EN5085Nk5f61nwviLLiAA1p8hAVAArL/KjEBgBoGpzgmc4VaqXOKcvyqsOl1SAQGw/sQKgAJg/VVmBAIzCkx1TuCMt5N22d/dtCle7Zy/NE8dLb+AAFh/jgVAAbD+KjMCgRECy3ZO4LMvueRE+DtrhIFLCfQuIADWXwECoABYf5UZgcBIgeFvAn/xwIH496v8nMCvP3nIs//QjlwALu9eQACsvwT8d0kArL/KjECgQGAIge+75Zb48MGDBa3bN/nGSy6JV+7YEWvX+M9s+9lwB6tNQACsP2P+yyQA1l9lRiBQKDAcETMcFv3RVfYkcHjb92XbtsW5Z/nFb+HUa9a5gABYfwEIgAJg/VVmBAJzCAwh8J3798dv33HHHL1M19Q5f9NZG2l5BQTA+nMrAAqA9VeZEQjMKTCEwJ+56ab43cOHY5EPi3bO35wTrTmBkwICYP2lIAAKgPVXmREIJAgMfxP4UzfdFL93+HA8lNBfdhfD277fuX17nOfXvtm0+utQQACsP+kCoABYf5UZgUCSwAPHj8fbT4bARXoSOJzz9w937PA3f0nzrBsCAmD9NSAACoD1V5kRCCQKDE8Cf/qmm+I/Hj6c2Gt5V884edSL1z3KDbUk8GgBAbD+mhAABcD6q8wIBJIFFuXFkGdu2hSv27Ur/Ic0eYJ1172AAFh/CfjvlgBYf5UZgUAFgfseeih+/sCB+M3bb6/Q+5m7dM7fmY1cQaBUQAAslZu9nQAoAM6+WlxJYMEEWoVA5/wt2EJwO0snIADWn1IBUACsv8qMQKCiwBAC33nzzfGxic4JHM75e8m2bXGBt30rzqquexcQAOuvAAFQAKy/yoxAoLLAVOcEOuev8kTqnsBJAQGw/lIQAAXA+qvMCAQmEKh9TuA3bt4cr9i2zTl/E8ylIQgIgPXXgAAoANZfZUYgMJHAcE7gO266KT6e/I0hwzl/r965M85Z4z+ZE02lYToXEADrLwD/NRMA668yIxCYUCD7nMDhnL83OOplwhk0FIEIAbD+KhAABcD6q8wIBCYWGP4m8Gf374//MOeLIc75m3jiDEfgpIAAWH8pCIACYP1VZgQCDQSGt4OHXwd/4s47i0b/+osvjtfu2uXXvkV6GhGYT0AAnM9vltYCoAA4yzpxDYFVKTCEwB/euzf+y5Ejo+7/KRs2xA/t2eOFj1FqLiaQJyAA5lmericBUACsv8qMQKChwPBiyAduuy0+eNttMfx94Eo/Z69ZE8M5f9+xbVus9cJHw1kzdO8CAmD9FSAACoD1V5kRCCyAwN777osf37cvDhw7Fvc+9FA8dPKezoqI888+Oy5duzbeuHt3XHX++Qtwt26BQN8CAmD9+RcABcD6q8wIBBZI4PADD8R/vffe+NzRozE8HXzCBRfEjnXrYue6dQt0l26FQN8CAmD9+RcABcD6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3dd+cyIGfv52NVXz3ilywgQIECAAAEBsP4a8ATQE8D6q8wIBAgQIEBghIAAOAKr8FIBUAAsXDqaESBAgACBOgICYB3XU3sVAAXA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAdV08AZ3f1EsjsVq4kQIAAAQIpAgJgCuOKnXgC6Alg/VVmBAIECBAgMEJAAByBVXipACgAFi4dzQgQIECAQB0BAbCO66m9CoACYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IECBAgEAdAQGwjqsngLO7eglkditXEiBAgACBFAEBMIVxxU48AfQEsP4qMwIBAgQIEBghIACOwCq8VAAUAAuXjmYECBAgQKCOgABYx/XUXgVAAbD+KjMCAQIECBAYISAAjsAqvFQAFAALl45mBAgQIECgjoAAWMfVE8DZXb0EMruVKwkQIECAQIqAAJjCuGInngB6Alh/lRmBAAECBAiMEBAAR2AVXioACoCFS0czAgQIECBQR0AArON6aq8CoABYf5UZgQABAgQIjBAQAEdgFV4qAAqAhUtHMwIECBAgUEdAAKzj6gng7K5eApndypUECBAgQCBFQABMYVyxE08APQGsv8qMQIAAAQIERggIgCOwCi8VAAXAwqWjGQECBAgQqCMgANZxPbVXAVAArL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcfUEcHZXL4HMbuVKAgQIECCQIiAApjCu2IkngJ4A1l9lRiBAgAABAiMEBMARWIWXCoACYOHS0YwAAQIECNQREADruJ7aqwAoANZfZUYgQIAAAQIjBATAEViFlwqAAmDh0tGMAAECBAjUERAA67h6Aji7q5dAZrdyJQECBAgQSBEQAFMYV+zEE0BPAOuvMiMQIECAAIERAgLgCKzCSwVAAbBw6WhGgAABAgTqCAiAdVxP7VUAFADrrzIjECBAgACBEQIC4AiswksFQAGwcOloRoAAAQIE6ggIgHVcPQGc3dVLILNbuZIAAQIECKQICIApjCt24gmgJ4D1V5kRCBAgQIDACAEBcARW4aUCoABYuHQ0I0CAAAECdQQEwDqup/YqAAqA9VeZEQgQIECAwAgBAXAEVuGlAqAAWLh0NCNAgAABAnUEBMA6rp4Azu7qJZDZrVxJgAABAgRSBATAFMYVO/EE0BPA+qvMCAQIECBAYISAADgCq/BSAVAALFw6mhEgQIAAgToCAmAd11N7FQAFwAmmuTwAAAzQSURBVPqrzAgECBAgQGCEgAA4AqvwUgFQACxcOpoRIECAAIE6AgJgHVdPAGd39RLI7FauJECAAAECKQICYArjip14AugJYP1VZgQCBAgQIDBCQAAcgVV4qQAoABYuHc0IECBAgEAdAQGwjuupvQqAAmD9VWYEAgQIECAwQkAAHIFVeKkAKAAWLh3NCBAgQIBAHQEBsI6rJ4Czu3oJZHYrVxIgQIAAgRQBATCFccVOPAH0BLD+KjMCAQIECBAYISAAjsAqvFQAFAALl45mBAgQIECgjoAAWMf11F4FQAGw/iozAgECBAgQGCEgAI7AKrxUABQAC5eOZgQIECBAoI6AAFjH1RPA2V29BDK7lSsJECBAgECKgACYwrhiJ54AegJYf5UZgQABAgQIjBAQAEdgFV4qAAqAhUtHMwIECBAgUEdAAKzjemqvAqAAWH+VGYEAAQIECIwQEABHYBVeKgAKgIVLRzMCBAgQIFBHQACs4+oJ4OyuXgKZ3cqVBAgQIEAgRUAATGFcsRNPAD0BrL/KjECAAAECBEYICIAjsAovFQAFwMKloxkBAgQIEKgjIADWcT21VwFQAKy/yoxAgAABAgRGCAiAI7AKLxUABcDCpaMZAQIECBCoIyAA1nH1BHB2Vy+BzG7lSgIECBAgkCIgAKYwrtiJJ4ArG98bEefOOw2/+WVfFuesQT2vo/YECBAgsPwC9x8/Hs/6sz/L+KD3RcR5GR0tYx9Sycqz+vmIuGLeif/lxz8+tq9bN2832hMgQIAAgaUXOHDsWLzk2mszPud1EXFlRkfL2IcAuPKs/kFEfNW8E/9TV14ZV19wwbzdaE+AAAECBJZe4Jp77onXf354/jL3zycj4mlz97KkHQiAK0/sByPiBfPO/Zv37ImnX3TRvN1oT4AAAQIEll7gE3feGT+2b1/G5/xQRHxLRkfL2IcAuPKs/nREfO+8E/9d27fH87Zsmbcb7QkQIECAwNILfPjgwfiFAwcyPufPRMTrMjpaxj4EwJVn9Y0R8RPzTvxTN2yIt11++bzdaE+AAAECBJZe4M3XXx9//IUvZHzON0XET2Z0tIx9CIArz+oLI+L9GRPvRZAMRX0QIECAwDIL7Lvvvnj55z6X9RFfFBEfyOps2foRAFee0adHxO9lTPpLt22LF116aUZX+iBAgAABAksp8PM33xwfOXQo67N9bUR8IquzZetHADzzjA4r8ZIzX7byFTvXrYt3X3WV8wDnhdSeAAECBJZS4Njx4/Gya6+NW++/P+Pz3RkRF2d0tKx9CIBnntn3RMTLz3zZma/wFPDMRq4gQIAAgT4FPnTwYLwn5+WPAXA4xeNb+5Sc7VMLgGd2ek5EfPTMl812xSt37Ijnbt4828WuIkCAAAECHQh86q674i033JD5Sb8tIv51ZofL1pcAeOYZ3RgRt2R+ncw7rrgivvzCC888sisIECBAgMCSCyS/+DFoDV8BtyMi7lhyurk+ngA4G9+vRsQ3z3bpbFd97OqrZ7vQVQQIECBAYIkFnnHNNdmf7tcj4huzO122/gTA2Wb0VRHxrtkunf2q9151Vew599zZG7iSAAECBAgsicCfHjkSb7hu+Lre9J/XRMTPpve6ZB0KgLNN6LaI+MOISD/N+W2XXRZP3Tj8ltkPAQIECBDoQ2A46mU48qXCz96IeMrJP92q0P3ydCkAzj6Xb4iIt89++exXvmL79njO5s2xbo3pmF3NlQQIECCw2gTuP348hrd9f+mW4U/rq/x8X0S8o0rPS9apxDH7hK47+RTwibM3mf3KreecE0/buDGedcklfi08O5srCRAgQGAVCBw4dix+984743fuuCP2HztW644/c/LpX7UBat14i34FwHHqL4uI945rMv7qJ61fH1+5fn1sPuec2DL8s3btiX8/xxPC8ZhaECBAgMBkAsMTvkP33x8HH3ggDt5//4l//5MjR+JTd989xT0MZ/a+b4qBlmEMAXD8LH48Ioavl/FDgAABAgQILIbA8LWtX7cYt7I67kIAHD9Pz42ID49vpgUBAgQIECBQSeB5EfGRSn0vZbcCYNm0Dq+Xf3dZU60IECBAgACBRIHhpY/h5Q8/IwQEwBFYj7rUr4LL7bQkQIAAAQIZAu+PiBdndNRbHwJg+Yxf/PAXTX82IoYzAv0QIECAAAEC0wr8ZUR8RUTcM+2wyzGaADjfPD45Ij49XxdaEyBAgAABAgUCXxIRny9op0lECIDzL4MXRsTwCNoPAQIECBAgMI3A1zz81u9/mmao5RxFAMyZ17dGxFtyutILAQIECBAgsILA2x7+/w37rp85BATAOfAe1fSrHz4f8PfzutMTAQIECBAg8CiBF0XEB6jMLyAAzm94ag9XRsRvR8TjcrvVGwECBAgQ6Fpg+PLgb4iIP+paIfHDC4CJmCe7uiAifjEihv+V4ocAAQIECBCYT2D4lo/hSxgOz9eN1qcKCID11sPbI+IN9brXMwECBAgQWHqBn4uIVy/9p2zwAQXAuujD/2IZFq7vDq7rrHcCBAgQWC6B4anf8K1bvt6t0rwKgJVgH9XtyyLiNRHxxGmGMwoBAgQIEFiVAp+JiHdGxPtW5d2vopsWAKebrHUnQ+AQBC+fblgjESBAgACBhRfYezL4DeHv2MLf7RLcoAA4/SQOXx33/Ih4xsl/zp3+FoxIgAABAgSaC9wbEb8RER8/+ave4U1fPxMJCIATQZ9mmE0Pv9L+rIh4dkQ8MyIuans7RidAgAABAlUFbn/4+3s/ekrwu6vqaDo/rYAAuFiL4+kPHyGzMyJ2nfy/j/53TwsXa77cDQECBAh8scB9EbH/5D83Pca/fwLYYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJiAATkZtIAIECBAgQIDAYggIgIsxD+6CAAECBAgQIDCZgAA4GbWBCBAgQIAAAQKLISAALsY8uAsCBAgQIECAwGQCAuBk1AYiQIAAAQIECCyGgAC4GPPgLggQIECAAAECkwkIgJNRG4gAAQIECBAgsBgCAuBizIO7IECAAAECBAhMJvD/AxLBq4DtIq7iAAAAAElFTkSuQmCC'
      },
      {
        id: 'bgColor',
        name: 'bgColor',
        label: 'Background Color',
        type: 'color',
        changeProp: true,
        value: '#3182ce'
      },
      {
        id: 'borderColor',
        name: 'borderColor',
        label: 'Border Color',
        type: 'color',
        changeProp: true,
        value: 'transparent'
      }
    ],
    styles: `
    .button-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--bg-color, transparent);
      color: var(--text-color, #ffffff);
      border: '20px solid var(--border-color, transparent)';
      border-color:transparent;
      border-radius: 6px;
      width: 128px;
      height: 113px;
      cursor: pointer;
      transition: all 0.2s;
      padding:0;
    }
    .button-icon:hover {
      filter: brightness(1.1);
    }
    .button-icon:focus {
      outline: 2px solid #3182ce;
      outline-offset: 2px;
    }
    .icon-element {
      display: inline-block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `,
    script: `
    function updateButtonIcon(model) {
      console.log('updateButtonIcon called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const buttonEl = model.getEl();
      try {
        const imgEl = buttonEl.querySelector('.icon-element');
        const selectImageTrait = model.getTrait('selectImage');
        const bgColorTrait = model.getTrait('bgColor');
        const borderColorTrait = model.getTrait('borderColor');
        if (imgEl && selectImageTrait && selectImageTrait.getValue()) {
          const src = selectImageTrait.getValue();
          if (typeof src === 'string' && src.startsWith('data:image')) {
            imgEl.src = src;
            console.log('Image updated with data URL:', src);
          } else {
            console.error('Invalid image source:', src);
          }
        }
        if (bgColorTrait) {
          buttonEl.style.setProperty('--bg-color', bgColorTrait.getValue() || 'transparent');
        }
        if (textColorTrait) {
          buttonEl.style.setProperty('--border-color', borderColorTrait.getValue() || 'transparent');
        }
        console.log('Button Icon updated:', {
          src: selectImageTrait?.getValue(),
          bgColor: bgColorTrait?.getValue(),
          borderColor: borderColorTrait?.getValue()
        });
      } catch (e) {
        console.error('Error updating button icon:', e);
      }
    }
    if (model && model.getEl()) {
      updateButtonIcon(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateButtonIcon(model);
    });
  `,
    styleConfig: {
      sectors: [
        {
          id: 'dimension',
          name: 'Icon Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%', 'vw'],
              default: '100%',
              selector: '.icon-element'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '100%',
              selector: '.icon-element'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '10',
              selector: '.icon-element'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '10',
              selector: '.icon-element'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '128',
              selector: '.icon-element'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%', 'vh'],
              default: '113',
              selector: '.icon-element'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'iframe',
    type: 'iframe',
    label: 'Iframe',
    category: 'Main',
    content: {
      tagName: 'iframe',
      attributes: {
        class: 'iframe-content',
        src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        frameborder: '0'
      },
      resizable: {
        cr: true,
        bc: true,
        minDim: 100,
        maxDim: 2000,
        updateTarget: (el, rect) => {
          el.style.height = `${rect.h}px`;
          el.style.width = `${rect.w}px`;
        }
      }
    },
    traits: [
      {
        id: 'src',
        name: 'src',
        label: 'URL',
        type: 'text',
        changeProp: true,
        value: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        placeholder: 'Enter iframe URL'
      }
    ],
    block: true,
    icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.0006 6.9997C18.2101 6.9997 20.0013 8.7909 20.0013 11.0003C20.0013 12.0154 19.6232 12.9422 19.0003 13.6475L19.0002 18.2484C19.0002 18.8192 18.3957 19.1678 17.9101 18.9173L17.8206 18.8632L16.0003 17.5909L14.1806 18.8632C13.7127 19.1901 13.0807 18.8943 13.008 18.3527L13.0011 18.2484L13.0001 13.6465C12.3777 12.9413 12 12.0149 12 11.0003C12 8.7909 13.7911 6.9997 16.0006 6.9997ZM17.4994 14.7108C17.0365 14.8979 16.5306 15.001 16.0006 15.001C15.4699 15.001 14.9633 14.8976 14.4999 14.71L14.5003 16.8089L15.5711 16.0618C15.7968 15.9041 16.0878 15.8844 16.3298 16.0027L16.4302 16.0618L17.4993 16.8089L17.4994 14.7108ZM17.25 0.00390625C18.7125 0.00390625 19.9084 1.14561 19.995 2.58638L20 2.75391L20.0014 7.9998C19.5971 7.4616 19.0867 7.0076 18.5013 6.66887L18.5 2.75391C18.5 2.1067 18.0081 1.57437 17.3778 1.51036L17.25 1.50391H2.75C2.10279 1.50391 1.57047 1.99578 1.50645 2.6261L1.5 2.75391V12.2539C1.5 12.9011 1.99187 13.4334 2.62219 13.4975L2.75 13.5039L11.6716 13.5051L11.7955 13.7076L11.9291 13.9043L12 13.9977L11.999 15.0039H2.75C1.28747 15.0039 0.0915999 13.8622 0.0050199 12.4214L0 12.2539V2.75391C0 1.29137 1.1417 0.0954961 2.58248 0.00891614L2.75 0.00390625H17.25ZM16.0006 8.4997C14.6196 8.4997 13.5 9.6193 13.5 11.0003C13.5 12.3814 14.6196 13.501 16.0006 13.501C17.3817 13.501 18.5013 12.3814 18.5013 11.0003C18.5013 9.6193 17.3817 8.4997 16.0006 8.4997ZM9.25 9.4997C9.6642 9.4997 10 9.8355 10 10.2497C10 10.6294 9.7178 10.9432 9.3518 10.9929L9.25 10.9997H4.75C4.33579 10.9997 4 10.6639 4 10.2497C4 9.87 4.28215 9.5562 4.64823 9.5065L4.75 9.4997H9.25ZM15.25 3.9997C15.6642 3.9997 16 4.33549 16 4.7497C16 5.1294 15.7178 5.44319 15.3518 5.49286L15.25 5.4997H4.75C4.33579 5.4997 4 5.16392 4 4.7497C4 4.37001 4.28215 4.05621 4.64823 4.00655L4.75 3.9997H15.25Z" fill="white"/></svg>`,
    styles: `
    .iframe-content {
      width: var(--width, 100%);
      height: var(--height, 400px);
      min-width: var(--min-width, auto);
      min-height: var(--min-height, auto);
      max-width: var(--max-width, none);
      max-height: var(--max-height, none);
      background: #FFFFFF26;
      border: var(--border-width, 2px) solid var(--border-color, #e2e8f0);
      border-radius: var(--border-radius, 4px);
      transition: all 0.2s;
      display: block;
      margin: 0 auto;
    }
  `,
    script: `
    function updateIframe(model) {
      if (!model || !model.getEl()) return;
      const iframeEl = model.getEl();
      const attrs = model.getAttributes();
      let src = attrs.src || 'https://www.youtube.com/embed/dQw4w9WgXcQ';

      if (!src || typeof src !== 'string' || src.trim() === '') {
        iframeEl.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
        return;
      }

      try {
        new URL(src);
        iframeEl.src = src;
      } catch (e) {
        console.error('Invalid URL', e);
        iframeEl.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
      }
    }

    if (model && model.getEl()) {
      updateIframe(model);
      model.on('change:attributes:src', () => {
        updateIframe(model);
      });
    }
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
              units: ['px', '%'],
              default: '100%',
              selector: '.iframe-content'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 400,
              selector: '.iframe-content'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%'],
              default: 'auto',
              selector: '.iframe-content'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              units: ['px'],
              default: 'auto',
              selector: '.iframe-content'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%'],
              default: 'none',
              selector: '.iframe-content'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: 'max-height',
              type: 'number',
              units: ['px'],
              default: 'none',
              selector: '.iframe-content'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'drag-element',
    type: 'drag-element',
    label: 'Drag Element',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: { class: 'drag-element', draggable: 'true' },
      components: [
        {
          tagName: 'img',
          attributes: {
            class: 'icon-element',
            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4=',
            alt: 'Drag Icon'
          },
          draggable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M14 6H16V8H21C21.2652 8 21.5196 8.10536 21.7071 8.29289C21.8946 8.48043 22 8.73478 22 9V16.5L16 13L16.036 21.062L18.259 18.912L20.041 22H9C8.73478 22 8.48043 21.8946 8.29289 21.7071C8.10536 21.5196 8 21.2652 8 21V16H6V14H8V9C8 8.73478 8.10536 8.48043 8.29289 8.29289C8.48043 8.10536 8.73478 8 9 8H14V6ZM22 17.338V21C22.0001 21.1042 21.9839 21.2078 21.952 21.307L19.992 17.913L22 17.338ZM4 14V16H2V14H4ZM4 10V12H2V10H4ZM4 6V8H2V6H4ZM4 2V4H2V2H4ZM8 2V4H6V2H8ZM12 2V4H10V2H12ZM16 2V4H14V2H16Z" fill="white"/>
  </svg>
  `,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Dragging Element',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4='
      }
    ],
    styles: `
    .drag-element {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 128px;
      height: 113px;
      cursor: move;
      transition: all 0.2s;
    }
    .drag-element.dragging {
      opacity: 0.5;
    }
    .drag-element.drag-ghost {
      transform: scale(1.1);
      border: 2px solid #ffffff;
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.3);
      background-color: #f0f0f0;
    }
    .icon-element {
      display: inline-block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `,
    script: `
    function updateDragElement(model) {
      console.log('updateDragElement called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const dragEl = model.getEl();
      try {
        const imgEl = dragEl.querySelector('.icon-element');
        const selectImageTrait = model.getTrait('selectImage');
        if (imgEl && selectImageTrait && selectImageTrait.getValue()) {
          const src = selectImageTrait.getValue();
          if (typeof src === 'string' && src.startsWith('data:image')) {
            imgEl.src = src;
            console.log('Image updated with data URL:', src);
          } else {
            console.error('Invalid image source:', src);
          }
        }
        console.log('Drag Element updated:', {
          src: selectImageTrait?.getValue()
        });
      } catch (e) {
        console.error('Error updating drag element:', e);
      }
    }

    function handleDragStart(event, model) {
      const dragEl = model.getEl();
      dragEl.classList.add('dragging');

      const ghostEl = dragEl.cloneNode(true);
      ghostEl.classList.add('drag-ghost');
      ghostEl.style.position = 'absolute';
      ghostEl.style.top = '-9999px';
      document.body.appendChild(ghostEl);

      event.dataTransfer.setDragImage(ghostEl, 64, 56.5);
      event.dataTransfer.setData('text/plain', model.getId());

      setTimeout(() => {
        document.body.removeChild(ghostEl);
      }, 0);
    }

    function handleDragEnd(event, model) {
      const dragEl = model.getEl();
      dragEl.classList.remove('dragging');
    }

    if (model && model.getEl()) {
      updateDragElement(model);
      const dragEl = model.getEl();
      dragEl.addEventListener('dragstart', (event) => handleDragStart(event, model));
      dragEl.addEventListener('dragend', (event) => handleDragEnd(event, model));
    } else {
      console.error('Model or element not available');
    }

    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateDragElement(model);
    });
  `,
    styleConfig: { sectors: [] }
  },

  {
    id: 'drag-area',
    type: 'drag-area',
    label: 'Drag Area',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: { class: 'drag-area', droppable: 'true' },
      components: []
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16.0275 12.8199L24 17.5539L20.5964 18.5446L23.0292 22.8346L21.0464 24L18.6136 19.7112L16.0687 22.2169L16.0275 12.8199ZM13.7378 2.33089H16.0275V6.99267H21.7516C22.0552 6.99267 22.3464 7.11545 22.5611 7.33402C22.7758 7.55258 22.8964 7.84902 22.8964 8.15811V12.8199H20.6068V9.32356H9.15856V20.978H13.7378V23.3089H8.01374C7.71011 23.3089 7.41892 23.1861 7.20423 22.9675C6.98953 22.749 6.86892 22.4525 6.86892 22.1434V16.3162H4.57928V13.9853L5.60962 11.8875L6.86892 8.15811C6.86892 7.84902 6.98953 7.55258 7.20423 7.33402C7.41892 7.11545 13.4342 2.33089 13.7378 2.33089ZM4.57928 13.9853V16.3162H0V13.9853H4.57928ZM6.86892 9.32356L4.57928 13.9853H0V9.32356H6.86892ZM2.28964 2.33089H13.7378L6.86892 9.32356H0V2.33089H2.28964ZM4.57928 0V2.33089H0V0H4.57928ZM9.15856 0V2.33089H4.57928V0H9.15856ZM13.7378 0V2.33089H9.15856V0H13.7378ZM16.0275 0V2.33089H13.7378V0H16.0275Z" fill="white"/>
  </svg>
  `,
    traits: [],
    styles: `
    .drag-area {
      width: 100%;
      height: 100%;
      min-height: 200px;
      background-color: transparent;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .drag-area.drag-over {
      border: 2px dashed #3182ce;
      background-color: rgba(49, 130, 206, 0.1);
    }
  `,
    script: `
    function handleDragOver(event) {
      event.preventDefault();
      event.stopPropagation();
      event.target.classList.add('drag-over');
    }

    function handleDragEnter(event) {
      event.preventDefault();
      event.stopPropagation();
      event.target.classList.add('drag-over');
    }

    function handleDragLeave(event) {
      event.target.classList.remove('drag-over');
    }

    function handleDrop(event, model) {
      event.preventDefault();
      event.stopPropagation();
      event.target.classList.remove('drag-over');
      
      const componentId = event.dataTransfer.getData('text/plain');
      console.log('Dropped component ID:', componentId);
      
      // Предполагается, что редактор (например, GrapesJS) обрабатывает добавление компонента
      if (model && componentId) {
        try {
          const editor = model.getEditor && model.getEditor();
          if (editor) {
            const component = editor.Components.getById(componentId);
            if (component) {
              model.append(component.clone());
              console.log('Component added to drag area:', componentId);
            } else {
              console.error('Component not found:', componentId);
            }
          } else {
            console.error('Editor not available');
          }
        } catch (e) {
          console.error('Error adding component:', e);
        }
      }
    }

    if (model && model.getEl()) {
      const dragAreaEl = model.getEl();
      dragAreaEl.addEventListener('dragover', handleDragOver);
      dragAreaEl.addEventListener('dragenter', handleDragEnter);
      dragAreaEl.addEventListener('dragleave', handleDragLeave);
      dragAreaEl.addEventListener('drop', (event) => handleDrop(event, model));
    } else {
      console.error('Model or element not available');
    }
  `,
    styleConfig: { sectors: [] }
  },

  {
    id: 'news',
    type: 'news',
    label: 'News',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'news-wrapper' },
      components: [
        {
          tagName: 'h2',
          attributes: { class: 'news-header' },
          content: 'Scrollable medium',
          droppable: false,
          draggable: false,
          selectable: true,
          hidden: true
        },
        {
          tagName: 'div',
          attributes: { class: 'news-content' },
          components: [
            ...Array(6).map((_, i) => ({
              type: 'news-item',
              attributes: { class: 'news-item', 'data-item-index': `${i}` },
              components: [
                {
                  tagName: 'img',
                  attributes: {
                    src: 'https://via.placeholder.com/150',
                    alt: `News ${i + 1}`
                  },
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'h3',
                  content: `News ${i + 1}`,
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'p',
                  content: 'Description',
                  droppable: true,
                  draggable: false
                }
              ]
            }))
          ],
          droppable: false,
          draggable: false,
          selectable: true
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M21.2727 24H2.72727C2.00396 24 1.31026 23.7252 0.7988 23.2359C0.287337 22.7467 0 22.0832 0 21.3913V0.521739C0 0.383365 0.0574673 0.250659 0.15976 0.152814C0.262052 0.0549688 0.400791 0 0.545455 0H19.0909C19.2356 0 19.3743 0.0549688 19.4766 0.152814C19.5789 0.250659 19.6364 0.383365 19.6364 0.521739V7.82609H23.4545C23.5992 7.82609 23.7379 7.88106 23.8402 7.9789C23.9425 8.07675 24 8.20945 24 8.34783V21.3913C24 22.0832 23.7127 22.7467 23.2012 23.2359C22.6897 23.7252 21.996 24 21.2727 24ZM18.5455 21.3913V1.04348H1.09091V21.3913C1.09091 21.8064 1.26331 22.2045 1.57019 22.4981C1.87707 22.7916 2.29328 22.9565 2.72727 22.9565H19.1029C18.7432 22.5071 18.5474 21.9573 18.5455 21.3913ZM22.9091 8.86957H19.6364V21.3913C19.6364 21.8064 19.8088 22.2045 20.1156 22.4981C20.4225 22.7916 20.8387 22.9565 21.2727 22.9565C21.7067 22.9565 22.1229 22.7916 22.4298 22.4981C22.7367 22.2045 22.9091 21.8064 22.9091 21.3913V8.86957ZM2.72727 20.3478C2.72727 20.2095 2.78474 20.0767 2.88703 19.9789C2.98933 19.8811 3.12806 19.8261 3.27273 19.8261H8.18182C8.32648 19.8261 8.46522 19.8811 8.56751 19.9789C8.66981 20.0767 8.72727 20.2095 8.72727 20.3478C8.72727 20.4862 8.66981 20.6189 8.56751 20.7168C8.46522 20.8146 8.32648 20.8696 8.18182 20.8696H3.27273C3.12806 20.8696 2.98933 20.8146 2.88703 20.7168C2.78474 20.6189 2.72727 20.4862 2.72727 20.3478ZM5.27236 11.8513C5.2235 11.9011 5.16467 11.941 5.09937 11.9686C5.03407 11.9962 4.96364 12.011 4.89225 12.0121C4.82086 12.0132 4.74998 12.0005 4.6838 11.9749C4.61763 11.9492 4.55751 11.9111 4.50703 11.8628C4.45654 11.8146 4.41671 11.7571 4.38991 11.6938C4.36311 11.6305 4.34988 11.5627 4.35101 11.4944C4.35213 11.4261 4.36759 11.3587 4.39646 11.2963C4.42534 11.2338 4.46704 11.1775 4.51909 11.1308L7.74 8.04991C7.75471 8.0235 7.77206 7.99851 7.79182 7.9753C7.8976 7.88071 8.03701 7.82809 8.18182 7.82809C8.32663 7.82809 8.46603 7.88071 8.57182 7.9753C8.59139 7.99864 8.60873 8.02361 8.62364 8.04991L10.9091 10.236L12.1036 9.09339C12.1183 9.06698 12.1357 9.04199 12.1555 9.01878C12.2074 8.95721 12.2745 8.9089 12.3507 8.87816C12.4269 8.84741 12.5099 8.83519 12.5923 8.84258C12.6747 8.84997 12.7538 8.87673 12.8227 8.9205C12.8917 8.96426 12.9482 8.02366 12.9873 9.09339L15.1173 11.1308C15.1693 11.1775 15.211 11.2338 15.2399 11.2963C15.2688 11.3587 15.2842 11.4261 15.2854 11.4944C15.2865 11.5627 15.2733 11.6305 15.2465 11.6938C15.2196 11.7571 15.1798 11.8146 15.1293 11.8628C15.0789 11.9111 15.0187 11.9492 14.9526 11.9749C14.8864 12.0005 14.8155 12.0132 14.7441 12.0121C14.6727 12.011 14.6023 11.9962 14.537 11.9686C14.4717 11.941 14.4129 11.9011 14.364 11.8513L12.5455 10.1118L11.6624 10.9565L11.8445 11.1308C11.8966 11.1775 11.9383 11.2338 11.9672 11.2963C11.996 11.3587 12.0115 11.4261 12.0126 11.4944C12.0138 11.5627 12.0005 11.6305 11.9737 11.6938C11.9469 11.7571 11.9071 11.8146 11.8566 11.8628C11.8061 11.9111 11.746 11.9492 11.6798 11.9749C11.6137 12.0005 11.5428 12.0132 11.4714 12.0121C11.4 12.011 11.3296 11.9962 11.2643 11.9686C11.199 11.941 11.1401 11.9011 11.0913 11.8513L8.18182 9.06835L5.27236 11.8513ZM11.4545 14.6087H16.3636C16.5083 14.6087 16.647 14.6637 16.7493 14.7615C16.8516 14.8594 16.9091 14.9921 16.9091 15.1304C16.9091 15.2688 16.8516 15.4015 16.7493 15.4994C16.647 15.5972 16.5083 15.6522 16.3636 15.6522H11.4545C11.3099 15.6522 11.1711 15.5972 11.0689 15.4994C10.9666 15.4015 10.9091 15.2688 10.9091 15.1304C10.9091 14.9921 10.9666 14.8594 11.0689 14.7615C11.1711 14.6637 11.3099 14.6087 11.4545 14.6087ZM11.4545 17.2174H16.3636C16.5083 17.2174 16.647 17.2724 16.7493 17.3702C16.8516 17.4681 16.9091 17.6008 16.9091 17.7391C16.9091 17.8775 16.8516 18.0102 16.7493 18.1081C16.647 18.2059 16.5083 18.2609 16.3636 18.2609H11.4545C11.3099 18.2609 11.1711 18.2059 11.0689 18.1081C10.9666 18.0102 10.9091 17.8775 10.9091 17.7391C10.9091 17.6008 10.9666 17.4681 11.0689 17.3702C11.1711 17.2724 11.3099 17.2174 11.4545 17.2174ZM11.4545 19.8261H16.3636C16.5083 19.8261 16.647 19.8811 16.7493 19.9789C16.8516 20.0767 16.9091 20.2095 16.9091 20.3478C16.9091 20.4862 16.8516 20.6189 16.7493 20.7168C16.647 20.8146 16.5083 20.8696 16.3636 20.8696H11.4545C11.3099 20.8696 11.1711 20.8146 11.0689 20.7168C10.9666 20.6189 10.9091 20.4862 10.9091 20.3478C10.9091 20.2095 10.9666 20.0767 11.0689 19.9789C11.1711 19.8811 11.3099 19.8261 11.4545 19.8261ZM12 7.56522C12 7.72 11.952 7.87131 11.8621 8.00001C11.7722 8.12871 11.6444 8.22902 11.4949 8.28825C11.3454 8.34749 11.1809 8.36299 11.0222 8.33279C10.8635 8.30259 10.7177 8.22806 10.6033 8.1186C10.4889 8.00916 10.4109 7.86971 10.3794 7.7179C10.3478 7.56609 10.364 7.40873 10.4259 7.26573C10.4878 7.12272 10.5927 7.0005 10.7273 6.9145C10.8618 6.82851 11.02 6.78261 11.1818 6.78261C11.3988 6.78261 11.6069 6.86506 11.7604 7.01183C11.9138 7.1586 12 7.35766 12 7.56522ZM13.6364 4.69565H6C5.85534 4.69565 5.7166 4.64068 5.61431 4.54284C5.51201 4.44499 5.45455 4.31229 5.45455 4.17391C5.45455 4.03554 5.51201 3.90283 5.61431 3.80499C5.7166 3.70714 5.85534 3.65217 6 3.65217H13.6364C13.781 3.65217 13.9198 3.70714 14.0221 3.80499C14.1244 3.90283 14.1818 4.03554 14.1818 4.17391C14.1818 4.31229 14.1244 4.44499 14.0221 4.54284C13.9198 4.64068 13.781 4.69565 13.6364 4.69565ZM3.27273 17.2174H8.18182C8.32648 17.2174 8.46522 17.2724 8.56751 17.3702C8.66981 17.4681 8.72727 17.6008 8.72727 17.7391C8.72727 17.8775 8.66981 18.0102 8.56751 18.1081C8.46522 18.2059 8.32648 18.2609 8.18182 18.2609H3.27273C3.12806 18.2609 2.98933 18.2059 2.88703 18.1081C2.78474 18.0102 2.72727 17.8775 2.72727 17.7391C2.72727 17.6008 2.78474 17.4681 2.88703 17.3702C2.98933 17.2724 3.12806 17.2174 3.27273 17.2174ZM8.72727 15.1304C8.72727 15.2688 8.66981 15.4015 8.56751 15.4994C8.46522 15.5972 8.32648 15.6522 8.18182 15.6522H3.27273C3.12806 15.6522 2.98933 15.5972 2.88703 15.4994C2.78474 15.4015 2.72727 15.2688 2.72727 15.1304C2.72727 14.9921 2.78474 14.8594 2.88703 14.7615C2.98933 14.6637 3.12806 14.6087 3.27273 14.6087H8.18182C8.32648 14.6087 8.46522 14.6637 8.56751 14.7615C8.66981 14.8594 8.72727 14.9921 8.72727 15.1304Z" fill="white"/>
  </svg>`,
    traits: [
      {
        id: 'cards',
        name: 'cards',
        label: 'News Cards',
        type: 'json',
        changeProp: true,
        value: JSON.stringify([
          ...Array(6).map((_, i) => ({
            title: `News ${i + 1}`,
            description: 'Description',
            image: 'https://via.placeholder.com/150'
          }))
        ])
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        type: 'checkbox',
        label: 'Scrollable',
        value: false,
        changeProp: true
      },
      {
        id: 'page',
        name: 'page',
        label: 'Full Page',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'header',
        name: 'header',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: 'Scrollable medium'
      },
      {
        id: 'pageType',
        name: 'pageType',
        label: 'Page Type',
        type: 'select',
        changeProp: true,
        value: 'Home',
        options: [
          {
            value: 'Home',
            label: 'Home',
            id: '',
            name: ''
          },
          {
            value: 'Blog',
            label: 'Blog',
            id: '',
            name: ''
          },
          {
            value: 'About',
            label: 'About',
            id: '',
            name: ''
          },
          {
            value: 'Contact',
            label: 'Contact',
            id: '',
            name: ''
          }
        ]
      },
      {
        id: 'addItem',
        name: 'addItem',
        label: 'Add Item',
        type: 'button',
        command: 'add-news-item'
      },
      {
        id: 'removeLastItem',
        name: 'removeLastItem',
        label: 'Remove Last Item',
        type: 'button',
        command: 'remove-last-news-item'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#3D3AB8'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#10161C80'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              default: '2',
              units: ['px']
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
              ]
            },
            {
              id: 'item-border-color',
              name: 'Item Border Color',
              property: '--item-border-color',
              type: 'color',
              default: '#FFFFFF26'
            },
            {
              id: 'item-border-width',
              name: 'Item Border Width',
              property: '--item-border-width',
              type: 'number',
              default: '1',
              units: ['px']
            },
            {
              id: 'item-border-style',
              name: 'Item Border Type',
              property: '--item-border-style',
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
              ]
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '50%',
              units: ['px', '%']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: '752px',
              units: ['px', '%']
            }
          ]
        },
        {
          id: 'Item Text',
          name: 'Item Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: '--item-font-size',
              type: 'number',
              default: '16',
              units: ['px']
            },
            {
              id: 'item-text-color',
              name: 'Text Color',
              property: '--item-text-color',
              type: 'color',
              default: '#FFFFFF'
            }
          ]
        }
      ]
    },
    styles: `
    .news-wrapper {
      width: var(--width, auto);
      min-width: var(--min-width, 50%);
      max-width: var(--max-width, 752px);
      padding: 0;
      background-color: var(--background-color, #10161C80);
      border: var(--border-width, 2px) var(--border-style, solid) var(--border-color, #3D3AB8);
      border-radius: 12px;
      text-align: left;
      display: flex;
      flex-direction: column;
      overflow-Y: var(--scrollable, hidden);
      overflow-x: visible !important;
      -webkit-overflow-scrolling: touch; /* Плавная прокрутка на мобильных */
      scrollbar-width: none; /* Для Firefox */
      -ms-overflow-style: none; /* Для IE/Edge */
    }

    .news-wrapper::-webkit-scrollbar {
          display: none;
        }

    .news-wrapper.full-page {
      width: 100%;
      min-width: 100%;
      max-width: 100%;
    }
    .news-header {
      padding: 16px;
      margin: 0;
      font-size: 24px;
      color: var(--item-text-color, #FFFFFF);
      display: none;
      text-align:center;
    }
    .news-content {
      padding: 16px;
      flex: 1;
      overflow-y: var(--scrollable, auto);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .news-item {
      background-color: #10161C80;
      border: var(--item-border-width, 1px) var(--item-border-style, solid) var(--item-border-color, #FFFFFF26);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 16px;
      min-height: 100px;
    }
    .news-item img {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: 4px;
    }
    .news-item h3 {
      margin: 0;
      font-size: var(--item-font-size, 16px);
      color: var(--item-text-color, #FFFFFF26);
    }
    .news-item p {
      margin: 8px 0 0;
      color: var(--item-text-color, #FFFFFF26);
      font-size: calc(var(--item-font-size, 16px) - 2px);
    }
    @media (max-width: 600px) {
      .news-wrapper {
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .news-item {
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
      }
      .news-item img {
        width: 100%;
        height: auto;
      }
    }
  `,
    script: `
    function updateNews(model, editor) {
      console.log('updateNews called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element:', { model, editor, el: model?.getEl() });
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const contentEl = wrapper.querySelector('.news-content');
        const headerEl = wrapper.querySelector('.news-header');
        if (!contentEl) {
          console.error('Missing news-content element');
          return;
        }
        const cardsTrait = traits.find(t => t.getName() === 'cards');
        const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
        const page = traits.find(t => t.getName() === 'page')?.getValue() || false;
        const header = traits.find(t => t.getName() === 'header')?.getValue() || 'Scrollable medium';
        const pageType = traits.find(t => t.getName() === 'pageType')?.getValue() || 'Home';

        // Устанавливаем стили и атрибуты
        wrapper.style.overflowY = scrollable;
        wrapper.setAttribute('data-page-type', pageType);
        if (page) {
          wrapper.classList.add('full-page');
        } else {
          wrapper.classList.remove('full-page');
        }

        // Обновляем заголовок
        if (headerEl) {
          headerEl.textContent = header;
          headerEl.style.display = header ? 'block' : 'none';
        }

        // Устанавливаем стили из styleConfig
        const styles = model.getStyle() || {};
        wrapper.style.setProperty('--width', page ? '100%' : (styles.width || 'auto'));
        wrapper.style.setProperty('--min-width', page ? '100%' : (styles['min-width'] || '50%'));
        wrapper.style.setProperty('--max-width', page ? '100%' : (styles['max-width'] || '752px'));
        wrapper.style.setProperty('--background-color', styles['background-color'] || '#10161C80');
        wrapper.style.setProperty('--border-color', styles['border-color'] || '#3D3AB8');
        wrapper.style.setProperty('--border-width', styles['border-width'] || '2px');
        wrapper.style.setProperty('--border-style', styles['border-style'] || 'solid');
        wrapper.style.setProperty('--item-border-color', styles['--item-border-color'] || '#FFFFFF26');
        wrapper.style.setProperty('--item-border-width', styles['--item-border-width'] || '1px');
        wrapper.style.setProperty('--item-border-style', styles['--item-border-style'] || 'solid');
        wrapper.style.setProperty('--item-font-size', styles['--item-font-size'] || '16px');
        wrapper.style.setProperty('--item-text-color', styles['--item-text-color'] || '#FFFFFF26');

        // Получаем текущее содержимое элементов
        let cardsData = [];
        try {
          cardsData = cardsTrait?.getValue() ? JSON.parse(cardsTrait.getValue()) : [
            ...Array(6).fill().map((_, i) => ({
              title: \`News \${i + 1}\`,
              description: 'Description',
              image: 'https://via.placeholder.com/150'
            }))
          ];
        } catch (e) {
          console.error('Invalid JSON in cards trait:', e);
          cardsData = [
            ...Array(6).fill().map((_, i) => ({
              title: \`News \${i + 1}\`,
              description: 'Description',
              image: 'https://via.placeholder.com/150'
            }))
          ];
        }

        // Проверяем текущее содержимое DOM
        const existingItems = Array.from(wrapper.querySelectorAll('.news-item')).map(itemEl => {
          const imgEl = itemEl.querySelector('img');
          const h3El = itemEl.querySelector('h3');
          const pEl = itemEl.querySelector('p');
          return {
            image: imgEl?.src || 'https://via.placeholder.com/150',
            title: h3El?.textContent || '',
            description: pEl?.textContent || ''
          };
        });

        // Обновляем только если данные изменились
        if (JSON.stringify(existingItems) !== JSON.stringify(cardsData)) {
          console.log('Cards data changed, updating DOM');
          contentEl.innerHTML = '';
          model.find('.news-content')[0].components().reset();

          cardsData.forEach((item, index) => {
            model.find('.news-content')[0].append({
              type: 'news-item',
              attributes: { class: 'news-item', 'data-item-index': index },
              components: [
                {
                  tagName: 'img',
                  attributes: {
                    src: item.image || 'https://via.placeholder.com/150',
                    alt: item.title || \`News \${index + 1}\`
                  },
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'h3',
                  content: item.title || \`News \${index + 1}\`,
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'p',
                  content: item.description || 'Description',
                  droppable: true,
                  draggable: false
                }
              ],
              droppable: true,
              draggable: false
            });
          });
        } else {
          console.log('No changes in cards data, skipping DOM update');
        }

        console.log('News updated:', { cardsData, scrollable, page, header, pageType });
      } catch (e) {
        console.error('Error updating news:', e);
      }
    }

    // Регистрируем обработчики событий один раз
    editor.Commands.add('add-news-item', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'news') {
          editor.Modal.open({ title: 'Ошибка', content: 'Выберите компонент News.' });
          return;
        }
        const cardsTrait = component.getTrait('cards');
        let cardsData = [];
        try {
          cardsData = JSON.parse(cardsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing cards JSON:', e);
        }
        if (cardsData.length >= 20) {
          editor.Modal.open({ title: 'Ошибка', content: 'Максимум 20 элементов.' });
          return;
        }
        cardsData.push({
          title: \`News \${cardsData.length + 1}\`,
          description: 'Description',
          image: 'https://via.placeholder.com/150'
        });
        cardsTrait.setValue(JSON.stringify(cardsData));
        console.log('Card added:', cardsData);
        updateNews(component, editor);
        editor.Modal.open({ title: 'Успех', content: 'Элемент успешно добавлен!' });
      }
    });

    editor.Commands.add('remove-last-news-item', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'news') {
          editor.Modal.open({ title: 'Ошибка', content: 'Выберите компонент News.' });
          return;
        }
        const cardsTrait = component.getTrait('cards');
        let cardsData = [];
        try {
          cardsData = JSON.parse(cardsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing cards JSON:', e);
        }
        if (cardsData.length <= 1) {
          editor.Modal.open({ title: 'Ошибка', content: 'Должен остаться хотя бы один элемент.' });
          return;
        }
        cardsData.pop();
        cardsTrait.setValue(JSON.stringify(cardsData));
        console.log('Last card removed:', cardsData);
        updateNews(component, editor);
        editor.Modal.open({ title: 'Успех', content: 'Последний элемент успешно удален!' });
      }
    });

    // Регистрируем обработчики событий один раз при инициализации
    if (model && model.getEl()) {
      console.log('Initial updateNews call');
      const cardsTrait = model.getTrait('cards');
      editor.off('component:add component:remove component:update');
      editor.on('component:add component:remove component:update', (component) => {
        if (component.closest('.news-content')) {
          const wrapper = model.getEl();
          const updatedCards = [];
          wrapper.querySelectorAll('.news-item').forEach((itemEl, i) => {
            const imgEl = itemEl.querySelector('img');
            const h3El = itemEl.querySelector('h3');
            const pEl = itemEl.querySelector('p');
            updatedCards.push({
              image: imgEl?.src || 'https://via.placeholder.com/150',
              title: h3El?.textContent || \`News \${i + 1}\`,
              description: pEl?.textContent || 'Description'
            });
          });
          cardsTrait.setValue(JSON.stringify(updatedCards));
          console.log('Cards data updated:', updatedCards);
          updateNews(model, editor);
        }
      });

      editor.off('trait:change');
      editor.on('trait:change', (trait) => {
        if (trait.getName() === 'cards') {
          let cardsData = [];
          try {
            cardsData = JSON.parse(trait.getValue() || '[]');
            if (cardsData.length > 20) {
              cardsData = cardsData.slice(0, 20);
              editor.Modal.open({ title: 'Предупреждение', content: 'Максимум 20 элементов.' });
              trait.setValue(JSON.stringify(cardsData));
            }
          } catch (e) {
            console.error('Error parsing cards JSON:', e);
          }
        }
        updateNews(model, editor);
        console.log('Trait updated:', trait.getName());
      });

      updateNews(model, editor);
    }

    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateNews(model, editor);
    });
  `
  },

  {
    id: 'form',
    type: 'form',
    label: 'Form',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'form-wrapper' },
      components: [
        {
          tagName: 'h2',
          attributes: { class: 'form-header' },
          content: 'Form Header',
          droppable: false,
          draggable: false,
          selectable: true
        },
        {
          tagName: 'div',
          attributes: { class: 'form-container' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'form-nav vertical' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'tab-item active' },
                  components: [
                    {
                      tagName: 'button',
                      attributes: {
                        class: 'tab-button',
                        'data-value': 'tab1',
                        title: 'Tab 1'
                      },
                      content: 'Tab 1',
                      droppable: false,
                      draggable: false
                    },
                    {
                      tagName: 'button',
                      attributes: { class: 'remove-tab', 'data-value': 'tab1' },
                      content:
                        '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4L4 12M4 4L12 12" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                      droppable: false,
                      draggable: false
                    }
                  ],
                  droppable: false,
                  draggable: false
                },
                {
                  tagName: 'div',
                  attributes: { class: 'tab-item' },
                  components: [
                    {
                      tagName: 'button',
                      attributes: {
                        class: 'tab-button',
                        'data-value': 'tab2',
                        title: 'Tab 2'
                      },
                      content: 'Tab 2',
                      droppable: false,
                      draggable: false
                    },
                    {
                      tagName: 'button',
                      attributes: { class: 'add-tab' },
                      content:
                        '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3V13M3 8H13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                      droppable: false,
                      draggable: false
                    },
                    {
                      tagName: 'button',
                      attributes: { class: 'remove-tab', 'data-value': 'tab2' },
                      content:
                        '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4L4 12M4 4L12 12" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                      droppable: false,
                      draggable: false
                    }
                  ],
                  droppable: false,
                  draggable: false
                }
              ],
              droppable: false,
              draggable: false,
              selectable: false
            },
            {
              tagName: 'div',
              attributes: { class: 'form-content' },
              components: [
                {
                  tagName: 'div',
                  attributes: {
                    class: 'tab-pane active',
                    'data-value': 'tab1'
                  },
                  content: '',
                  droppable: true,
                  draggable: false,
                  selectable: true
                },
                {
                  tagName: 'div',
                  attributes: { class: 'tab-pane', 'data-value': 'tab2' },
                  content: '',
                  droppable: true,
                  draggable: false,
                  selectable: true
                }
              ],
              droppable: true,
              draggable: false,
              selectable: true
            }
          ],
          droppable: false,
          draggable: false,
          selectable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4.5 8.443C4.29913 8.63027 4.06315 8.77591 3.8057 8.87151C3.54825 8.96711 3.27442 9.01078 3 9V8C3.74 8 3.948 7.583 4 7.429V4.569C3.952 4.426 3.749 4 3 4V3C3.27442 2.98922 3.54825 3.03289 3.8057 3.12849C4.06315 3.22409 4.29913 3.36973 4.5 3.557C4.70087 3.36973 4.93685 3.22409 5.1943 3.12849C5.45175 3.03289 5.72558 2.98922 6 3V4C5.26 4 5.052 4.417 5 4.571V7.431C5.048 7.574 5.251 8 6 8V9C5.72558 9.01078 5.45175 8.96711 5.1943 8.87151C4.93685 8.77591 4.70087 8.63027 4.5 8.443ZM22 1.5V16.5C21.9995 16.8977 21.8413 17.2789 21.5601 17.5601C21.2789 17.8413 20.8977 17.9995 20.5 18H1.5C1.10234 17.9995 0.721114 17.8413 0.439924 17.5601C0.158734 17.2789 0.000529159 16.8977 0 16.5V1.5C0.000529159 1.10234 0.158734 0.721114 0.439924 0.439924C0.721114 0.158734 1.10234 0.000529159 1.5 0H20.5C20.8977 0.000529159 21.2789 0.158734 21.5601 0.439924C21.8413 0.721114 21.9995 1.10234 22 1.5ZM21 1.5C21 1.36739 20.9473 1.24021 20.8536 1.14645C20.7598 1.05268 20.6326 1 20.5 1H1.5C1.36739 1 1.24021 1.05268 1.14645 1.14645C1.05268 1.24021 1 1.36739 1 1.5V16.5C1 16.6326 1.05268 16.7598 1.14645 16.8536C1.24021 16.9473 1.36739 17 1.5 17H20.5C20.6326 17 20.7598 16.9473 20.8536 16.8536C20.9473 16.7598 21 16.6326 21 16.5V1.5ZM12 9H13V8H12V9ZM8 9H9V8H8V9ZM14 9H15V8H14V9ZM10 9H11V8H10V9ZM18 9H19V8H18V9ZM16 9H17V8H16V9ZM6 15H7V14H6V15ZM8 15H9V14H8V15ZM10 15H11V14H10V15ZM4 15H5V14H4V15ZM12 15H13V14H12V15ZM18 15H19V14H18V15ZM16 15H17V14H16V15ZM14 15H15V14H14V15Z" fill="white"/>
  </svg>
  `,
    traits: [
      {
        id: 'tabs',
        name: 'tabs',
        type: 'list',
        label: 'Tabs',
        changeProp: true,
        value:
          '[{"value":"tab1","label":"Tab 1","components":[]},{"value":"tab2","label":"Tab 2","components":[]}]'
      },
      {
        id: 'headerText',
        name: 'headerText',
        type: 'text',
        label: 'Header Text',
        changeProp: true,
        value: 'Form Header'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Form Dimension',
          name: 'Form Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: '758',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '800',
              units: ['px', '%']
            }
          ]
        },
        {
          id: 'Header Text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '24',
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
    },
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .form-wrapper {
      min-width: 758px;
      min-height: 800px;
      width: var(--width, 758px);
      height: var(--height, 800px);
      padding: 16px 0px;
      background-color: var(--bg-color, #10161C80);
      border: 2px solid var(--border-color, #3D3AB8);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 0px;
      font-family: 'Montserrat', sans-serif;
    }
    .form-header {
      margin: 0 0 16px 0;
      font-size: var(--font-size, 24px);
      color: var(--color, #FFFFFF);
      font-weight: 500;
      font-family: 'Montserrat', sans-serif;
      text-align: left;
    }
    .form-container {
      display: flex;
      flex-direction: row;
      gap: 12px;
      flex: 1;
    }
    .form-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 120px;
      max-height: 600px;
      overflow-y: auto;
      scrollbar-width: none;
      background-color: transparent;
      position: relative;
      align-items: flex-start;
    }
    .form-nav::-webkit-scrollbar {
      display: none;
    }
    .tab-item {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 320px;
    }
    .tab-item.active {
      background-color: rgba(61, 58, 184, 0.6);
      border: 1px solid #3D3AB8;
      border-radius: 4px;
    }
    .tab-button {
      padding: 8px 16px;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      width: calc(100% - 32px); /* 24px (remove-tab) + 8px (gap) */
      max-width: calc(320 - 64px); /* Ограничение для ~15 символов */
      text-align: left;
      color: var(--tab-color, #FFFFFF26);
      background: transparent;
      font-size: 16px;
      font-family: 'Montserrat', sans-serif;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tab-button:last-child {
      width: calc(320 - 64px); /* 24px (add-tab) + 24px (remove-tab) + 16px (2 gaps) */
    }
    .tab-button:hover {
      color: #ffffff;
    }
    .tab-button.active {
      color: #ffffff;
    }
    .remove-tab {
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background-color: #3D3AB8;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .remove-tab svg {
      width: 16px;
      height: 16px;
    }
    .add-tab {
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background-color: #3D3AB8;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .add-tab svg {
      width: 16px;
      height: 16px;
    }
    .form-content {
      background-color: var(--bg-color, #10161C80);
      padding: 12px;
      border-radius: 4px;
      flex: 1;
      min-height: 400px;
    }
    .tab-pane {
      display: none;
      min-height: 100px;
      padding: 16px;
      border-radius: 4px;
    }
    .tab-pane.active {
      display: block;
    }
    .tab-pane > * {
      width: 100%;
    }
    @media (max-width: 768px) {
      .form-wrapper {
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .form-container {
        flex-direction: column;
      }
      .form-nav {
        flex-direction: row;
        min-width: 0;
        max-height: none;
        overflow-x: auto;
        overflow-y: visible;
        margin-bottom: 12px;
      }
      .tab-item {
        flex-direction: column;
        align-items: center;
        width: auto;
      }
      .tab-item.active {
        border: none;
        background-color: transparent;
      }
      .tab-button {
        width: auto;
        max-width: 80px;
        text-align: center;
      }
      .tab-button:last-child {
        width: auto;
        max-width: 80px;
      }
      .remove-tab, .add-tab {
        width: 20px;
        height: 20px;
      }
      .remove-tab svg, .add-tab svg {
        width: 12px;
        height: 12px;
      }
    }
  `,
    script: `
    function updateForm(model, editor) {
      console.log('updateForm called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const headerEl = wrapper.querySelector('.form-header');
        const navEl = wrapper.querySelector('.form-nav');
        const contentEl = wrapper.querySelector('.form-content');
        if (headerEl && navEl && contentEl) {
          const tabsTrait = traits.find(t => t.getName() === 'tabs');
          const headerTextTrait = traits.find(t => t.getName() === 'headerText');
          let tabs = [];
          try {
            tabs = tabsTrait?.getValue() ? JSON.parse(tabsTrait.getValue()) : [
              { value: 'tab1', label: 'Tab 1', components: [] },
              { value: 'tab2', label: 'Tab 2', components: [] }
            ];
          } catch (e) {
            console.error('Invalid JSON in tabs trait:', e);
          }

          // Обновляем текст заголовка
          headerEl.textContent = headerTextTrait?.getValue() || 'Form Header';

          // Устанавливаем стили из styleConfig
          const styles = model.getStyle() || {};
          wrapper.style.setProperty('--width', styles.width || '758px');
          wrapper.style.setProperty('--height', styles.height || '800px');
          wrapper.style.setProperty('--bg-color', '#10161C80');
          wrapper.style.setProperty('--border-color', '#3D3AB8');
          headerEl.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '24px');
          headerEl.style.setProperty('--color', styles.color || '#FFFFFF');

          // Обновляем кнопки и добавляем remove-tab и add-tab
          navEl.innerHTML = tabs.map((tab, i) => \`
            <div class="tab-item \${i === 0 ? 'active' : ''}">
              <button class="tab-button \${i === tabs.length - 1 ? 'last-child' : ''}" data-value="\${tab.value}" title="\${tab.label}">\${tab.label}</button>
              \${i === tabs.length - 1 ? \`
                <button class="add-tab">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 3V13M3 8H13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              \` : ''}
              <button class="remove-tab" data-value="\${tab.value}">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4L4 12M4 4L12 12" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
          \`).join('');

          // Обновляем содержимое вкладок
          contentEl.innerHTML = '';
          tabs.forEach((tab, i) => {
            const pane = document.createElement('div');
            pane.className = \`tab-pane\${i === 0 ? ' active' : ''}\`;
            pane.setAttribute('data-value', tab.value);
            pane.setAttribute('data-droppable', 'true');
            contentEl.appendChild(pane);
            // Восстанавливаем компоненты
            const paneModel = editor.getWrapper().find(\`.tab-pane[data-value="\${tab.value}"]\`)[0];
            if (paneModel && tab.components && tab.components.length > 0) {
              paneModel.components(tab.components);
            }
          });

          // Добавляем обработчики событий для tab-button
          const buttons = navEl.querySelectorAll('.tab-button');
          buttons.forEach(button => {
            button.removeEventListener('click', handleTabClick);
            button.addEventListener('click', handleTabClick);
            function handleTabClick() {
              const items = navEl.querySelectorAll('.tab-item');
              items.forEach(item => item.classList.remove('active'));
              const panes = contentEl.querySelectorAll('.tab-pane');
              panes.forEach(p => p.classList.remove('active'));
              button.parentElement.classList.add('active');
              const pane = contentEl.querySelector(\`.tab-pane[data-value="\${button.dataset.value}"]\`);
              if (pane) {
                pane.classList.add('active');
                console.log('Tab switched:', button.dataset.value);
              } else {
                console.error('Pane not found for value:', button.dataset.value);
              }
            }
          });

          // Обработчики для remove-tab
          const removeButtons = navEl.querySelectorAll('.remove-tab');
          removeButtons.forEach(button => {
            button.removeEventListener('click', handleRemoveTab);
            button.addEventListener('click', handleRemoveTab);
            function handleRemoveTab() {
              editor.runCommand('remove-tab', { component: model, tabValue: button.dataset.value });
            }
          });

          // Обработчик для add-tab
          const addButton = navEl.querySelector('.add-tab');
          if (addButton) {
            addButton.removeEventListener('click', handleAddTab);
            addButton.addEventListener('click', handleAddTab);
            function handleAddTab() {
              editor.runCommand('add-tab', { component: model });
            }
          }

          // Сохраняем компоненты в трейт при изменении содержимого tab-pane
          editor.on('component:add component:remove component:update', (component) => {
            if (component.closest('.tab-pane')) {
              const panes = contentEl.querySelectorAll('.tab-pane');
              const updatedTabs = Array.from(panes).map((pane, i) => ({
                value: tabs[i]?.value || \`tab\${i + 1}\`,
                label: tabs[i]?.label || \`Tab \${i + 1}\`,
                components: editor.getWrapper().find(\`.tab-pane[data-value="\${tabs[i]?.value || \`tab\${i + 1}\`}"]\`)[0]?.components().toJSON() || []
              }));
              tabsTrait.setValue(JSON.stringify(updatedTabs));
              console.log('Tabs updated with components:', updatedTabs);
            }
          });

          // Перехватываем изменение трейта tabs
          editor.on('trait:change:tabs', () => {
            let tabs = [];
            try {
              tabs = JSON.parse(tabsTrait.getValue() || '[]');
            } catch (e) {
              console.error('Error parsing tabs JSON:', e);
            }
            if (tabs.length > 10) {
              tabs = tabs.slice(0, 10);
              editor.Modal.open({ title: 'Warning', content: 'Maximum 10 tabs allowed.' });
            }
            tabs = tabs.map((tab, i) => {
              const existingValues = tabs.slice(0, i).map(t => t.value);
              if (!tab.value || existingValues.includes(tab.value) || tab.value.startsWith('option')) {
                return {
                  value: \`tab\${i + 1}-\${Date.now()}\`,
                  label: tab.label && !tab.label.startsWith('option') ? tab.label : \`Tab \${i + 1}\`,
                  components: tab.components || []
                };
              }
              return tab;
            });
            tabsTrait.setValue(JSON.stringify(tabs));
            updateForm(model, editor);
            console.log('Tabs trait updated:', tabs);
          });

          console.log('Form updated:', { tabs, headerText: headerTextTrait?.getValue() });
        } else {
          console.error('Missing form elements');
        }
      } catch (e) {
        console.error('Error updating form:', e);
      }
    }

    // Команда для добавления вкладки
    editor.Commands.add('add-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'form') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Form component.' });
          return;
        }
        const tabsTrait = component.getTrait('tabs');
        let tabs = [];
        try {
          tabs = JSON.parse(tabsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing tabs JSON:', e);
        }
        if (tabs.length >= 10) {
          editor.Modal.open({ title: 'Error', content: 'Maximum 10 tabs allowed.' });
          return;
        }
        const newTab = { value: \`tab\${tabs.length + 1}-\${Date.now()}\`, label: \`Tab \${tabs.length + 1}\`, components: [] };
        tabs.push(newTab);
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Tab added:', tabs);
        updateForm(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Tab added successfully!' });
      }
    });

    // Команда для удаления конкретной вкладки
    editor.Commands.add('remove-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        const tabValue = options.tabValue;
        if (!component || component.get('type') !== 'form' || !tabValue) {
          editor.Modal.open({ title: 'Error', content: 'Please select a Form component and specify a tab to remove.' });
          return;
        }
        const tabsTrait = component.getTrait('tabs');
        let tabs = [];
        try {
          tabs = JSON.parse(tabsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing tabs JSON:', e);
        }
        if (tabs.length <= 1) {
          editor.Modal.open({ title: 'Error', content: 'At least one tab must remain.' });
          return;
        }
        tabs = tabs.filter(tab => tab.value !== tabValue);
        // Если удалена активная вкладка, сделать первую вкладку активной
        if (!tabs.some((tab, i) => i === 0 && document.querySelector(\`.tab-item[data-value="\${tab.value}"]\`)?.classList.contains('active'))) {
          tabs[0].active = true;
        }
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Tab removed:', tabValue, tabs);
        updateForm(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Tab removed successfully!' });
      }
    });

    if (model && model.getEl()) {
      console.log('Initial updateForm call');
      updateForm(model, editor);
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateForm(model, editor);
    });
  `
  },

  {
    id: 'chat',
    type: 'chat',
    label: 'Chat',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'chat-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'chat-messages' },
          content: '<div class="chat-message">Welcome to the chat!</div>'
        },
        {
          tagName: 'div',
          attributes: { class: 'chat-input' },
          components: [
            {
              tagName: 'input',
              attributes: {
                type: 'text',
                class: 'chat-input-field',
                placeholder: 'Type a message...'
              }
            },
            {
              tagName: 'button',
              attributes: { class: 'chat-send-button' },
              content: 'Send'
            }
          ]
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.2984 13.65V6.71018C18.2984 4.97112 16.8758 3.54846 15.1367 3.54846H4.64609C2.90703 3.54846 1.48438 4.97112 1.48438 6.71018V13.65C1.48438 15.3024 2.76875 16.6664 4.38594 16.8C4.38594 16.8 3.91719 20.4422 4.50078 20.4422C5.08437 20.4422 8.91641 16.8117 8.91641 16.8117H15.1344C16.8758 16.8117 18.2984 15.3891 18.2984 13.65ZM8.35859 15.4055L7.95078 15.7899C7.94375 15.7969 7.14219 16.5563 6.23516 17.3625C6.03594 17.5383 5.85547 17.6977 5.68906 17.843C5.73359 17.3532 5.78047 16.9852 5.78047 16.9805L5.96797 15.5203L4.50078 15.3985C3.59844 15.3235 2.89062 14.5547 2.89062 13.65V6.71018C2.89062 6.24377 3.07344 5.80549 3.40859 5.47268C3.74141 5.13987 4.18203 4.95471 4.64609 4.95471H15.1367C15.6031 4.95471 16.0414 5.13752 16.3742 5.47268C16.707 5.80549 16.8922 6.24612 16.8922 6.71018V13.65C16.8922 14.1164 16.7094 14.5547 16.3742 14.8875C16.0414 15.2203 15.6008 15.4055 15.1367 15.4055H8.35859Z" fill="white"/>
<path d="M19.4605 7.91959C19.0809 7.84224 18.7082 8.08599 18.6309 8.46568C18.5535 8.84537 18.7973 9.21803 19.177 9.29537C20.091 9.48287 20.7543 10.2962 20.7543 11.229V15.3774C20.7543 16.3524 20.0254 17.1938 19.0598 17.3321L18.2934 17.4422L18.4762 18.1946C18.523 18.3844 18.5676 18.5883 18.6121 18.7876C18.1996 18.4032 17.7379 17.9626 17.3184 17.5524L17.1144 17.3508H13.184C12.6707 17.3508 12.3262 17.318 12.0777 17.1493C11.7566 16.9313 11.3184 17.0133 11.1004 17.3344C10.8824 17.6555 10.9645 18.0938 11.2855 18.3118C11.8879 18.7219 12.5816 18.7571 13.184 18.7571H16.5402C16.7746 18.9844 17.1801 19.3735 17.5949 19.7602C17.9746 20.1141 18.2887 20.3954 18.5277 20.6016C18.9965 21.0001 19.2144 21.143 19.5027 21.143C19.7301 21.143 19.941 21.0399 20.084 20.8594C20.3207 20.5571 20.323 20.1774 20.0957 19.0149C20.0629 18.8462 20.0277 18.6821 19.9949 18.5321C21.2699 18.0376 22.1605 16.7907 22.1605 15.3774V11.229C22.1629 9.63521 21.0262 8.24303 19.4605 7.91959Z" fill="white"/>
<path d="M10.1859 14.1281C9.34453 14.1281 8.52187 13.7274 7.87031 13.0008C7.29375 12.3563 6.94922 11.5571 6.94922 10.8586V10.1625L7.64531 10.1555C7.65469 10.1555 8.49375 10.1461 9.88125 10.1461C10.2703 10.1461 10.5844 10.4602 10.5844 10.8492C10.5844 11.2383 10.2703 11.5524 9.88125 11.5524C9.35859 11.5524 8.91562 11.5547 8.56406 11.5547C8.65312 11.7211 8.77031 11.8946 8.91797 12.061C9.29297 12.4805 9.75469 12.7196 10.1859 12.7196C10.6172 12.7196 11.0789 12.4781 11.4539 12.061C11.6062 11.8899 11.7258 11.7117 11.8148 11.5406C11.4937 11.475 11.25 11.1891 11.2523 10.8492C11.2547 10.4625 11.5687 10.1485 11.9555 10.1485H11.9578C12.593 10.1508 12.7195 10.1531 12.7453 10.1555L13.4227 10.1813V10.8586C13.4227 11.5571 13.0781 12.3563 12.5016 13.0008C11.8477 13.7274 11.0273 14.1281 10.1859 14.1281Z" fill="white"/>
</svg>
`,
    traits: [
      {
        id: 'placeholder',
        name: 'placeholder',
        label: 'Input Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Type a message...'
      },
      {
        id: 'bgColor',
        name: 'bgColor',
        label: 'Background Color',
        type: 'color',
        changeProp: true,
        value: '#f7fafc'
      },
      {
        id: 'borderColor',
        name: 'borderColor',
        label: 'Border Color',
        type: 'color',
        changeProp: true,
        value: '#e2e8f0'
      }
    ],
    styles: `
    .chat-wrapper {
      max-width: 400px;
      padding: 16px;
      background-color: #f7fafc;
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      text-align: left;
    }
    .chat-messages {
      background-color: var(--bg-color, #f7fafc);
      border-radius: 4px;
      padding: 12px;
      min-height: 100px;
      max-height: 200px;
      overflow-y: auto;
      margin-bottom: 12px;
    }
    .chat-message {
      background-color: #e2e8f0;
      padding: 8px;
      border-radius: 4px;
      margin-bottom: 8px;
      max-width: 80%;
    }
    .chat-input {
      display: flex;
      gap: 8px;
    }
    .chat-input-field {
      flex: 1;
      padding: 8px;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      font-size: 1em;
    }
    .chat-send-button {
      padding: 8px 16px;
      background-color: #3182ce;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .chat-send-button:hover {
      background-color: #2b6cb0;
    }
  `,
    script: `
    function updateChat(model) {
      console.log('updateChat called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const messagesEl = wrapper.querySelector('.chat-messages');
        const inputEl = wrapper.querySelector('.chat-input-field');
        const buttonEl = wrapper.querySelector('.chat-send-button');
        if (messagesEl && inputEl && buttonEl) {
          const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Type a message...';
          const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          inputEl.placeholder = placeholder;
          messagesEl.style.setProperty('--bg-color', bgColor);
          wrapper.style.setProperty('--border-color', borderColor);
          buttonEl.addEventListener('click', () => {
            if (inputEl.value.trim()) {
              const message = document.createElement('div');
              message.className = 'chat-message';
              message.textContent = inputEl.value;
              messagesEl.appendChild(message);
              inputEl.value = '';
              messagesEl.scrollTop = messagesEl.scrollHeight;
              console.log('Message added:', message.textContent);
            }
          });
          console.log('Chat updated:', { placeholder, bgColor, borderColor });
        } else {
          console.error('Missing chat elements');
        }
      } catch (e) {
        console.error('Error updating chat:', e);
      }
    }
    if (model && model.getEl()) {
      updateChat(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateChat(model);
    });
  `,
    styleConfig: { sectors: [] }
  },

  {
    id: 'list',
    type: 'list',
    label: 'List',
    category: 'Content',
    content: {
      tagName: 'div',
      attributes: { class: 'list-wrapper' },
      components: [
        {
          tagName: 'ul',
          attributes: { class: 'list-content' },
          components: [
            {
              tagName: 'li',
              content: 'Item 1',
              droppable: false,
              attributes: { 'data-value': 'item1' }
            },
            {
              tagName: 'li',
              content: 'Item 2',
              droppable: false,
              attributes: { 'data-value': 'item2' }
            },
            {
              tagName: 'li',
              content: 'Option 3',
              droppable: false,
              attributes: { 'data-value': 'option3' }
            }
          ]
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_47_4612)">
      <path d="M3.47396 7.4467C4.21034 7.4467 4.80729 6.84974 4.80729 6.11336C4.80729 5.37698 4.21034 4.78003 3.47396 4.78003C2.73758 4.78003 2.14062 5.37698 2.14062 6.11336C2.14062 6.84974 2.73758 7.4467 3.47396 7.4467Z" fill="white"/>
      <path d="M3.47396 12.7799C4.21034 12.7799 4.80729 12.183 4.80729 11.4466C4.80729 10.7102 4.21034 10.1133 3.47396 10.1133C2.73758 10.1133 2.14062 10.7102 2.14062 11.4466C2.14062 12.183 2.73758 12.7799 3.47396 12.7799Z" fill="white"/>
      <path d="M3.47396 18.1134C4.21034 18.1134 4.80729 17.5165 4.80729 16.7801C4.80729 16.0437 4.21034 15.4468 3.47396 15.4468C2.73758 15.4468 2.14062 16.0437 2.14062 16.7801C2.14062 17.5165 2.73758 18.1134 3.47396 18.1134Z" fill="white"/>
      <path d="M21.6127 5.99992C21.6127 5.82311 21.5424 5.65354 21.4174 5.52851C21.2924 5.40349 21.1228 5.33325 20.946 5.33325H6.66602V6.66659H20.946C21.1228 6.66659 21.2924 6.59635 21.4174 6.47132C21.5424 6.3463 21.6127 6.17673 21.6127 5.99992Z" fill="white"/>
      <path d="M20.946 10.6667H6.66602V12.0001H20.946C21.1228 12.0001 21.2924 11.9298 21.4174 11.8048C21.5424 11.6798 21.6127 11.5102 21.6127 11.3334C21.6127 11.1566 21.5424 10.987 21.4174 10.862C21.2924 10.737 21.1228 10.6667 20.946 10.6667Z" fill="white"/>
      <path d="M20.946 16H6.66602V17.3333H20.946C21.1228 17.3333 21.2924 17.2631 21.4174 17.1381C21.5424 17.013 21.6127 16.8435 21.6127 16.6667C21.6127 16.4899 21.5424 16.3203 21.4174 16.1953C21.2924 16.0702 21.1221 16 20.946 16Z" fill="white"/>
    </g>
    <defs>
      <clipPath id="clip0_47_4612">
        <rect width="24" height="24" fill="white"/>
      </clipPath>
    </defs>
  </svg>`,
    traits: [
      {
        id: 'items',
        name: 'items',
        label: 'Items',
        type: 'list',
        changeProp: true,
        value: JSON.stringify([
          { value: 'item1', label: 'Item 1' },
          { value: 'item2', label: 'Item 2' },
          { value: 'option3', label: 'Option 3' }
        ])
      },
      {
        id: 'type',
        name: 'type',
        label: 'List Type',
        type: 'select',
        options: [
          { value: 'ul', name: 'Unordered', id: 'Unordered' },
          { value: 'ol', name: 'Ordered', id: 'Ordered' }
        ],
        changeProp: true,
        value: 'ul'
      }
    ],
    styles: `
    .list-wrapper {
      max-width: 400px;
      padding: 16px;
      border-radius: 4px;
      text-align: left;
    }
    .list-content {
      padding-left: 20px;
      margin: 0;
      color: var(--color, #FFFFFF);
      font-size: var(--font-size, 16px);
    }
    .list-content li {
      margin-bottom: 8px;
    }
    .list-content ul {
      list-style-type: disc;
    }
    .list-content ul li::marker {
      color: var(--marker-color, #4170FF);
    }
    .list-content ol {
      list-style-type: decimal;
    }
    .list-content ol li::marker {
      color: var(--marker-color, #4170FF);
    }
  `,
    styleConfig: {
      sectors: [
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
              default: '400px',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: 'auto',
              units: ['px']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '300px',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: '100px',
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
          id: 'header-text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '16px',
              units: ['px']
            },
            {
              id: 'color',
              name: 'Text Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF'
            },
            {
              id: 'marker-color',
              name: 'Marker Color',
              property: 'marker-color',
              type: 'color',
              default: '#4170FF'
            }
          ]
        }
      ]
    },
    script: `
    function updateList(model) {
      // Проверяем, что скрипт не выполняется на сервере
      if (typeof window === 'undefined') {
        console.warn('updateList: Skipping execution on server-side');
        return;
      }

      console.log('updateList called:', model?.changed);
      if (!model || !model.getEl?.()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits?.() || [];
      try {
        const listEl = wrapper.querySelector('.list-content');
        if (!listEl) {
          console.error('No .list-content found');
          return;
        }

        // Получаем значения трейтов
        const type = traits.find(t => t.getName?.() === 'type')?.getValue?.() || 'ul';
        const itemsTrait = traits.find(t => t.getName?.() === 'items');
        let items = [];
        try {
          items = itemsTrait?.getValue?.() ? JSON.parse(itemsTrait.getValue()) : [];
        } catch (e) {
          console.error('Invalid JSON in items trait:', e);
          items = [
            { value: 'item1', label: 'Item 1' },
            { value: 'item2', label: 'Item 2' },
            { value: 'option3', label: 'Option 3' }
          ];
        }

        // Синхронизируем items с начальной структурой, если пусто
        if (items.length === 0) {
          items = [
            { value: 'item1', label: 'Item 1' },
            { value: 'item2', label: 'Item 2' },
            { value: 'option3', label: 'Option 3' }
          ];
          if (itemsTrait) {
            model.set('attributes', {
              ...model.getAttributes?.(),
              'data-items': JSON.stringify(items)
            });
            itemsTrait.setValue(JSON.stringify(items));
            console.log('Initialized items trait:', items);
          }
        }

        // Сравниваем текущие элементы с новыми
        const currentItems = Array.from(listEl.children).map(li => ({
          value: li.getAttribute('data-value') || li.textContent,
          label: li.textContent
        }));
        if (JSON.stringify(items) !== JSON.stringify(currentItems)) {
          while (listEl.firstChild) {
            listEl.removeChild(listEl.firstChild);
          }
          items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item.label;
            li.setAttribute('data-value', item.value);
            li.setAttribute('droppable', 'false');
            listEl.appendChild(li);
          });
          console.log('List items updated:', items);
        }

        // Обновляем тип списка (ul/ol)
        if (listEl.tagName.toLowerCase() !== type) {
          const newListEl = document.createElement(type);
          newListEl.className = 'list-content';
          Array.from(listEl.children).forEach(child => newListEl.appendChild(child));
          listEl.parentNode.replaceChild(newListEl, listEl);
          console.log('List type updated to:', type);
        }

        // Устанавливаем дефолтные стили, если они не заданы
        const currentStyles = model.getStyle?.() || {};
        if (Object.keys(currentStyles).length === 0) {
          const defaultStyles = {
            'color': '#FFFFFF',
            'marker-color': '#4170FF',
            'font-size': '16px',
            'width': '400px',
            'min-width': '300px',
            'max-width': 'none',
            'height': 'auto',
            'min-height': '100px',
            'max-height': 'none'
          };
          model.setStyle?.(defaultStyles);
          console.log('Default styles set:', defaultStyles);
        }

        // Обновляем стили из styleConfig
        const styles = model.getStyle?.() || {};
        wrapper.style.setProperty('--font-size', styles['font-size'] || '16px');
        wrapper.style.setProperty('--color', styles['color'] || '#FFFFFF');
        wrapper.style.setProperty('--marker-color', styles['marker-color'] || '#4170FF');
        wrapper.style.setProperty('width', styles['width'] || '400px');
        wrapper.style.setProperty('min-width', styles['min-width'] || '300px');
        wrapper.style.setProperty('max-width', styles['max-width'] || 'none');
        wrapper.style.setProperty('height', styles['height'] || 'auto');
        wrapper.style.setProperty('min-height', styles['min-height'] || '100px');
        wrapper.style.setProperty('max-height', styles['max-height'] || 'none');
        console.log('List updated:', { items, type, styles });
      } catch (e) {
        console.error('Error updating list:', e);
      }
    }

    // Инициализация
    if (typeof window !== 'undefined' && model && model.getEl?.()) {
      console.log('Initializing list');
      updateList(model);
      // Подписка на события модели
      model.on?.('change', () => {
        console.log('Model changed:', model.changed);
        updateList(model);
      });
      model.on?.('change:style', () => {
        console.log('Style changed');
        updateList(model);
      });
      model.on?.('load', () => {
        console.log('Model loaded');
        updateList(model);
      });
    } else {
      console.error('Model or element not available during initialization');
    }
  `
  },

  {
    id: 'tree',
    type: 'tree',
    label: 'Tree',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'tree-wrapper' },
      components: [
        {
          tagName: 'h2',
          attributes: { class: 'tree-header' },
          content: 'Tree Header',
          droppable: false,
          draggable: false,
          selectable: true
        },
        {
          tagName: 'div',
          attributes: { class: 'tree-container' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'tree-nav vertical' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'tab-item active' },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'tab-controls' },
                      components: [
                        {
                          tagName: 'button',
                          attributes: { class: 'toggle-tab' },
                          content:
                            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'button',
                          attributes: {
                            class: 'tab-button',
                            'data-value': 'tab1',
                            title: 'Tab 1'
                          },
                          content: 'Tab 1',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'button',
                          attributes: { class: 'menu-tab' },
                          content:
                            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="8" r="2" fill="white"/><circle cx="8" cy="8" r="2" fill="white"/><circle cx="12" cy="8" r="2" fill="white"/></svg>',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'div',
                          attributes: { class: 'dropdown-menu' },
                          components: [
                            {
                              tagName: 'button',
                              attributes: {
                                class: 'dropdown-item',
                                'data-action': 'add-sub-tab',
                                'data-value': 'tab1'
                              },
                              content: 'Add Sub-Tab',
                              droppable: false,
                              draggable: false
                            },
                            {
                              tagName: 'button',
                              attributes: {
                                class: 'dropdown-item',
                                'data-action': 'remove-tab',
                                'data-value': 'tab1'
                              },
                              content: 'Remove Tab',
                              droppable: false,
                              draggable: false
                            }
                          ],
                          droppable: false,
                          draggable: false
                        }
                      ],
                      droppable: false,
                      draggable: false
                    },
                    {
                      tagName: 'div',
                      attributes: { class: 'sub-nav' },
                      components: [],
                      droppable: false,
                      draggable: false
                    }
                  ],
                  droppable: false,
                  draggable: false
                },
                {
                  tagName: 'div',
                  attributes: { class: 'tab-item' },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'tab-controls' },
                      components: [
                        {
                          tagName: 'button',
                          attributes: { class: 'toggle-tab' },
                          content:
                            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'button',
                          attributes: {
                            class: 'tab-button last-child',
                            'data-value': 'tab2',
                            title: 'Tab 2'
                          },
                          content: 'Tab 2',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'button',
                          attributes: { class: 'menu-tab' },
                          content:
                            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="4" r="2" fill="white"/><circle cx="8" cy="8" r="2" fill="white"/><circle cx="8" cy="12" r="2" fill="white"/></svg>',
                          droppable: false,
                          draggable: false
                        },
                        {
                          tagName: 'div',
                          attributes: { class: 'dropdown-menu' },
                          components: [
                            {
                              tagName: 'button',
                              attributes: {
                                class: 'dropdown-item',
                                'data-action': 'add-tab'
                              },
                              content: 'Add Tab',
                              droppable: false,
                              draggable: false
                            },
                            {
                              tagName: 'button',
                              attributes: {
                                class: 'dropdown-item',
                                'data-action': 'add-sub-tab',
                                'data-value': 'tab2'
                              },
                              content: 'Add Sub-Tab',
                              droppable: false,
                              draggable: false
                            },
                            {
                              tagName: 'button',
                              attributes: {
                                class: 'dropdown-item',
                                'data-action': 'remove-tab',
                                'data-value': 'tab2'
                              },
                              content: 'Remove Tab',
                              droppable: false,
                              draggable: false
                            }
                          ],
                          droppable: false,
                          draggable: false
                        }
                      ],
                      droppable: false,
                      draggable: false
                    },
                    {
                      tagName: 'div',
                      attributes: { class: 'sub-nav' },
                      components: [],
                      droppable: false,
                      draggable: false
                    }
                  ],
                  droppable: false,
                  draggable: false
                }
              ],
              droppable: false,
              draggable: false,
              selectable: false
            },
            {
              tagName: 'div',
              attributes: { class: 'tree-content' },
              components: [
                {
                  tagName: 'div',
                  attributes: {
                    class: 'tab-pane active',
                    'data-value': 'tab1'
                  },
                  content: '',
                  droppable: true,
                  draggable: false,
                  selectable: true
                },
                {
                  tagName: 'div',
                  attributes: { class: 'tab-pane', 'data-value': 'tab2' },
                  content: '',
                  droppable: true,
                  draggable: false,
                  selectable: true
                }
              ],
              droppable: true,
              draggable: false,
              selectable: true
            }
          ],
          droppable: false,
          draggable: false,
          selectable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_131_18050)">
  <path d="M9.99935 21.3334H7.33268C7.15587 21.3334 6.9863 21.2631 6.86128 21.1381C6.73625 21.0131 6.66602 20.8435 6.66602 20.6667V18C6.66602 17.8232 6.73625 17.6537 6.86128 17.5286C6.9863 17.4036 7.15587 17.3334 7.33268 17.3334H9.99935C10.1762 17.3334 10.3457 17.4036 10.4708 17.5286C10.5958 17.6537 10.666 17.8232 10.666 18V20.6667C10.666 20.8435 10.5958 21.0131 10.4708 21.1381C10.3457 21.2631 10.1762 21.3334 9.99935 21.3334ZM7.99935 20H9.33268V18.6667H7.99935V20Z" fill="white"/>
  <path d="M10.0007 10.6667H7.33398C7.15717 10.6667 6.9876 10.7369 6.86258 10.8619C6.73756 10.987 6.66732 11.1565 6.66732 11.3333V12.1333H3.86732V8H4.66732C4.84413 8 5.0137 7.92976 5.13872 7.80474C5.26375 7.67971 5.33398 7.51014 5.33398 7.33333V4.66667C5.33398 4.48986 5.26375 4.32029 5.13872 4.19526C5.0137 4.07024 4.84413 4 4.66732 4H2.00065C1.82384 4 1.65427 4.07024 1.52925 4.19526C1.40422 4.32029 1.33398 4.48986 1.33398 4.66667V7.33333C1.33398 7.51014 1.40422 7.67971 1.52925 7.80474C1.65427 7.92976 1.82384 8 2.00065 8H2.80065V19.8667H7.04065C7.1821 19.8667 7.31776 19.8105 7.41777 19.7105C7.51779 19.6104 7.57398 19.4748 7.57398 19.3333C7.57398 19.1919 7.51779 19.0562 7.41777 18.9562C7.31776 18.8562 7.1821 18.8 7.04065 18.8H3.86732V13.2H6.66732V14C6.66732 14.1768 6.73756 14.3464 6.86258 14.4714C6.9876 14.5964 7.15717 14.6667 7.33398 14.6667H10.0007C10.1775 14.6667 10.347 14.5964 10.4721 14.4714C10.5971 14.3464 10.6673 14.1768 10.6673 14V11.3333C10.6673 11.1565 10.5971 10.987 10.4721 10.8619C10.347 10.7369 10.1775 10.6667 10.0007 10.6667ZM2.66732 5.33333H4.00065V6.66667H2.66732V5.33333ZM9.33398 13.3333H8.00065V12H9.33398V13.3333Z" fill="white"/>
  <path d="M22.666 6.00004C22.666 5.82323 22.5958 5.65366 22.4708 5.52864C22.3457 5.40361 22.1762 5.33337 21.9993 5.33337H6.66602V6.66671H21.9993C22.1762 6.66671 22.3457 6.59647 22.4708 6.47145C22.5958 6.34642 22.666 6.17685 22.666 6.00004Z" fill="white"/>
  <path d="M22 12H12V13.3333H22C22.1768 13.3333 22.3464 13.2631 22.4714 13.1381C22.5964 13.013 22.6667 12.8435 22.6667 12.6667C22.6667 12.4899 22.5964 12.3203 22.4714 12.1953C22.3464 12.0702 22.1768 12 22 12Z" fill="white"/>
  <path d="M22 18.6666H12V20H22C22.1768 20 22.3464 19.9297 22.4714 19.8047C22.5964 19.6797 22.6667 19.5101 22.6667 19.3333C22.6667 19.1565 22.5964 18.9869 22.4714 18.8619C22.3464 18.7369 22.1768 18.6666 22 18.6666Z" fill="white"/>
  </g>
  <defs>
  <clipPath id="clip0_131_18050">
  <rect width="24" height="24" fill="white"/>
  </clipPath>
  </defs>
  </svg>
  `,
    traits: [
      {
        id: 'tabs',
        name: 'tabs',
        type: 'list',
        label: 'Tabs',
        changeProp: true,
        value:
          '[{"value":"tab1","label":"Tab 1","components":[],"subTabs":[]},{"value":"tab2","label":"Tab 2","components":[],"subTabs":[]}]'
      },
      {
        id: 'headerText',
        name: 'headerText',
        type: 'text',
        label: 'Header Text',
        changeProp: true,
        value: 'Tree Header'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Tree Dimension',
          name: 'Tree Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: '1172',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '800',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '50%',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: '100%',
              units: ['px', '%']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            }
          ]
        },
        {
          id: 'Header Text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '24',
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
    },
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .tree-wrapper {
      min-width: 758px;
      min-height: 800px;
      width: var(--width, 758px);
      height: var(--height, 800px);
      padding: 16px;
      background-color: var(--bg-color, #10161C80);
      border: 2px solid var(--border-color, #3D3AB8);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-family: 'Montserrat', sans-serif;
    }
    .tree-header {
      margin: 0 0 16px 0;
      font-size: var(--font-size, 24px);
      color: var(--color, #FFFFFF);
      font-weight: 500;
      font-family: 'Montserrat', sans-serif;
      text-align: left;
    }
    .tree-container {
      display: flex;
      flex-direction: row;
      gap: 12px;
      flex: 1;
    }
    .tree-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 380px;
      max-height: 600px;
      overflow-y: auto;
      scrollbar-width: none;
      background-color: transparent;
      position: relative;
      align-items: flex-start;
    }
    .tree-nav::-webkit-scrollbar {
      display: none;
    }
    .tab-item {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 320px;
      position: relative;
    }
    .tab-controls {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    .tab-item.active {
      border-radius: 4px;
      padding: 4px;
    }
    .tab-item.collapsed .sub-nav {
      display: none;
    }
    .tab-item.collapsed .toggle-tab svg {
      transform: rotate(90deg);
    }
    .tab-button {
      padding: 8px 16px;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      width: calc(100% - 48px); /* 24px (toggle-tab) + 24px (menu-tab) + 8px (1 gap) */
      max-width: 220px;
      text-align: left;
      color: var(--tab-color, #FFFFFF);
      background: transparent;
      font-size: 16px;
      font-family: 'Montserrat', sans-serif;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tab-button.last-child {
      width: calc(100% - 48px); /* Same as above, no extra buttons */
    }
    .tab-button:hover {
      color: #ffffff;
    }
    .tab-button.active {
      color: #ffffff;
    }
    .toggle-tab {
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background-color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .toggle-tab svg {
      width: 16px;
      height: 16px;
      transition: transform 0.2s;
    }
    .menu-tab {
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background-color: #3D3AB8;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      position: relative;
    }
    .menu-tab svg {
      width: 16px;
      height: 16px;
    }
    .dropdown-menu {
      display: none;
      position: absolute;
      top: 28px;
      right: 0;
      background-color: #2d2d2d;
      border: 1px solid #3D3AB8;
      border-radius: 4px;
      z-index: 10;
      min-width: 120px;
      flex-direction: column;
      gap: 4px;
      padding: 4px;
    }
    .dropdown-menu.open {
      display: flex;
    }
    .dropdown-item {
      padding: 8px 12px;
      border: none;
      background: transparent;
      color: #ffffff;
      font-size: 14px;
      font-family: 'Montserrat', sans-serif;
      text-align: left;
      cursor: pointer;
      width: 100%;
      border-radius: 2px;
    }
    .dropdown-item:hover {
      background-color: #3D3AB8;
    }
    .sub-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 300px;
      margin-left: 20px;
    }
    .tree-content {
      background-color: var(--bg-color, #10161C80);
      padding: 12px;
      border-radius: 4px;
      flex: 1;
      min-height: 400px;
    }
    .tab-pane {
      display: none;
      min-height: 100px;
      padding: 16px;
      border-radius: 4px;
    }
    .tab-pane.active {
      display: block;
    }
    .tab-pane > * {
      width: 100%;
    }
    @media (max-width: 768px) {
      .tree-wrapper {
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .tree-container {
        flex-direction: column;
      }
      .tree-nav {
        flex-direction: row;
        min-width: 0;
        max-height: none;
        overflow-x: auto;
        overflow-y: visible;
        margin-bottom: 12px;
      }
      .tab-item {
        flex-direction: column;
        align-items: center;
        width: auto;
      }
      .tab-controls {
        flex-direction: row;
        align-items: center;
        gap: 8px;
      }
      .tab-item.active {
        border: none;
        background-color: transparent;
        padding: 0;
      }
      .tab-button {
        width: auto;
        max-width: 80px;
        text-align: center;
      }
      .tab-button.last-child {
        width: auto;
        max-width: 80px;
      }
      .toggle-tab, .menu-tab {
        width: 20px;
        height: 20px;
      }
      .toggle-tab svg, .menu-tab svg {
        width: 12px;
        height: 12px;
      }
      .dropdown-menu {
        top: 24px;
        right: -10px;
        min-width: 100px;
      }
      .sub-nav {
        display: flex;
        flex-direction: column;
        width: 100%;
        margin-left: 10px;
      }
    }
  `,
    script: `
    function updateTree(model, editor) {
      console.log('updateTree called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const headerEl = wrapper.querySelector('.tree-header');
        const navEl = wrapper.querySelector('.tree-nav');
        const contentEl = wrapper.querySelector('.tree-content');
        if (headerEl && navEl && contentEl) {
          const tabsTrait = traits.find(t => t.getName() === 'tabs');
          const headerTextTrait = traits.find(t => t.getName() === 'headerText');
          let tabs = [];
          try {
            tabs = tabsTrait?.getValue() ? JSON.parse(tabsTrait.getValue()) : [
              { value: 'tab1', label: 'Tab 1', components: [], subTabs: [] },
              { value: 'tab2', label: 'Tab 2', components: [], subTabs: [] }
            ];
          } catch (e) {
            console.error('Invalid JSON in tabs trait:', e);
          }

          // Обновляем текст заголовка
          headerEl.textContent = headerTextTrait?.getValue() || 'Tree Header';

          // Устанавливаем стили из styleConfig
          const styles = model.getStyle() || {};
          wrapper.style.setProperty('--width', styles.width || '758px');
          wrapper.style.setProperty('--height', styles.height || '800px');
          wrapper.style.setProperty('--bg-color', '#10161C80');
          wrapper.style.setProperty('--border-color', '#3D3AB8');
          headerEl.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '24px');
          headerEl.style.setProperty('--color', styles.color || '#FFFFFF');

          // Функция для генерации HTML вкладок
          function generateTabHTML(tabs, level = 0) {
            return tabs.map((tab, i) => \`
              <div class="tab-item \${i === 0 && level === 0 ? 'active' : ''} \${tab.subTabs?.length ? '' : 'collapsed'}">
                <div class="tab-controls">
                  <button class="toggle-tab" data-value="\${tab.value}">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 6L8 10L12 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <button class="tab-button \${i === tabs.length - 1 ? 'last-child' : ''}" data-value="\${tab.value}" title="\${tab.label}">\${tab.label}</button>
                  <button class="menu-tab">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="4" cy="8" r="2" fill="white"/>
                      <circle cx="8" cy="8" r="2" fill="white"/>
                      <circle cx="12" cy="8" r="2" fill="white"/>
                    </svg>
                  </button>
                  <div class="dropdown-menu">
                    \${i === tabs.length - 1 && level === 0 ? \`
                      <button class="dropdown-item" data-action="add-tab">Add Tab</button>
                    \` : ''}
                    <button class="dropdown-item" data-action="add-sub-tab" data-value="\${tab.value}">Add Sub-Tab</button>
                    <button class="dropdown-item" data-action="remove-tab" data-value="\${tab.value}">Remove Tab</button>
                  </div>
                </div>
                <div class="sub-nav">
                  \${tab.subTabs?.length ? generateTabHTML(tab.subTabs, level + 1) : ''}
                </div>
              </div>
            \`).join('');
          }

          // Обновляем навигацию
          navEl.innerHTML = generateTabHTML(tabs);

          // Обновляем содержимое вкладок
          contentEl.innerHTML = '';
          function generatePanes(tabs) {
            tabs.forEach((tab, i) => {
              const pane = document.createElement('div');
              pane.className = \`tab-pane\${i === 0 && !tab.subTabs?.length ? ' active' : ''}\`;
              pane.setAttribute('data-value', tab.value);
              pane.setAttribute('data-droppable', 'true');
              contentEl.appendChild(pane);
              // Восстанавливаем компоненты
              const paneModel = editor.getWrapper().find(\`.tab-pane[data-value="\${tab.value}"]\`)[0];
              if (paneModel && tab.components && tab.components.length > 0) {
                paneModel.components(tab.components);
              }
              if (tab.subTabs?.length) {
                generatePanes(tab.subTabs);
              }
            });
          }
          generatePanes(tabs);

          // Добавляем обработчики событий для tab-button
          const buttons = navEl.querySelectorAll('.tab-button');
          buttons.forEach(button => {
            button.removeEventListener('click', handleTabClick);
            button.addEventListener('click', handleTabClick);
            function handleTabClick() {
              const items = navEl.querySelectorAll('.tab-item');
              items.forEach(item => item.classList.remove('active'));
              const panes = contentEl.querySelectorAll('.tab-pane');
              panes.forEach(p => p.classList.remove('active'));
              button.closest('.tab-item').classList.add('active');
              const pane = contentEl.querySelector(\`.tab-pane[data-value="\${button.dataset.value}"]\`);
              if (pane) {
                pane.classList.add('active');
                // Разворачиваем родительские вкладки
                let parent = button.closest('.tab-item');
                while (parent && parent.classList.contains('tab-item')) {
                  parent.classList.remove('collapsed');
                  parent.querySelector('.toggle-tab svg')?.style.setProperty('transform', 'rotate(0deg)');
                  parent = parent.parentElement.closest('.tab-item');
                }
                console.log('Tab switched:', button.dataset.value);
              } else {
                console.error('Pane not found for value:', button.dataset.value);
              }
            }
          });

          // Обработчики для toggle-tab
          const toggleButtons = navEl.querySelectorAll('.toggle-tab');
          toggleButtons.forEach(button => {
            button.removeEventListener('click', handleToggleTab);
            button.addEventListener('click', handleToggleTab);
            function handleToggleTab() {
              const tabItem = button.closest('.tab-item');
              if (tabItem) {
                tabItem.classList.toggle('collapsed');
                const svg = button.querySelector('svg');
                if (svg) {
                  svg.style.transform = tabItem.classList.contains('collapsed') ? 'rotate(90deg)' : 'rotate(0deg)';
                }
              }
            }
          });

          // Обработчики для menu-tab
          const menuButtons = navEl.querySelectorAll('.menu-tab');
          menuButtons.forEach(button => {
            button.removeEventListener('click', handleMenuToggle);
            button.addEventListener('click', handleMenuToggle);
            function handleMenuToggle(e) {
              e.stopPropagation();
              const dropdown = button.nextElementSibling;
              if (dropdown && dropdown.classList.contains('dropdown-menu')) {
                const isOpen = dropdown.classList.contains('open');
                // Закрываем все другие открытые меню
                navEl.querySelectorAll('.dropdown-menu.open').forEach(menu => {
                  menu.classList.remove('open');
                });
                // Переключаем текущее меню
                if (!isOpen) {
                  dropdown.classList.add('open');
                }
              }
            }
          });

          // Обработчики для dropdown-item
          const dropdownItems = navEl.querySelectorAll('.dropdown-item');
          dropdownItems.forEach(item => {
            item.removeEventListener('click', handleDropdownAction);
            item.addEventListener('click', handleDropdownAction);
            function handleDropdownAction(e) {
              e.stopPropagation();
              const action = item.dataset.action;
              const tabValue = item.dataset.value;
              if (action === 'add-tab') {
                editor.runCommand('add-tab', { component: model });
              } else if (action === 'add-sub-tab') {
                editor.runCommand('add-sub-tab', { component: model, parentValue: tabValue });
              } else if (action === 'remove-tab') {
                editor.runCommand('remove-tab', { component: model, tabValue: tabValue });
              }
              // Закрываем меню после действия
              item.closest('.dropdown-menu').classList.remove('open');
            }
          });

          // Закрытие меню при клике вне
          document.addEventListener('click', function closeMenu(e) {
            if (!e.target.closest('.menu-tab') && !e.target.closest('.dropdown-menu')) {
              navEl.querySelectorAll('.dropdown-menu.open').forEach(menu => {
                menu.classList.remove('open');
              });
            }
          });

          // Сохраняем компоненты в трейт при изменении содержимого tab-pane
          editor.on('component:add component:remove component:update', (component) => {
            if (component.closest('.tab-pane')) {
              const panes = contentEl.querySelectorAll('.tab-pane');
              function updateTabs(tabs) {
                return tabs.map((tab, i) => ({
                  value: tab.value || \`tab\${i + 1}\`,
                  label: tab.label || \`Tab \${i + 1}\`,
                  components: editor.getWrapper().find(\`.tab-pane[data-value="\${tab.value}"]\`)[0]?.components().toJSON() || [],
                  subTabs: tab.subTabs ? updateTabs(tab.subTabs) : []
                }));
              }
              const updatedTabs = updateTabs(tabs);
              tabsTrait.setValue(JSON.stringify(updatedTabs));
              console.log('Tabs updated with components:', updatedTabs);
            }
          });

          // Перехватываем изменение трейта tabs
          editor.on('trait:change:tabs', () => {
            let tabs = [];
            try {
              tabs = JSON.parse(tabsTrait.getValue() || '[]');
            } catch (e) {
              console.error('Error parsing tabs JSON:', e);
            }
            if (tabs.length > 10) {
              tabs = tabs.slice(0, 10);
              editor.Modal.open({ title: 'Warning', content: 'Maximum 10 tabs allowed.' });
            }
            function ensureUniqueValues(tabs, level = 0) {
              return tabs.map((tab, i) => {
                const existingValues = tabs.slice(0, i).map(t => t.value);
                const newTab = {
                  value: tab.value && !existingValues.includes(tab.value) && !tab.value.startsWith('option') ? tab.value : \`tab\${level}-\${i + 1}-\${Date.now()}\`,
                  label: tab.label && !tab.label.startsWith('option') ? tab.label : \`Tab \${i + 1}\`,
                  components: tab.components || [],
                  subTabs: tab.subTabs ? ensureUniqueValues(tab.subTabs, level + 1) : []
                };
                return newTab;
              });
            }
            tabs = ensureUniqueValues(tabs);
            tabsTrait.setValue(JSON.stringify(tabs));
            updateTree(model, editor);
            console.log('Tabs trait updated:', tabs);
          });

          console.log('Tree updated:', { tabs, headerText: headerTextTrait?.getValue() });
        } else {
          console.error('Missing tree elements');
        }
      } catch (e) {
        console.error('Error updating tree:', e);
      }
    }

    // Команда для добавления вкладки
    editor.Commands.add('add-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'tree') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Tree component.' });
          return;
        }
        const tabsTrait = component.getTrait('tabs');
        let tabs = [];
        try {
          tabs = JSON.parse(tabsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing tabs JSON:', e);
        }
        if (tabs.length >= 10) {
          editor.Modal.open({ title: 'Error', content: 'Maximum 10 tabs allowed.' });
          return;
        }
        const newTab = { value: \`tab\${tabs.length + 1}-\${Date.now()}\`, label: \`Tab \${tabs.length + 1}\`, components: [], subTabs: [] };
        tabs.push(newTab);
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Tab added:', tabs);
        updateTree(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Tab added successfully!' });
      }
    });

    // Команда для добавления подуровня
    editor.Commands.add('add-sub-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        const parentValue = options.parentValue;
        if (!component || component.get('type') !== 'tree' || !parentValue) {
          editor.Modal.open({ title: 'Error', content: 'Please select a Tree component and specify a parent tab.' });
          return;
        }
        const tabsTrait = component.getTrait('tabs');
        let tabs = [];
        try {
          tabs = JSON.parse(tabsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing tabs JSON:', e);
        }
        function addSubTab(tabs, parentValue) {
          return tabs.map(tab => {
            if (tab.value === parentValue) {
              if (!tab.subTabs) tab.subTabs = [];
              if (tab.subTabs.length >= 10) {
                editor.Modal.open({ title: 'Error', content: 'Maximum 10 sub-tabs allowed.' });
                return tab;
              }
              tab.subTabs.push({ value: \`tab\${tab.subTabs.length + 1}-\${Date.now()}\`, label: \`Sub Tab \${tab.subTabs.length + 1}\`, components: [], subTabs: [] });
            } else if (tab.subTabs) {
              tab.subTabs = addSubTab(tab.subTabs, parentValue);
            }
            return tab;
          });
        }
        tabs = addSubTab(tabs, parentValue);
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Sub-tab added:', tabs);
        updateTree(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Sub-tab added successfully!' });
      }
    });

    // Команда для удаления вкладки
    editor.Commands.add('remove-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        const tabValue = options.tabValue;
        if (!component || component.get('type') !== 'tree' || !tabValue) {
          editor.Modal.open({ title: 'Error', content: 'Please select a Tree component and specify a tab to remove.' });
          return;
        }
        const tabsTrait = component.getTrait('tabs');
        let tabs = [];
        try {
          tabs = JSON.parse(tabsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing tabs JSON:', e);
        }
        if (tabs.length <= 1 && !options.parentTabs) {
          editor.Modal.open({ title: 'Error', content: 'At least one tab must remain.' });
          return;
        }
        function removeTab(tabs, tabValue) {
          return tabs.filter(tab => {
            if (tab.value === tabValue) return false;
            if (tab.subTabs) tab.subTabs = removeTab(tab.subTabs, tabValue);
            return true;
          });
        }
        tabs = removeTab(tabs, tabValue);
        // Если удалена активная вкладка, сделать первую вкладку активной
        if (!tabs.some((tab, i) => i === 0 && document.querySelector(\`.tab-item[data-value="\${tab.value}"]\`)?.classList.contains('active'))) {
          tabs[0].active = true;
        }
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Tab removed:', tabValue, tabs);
        updateTree(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Tab removed successfully!' });
      }
    });

    if (model && model.getEl()) {
      console.log('Initial updateTree call');
      updateTree(model, editor);
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateTree(model, editor);
    });
  `
  },

  {
    id: 'carousel',
    type: 'carousel',
    label: 'Carusel',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'carousel-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'carousel-slides' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'carousel-slide active' },
              content: 'Slide 1'
            },
            {
              tagName: 'div',
              attributes: { class: 'carousel-slide' },
              content: 'Slide 2'
            }
          ]
        },
        {
          tagName: 'button',
          attributes: { class: 'carousel-next' },
          content:
            '<svg width="16" height="16" viewBox="0 0 16 16" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M6 2l6 6-6 6"/></svg>'
        },
        {
          tagName: 'button',
          attributes: { class: 'carousel-prev' },
          content:
            '<svg width="16" height="16" viewBox="0 0 16 16" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L4 8l6 6"/></svg>'
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.5 19.5H7.5C7.10218 19.5 6.72064 19.342 6.43934 19.0607C6.15804 18.7794 6 18.3978 6 18V6C6 5.60218 6.15804 5.22064 6.43934 4.93934C6.72064 4.65804 7.10218 4.5 7.5 4.5H16.5C16.8978 4.5 17.2794 4.65804 17.5607 4.93934C17.842 5.22064 18 5.60218 18 6V18C18 18.3978 17.842 18.7794 17.5607 19.0607C17.2794 19.342 16.8978 19.5 16.5 19.5ZM7.5 6V18H16.5V6H7.5ZM3 18H0V16.5H3V7.5H0V6H3C3.39782 6 3.77936 6.15804 4.06066 6.43934C4.34196 6.72064 4.5 7.10218 4.5 7.5V16.5C4.5 16.8978 4.34196 17.2794 4.06066 17.5607C3.77936 17.842 3.39782 18 3 18ZM24 18H21C20.6022 18 20.2206 17.842 19.9393 17.5607C19.658 17.2794 19.5 16.8978 19.5 16.5V7.5C19.5 7.10218 19.658 6.72064 19.9393 6.43934C20.2206 6.15804 20.6022 6 21 6H24V7.5H21V16.5H24V18Z" fill="white"/>
</svg>`,
    traits: [
      {
        id: 'slideCount',
        name: 'slideCount',
        label: 'Number of Slides',
        type: 'number',
        changeProp: true,
        value: 2,
        min: 1,
        max: 25
      },
      {
        id: 'minMax',
        name: 'minMax',
        type: 'select',
        label: 'Size',
        options: [
          { id: 'min', name: 'min', value: 'min' },
          { id: 'max', name: 'max', value: 'max' }
        ],
        value: 'min',
        changeProp: true
      }
    ],
    styles: `
    .carousel-wrapper {
      width: var(--slide-width, 852px);
      padding: 16px;
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      position: relative;
      box-sizing: border-box;
      overflow: visible;
    }
    .carousel-slides {
      position: relative;
      overflow: hidden;
      width: var(--slide-width, 852px);
      height: 238px;
      margin:0 auto;
    }
    .carousel-slide {
      position: absolute;
      top: 0;
      left: 0;
      width: var(--slide-width, 852px);
      height: 238px;
      border: 2px solid #3D3AB8;
      border-radius: 4px;
      text-align: center;
      line-height: 238px;
      color: #4a5568;
      opacity: 0;
      transform: translateX(100%);
      transition: opacity 0.3s ease, transform 0.3s ease;
    }
    .carousel-slide.active {
      opacity: 1;
      transform: translateX(0);
    }
    .carousel-slide.exiting {
      opacity: 0;
      transform: translateX(-100%);
    }
    .carousel-prev {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      background-color: #10161C80;
      border: 2px solid #3D3AB8;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
      z-index: 10;
    }
    .carousel-next {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      background-color: #10161C80;
      border: 2px solid #3D3AB8;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
      z-index: 10;
    }
    .carousel-prev:hover, .carousel-next:hover {
      background-color: #10161C;
    }
  `,
    script: `
    function updateCarousel(model, editor) {
      console.log('updateCarousel called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const slidesEl = wrapper.querySelector('.carousel-slides');
        const prevButton = wrapper.querySelector('.carousel-prev');
        const nextButton = wrapper.querySelector('.carousel-next');
        console.log('Prev button found:', prevButton);
        console.log('Next button found:', nextButton);
        if (slidesEl && prevButton && nextButton) {
          const slideCountTrait = traits.find(t => t.getName() === 'slideCount');
          const minMaxTrait = traits.find(t => t.getName() === 'minMax');
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          let slideCount = slideCountTrait ? parseInt(slideCountTrait.getValue(), 10) : 2;
          const minMax = minMaxTrait ? minMaxTrait.getValue() : 'min';
          const slideWidth = minMax === 'min' ? 250 : 500;
          // Ограничиваем количество слайдов
          if (isNaN(slideCount) || slideCount < 1) {
            slideCount = 2;
            slideCountTrait.setValue(2);
          } else if (slideCount > 25) {
            slideCount = 25;
            slideCountTrait.setValue(25);
            editor.Modal.open({ title: 'Warning', content: 'Maximum 10 slides allowed.' });
          }
          // Устанавливаем ширину слайдов
          wrapper.style.setProperty('--slide-width', \`\${slideWidth}px\`);
          // Генерируем слайды
          slidesEl.innerHTML = Array.from({ length: slideCount }, (_, i) => 
            \`<div class="carousel-slide\${i === 0 ? ' active' : ''}">Slide \${i + 1}</div>\`
          ).join('');
          wrapper.style.setProperty('--border-color', borderColor);
          let currentIndex = 0;
          const slideEls = slidesEl.querySelectorAll('.carousel-slide');
          function showSlide(newIndex, direction) {
            if (slideCount <= 1) return; // Не пролистываем, если 1 слайд или меньше
            if (newIndex < 0) newIndex = slideCount - 1;
            if (newIndex >= slideCount) newIndex = 0;
            if (currentIndex === newIndex) return;
            const currentSlide = slideEls[currentIndex];
            const newSlide = slideEls[newIndex];
            if (currentSlide && newSlide) {
              currentSlide.classList.remove('active');
              currentSlide.classList.add('exiting');
              newSlide.classList.remove('exiting');
              newSlide.classList.add('active');
              if (direction === 'next') {
                newSlide.style.transform = 'translateX(100%)';
                newSlide.style.opacity = '0';
                setTimeout(() => {
                  newSlide.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                  newSlide.style.transform = 'translateX(0)';
                  newSlide.style.opacity = '1';
                  currentSlide.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                  currentSlide.style.transform = 'translateX(-100%)';
                  currentSlide.style.opacity = '0';
                }, 10);
              } else {
                newSlide.style.transform = 'translateX(-100%)';
                newSlide.style.opacity = '0';
                setTimeout(() => {
                  newSlide.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                  newSlide.style.transform = 'translateX(0)';
                  newSlide.style.opacity = '1';
                  currentSlide.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                  currentSlide.style.transform = 'translateX(100%)';
                  currentSlide.style.opacity = '0';
                }, 10);
              }
              setTimeout(() => {
                currentSlide.classList.remove('exiting');
                currentSlide.style.transition = '';
                currentSlide.style.transform = '';
                currentSlide.style.opacity = '';
              }, 300);
              currentIndex = newIndex;
              console.log('Slide shown:', newIndex);
            }
          }
          prevButton.addEventListener('click', () => {
            showSlide(currentIndex - 1, 'prev');
          });
          nextButton.addEventListener('click', () => {
            showSlide(currentIndex + 1, 'next');
          });
          // Перехватываем изменение трейта slideCount
          editor.on('trait:change:slideCount', () => {
            let slideCount = parseInt(slideCountTrait.getValue(), 10);
            if (isNaN(slideCount) || slideCount < 2) {
              slideCount = 2;
              slideCountTrait.setValue(2);
            } else if (slideCount > 25) {
              slideCount = 25;
              slideCountTrait.setValue(25);
              editor.Modal.open({ title: 'Warning', content: 'Maximum 10 slides allowed.' });
            }
            updateCarousel(model, editor);
            console.log('Slide count updated:', slideCount);
          });
          // Перехватываем изменение трейта minMax
          editor.on('trait:change:minMax', () => {
            const minMax = minMaxTrait.getValue();
            const slideWidth = minMax === 'min' ? 250 : 500;
            wrapper.style.setProperty('--slide-width', \`\${slideWidth}px\`);
            updateCarousel(model, editor);
            console.log('Slide width updated:', slideWidth);
          });
          console.log('Carousel updated:', { slideCount, slideWidth, borderColor });
        } else {
          console.error('Missing carousel elements:', { slidesEl, prevButton, nextButton });
        }
      } catch (e) {
        console.error('Error updating carousel:', e);
      }
    }
    if (model && model.getEl()) {
      updateCarousel(model, editor);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateCarousel(model, editor);
    });
  `,
    styleConfig: {
      sectors: [
        {
          id: 'Dimension',
          name: 'Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '50%',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: '752px',
              units: ['px', '%']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            }
          ]
        }
      ]
    }
  },

  {
    id: 'drawer',
    type: 'drawer',
    label: 'Drawer',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'drawer-wrapper' },
      components: [
        {
          tagName: 'h2',
          attributes: { class: 'drawer-header' },
          content: 'Drawer Header',
          droppable: false,
          draggable: false,
          selectable: true
        },
        {
          tagName: 'div',
          attributes: { class: 'drawer-container' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'drawer-nav vertical' },
              components: [
                {
                  tagName: 'button',
                  attributes: { class: 'burger-menu' },
                  content: `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_132_21324)">
                    <path d="M5 22.5H18.75C19.4375 22.5 20 21.9375 20 21.25C20 20.5625 19.4375 20 18.75 20H5C4.3125 20 3.75 20.5625 3.75 21.25C3.75 21.9375 4.3125 22.5 5 22.5ZM5 16.25H15C15.6875 16.25 16.25 15.6875 16.25 15C16.25 14.3125 15.6875 13.75 15 13.75H5C4.3125 13.75 3.75 14.3125 3.75 15C3.75 15.6875 4.3125 16.25 5 16.25ZM3.75 8.75C3.75 9.4375 4.3125 10 5 10H18.75C19.4375 10 20 9.4375 20 8.75C20 8.0625 19.4375 7.5 18.75 7.5H5C4.3125 7.5 3.75 8.0625 3.75 8.75ZM25.375 18.6L21.775 15L25.375 11.4C25.8625 10.9125 25.8625 10.125 25.375 9.6375C24.8875 9.15 24.1 9.15 23.6125 9.6375L19.125 14.125C18.6375 14.6125 18.6375 15.4 19.125 15.8875L23.6125 20.375C24.1 20.8625 24.8875 20.8625 25.375 20.375C25.85 19.8875 25.8625 19.0875 25.375 18.6Z" fill="white"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_132_21324">
                      <rect width="30" height="30" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>`,
                  droppable: false,
                  draggable: false
                }
              ],
              droppable: true,
              draggable: false,
              selectable: false
            },
            {
              tagName: 'div',
              attributes: { class: 'drawer-content' },
              components: [],
              droppable: true,
              draggable: false,
              selectable: true
            }
          ],
          droppable: false,
          draggable: false,
          selectable: false
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V20C22 20.2652 21.8946 20.5196 21.7071 20.7071C21.5196 20.8946 21.2652 21 21 21H3C2.73478 21 2.48043 20.8946 2.29289 20.7071C2.10536 20.5196 2 20.2652 2 20V4C2 3.73478 2.10536 3.48043 2.29289 3.29289C2.48043 3.10536 2.73478 3 3 3ZM9 5V19H20V5H9Z" fill="white"/>
  </svg>
  `,
    traits: [
      {
        id: 'headerText',
        name: 'headerText',
        type: 'text',
        label: 'Header Text',
        changeProp: true,
        value: 'Drawer Header'
      },
      {
        id: 'isNavOpen',
        name: 'isNavOpen',
        type: 'checkbox',
        label: 'Navigation Open',
        changeProp: true,
        value: true
      },
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Burger Icon',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjMiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyMyAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMiAxNS41SDE1Ljc1QzE2LjQzNzUgMTUuNSAxNyAxNC45Mzc1IDE3IDE0LjI1QzE3IDEzLjU2MjUgMTYuNDM3NSAxMyAxNS43NSAxM0gyQzEuMzEyNSAxMyAwLjc1IDEzLjU2MjUgMC43NSAxNC4yNUMwLjc1IDE0LjkzNzUgMS4zMTI1IDE1LjUgMiAxNS41Wk0yIDkuMjVIMTJDMTIuNjg3NSA5LjI1IDEzLjI1IDguNjg3NSAxMy4yNSA4QzEzLjI1IDcuMzEyNSAxMi42ODc1IDYuNzUgMTIgNi43NUgyQzEuMzEyNSA2Ljc1IDAuNzUgNy4zMTI1IDAuNzUgOEMwLjc1IDguNjg3NSAxLjMxMjUgOS4yNSAyIDkuMjVaTTAuNzUgMS43NUMwLjc1IDIuNDM3NSAxLjMxMjUgMyAyIDNIMTUuNzVDMTYuNDM3NSAzIDE3IDIuNDM3NSAxNyAxLjc1QzE3IDEuMDYyNSAxNi40Mzc1IDAuNSAxNS43NSAwLjVIMkMxLjMxMjUgMC41IDAuNzUgMS4wNjI1IDAuNzUgMS43NVpNMjIuMzc1IDExLjZMMTguNzc1IDhMMjIuMzc1IDQuNEMyMi44NjI1IDMuOTEyNSAyMi44NjI1IDMuMTI1IDIyLjM3NSAyLjYzNzVDMjEuODg3NSAyLjE1IDIxLjEgMi4xNSAyMC42MTI1IDIuNjM3NUwxNi4xMjUgNy4xMjVDMTUuNjM3NSA3LjYxMjUgMTUuNjM3NSA4LjQgMTYuMTI1IDguODg3NUwyMC42MTI1IDEzLjM3NUMyMS4xIDEzLjg2MjUgMjEuODg3NSAxMy44NjI1IDIyLjM3NSAxMy4zNzVDMjIuODUgMTIuODg3NSAyMi44NjI1IDEyLjA4NzUgMjIuMzc1IDExLjZaIiBmaWxsPSJ3aGl0ZSIvPiA8L3N2Zz4='
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Drawer Dimension',
          name: 'Drawer Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: '758',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '800',
              units: ['px', '%']
            }
          ]
        },
        {
          id: 'Header Text',
          name: 'Header Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '24',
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
    },
    styles: `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

    .drawer-wrapper {
      min-width: 758px;
      min-height: 800px;
      width: var(--width, 758px);
      height: var(--height, 800px);
      padding: 16px 0px;
      background-color: var(--bg-color, #10161C80);
      border: 2px solid var(--border-color, #3D3AB8);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 0px;
      font-family: 'Montserrat', sans-serif;
      position: relative;
    }
    .drawer-header {
      margin: 0 0 16px 0;
      font-size: var(--font-size, 24px);
      color: var(--color, #FFFFFF);
      font-weight: 500;
      font-family: 'Montserrat', sans-serif;
      text-align: left;
      padding-left: 16px;
    }
    .drawer-container {
      display: flex;
      flex-direction: row;
      gap: 12px;
      flex: 1;
    }
    .drawer-nav {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 220px;
      max-height: auto;
      overflow-y: auto;
      scrollbar-width: none;
      background-color: transparent;
      position: relative;
      align-items: flex-start;
      transition: transform 0.3s ease, opacity 0.3s ease, width 0.3s ease, min-width 0.3s ease;
    }
    .drawer-nav.collapsed {
      transform: translateX(-100%);
      opacity: 0;
      width: 0;
      min-width: 0;
      overflow: hidden;
      position: relative; /* Добавляем, чтобы позиционирование кнопки работало */
    }
    .drawer-nav::-webkit-scrollbar {
      display: none;
    }
    .burger-menu {
      width: 40px;
      height: 40px;
      padding: 0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      position: absolute;
      top: 16px;
      right: 16px;
      z-index: 10;
    }
    .drawer-nav.collapsed .burger-menu {
      position: absolute; /* Используем absolute вместо sticky */
      right: -48px; /* Сдвигаем кнопку за пределы скрытого контейнера */
      top: 16px;
      opacity: 1; /* Обеспечиваем видимость кнопки */
      width: 40px;
      height: 40px;
      z-index: 10; /* Убедимся, что кнопка поверх других элементов */
    }
    .burger-menu img, .burger-menu svg {
      width: 30px;
      height: 30px;
    }
    .drawer-content {
      background-color: var(--bg-color, #10161C80);
      padding: 12px;
      border-radius: 4px;
      flex: 1;
      min-height: 400px;
    }
    // @media (max-width: 768px) {
    //   .drawer-wrapper {
    //     min-width: 100%;
    //     width: 100%;
    //     max-width: none;
    //   }
    //   .drawer-container {
    //     flex-direction: column;
    //   }
    //   .drawer-nav {
    //     flex-direction: column;
    //     min-width: 0;
    //     max-height: none;
    //     overflow-x: auto;
    //     overflow-y: visible;
    //     margin-bottom: 12px;
    //     transform: translateX(-100%);
    //     opacity: 0;
    //     width: 0;
    //     min-width: 0;
    //     overflow: hidden;
    //   }
    //   .drawer-nav:not(.collapsed) {
    //     transform: translateX(0);
    //     opacity: 1;
    //     width: auto;
    //     min-width: 120px;
    //   }
    //   .burger-menu {
    //     position: absolute;
    //     top: 16px;
    //     left: 16px;
    //     float: none;
    //   }
    //   .drawer-nav:not(.collapsed) .burger-menu {
    //     left: auto;
    //     right: 16px;
    //   }
    }
  `,
    script: `
// Функция debounce для ограничения частоты вызовов
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function updateDrawer(model) {
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }
  const wrapper = model.getEl();
  const traits = model.getTraits();
  try {
    const headerEl = wrapper.querySelector('.drawer-header');
    const navEl = wrapper.querySelector('.drawer-nav');
    const contentEl = wrapper.querySelector('.drawer-content');
    const burgerEl = wrapper.querySelector('.burger-menu');
    if (headerEl && navEl && contentEl && burgerEl) {
      const headerTextTrait = traits.find(t => t.getName() === 'headerText');
      const isNavOpenTrait = traits.find(t => t.getName() === 'isNavOpen');
      const selectImageTrait = traits.find(t => t.getName() === 'selectImage');

      // Обновляем текст заголовка
      headerEl.textContent = headerTextTrait?.getValue() || 'Drawer Header';

      // Обновляем иконку burger-menu
      const selectImage = selectImageTrait?.getValue() || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjMiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyMyAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMiAxNS41SDE1Ljc1QzE2LjQzNzUgMTUuNSAxNyAxNC45Mzc1IDE3IDE0LjI1QzE3IDEzLjU2MjUgMTYuNDM3NSAxMyAxNS43NSAxM0gyQzEuMzEyNSAxMyAwLjc1IDEzLjU2MjUgMC43NSAxNC4yNUMwLjc1IDE0LjkzNzUgMS4zMTI1IDE1LjUgMiAxNS41Wk0yIDkuMjVIMTJDMTIuNjg3NSA5LjI1IDEzLjI1IDguNjg3NSAxMy4yNSA4QzEzLjI1IDcuMzEyNSAxMi42ODc1IDYuNzUgMTIgNi43NUgyQzEuMzEyNSA2Ljc1IDAuNzUgNy4zMTI1IDAuNzUgOEMwLjc1IDguNjg3NSAxLjMxMjUgOS4yNSAyIDkuMjVaTDAuNzUgMS43NUMwLjc1IDIuNDM3NSAxLjMxMjUgMyAyIDNIMTUuNzVDMTYuNDM3NSAzIDE3IDIuNDM3NSAxNyAxLjc1QzE3IDEuMDYyNSAxNi40Mzc1IDAuNSAxNS43NSAwLjVIMkMxLjMxMjUgMC41IDAuNzUgMS4wNjI1IDAuNzUgMS43NVpNMjIuMzc1IDExLjZMMTguNzc1IDhMMjIuMzc1IDQuNEMyMi44NjI1IDMuOTEyNSAyMi44NjI1IDMuMTI1IDIyLjM3NSAyLjYzNzVDMjEuODg3NSAyLjE1IDIxLjEgMi4xNSAyMC42MTI1IDIuNjM3NUwxNi4xMjUgNy4xMjVDMTUuNjM3NSA3LjYxMjUgMTUuNjM3NSA4LjQgMTYuMTI1IDguODg3NUwyMC42MTI1IDEzLjM3NUMyMS4xIDEzLjg2MjUgMjEuODg3NSAxMy44NjI1IDIyLjM3NSAxMy4zNzVDMjIuODUgMTIuODg3NSAyMi44NjI1IDEyLjA4NzUgMjIuMzc1IDExLjZaIiBmaWxsPSJ3aGl0ZSIvPiA8L3N2Zz4=';
      if (selectImage && typeof selectImage === 'string' && selectImage.startsWith('data:image')) {
        burgerEl.innerHTML = \`<img src="\${selectImage}" class="burger-icon" style="width: 30px; height: 30px;">\`;
      } else {
        console.error('Invalid burger icon source:', selectImage);
      }

      // Обновляем состояние навигации
      const isNavOpen = isNavOpenTrait?.getValue() !== false && isNavOpenTrait?.getValue() !== 'false';
      navEl.classList.toggle('collapsed', !isNavOpen);

      // Устанавливаем стили из styleConfig
      const styles = model.getStyle() || {};
      wrapper.style.setProperty('--width', styles.width || '758px');
      wrapper.style.setProperty('--height', styles.height || '800px');
      wrapper.style.setProperty('--bg-color', '#10161C80');
      wrapper.style.setProperty('--border-color', '#3D3AB8');
      headerEl.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '24px');
      headerEl.style.setProperty('--color', styles.color || '#FFFFFF');

      // Удаляем старый обработчик клика
      if (burgerEl._clickHandler) {
        burgerEl.removeEventListener('click', burgerEl._clickHandler);
      }
      burgerEl._clickHandler = () => {
        console.log('handleBurgerClick triggered');
        const newNavState = !isNavOpenTrait.getValue();
        isNavOpenTrait.setValue(newNavState, { notify: false }); // Отключаем уведомление о событии
        navEl.classList.toggle('collapsed', !newNavState);
      };
      burgerEl.addEventListener('click', burgerEl._clickHandler);
    } else {
      console.error('Missing drawer elements');
    }
  } catch (e) {
    console.error('Error updating drawer:', e);
  }
}

// Дебансированная версия updateDrawer
const debouncedUpdateDrawer = debounce(updateDrawer, 100);

// Проверяем, что model доступен
if (model && model.getEl()) {
  console.log('Initializing drawer');
  updateDrawer(model);
} else {
  console.error('Model not available in script context');
}

// Обработка изменений модели
model.on('change', () => {
  console.log('Model changed:', model.changed);
  debouncedUpdateDrawer(model);
});
model.on('change:style', () => {
  console.log('Style changed');
  debouncedUpdateDrawer(model);
});
model.on('load', () => {
  console.log('Model loaded');
  updateDrawer(model);
});
`
  },

  {
    id: 'panel',
    type: 'panel',
    label: 'Panel',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'panel-wrapper' },
      components: [
        {
          tagName: 'h2',
          attributes: { class: 'panel-header' },
          content: '',
          droppable: false,
          draggable: false,
          selectable: true,
          hidden: true
        },
        {
          tagName: 'div',
          attributes: { class: 'panel-content' },
          components: [
            ...Array(6).map((_, i) => ({
              type: 'panel-card',
              attributes: { class: 'panel-card', 'data-card-index': `${i}` },
              components: [
                {
                  tagName: 'img',
                  attributes: {
                    src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg==',
                    alt: `Product ${i + 1}`
                  },
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'h3',
                  content: `Product ${i + 1}`,
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'p',
                  content: 'Description',
                  droppable: true,
                  draggable: false
                }
              ]
            }))
          ],
          droppable: false,
          draggable: false,
          selectable: true
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_47_4502)">
<path d="M22.9809 5.04459H20.1274V2.03823H22.9299C23.4904 2.03823 24 1.57963 24 1.01914C24 0.458647 23.5414 0 22.9809 0H1.01909C0.458599 0 0 0.458599 0 1.01909C0 1.57959 0.458599 2.03818 1.01909 2.03818H3.82166V5.04459H1.01909C0.458599 5.04459 0 5.50318 0 6.06368V22.9809C0 23.5414 0.458599 24 1.01909 24H22.9299C23.4904 24 23.949 23.5414 24 23.0318V6.06368C24 5.50318 23.5414 5.04459 22.9809 5.04459ZM5.85989 2.03823H18.0892V5.04459H5.85989V2.03823ZM21.9618 22.0127H1.98726V7.03185H21.9618V22.0127Z" fill="white"/>
<path d="M17.0697 13.1975L12.6875 9.07014C12.2799 8.71344 11.7194 8.71344 11.3117 9.07014L6.9296 13.1975C6.52197 13.6052 6.52197 14.2166 6.87863 14.6243C7.2863 15.0319 7.89777 15.0319 8.30539 14.6753L10.9551 12.1275V19.2103C10.9551 19.7708 11.4137 20.2294 11.9742 20.2294C12.5347 20.2294 12.9933 19.8218 12.9933 19.2103V12.1275L15.6939 14.6752C15.8468 14.8281 16.1015 14.93 16.3563 14.93C16.6111 14.93 16.8659 14.8281 17.1207 14.6242C17.4774 14.2166 17.4774 13.5542 17.0697 13.1975Z" fill="white"/>
</g>
<defs>
<clipPath id="clip0_47_4502">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>`,
    traits: [
      {
        id: 'cards',
        name: 'cards',
        label: 'Cards (JSON)',
        type: 'json',
        changeProp: true,
        value: JSON.stringify([
          ...Array(6).map((_, i) => ({
            title: `Product ${i + 1}`,
            description: 'Description',
            image:
              'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg=='
          }))
        ])
      },
      {
        id: 'columns',
        name: 'columns',
        label: 'Columns',
        type: 'number',
        changeProp: true,
        value: 2,
        min: 1,
        max: 4
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        label: 'Scrollable',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'page',
        name: 'page',
        label: 'Page',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'header',
        name: 'header',
        label: 'Header',
        type: 'text',
        changeProp: true,
        value: ''
      },
      {
        id: 'pageType',
        name: 'pageType',
        label: 'Page Type',
        type: 'select',
        changeProp: true,
        value: 'Home',
        options: [
          {
            value: 'Home',
            label: 'Home',
            id: '',
            name: ''
          },
          {
            value: 'Blog',
            label: 'Blog',
            id: '',
            name: ''
          },
          {
            value: 'About',
            label: 'About',
            id: '',
            name: ''
          },
          {
            value: 'Contact',
            label: 'Contact',
            id: '',
            name: ''
          }
        ]
      },
      {
        id: 'addCard',
        name: 'addCard',
        label: 'Add Card',
        type: 'button',
        command: 'add-panel-card'
      },
      {
        id: 'removeLastCard',
        name: 'removeLastCard',
        label: 'Remove Last Card',
        type: 'button',
        command: 'remove-last-panel-card'
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#3D3AB8'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF26'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              default: '2',
              units: ['px']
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
              ]
            },
            {
              id: 'element-border-color',
              name: 'Element Border Color',
              property: '--element-border-color',
              type: 'color',
              default: '#FFFFFF26'
            },
            {
              id: 'element-color',
              name: 'Element Color',
              property: '--element-color',
              type: 'color',
              default: '#FFFFFF26'
            },
            {
              id: 'element-border-width',
              name: 'Element Border Width',
              property: '--element-border-width',
              type: 'number',
              default: '1',
              units: ['px']
            },
            {
              id: 'element-border-style',
              name: 'Element Border Type',
              property: '--element-border-style',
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
              ]
            }
          ]
        },
        {
          id: 'Dimension',
          name: 'Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '50%',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: '752px',
              units: ['px', '%']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%']
            }
          ]
        },
        {
          id: 'Element Text',
          name: 'Element Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: '--element-font-size',
              type: 'number',
              default: '16',
              units: ['px']
            },
            {
              id: 'element-text-color',
              name: 'Color',
              property: '--element-text-color',
              type: 'color',
              default: '#FFFFFF26'
            }
          ]
        }
      ]
    },
    styles: `
    .panel-wrapper {
      width: var(--width, auto);
      min-width: var(--min-width, 50%);
      max-width: var(--max-width, 752px);
      height: var(--height, auto);
      min-height: var(--min-height, auto);
      max-height: var(--max-height, auto);
      padding: 0;
      background-color: var(--bg-color, #10161C80);
      border: var(--border-width, 2px) var(--border-style, solid) var(--border-color, #3D3AB8);
      border-radius: 12px;
      text-align: left;
      display: flex;
      flex-direction: column;
    }
    .panel-wrapper.full-page {
      width: 100%;
      min-width: 100%;
      max-width: 100%;
    }
    .panel-header {
      padding: 16px;
      margin: 0;
      font-size: 24px;
      color: var(--element-text-color, #FFFFFF26);
      display: none;
    }
    .panel-content {
      padding: 16px;
      flex: 1;
      overflow-x: auto;
      overflow-y: var(--scrollable, auto);
      display: grid;
      grid-template-columns: repeat(var(--columns, 2), minmax(150px, 1fr));
      gap: 16px;
    }
    .panel-card {
      background-color: #10161C80;
      border: var(--element-border-width, 1px) var(--element-border-style, solid) var(--element-border-color, #FFFFFF26);
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      min-height: 200px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .panel-card img {
      max-width: 100%;
      height: auto;
      border-radius: 4px;
      margin-bottom: 12px;
    }
    .panel-card h3 {
      margin: 12px 0 8px;
      font-size: var(--element-font-size, 16px);
      color: var(--element-text-color, #FFFFFF26);
    }
    .panel-card p {
      color: var(--element-text-color, #FFFFFF26);
      font-size: calc(var(--element-font-size, 16px) - 2px);
    }
    @media (max-width: 600px) {
      .panel-wrapper {
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .panel-content {
        grid-template-columns: repeat(var(--columns, 1), minmax(100px, 1fr));
      }
      .panel-card h3 {
        font-size: calc(var(--element-font-size, 16px) - 2px);
      }
      .panel-card p {
        font-size: calc(var(--element-font-size, 16px) - 4px);
      }
    }
  `,
    script: `
    function updatePanel(model, editor) {
      console.log('updatePanel called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element:', { model, editor, el: model?.getEl() });
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const contentEl = wrapper.querySelector('.panel-content');
        const headerEl = wrapper.querySelector('.panel-header');
        if (!contentEl) {
          console.error('Missing panel-content element');
          return;
        }
        const cardsTrait = traits.find(t => t.getName() === 'cards');
        const columns = traits.find(t => t.getName() === 'columns')?.getValue() || 2;
        const scrollable = traits.find(t => t.getName() === 'scrollable')?.getValue() || false;
        const page = traits.find(t => t.getName() === 'page')?.getValue() || false;
        const header = traits.find(t => t.getName() === 'header')?.getValue() || '';
        const pageType = traits.find(t => t.getName() === 'pageType')?.getValue() || 'Home';

        // Устанавливаем столбцы и атрибуты
        wrapper.style.setProperty('--columns', columns);
        wrapper.style.setProperty('--scrollable', scrollable ? 'auto' : 'hidden');
        wrapper.setAttribute('data-page-type', pageType);
        if (page) {
          wrapper.classList.add('full-page');
        } else {
          wrapper.classList.remove('full-page');
        }

        // Обновляем заголовок
        if (headerEl) {
          headerEl.textContent = header;
          headerEl.style.display = header ? 'block' : 'none';
        }

        // Устанавливаем стили из styleConfig
        const styles = model.getStyle() || {};
        wrapper.style.setProperty('--width', page ? '100%' : (styles.width || 'auto'));
        wrapper.style.setProperty('--min-width', page ? '100%' : (styles['min-width'] || '50%'));
        wrapper.style.setProperty('--max-width', page ? '100%' : (styles['max-width'] || '752px'));
        wrapper.style.setProperty('--height', styles.height || 'auto');
        wrapper.style.setProperty('--min-height', styles['min-height'] || 'auto');
        wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
        wrapper.style.setProperty('--bg-color', '#10161C80');
        wrapper.style.setProperty('--border-color', styles['border-color'] || '#3D3AB8');
        wrapper.style.setProperty('--border-width', styles['border-width'] || '2px');
        wrapper.style.setProperty('--border-style', styles['border-style'] || 'solid');
        wrapper.style.setProperty('--element-border-color', styles['--element-border-color'] || '#FFFFFF26');
        wrapper.style.setProperty('--element-color', styles['--element-color'] || '#FFFFFF26');
        wrapper.style.setProperty('--element-border-width', styles['--element-border-width'] || '1px');
        wrapper.style.setProperty('--element-border-style', styles['--element-border-style'] || 'solid');
        wrapper.style.setProperty('--element-font-size', styles['--element-font-size'] || '16px');
        wrapper.style.setProperty('--element-text-color', styles['--element-text-color'] || '#FFFFFF26');

        // Получаем текущее содержимое карточек
        let cardsData = [];
        try {
          cardsData = cardsTrait?.getValue() ? JSON.parse(cardsTrait.getValue()) : [
            ...Array(6).fill().map((_, i) => ({
              title: \`Product \${i + 1}\`,
              description: 'Description',
              image:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg=='
            }))
          ];
        } catch (e) {
          console.error('Invalid JSON in cards trait:', e);
          cardsData = [
            ...Array(6).fill().map((_, i) => ({
              title: \`Product \${i + 1}\`,
              description: 'Description',
              image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg=='
            }))
          ];
        }

        // Проверяем текущее содержимое DOM
        const existingCards = Array.from(wrapper.querySelectorAll('.panel-card')).map(cardEl => {
          const imgEl = cardEl.querySelector('img');
          const h3El = cardEl.querySelector('h3');
          const pEl = cardEl.querySelector('p');
          return {
            image: imgEl?.src || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg==',
            title: h3El?.textContent || '',
            description: pEl?.textContent || ''
          };
        });

        // Обновляем только если данные изменились
        if (JSON.stringify(existingCards) !== JSON.stringify(cardsData)) {
          console.log('Cards data changed, updating DOM');
          contentEl.innerHTML = '';
          model.find('.panel-content')[0].components().reset();

          cardsData.forEach((card, index) => {
            model.find('.panel-content')[0].append({
              type: 'panel-card',
              attributes: { class: 'panel-card', 'data-card-index': index },
              components: [
                {
                  tagName: 'img',
                  attributes: {
                    src: card.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg==',
                    alt: card.title || \`Product \${index + 1}\`
                  },
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'h3',
                  content: card.title || \`Product \${index + 1}\`,
                  droppable: true,
                  draggable: false
                },
                {
                  tagName: 'p',
                  content: card.description || 'Description',
                  droppable: true,
                  draggable: false
                }
              ],
              droppable: true,
              draggable: false
            });
          });
        } else {
          console.log('No changes in cards data, skipping DOM update');
        }

        console.log('Panel updated:', { cardsData, columns, scrollable, page, header, pageType });
      } catch (e) {
        console.error('Error updating panel:', e);
      }
    }

    // Регистрируем обработчики событий один раз
    editor.Commands.add('add-panel-card', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'panel') {
          editor.Modal.open({ title: 'Ошибка', content: 'Выберите компонент Panel.' });
          return;
        }
        const cardsTrait = component.getTrait('cards');
        let cardsData = [];
        try {
          cardsData = JSON.parse(cardsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing cards JSON:', e);
        }
        if (cardsData.length >= 20) {
          editor.Modal.open({ title: 'Ошибка', content: 'Максимум 20 карточек.' });
          return;
        }
        cardsData.push({
          title: \`Product \${cardsData.length + 1}\`,
          description: 'Description',
          image:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg=='
        });
        cardsTrait.setValue(JSON.stringify(cardsData));
        console.log('Card added:', cardsData);
        updatePanel(component, editor);
        editor.Modal.open({ title: 'Успех', content: 'Карточка успешно добавлена!' });
      }
    });

    editor.Commands.add('remove-last-panel-card', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'panel') {
          editor.Modal.open({ title: 'Ошибка', content: 'Выберите компонент Panel.' });
          return;
        }
        const cardsTrait = component.getTrait('cards');
        let cardsData = [];
        try {
          cardsData = JSON.parse(cardsTrait.getValue() || '[]');
        } catch (e) {
          console.error('Error parsing cards JSON:', e);
        }
        if (cardsData.length <= 1) {
          editor.Modal.open({ title: 'Ошибка', content: 'Должна остаться хотя бы одна карточка.' });
          return;
        }
        cardsData.pop();
        cardsTrait.setValue(JSON.stringify(cardsData));
        console.log('Last card removed:', cardsData);
        updatePanel(component, editor);
        editor.Modal.open({ title: 'Успех', content: 'Последняя карточка успешно удалена!' });
      }
    });

    // Регистрируем обработчики событий один раз при инициализации
    if (model && model.getEl()) {
      console.log('Initial updatePanel call');
      const cardsTrait = model.getTrait('cards');
      editor.off('component:add component:remove component:update');
      editor.on('component:add component:remove component:update', (component) => {
        if (component.closest('.panel-content')) {
          const wrapper = model.getEl();
          const updatedCards = [];
          wrapper.querySelectorAll('.panel-card').forEach((cardEl, i) => {
            const imgEl = cardEl.querySelector('img');
            const h3El = cardEl.querySelector('h3');
            const pEl = cardEl.querySelector('p');
            updatedCards.push({
              image: imgEl?.src || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MCA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4gPHJlY3QgeT0iMC4yNSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiM0MTcwRkYiLz4gPHBhdGggZD0iTTExLjkxMSAxNy42MzI3QzEyLjI4MDMgMTYuNDkwNSAxMi44ODg2IDE1LjQ0MjEgMTMuNjkxMyAxNC41NTM2QzEzLjgyNzEgMTQuNDAzNCAxNC4wNCAxNC4zNDk4IDE0LjIzMDcgMTQuNDE4TDE2LjE0OSAxNS4xMDM5QzE2LjY2OSAxNS4yODk4IDE3LjI0MTMgMTUuMDE4OCAxNy40MjcyIDE0LjQ5ODhDMTcuNDQ1NCAxNC40NDc2IDE3LjQ1OTUgMTQuMzk1MSAxNy40NjkyIDE0LjM0MTdMMTcuODM0NyAxMi4zMzU3QzE3Ljg3MSAxMi4xMzYzIDE4LjAyNDIgMTEuOTc4NSAxOC4yMjI1IDExLjkzNjNDMTguODAyNyAxMS44MTI4IDE5LjM5NzYgMTEuNzUgMjAuMDAwMyAxMS43NUMyMC42MDI2IDExLjc1IDIxLjE5NzEgMTEuODEyNyAyMS43NzcgMTEuOTM2MUMyMS45NzUyIDExLjk3ODIgMjIuMTI4NCAxMi4xMzU5IDIyLjE2NDggMTIuMzM1M0wyMi41MzEzIDE0LjM0MTdDMjIuNjMwMyAxNC44ODUgMjMuMTUxMSAxNS4yNDUxIDIzLjY5NDQgMTUuMTQ2QzIzLjc0NzkgMTUuMTM2MyAyMy44MDA0IDE1LjEyMjIgMjMuODUxNSAxNS4xMDRMMjUuNzY5OCAxNC40MThDMjUuOTYwNSAxNC4zNDk4IDI2LjE3MzUgMTQuNDAzNCAyNi4zMDkyIDE0LjU1MzZDMjcuMTExOSAxNS40NDIxIDI3LjcyMDIgMTYuNDkwNSAyOC4wODk1IDE3LjYzMjdDMjguMTUxOCAxNy44MjUzIDI4LjA5MTggMTguMDM2NiAyNy45Mzc0IDE4LjE2NzZMMjYuMzgyNiAxOS40ODc3QzI1Ljk2MTYgMTkuODQ1MiAyNS45MTAxIDIwLjQ3NjMgMjYuMjY3NSAyMC44OTczQzI2LjMwMjcgMjAuOTM4NyAyNi4zNDEyIDIwLjk3NzEgMjYuMzgyNSAyMS4wMTIzTDI3LjkzNzQgMjIuMzMyNEMyOC4wOTE4IDIyLjQ2MzQgMjguMTUxOCAyMi42NzQ3IDI4LjA4OTUgMjIuODY3M0MyNy43MjAyIDI0LjAwOTUgMjcuMTExOSAyNS4wNTc5IDI2LjMwOTIgMjUuOTQ2NEMyNi4xNzM1IDI2LjA5NjYgMjUuOTYwNSAyNi4xNTAyIDI1Ljc2OTggMjYuMDgyTDIzLjg1MTYgMjUuMzk2MUMyMy4zMzE1IDI1LjIxMDIgMjIuNzU5MiAyNS40ODEyIDIyLjU3MzQgMjYuMDAxMkMyMi41NTUxIDI2LjA1MjQgMjIuNTQxIDI2LjEwNDkgMjIuNTMxMiAyNi4xNTg1TDIyLjE2NDggMjguMTY0N0MyMi4xMjg0IDI4LjM2NDEgMjEuOTc1MiAyOC41MjE4IDIxLjc3NyAyOC41NjM5QzIxLjE5NzEgMjguNjg3MyAyMC42MDI2IDI4Ljc1IDIwLjAwMDMgMjguNzVDMTkuMzk3NiAyOC43NSAxOC44MDI3IDI4LjY4NzIgMTguMjIyNSAyOC41NjM3QzE4LjAyNDIgMjguNTIxNSAxNy44NzEgMjguMzYzNyAxNy44MzQ3IDI4LjE2NDNMMTcuNDY5MyAyNi4xNTg0QzE3LjM3MDIgMjUuNjE1IDE2Ljg0OTQgMjUuMjU0OSAxNi4zMDYxIDI1LjM1NEMxNi4yNTI2IDI1LjM2MzcgMTYuMjAwMSAyNS4zNzc4IDE2LjE0OTEgMjUuMzk2MUwxNC4yMzA3IDI2LjA4MkMxNC4wNCAyNi4xNTAyIDEzLjgyNzEgMjYuMDk2NiAxMy42OTEzIDI1Ljk0NjRDMTIuODg4NiAyNS4wNTc5IDEyLjI4MDMgMjQuMDA5NSAxMS45MTEgMjIuODY3M0MxMS44NDg3IDIyLjY3NDcgMTEuOTA4OCAyMi40NjM0IDEyLjA2MzEgMjIuMzMyNEwxMy42MTggMjEuMDEyM0MxNC4wMzkgMjAuNjU0OCAxNC4wOTA1IDIwLjAyMzcgMTMuNzMzIDE5LjYwMjdDMTMuNjk3OCAxOS41NjE0IDEzLjY1OTQgMTkuNTIyOSAxMy42MTggMTkuNDg3OEwxMi4wNjMxIDE4LjE2NzZDMTEuOTA4OCAxOC4wMzY2IDExLjg0ODcgMTcuODI1MyAxMS45MTEgMTcuNjMyN1pNMTIuOTcxNSAxNy42MjcxTDE0LjI2NTIgMTguNzI1NUMxNC4zNDggMTguNzk1OCAxNC40MjUgMTguODcyNyAxNC40OTUzIDE4Ljk1NTVDMTUuMjEwMiAxOS43OTc1IDE1LjEwNzIgMjEuMDU5NiAxNC4yNjUyIDIxLjc3NDZMMTIuOTcxNSAyMi44NzI5QzEzLjI2MzYgMjMuNjU1MSAxMy42ODUgMjQuMzgyMiAxNC4yMTY1IDI1LjAyNTFMMTUuODEyNSAyNC40NTQ0QzE1LjkxNDcgMjQuNDE3OSAxNi4wMTk4IDI0LjM4OTcgMTYuMTI2NyAyNC4zNzAyQzE3LjIxMzMgMjQuMTcyIDE4LjI1NDkgMjQuODkyMyAxOC40NTMxIDI1Ljk3OUwxOC43NTcgMjcuNjQ3NUMxOS4xNjQ5IDI3LjcxNTUgMTkuNTgwMyAyNy43NSAyMC4wMDAzIDI3Ljc1QzIwLjQyIDI3Ljc1IDIwLjgzNTEgMjcuNzE1NiAyMS4yNDI3IDI3LjY0NzZMMjEuNTQ3NSAyNS45Nzg5QzIxLjU2NyAyNS44NzIxIDIxLjU5NTEgMjUuNzY3IDIxLjYzMTcgMjUuNjY0N0MyMi4wMDM0IDI0LjYyNDYgMjMuMTQ3OSAyNC4wODI3IDI0LjE4ODIgMjQuNDU0NEwyNS43ODQgMjUuMDI1MUMyNi4zMTU1IDI0LjM4MjIgMjYuNzM2OSAyMy42NTUxIDI3LjAyOSAyMi44NzI5TDI1LjczNTMgMjEuNzc0NUMyNS42NTI1IDIxLjcwNDIgMjUuNTc1NiAyMS42MjczIDI1LjUwNTMgMjEuNTQ0NUMyNC43OTAzIDIwLjcwMjUgMjQuODkzMyAxOS40NDA0IDI1LjczNTMgMTguNzI1NEwyNy4wMjkgMTcuNjI3MUMyNi43MzY5IDE2Ljg0NDkgMjYuMzE1NSAxNi4xMTc4IDI1Ljc4NCAxNS40NzQ5TDI0LjE4ODEgMTYuMDQ1NkMyNC4wODU4IDE2LjA4MjEgMjMuOTgwNyAxNi4xMTAzIDIzLjg3MzkgMTYuMTI5OEMyMi43ODcyIDE2LjMyOCAyMS43NDU3IDE1LjYwNzcgMjEuNTQ3NSAxNC41MjEyTDIxLjI0MjcgMTIuODUyM0MyMC44MzUxIDEyLjc4NDQgMjAuNDIgMTIuNzUgMjAuMDAwMyAxMi43NUMxOS41ODAzIDEyLjc1IDE5LjE2NDkgMTIuNzg0NSAxOC43NTcgMTIuODUyNUwxOC40NTMgMTQuNTIxQzE4LjQzMzUgMTQuNjI3OSAxOC40MDU0IDE0LjczMyAxOC4zNjg4IDE0LjgzNTNDMTcuOTk3MSAxNS44NzU0IDE2Ljg1MjYgMTYuNDE3MyAxNS44MTI0IDE2LjA0NTZMMTQuMjE2NSAxNS40NzQ5QzEzLjY4NSAxNi4xMTc4IDEzLjI2MzYgMTYuODQ0OSAxMi45NzE1IDE3LjYyNzFaTTE3LjUwMDMgMjAuMjVDMTcuNTAwMyAxOC44NjkzIDE4LjYxOTYgMTcuNzUgMjAuMDAwMyAxNy43NUMyMS4zODEgMTcuNzUgMjIuNTAwMyAxOC44NjkzIDIyLjUwMDMgMjAuMjVDMjIuNTAwMyAyMS42MzA3IDIxLjM4MSAyMi43NSAyMC4wMDAzIDIyLjc1QzE4LjYxOTYgMjIuNzUgMTcuNTAwMyAyMS42MzA3IDE3LjUwMDMgMjAuMjVaTTE4LjUwMDMgMjAuMjVDMTguNTAwMyAyMS4wNzg0IDE5LjE3MTggMjEuNzUgMjAuMDAwMyAyMS43NUMyMC44Mjg3IDIxLjc1IDIxLjUwMDMgMjEuMDc4NCAyMS41MDAzIDIwLjI1QzIxLjUwMDMgMTkuNDIxNiAyMC44Mjg3IDE4Ljc1IDIwLjAwMDMgMTguNzVDMTkuMTcxOCAxOC43NSAxOC41MDAzIDE5LjQyMTYgMTguNTAwMyAyMC4yNVoiIGZpbGw9IndoaXRlIi8+IDwvc3ZnPg==',
              title: h3El?.textContent || \`Product \${i + 1}\`,
              description: pEl?.textContent || 'Description'
            });
          });
          cardsTrait.setValue(JSON.stringify(updatedCards));
          console.log('Cards data updated:', updatedCards);
          updatePanel(model, editor);
        }
      });

      editor.off('trait:change');
      editor.on('trait:change', (trait) => {
        if (trait.getName() === 'cards') {
          let cardsData = [];
          try {
            cardsData = JSON.parse(trait.getValue() || '[]');
            if (cardsData.length > 20) {
              cardsData = cardsData.slice(0, 20);
              editor.Modal.open({ title: 'Предупреждение', content: 'Максимум 20 карточек.' });
              trait.setValue(JSON.stringify(cardsData));
            }
          } catch (e) {
            console.error('Error parsing cards JSON:', e);
          }
        }
        updatePanel(model, editor);
        console.log('Trait updated:', trait.getName());
      });

      updatePanel(model, editor);
    }

    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updatePanel(model, editor);
    });
  `
  },
  // Badge
  {
    id: 'button-link',
    type: 'button-link',
    label: 'Badge',
    category: 'Content',
    content: {
      tagName: 'a',
      attributes: { class: 'button-link', href: '#' },
      components: [
        {
          tagName: 'img',
          attributes: {
            class: 'button-link-icon',
            src: ''
          },
          draggable: false
        },
        {
          tagName: 'span',
          attributes: { class: 'button-link-text' },
          content: 'Add class'
        },
        {
          tagName: 'span',
          attributes: { class: 'notification-count' },
          content: '0'
        }
      ]
    },
    block: true,
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.5 10.5L8.0089 12.0089C8.3526 12.3526 8.5245 12.5245 8.7198 12.5822C8.8914 12.6328 9.0749 12.6245 9.2412 12.5585C9.4305 12.4834 9.5861 12.2967 9.8973 11.9232L14 7M14.3287 2.75855C15.0676 2.77963 15.8001 3.07212 16.364 3.636C16.9278 4.19989 17.2203 4.9324 17.2414 5.67121C17.2623 6.40232 17.2727 6.76787 17.2942 6.85296C17.3401 7.0351 17.2867 6.90625 17.383 7.06752C17.428 7.14286 17.6792 7.40876 18.1814 7.94045C18.6889 8.4778 19 9.2026 19 10C19 10.7974 18.6889 11.5222 18.1814 12.0595C17.6792 12.5912 17.428 12.8571 17.383 12.9325C17.2867 13.0937 17.3401 12.9649 17.2942 13.147C17.2727 13.2321 17.2623 13.5977 17.2414 14.3288C17.2203 15.0676 16.9278 15.8001 16.364 16.364C15.8001 16.9279 15.0676 17.2204 14.3287 17.2414C13.5976 17.2623 13.2321 17.2727 13.147 17.2942C12.9649 17.3401 13.0937 17.2868 12.9325 17.3831C12.8571 17.4281 12.5912 17.6792 12.0595 18.1814C11.5222 18.6889 10.7974 19 10 19C9.2026 19 8.4778 18.6889 7.94047 18.1814C7.40874 17.6792 7.14287 17.4281 7.06753 17.3831C6.90626 17.2868 7.0351 17.3401 6.85296 17.2942C6.76788 17.2727 6.40225 17.2623 5.67121 17.2414C4.93238 17.2204 4.19986 16.9279 3.63597 16.364C3.07207 15.8001 2.77959 15.0676 2.75852 14.3287C2.73766 13.5976 2.72724 13.2321 2.70578 13.147C2.65985 12.9649 2.71322 13.0937 2.61691 12.9324C2.57192 12.8571 2.32082 12.5912 1.81862 12.0595C1.31113 11.5222 1 10.7974 1 10C1 9.2026 1.31113 8.4778 1.81862 7.94048C2.32082 7.40876 2.57192 7.14289 2.61691 7.06755C2.71322 6.90628 2.65985 7.03512 2.70578 6.85299C2.72724 6.7679 2.73766 6.40235 2.75852 5.67126C2.77959 4.93243 3.07207 4.1999 3.63597 3.636C4.19986 3.07211 4.93238 2.77963 5.67121 2.75855C6.40232 2.73769 6.76788 2.72727 6.85296 2.70581C7.0351 2.65988 6.90626 2.71325 7.06753 2.61694C7.14287 2.57195 7.40876 2.32082 7.94047 1.81863C8.4778 1.31113 9.2026 1 10 1C10.7974 1 11.5222 1.31114 12.0595 1.81864C12.5913 2.32084 12.8571 2.57194 12.9325 2.61693C13.0937 2.71324 12.9649 2.65988 13.147 2.70581C13.2321 2.72726 13.5976 2.73769 14.3287 2.75855Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Select Icon',
        type: 'select-icon',
        changeProp: true,
        value: ''
      },
      {
        id: 'badge-value',
        name: 'badge-value',
        label: 'Badge Value',
        type: 'number',
        changeProp: true,
        min: 0,
        value: 14
      },
      {
        id: 'text',
        name: 'text',
        label: 'Text',
        type: 'text',
        changeProp: true,
        value: 'Add class'
      },
      {
        id: 'axis',
        name: 'axis',
        label: 'Axis',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'right', name: 'Right', value: 'right' },
          { id: 'left', name: 'Left', value: 'left' },
          { id: 'top', name: 'Top', value: 'top' },
          { id: 'bottom', name: 'Bottom', value: 'bottom' }
        ],
        value: 'right'
      }
    ],
    styles: `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');

.button-link {
  display: inline-flex;
  align-items: center;
  background-color: var(--background-color, #3182ce);
  border-color: var(--border-color, transparent);
  border-style: var(--border-style, none);
  border-width: var(--border-width, 0);
  border-radius: 6px;
  font-size: var(--text-font-size, 16px);
  color: var(--text-color, #ffffff);
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s;
  gap: 8px;
  width: var(--width, auto);
  height: var(--height, auto);
  min-width: var(--min-width, 100px);
  min-height: var(--min-height, 32px);
  max-width: var(--max-width, 200px);
  max-height: var(--max-height, none);
  position: relative; /* Для совместимости с дочерними элементами */
  padding: 0 12px; /* Добавляем отступы для контента */
  font-family: Montserrat;

}
.button-link:hover {
  filter: brightness(1.1);
}

.button-link-text {
  font-size: var(--text-font-size, 16px);
  color: var(--text-color, #ffffff);
}

.button-link-icon {
  width: 16px !important;
  height: 16px !important;
  max-width: 16px !important;
  max-height: 16px !important;
  object-fit: contain;
  display: inline-block;
}

.notification-count {
  display: inline-flex; /* Flex для центрирования */
  align-items: center; /* Вертикальное центрирование */
  justify-content: center; /* Горизонтальное центрирование */
  width: var(--badge-width, auto); /* Синхронизировано с styleConfig */
  min-width:24px;
  height: var(--badge-height, 24px); /* Синхронизировано с styleConfig */
  margin-left: auto; /* Сдвигаем к правому краю */
  margin-right: 6px; /* Отступ 6px от правого края */
  background-color: var(--badge-color, #3D3AB8);
  color: var(--badge-text-color, #ffffff);
  font-size: var(--badge-font-size, 12px);
  border-radius: 50%;
  text-align: center;
}
.notification-count.visible {
  visibility: visible;
}
.button-link.axis-left {
  flex-direction: row-reverse;
}
.button-link.axis-top {
  flex-direction: column;
  align-items: flex-start;
}
.button-link.axis-bottom {
  flex-direction: column-reverse;
  align-items: flex-start;
}
.button-link.axis-right {
  flex-direction: row;
}
  `,
    script: `
function updateButtonLink(model) {
  console.log('updateButtonLink called:', model.changed);
  const button = model.getEl();
  if (!button) {
    console.error('No button element');
    return;
  }
  const icon = model.getTrait('selectImage')?.getValue() || '';
  const badgeValue = parseInt(model.getTrait('badge-value')?.getValue() || '14');
  const text = model.getTrait('text')?.getValue() || 'Add class';
  const axis = model.getTrait('axis')?.getValue() || 'right';
  
  // Обновление иконки
   const iconEl = model.find('.button-link-icon')[0];
    if (iconEl) {
      if (typeof icon === 'string' && icon.startsWith('data:image')) {
        iconEl.setAttributes({ src: icon });
        console.log('Icon updated with data URL:', icon);
      } else {
        iconEl.setAttributes({ src: '' });
        console.log('Icon cleared');
      }
    } else {
      console.error('Icon element (.button-link-icon) not found');
    }
  
  // Обновление текста
  const textSpan = model.find('.button-link-text')[0];
  if (textSpan) {
    textSpan.set('content', text);
    console.log('Text updated:', text);
  }
  
  // Обновление счетчика
  const countSpan = model.find('.notification-count')[0];
  if (countSpan) {
    countSpan.set('content', badgeValue.toString());
    if (badgeValue > 0) {
      countSpan.addClass('visible');
    } else {
      countSpan.removeClass('visible');
    }
    // Настройка отступов в зависимости от axis
    countSpan.getEl().style.margin = '';
    if (axis === 'right') {
      countSpan.getEl().style.marginLeft = 'auto';
      countSpan.getEl().style.marginRight = '6px';
    } else if (axis === 'left') {
      countSpan.getEl().style.marginRight = 'auto';
      countSpan.getEl().style.marginLeft = '6px';
    } else if (axis === 'top') {
      countSpan.getEl().style.marginBottom = 'auto';
      countSpan.getEl().style.marginTop = '6px';
    } else if (axis === 'bottom') {
      countSpan.getEl().style.marginTop = 'auto';
      countSpan.getEl().style.marginBottom = '6px';
    }
    console.log('Badge value updated:', badgeValue);
  }
  
  // Обновление позиции через Axis
  button.classList.remove('axis-left', 'axis-right', 'axis-top', 'axis-bottom');
  button.classList.add('axis-' + axis);
  console.log('Axis updated:', axis);
  
  // Обновление стилей из styleConfig для .button-link
  const styles = model.getStyle();
  if (styles['background-color']) {
    button.style.setProperty('--background-color', styles['background-color']);
  }
  if (styles['border-color']) {
    button.style.setProperty('--border-color', styles['border-color']);
  }
  if (styles['border-style']) {
    button.style.setProperty('--border-style', styles['border-style']);
  }
  if (styles['border-width']) {
    button.style.setProperty('--border-width', styles['border-width']);
  }
  if (styles['width']) {
    button.style.setProperty('--width', styles['width']);
  }
  if (styles['height']) {
    button.style.setProperty('--height', styles['height']);
  }
  if (styles['min-width']) {
    button.style.setProperty('--min-width', styles['min-width']);
  }
  if (styles['min-height']) {
    button.style.setProperty('--min-height', styles['min-height']);
  }
  if (styles['max-width']) {
    button.style.setProperty('--max-width', styles['max-width']);
  }
  if (styles['max-height']) {
    button.style.setProperty('--max-height', styles['max-height']);
  }
  
  // Обновление стилей текста для .button-link-text
  const textStyles = model.getStyle('.button-link-text') || {};
  if (textStyles['font-size']) {
    button.style.setProperty('--text-font-size', textStyles['font-size']);
  }
  if (textStyles['color']) {
    button.style.setProperty('--text-color', textStyles['color']);
  }
  
  // Обновление стилей баджа для .notification-count
  const badgeStyles = model.getStyle('.notification-count') || {};
  if (countSpan && countSpan.getEl()) {
    if (badgeStyles['background-color']) {
      countSpan.getEl().style.setProperty('--badge-color', badgeStyles['background-color']);
    }
    if (badgeStyles['font-size']) {
      countSpan.getEl().style.setProperty('--badge-font-size', badgeStyles['font-size']);
    }
    if (badgeStyles['color']) {
      countSpan.getEl().style.setProperty('--badge-text-color', badgeStyles['color']);
    }
    if (badgeStyles['width']) {
      countSpan.getEl().style.setProperty('--badge-width', badgeStyles['width']);
    }
    if (badgeStyles['height']) {
      countSpan.getEl().style.setProperty('--badge-height', badgeStyles['height']);
    }
  }
  console.log('Styles updated:', { styles, textStyles, badgeStyles });
}
if (model && model.getEl()) {
  console.log('Initial updateButtonLink call');
  updateButtonLink(model);
}
model.on('change:selectImage change:badge-value change:text change:axis', () => {
  console.log('Trait changed:', model.changed);
  updateButtonLink(model);
});
model.on('style:property:change', () => {
  console.log('Style property changed');
  updateButtonLink(model);
});
`,
    styleConfig: {
      sectors: [
        {
          id: 'style',
          name: 'Style',
          open: true,
          properties: [
            {
              id: 'button-background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#4170FF'
            },
            {
              id: 'notification-count-background-color',
              name: 'Badge Color',
              property: 'background-color',
              type: 'color',
              default: '#4170FF',
              selector: '.notification-count'
            },
            {
              id: 'button-border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: 'transparent'
            },
            {
              id: 'button-border-style',
              name: 'Border Type',
              property: 'border-style',
              type: 'select',
              options: [
                { id: 'solid', name: 'Solid', value: 'solid' },
                { id: 'dashed', name: 'Dashed', value: 'dashed' },
                { id: 'dotted', name: 'Dotted', value: 'dotted' },
                { id: 'none', name: 'None', value: 'none' }
              ],
              default: 'none'
            },
            {
              id: 'button-border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 0
            }
          ]
        },
        {
          id: 'badge-dimension',
          name: 'Badge Dimension',
          open: true,
          properties: [
            {
              id: 'notification-count-width',
              name: 'Badge Width',
              property: 'width',
              type: 'number',
              units: ['px'],
              default: 24,
              selector: '.notification-count'
            },
            {
              id: 'notification-count-height',
              name: 'Badge Height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 24,
              selector: '.notification-count'
            }
          ]
        },
        {
          id: 'dimension',
          name: 'Dimension',
          open: false,
          properties: [
            {
              id: 'button-width',
              name: 'Width',
              property: 'width',
              type: 'number',
              units: ['px', '%'],
              default: 238
            },
            {
              id: 'button-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', '%'],
              default: 44
            },
            {
              id: 'button-min-width',
              name: 'Min-Width',
              property: 'min-width',
              type: 'number',
              units: ['px', '%'],
              default: 100
            },
            {
              id: 'button-min-height',
              name: 'Min-Height',
              property: 'min-height',
              type: 'number',
              units: ['px', '%'],
              default: 32
            },
            {
              id: 'button-max-width',
              name: 'Max-Width',
              property: 'max-width',
              type: 'number',
              units: ['px', '%'],
              default: 200
            },
            {
              id: 'button-max-height',
              name: 'Max-Height',
              property: 'max-height',
              type: 'number',
              units: ['px', '%'],
              default: 50
            }
          ]
        },
        {
          id: 'text',
          name: 'Text',
          open: true,
          properties: [
            {
              id: 'text-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 14,
              selector: '.button-link-text'
            },
            {
              id: 'text-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff',
              selector: '.button-link-text'
            }
          ]
        },
        {
          id: 'badge-text',
          name: 'Badge Text',
          open: true,
          properties: [
            {
              id: 'badge-font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px'],
              default: 12,
              selector: '.notification-count'
            },
            {
              id: 'badge-text-color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#ffffff',
              selector: '.notification-count'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'label-text',
    type: 'label-text',
    label: 'Label Text',
    category: 'Main',
    content: {
      tagName: 'span',
      attributes: { class: 'label-text' },
      content: 'Label',
      resizable: {
        cr: true,
        bc: true,
        minDim: 20,
        maxDim: 2000,
        updateTarget: (el: HTMLElement, rect: any, component: Component) => {
          el.style.height = `${rect.h}px`;
          el.style.width = `${rect.w}px`;
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.01899 7.55196L7.31199 6.84496M10.98 20.194L3.68199 12.896C3.31199 12.526 3.10199 12.026 3.09499 11.504L2.99999 4.01496C2.99825 3.88119 3.02331 3.74842 3.0737 3.62448C3.12409 3.50055 3.19879 3.38796 3.29339 3.29336C3.38799 3.19876 3.50058 3.12406 3.62451 3.07367C3.74845 3.02328 3.88122 2.99822 4.01499 2.99996L11.504 3.09496C12.0268 3.10166 12.5263 3.31229 12.896 3.68196L20.194 10.98C20.868 11.653 21.386 12.939 20.618 13.707L13.708 20.617C12.939 21.386 11.653 20.867 10.98 20.194Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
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
  display: flex;
  align-items: center;      /* центр по вертикали */
  justify-content: center;  /* центр по горизонтали */
  width: var(--width, 58px);
  height: var(--height, 34px);
  min-height: var(--min-height, auto);
  font-size: var(--font-size, 14px);
  color: var(--color, #4a5568);
  padding: 4px;
  border: none;
  border-radius: 4px;
  background-color: var(--background-color, transparent);
  box-sizing: border-box;
  overflow: hidden; 
  text-overflow: ellipsis; 
  // white-space: nowrap;
}

/* Граница появляется, если задан --border-color */
.label-text[style*="--border-color"] {
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
  `,
    script: `
    function updateLabelText(model) {
      console.log('updateLabelText called:', model.changed);
      const label = model.getEl();
      if (!label) return;
      const text = model.getTrait('text')?.getValue() || 'Label';
      const fontSize = model.getTrait('fontSize')?.getValue() || 14;
      const color = model.getTrait('color')?.getValue() || '#4a5568';
      label.textContent = text;
      label.style.setProperty('--font-size', \`\${fontSize}px\`);
      label.style.setProperty('--color', color);
    }
    if (model && model.getEl()) updateLabelText(model);
    model.on('change:text change:fontSize change:color', () => updateLabelText(model));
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
              default: 'transparent'
            },
            {
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: 'none'
            }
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
              default: '58px',
              units: ['px', '%', 'vw', 'rem', 'em', 'auto']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '34px',
              units: ['px', '%', 'vh', 'rem', 'em', 'auto']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: 'auto',
              units: ['px', '%', 'vw', 'rem', 'em']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: 'auto',
              units: ['px', '%', 'vh', 'rem', 'em']
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              default: 156,
              units: ['px', '%', 'vw', 'rem', 'em']
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              default: 34,
              units: ['px', '%', 'vh', 'rem', 'em']
            }
          ]
        },
        {
          id: 'label-text',
          name: 'Label Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: 14,
              units: ['px', 'rem', 'em']
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#4a5568'
            }
          ]
        }
      ]
    }
  },

  {
    id: 'text-input',
    type: 'text-input',
    label: 'Text Input',
    category: 'Main',
    content: {
      tagName: 'div',
      attributes: { class: 'text-input-container' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'text',
            class: 'text-input',
            placeholder: 'Enter text'
          },
          draggable: false
        },
        {
          type: 'image-icon',
          tagName: 'img',
          draggable: false,
          attributes: {
            class: 'text-input-icon',
            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik04IDNDOCAyLjQ0NzcyIDguNDQ3NzIgMiA5IDIgSDE1QzE1LjU1MjMgMiAxNiAyLjQ0NzcyIDE2IDNDMTYgMy41NTIyOSAxNS41NTIzIDQgMTUgNEgxM1YyMEgxNUMxNS41NTIzIDIwIDE2IDIwLjQ0NzcgMTYgMjFDMTYgMjEuNTUyMyAxNS41NTIzIDIyIDE1IDIySDlDOC40NDc3MiAyMiA4IDIxLjU1MjMgOCAyMUM4IDIwLjQ0NzcgOC40NDc3MiAyMCA5IDIwSDExVjRIOC40NDc3MiA0IDggMy41NTIyOCA4IDNaTTcuNzg4IDZIOC4wNTUyOSAxMCA5IDcuNDQ3NzIgOSAxN0M5IDcuNTUyMjggOC41NTIyOSA4IDggOEg3LjgzQzYuOTU4OTggOC4wMDExIDYuMzY2ODYgOC4wMDEyIDUuOTA5NDUgOC4wMzg3OUM1LjQ2NDAxIDguMDc1NzggNS4yMzY2MyA4LjE0MjggNS4wNzgwNSA4LjIyNTE3QzQuNzEyNzcgOC40MTQ5MiA0LjQxNDkzIDguNzEyNzYgNC4yMjUxNyA5LjA3ODA1QzQuMTQyOCAxMC4yMzY2MyA0LjA3NTc4IDkuNDY0MDEgNC4wMzg3OSA5LjkwOTQ1QzQuMDAxMiAxMC4zNjY5IDQgMTAuOTU5IDQgMTEuODNWMTIuMTdDNC4wMDExIDEzLjA0MSAxMC4wMDExIDEzLjYzMzEgNC4wMzg3OSAxNC4wOTA1QzQuMDc1NzggMTQuNTM2IDQuMTQyOCAxNC43NjM0IDQuMjI1MTcgMTQuOTIxOUM0LjQxNDkzIDE1LjI4NzIgNC43MTI3NyAxNS41ODUxIDUuMDc4MDUgMTUuNzc0OEM1LjIzNjYzIDE1Ljg1NzIgNS40NjQwMiAxNS45MjQyIDUuOTA5NDUgMTUuOTYxMkM2LjM2Njg2IDE1Ljk5OTIgNi45NTg5OCAxNiA3LjgzIDE2SDhDOC41NTIyOSAxNiA5IDE2LjQ0NzcgOSAxN0M5IDE3LjU1MjMgOC41NTIyOSAxOCA4IDE4SDcuNzg3OThDNi45Njk0NiAxOCA2LjI5MzkzIDE4IDUuNzQzOTMgMTcuOTU0M0M1LjE3MjU4IDE3LjkwNjkgNC42NDc3NCAxNy44MDUgNC4xNTYxIDE3LjU0OTdDMi41NTUzIDE3LjE3MDIgMi44Mjk4NSAxNi41NzQ1IDIuNDUwMzUgMTUuODQzOUMyLjE5NDk2IDE1LjM1MjMgMi4wOTMxIDE0LjgyNzQgMi4wNDU2NSAxNC4yNTYxQzEuOTk5OTggMTMuNzA2MSAxLjk5OTk5IDEzLjAzMDUgMiAxMi4yMTJWMTUuNzg4QzEuOTk5OTkgMTAuOTY5NSAxLjk5OTk4IDEwLjI5MzkgMi4wNDU2NSA5Ljc0MzkzQzIuMDkzMSA5LjE3MjU4IDIuMTk0OTYgOC42NDc3NCAyLjQ1MDM1IDguMTU2MUMyLjgyOTg1IDcuNDI1NTMgMy40MjU1MyA2LjgyOTg1IDQuMTU2MSA2LjQ1MDM1QzQuNjQ3NzQgNi4xOTQ5NiA1LjE3MjU4IDYuMDkzMSA1Ljc0MzkzIDYuMDQ1NjVDNi4yOTM5MyA1Ljk5OTk4IDYuOTY5NDcgNS45OTk5OSA3Ljc4OCA2Wk0xOC4wOTA1IDguMDM4NzlDMTcuNjMzMSA4LjAwMTIgMTcuMDQxIDggMTYuMTcgOEgxNkMxNS40NDc3IDggMTUgNy41NTIyOCAxNSA3QzE1IDYuNDQ3NzIgMTUuNDQ3NyA2IDE2IDZIMTYuMjEyQzE3LjAzMDUgNS45OTk5OSAxNy43MDYxIDUuOTk5OTggMTguMjU2MSA2LjA0NTY1QzE4LjgyNzQgNi4wOTMxIDE5LjM1MjMgNi4xOTQ5NiAxOS44NDM5IDYuNDUwMzVDMjAuNTc0NSA2LjgyOTg1IDIxLjE3MDIgNy40MjU1MyAyMS41NDk3IDguMTU2MUMyMS44MDUgOC42NDc3NCAyMS45MDY5IDkuMTcyNTggMjEuOTU0MyA5Ljc0MzkzQzIyIDEwLjI5MzkgMjIgMTAuOTY5NSAyMiAxMS43ODhWMTIuMjEyQzIyIDEzLjAzMDUgMjIgMTMuNzA2MSAyMS45NTQzIDE0LjI1NjFDMjEuOTA2OSAxNC44Mjc0IDIxLjgwNSAxNS4zNTIzIDIxLjU0OTcgMTUuODQzOUMyMS4xNzAyIDE2LjU3NDUgMjAuNTc0NSAxNy4xNzAyIDE5Ljg0MzkgMTcuNTQ5N0MxOS4zNTIzIDE3LjgwNSAxOC44Mjc0IDE3LjkwNjkgMTguMjU2MSAxNy45NTQzQzE3LjcwNjEgMTggMTcuMDMwNSAxOCAxNi4yMTIgMThIMTZDMTUuNDQ3NyAxOCAxNSAxNy41NTIzIDE1IDE3QzE1IDE2LjQ0NzcgMTUuNDQ3NyAxNiAxNiAxNkgxNi4xN0MxNy4wNDEgMTYgMTcuNjMzMSAxNS45OTkyIDE4LjA5MDUgMTUuOTYxMkMxOC41MzYgMTUuOTI0MiAxOC43NjM0IDE1Ljg1NzIgMTguOTIxOSAxNS43NzQ4QzE5LjI4NzIgMTUuNTg1MSAxOS41ODUxIDE1LjI4NzIgMTkuNzc0OCAxNC45MjE5QzE5Ljg1NzIgMTQuNzYzNCAxOS45MjQyIDE0LjUzNiAxOS45NjEyIDE0LjA5MDVDMTkuOTk5MiAxMy42MzMxIDIwIDEzLjA0MSAyMCAxMi4xN1YxMS44M0MyMCAxMC45NTkgMTkuOTk5MiAxMC4zNjY5IDE5Ljk2MTIgOS45MDk0NUMxOS45MjQyIDkuNDY0MDEgMTkuODU3MiA5LjIzNjYzIDE5Ljc3NDggOS4wNzgwNUMxOS41ODUxIDguNzEyNzcgMTkuMjg3MiA4LjQxNDkyIDE4LjkyMTkgOC4yMjUxN0MxOC43NjM0IDguMTQyOCAxOC41MzYgOC4wNzU3OCAxOC4wOTA1IDguMDM4Nzl6IiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4='
          }
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M8 3C8 2.44772 8.44772 2 9 2H15C15.5523 2 16 2.44772 16 3C16 3.55229 15.5523 4 15 4H13V20H15C15.5523 20 16 20.4477 16 21C16 21.5523 15.5523 22 15 22H9C8.44772 22 8 21.5523 8 21C8 20.4477 8.44772 20 9 20H11V4H9C8.44772 4 8 3.55228 8 3ZM7.788 6H8C8.55229 6 9 6.44772 9 7C9 7.55228 8.55229 8 8 8H7.83C6.95898 8 6.36686 8.0008 5.90945 8.03879C5.46401 8.07578 5.23663 8.1428 5.07805 8.22517C4.71277 8.41492 4.41493 8.71276 4.22517 9.07805C4.1428 9.23663 4.07578 9.46401 4.03879 9.90945C4.0008 10.3669 4 10.959 4 11.83V12.17C4 13.041 4.0008 13.6331 4.03879 14.0905C4.07578 14.536 4.1428 14.7634 4.22517 14.9219C4.41493 15.2872 4.71277 15.5851 5.07805 15.7748C5.23663 15.8572 5.46402 15.9242 5.90945 15.9612C6.36686 15.9992 6.95898 16 7.83 16H8C8.55229 16 9 16.4477 9 17C9 17.5523 8.55229 18 8 18H7.78798C6.96946 18 6.29393 18 5.74393 17.9543C5.17258 17.9069 4.64774 17.805 4.1561 17.5497C3.42553 17.1702 2.82985 16.5745 2.45035 15.8439C2.19496 15.3523 2.0931 14.8274 2.04565 14.2561C1.99998 13.7061 1.99999 13.0305 2 12.212V11.788C1.99999 10.9695 1.99998 10.2939 2.04565 9.74393C2.0931 9.17258 2.19496 8.64774 2.45035 8.1561C2.82985 7.42553 3.42553 6.82985 4.1561 6.45035C4.64774 6.19496 5.17258 6.0931 5.74393 6.04565C6.29393 5.99998 6.96947 5.99999 7.788 6ZM18.0905 8.03879C17.6331 8.0008 17.041 8 16.17 8H16C15.4477 8 15 7.55228 15 7C15 6.44772 15.4477 6 16 6H16.212C17.0305 5.99999 17.7061 5.99998 18.2561 6.04565C18.8274 6.0931 19.3523 6.19496 19.8439 6.45035C20.5745 6.82985 21.1702 7.42553 21.5497 8.1561C21.805 8.64774 21.9069 9.17258 21.9543 9.74393C22 10.2939 22 10.9695 22 11.788V12.212C22 13.0305 22 13.7061 21.9543 14.2561C21.9069 14.8274 21.805 15.3523 21.5497 15.8439C21.1702 16.5745 20.5745 17.1702 19.8439 17.5497C19.3523 17.805 18.8274 17.9069 18.2561 17.9543C17.7061 18 17.0305 18 16.212 18H16C15.4477 18 15 17.5523 15 17C15 16.4477 15.4477 16 16 16H16.17C17.041 16 17.6331 15.9992 18.0905 15.9612C18.536 15.9242 18.7634 15.8572 18.9219 15.7748C19.2872 15.5851 19.5851 15.2872 19.7748 14.9219C19.8572 14.7634 19.9242 14.536 19.9612 14.0905C19.9992 13.6331 20 13.041 20 12.17V11.83C20 10.959 19.9992 10.3669 19.9612 9.90945C19.9242 9.46401 19.8572 9.23663 19.7748 9.07805C19.5851 8.71277 19.2872 8.41492 18.9219 8.22517C18.7634 8.1428 18.536 8.07578 18.0905 8.03879Z" fill="white"/>
  </svg>
  `,
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Select Icon',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZGQiIGQ9Ik04IDNDOCAyLjQ0NzcyIDguNDQ3NzIgMiA5IDIgMS4zQ2M0LjU1MjMgNCB4MTMyV0MzNTJ0IDE2IDIuNDQ3NzIgMTYgMy4xQzYgMy41NTIyOSAxNS41NTIzIDQgMTUgNC4xMTMyV0M0MzJ0IDE1MjIy0HDE1LjU1MjMyIDIwIDE2IDIwLjQ0NzcgMTYgMjEuMDE2IDIxLjU1MjMyIDIyIDE1IDIySDlDODQ0NzcyIDIyIDggMjEuNTUyMyA4IDIxQzg4LjIwMTQzNDgMS4NDQ4MzJ0gOC40NDc3MiAyMC45IDkgMjAuMDE4NDgIMTFWNEg5Q4zQ0NzcyIDQgOCAzNzgyMjMgOCAzWk03Ljc4OCA2SDg4LjQ0MTQyNTQ0M0MyIDguNTIzMjkyIDYgOSAxIDcg3QzOSA3LjU1MjI4LjU1MjI5NDM0IDggOCAxOEg3LjgzQzYuOTg5ODQzLjA0MTUwMTgIMAGMuM2x2Y2ODYgOC40MzY2ODY4LjMzQzMzNDQzMzMzMzgOC40LjQzMzMzMzg3OSgQzQzQzQuNDQ0MDEgOC43NzMzMzgIMQzMjMzM0MzI0LjM2NjQyNjI2gE0LjQxNDkzMzMgOC43YzMzNjMzMzg4IMAGgMS40NDMzIDg4MzMzMzEzMzczMDQzNCg0LjQyODg0M0MzMzMzMyg0NzU3OCA0NDMzNDEgIDQuMDQzNzA0LjQzNDE0MzQzAgM0MC4zMzMzMygMS4zMzMzMygMzMzMxNDMzMzIMAGMzMzEzMzMTMzMzMzg4M0MzMzIMAGg0LjQzN0MzAxNzA0MzQzMzMzQzMzMzMzAxM0MzQzgzMzMzMyID0zLjg4MDE0MTQzMzIMNDMzQzgzNzg4NDMzMzQzQzMzQzMzMzMzQzQzMzMzQzQzMzQzMzMygMDEzMzIMAGMzMS4zQzQzMzQzMzMzMzEzMzQzNiY3NzMyMzIMg0EzMzMzMzMzMzMzMzMzMzMzMzQzMzMzMzMzIMgzg4MzMzMzMzEz,=='
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter text'
      },
      {
        id: 'multiline',
        name: 'multiline',
        label: 'Multiline',
        type: 'checkbox',
        changeProp: true,
        value: false
      }
    ],
    styles: `
  .text-input-container {
    position: relative;
    display: flex;
    width: 365px;
    height: 50px;
    min-height: unset;
    overflow: visible;
  }
  .text-input, .text-input-multiline {
    width: 100%;
    padding: 0 44px 0 16px;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    color: #FFFFFF;
    background: #FFFFFF1A;
    box-sizing: border-box;
  }
  .text-input {
    height: 48px;
  }
  .text-input-multiline {
    height: 121px;
    min-height: 121px;
    padding: 12px 44px 12px 16px;
    resize: vertical;
  }
  .text-input:focus, .text-input-multiline:focus {
    outline: none;
    border-color: #3182ce;
    box-shadow: 0 0 0 2px rgba(49, 130, 206, 0.2);
  }
  .text-input-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    z-index: 10;
    width: 24px;
    height: 24px;
    object-fit: contain;
  }
  .text-input-multiline + .text-input-icon {
    top: auto;
    bottom: 10px;
    transform: none;
  }
  .text-input-icon:hover {
    opacity: 0.8;
  }
  `,
    script: `
  function updateTextInput(model) {
    console.log('updateTextInput called:', model.changed);
    const container = model.getEl();
    if (!container) {
      console.error('No container element');
      return;
    }
    const selectImageTrait = model.getTrait('selectImage');
    let inputEl = container.querySelector('.text-input') || container.querySelector('.text-input-multiline');
    const iconEl = container.querySelector('.text-input-icon');
    const traits = model.getTraits();
    const multiline = traits.find(t => t.getName() === 'multiline')?.getValue() || false;
    const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter text';
    const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
    const value = traits.find(t => t.getName() === 'value')?.getValue() || '';

    if (iconEl && selectImageTrait && selectImageTrait.getValue()) {
    const src = selectImageTrait.getValue();
    if (typeof src === 'string' && src.startsWith('data:image')) {
      iconEl.src = src;
      console.log('Image updated with data URL:', src);
    } else {
      console.error('Invalid image source:', src);
    }
  }

    // Replace input with textarea or vice versa if multiline state changed
    if ((multiline && inputEl.tagName !== 'TEXTAREA') || (!multiline && inputEl.tagName !== 'INPUT')) {
      const newEl = document.createElement(multiline ? 'textarea' : 'input');
      newEl.setAttribute('class', multiline ? 'text-input-multiline' : 'text-input');
      if (!multiline) newEl.setAttribute('type', 'text');
      newEl.setAttribute('placeholder', placeholder);
      newEl.setAttribute('id', 'text-input');
      newEl.value = value;
      newEl.required = required;
      inputEl.replaceWith(newEl);
      inputEl = newEl;
      // Force container to adapt to new element height
      container.style.height = '48px';
      container.style.minHeight = multiline ? '121px' : '48px';
    }

    // Update attributes
    inputEl.placeholder = placeholder;
    inputEl.required = required;
    inputEl.value = value;

    // Remove existing listeners to prevent duplicates
    if (iconEl._clickHandler) {
      iconEl.removeEventListener('click', iconEl._clickHandler);
    }
    // Add click handler for icon
    iconEl._clickHandler = () => {
      console.log('Icon clicked, toggling multiline');
      const multilineTrait = traits.find(t => t.getName() === 'multiline');
      if (multilineTrait) {
        multilineTrait.setValue(!multilineTrait.getValue());
      }
    };
    iconEl.addEventListener('click', iconEl._clickHandler);

    // Update styles from model
    const styles = model.getStyle() || {};
    const defaultStyles = {
      'border-color': '#3182ce',
      'background-color': 'rgba(255, 255, 255, 0.1)',
      'border-width': '0px',
      'font-size': '16px',
      'color': '#4a5568'
    };
    Object.entries(defaultStyles).forEach(([prop, fallback]) => {
      inputEl.style.setProperty(prop, styles[prop] || fallback);
    });
  }
  if (model && model.getEl()) updateTextInput(model);
  model.on('change:placeholder change:required change:value change:multiline', () => updateTextInput(model));
  model.on('change:style', () => updateTextInput(model));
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
              default: '48px',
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
              default: '#3182ce'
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
              default: '#FFFFFF'
            }
          ]
        }
      ]
    }
  },
  // Text with Redactor
  {
    id: 'text-redactor',
    type: 'text-redactor',
    label: 'Text with Redactor',
    category: 'Content',
    content: {
      tagName: 'div',
      attributes: { class: 'redactor-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'redactor-content' },
          content: '<p>Edit this text</p>'
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.39844 3.19995V21.2M6.39844 21.2H12.3984M16.3984 6.19995V3.19995H2.39844V6.19995" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<g clip-path="url(#clip0_196_55489)">
<mask id="path-2-inside-1_196_55489" fill="white">
<path d="M12.8984 8.80005H18.8984V9.80005H20.3984V12.7043L16.8984 13.4543V13.8H17.3984V16.8H15.3984V13.8H15.8984V12.6458L19.3984 11.8958V10.8H18.8984V11.3H12.8984V8.80005Z"/>
</mask>
<path d="M12.8984 8.80005H18.8984V9.80005H20.3984V12.7043L16.8984 13.4543V13.8H17.3984V16.8H15.3984V13.8H15.8984V12.6458L19.3984 11.8958V10.8H18.8984V11.3H12.8984V8.80005Z" fill="black"/>
<path d="M12.8984 8.80005V5.05005H9.14844V8.80005H12.8984ZM18.8984 8.80005H22.6484V5.05005H18.8984V8.80005ZM18.8984 9.80005H15.1484V13.55H18.8984V9.80005ZM20.3984 9.80005H24.1484V6.05005H20.3984V9.80005ZM20.3984 12.7043L21.1842 16.371L24.1484 15.7358V12.7043H20.3984ZM16.8984 13.4543L16.1127 9.7875L13.1484 10.4227V13.4543H16.8984ZM16.8984 13.8H13.1484V17.55H16.8984V13.8ZM17.3984 13.8H21.1484V10.05H17.3984V13.8ZM17.3984 16.8V20.55H21.1484V16.8H17.3984ZM15.3984 16.8H11.6484V20.55H15.3984V16.8ZM15.3984 13.8V10.05H11.6484V13.8H15.3984ZM15.8984 13.8V17.55H19.6484V13.8H15.8984ZM15.8984 12.6458L15.1127 8.97908L12.1484 9.61428V12.6458H15.8984ZM19.3984 11.8958L20.1842 15.5626L23.1484 14.9274V11.8958H19.3984ZM19.3984 10.8H23.1484V7.05005H19.3984V10.8ZM18.8984 10.8V7.05005H15.1484V10.8H18.8984ZM18.8984 11.3V15.05H22.6484V11.3H18.8984ZM12.8984 11.3H9.14844V15.05H12.8984V11.3ZM12.8984 12.55H18.8984V5.05005H12.8984V12.55ZM15.1484 8.80005V9.80005H22.6484V8.80005H15.1484ZM18.8984 13.55H20.3984V6.05005H18.8984V13.55ZM16.6484 9.80005V12.7043H24.1484V9.80005H16.6484ZM19.6127 9.0375L16.1127 9.7875L17.6842 17.121L21.1842 16.371L19.6127 9.0375ZM13.1484 13.4543V13.8H20.6484V13.4543H13.1484ZM16.8984 17.55H17.3984V10.05H16.8984V17.55ZM13.6484 13.8V16.8H21.1484V13.8H13.6484ZM17.3984 13.05H15.3984V20.55H17.3984V13.05ZM19.1484 16.8V13.8H11.6484V16.8H19.1484ZM15.3984 17.55H15.8984V10.05H15.3984V17.55ZM19.6484 13.8V12.6458H12.1484V13.8H19.6484ZM16.6842 16.3126L20.1842 15.5626L18.6127 8.22908L15.1127 8.97908L16.6842 16.3126ZM23.1484 11.8958V10.8H15.6484V11.8958H23.1484ZM19.3984 7.05005H18.8984V14.55H19.3984V7.05005ZM15.1484 10.8V11.3H22.6484V10.8H15.1484ZM18.8984 7.55005H12.8984V15.05H18.8984V7.55005ZM16.6484 11.3V8.80005H9.14844V11.3H16.6484Z" fill="white" mask="url(#path-2-inside-1_196_55489)"/>
</g>
<defs>
<clipPath id="clip0_196_55489">
<rect width="8" height="8" fill="white" transform="translate(12.3984 8.80005)"/>
</clipPath>
</defs>
</svg>
`,
    traits: [
      {
        id: 'content',
        name: 'content',
        label: 'Content',
        type: 'text',
        changeProp: true,
        value: '<p>Edit this text</p>'
      }
    ],
    styles: `
      .redactor-wrapper {
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
      }
      .redactor-content {
        min-height: 100px;
        color: #4a5568;
      }
      .ql-container {
        font-size: 16px;
      }
      .ql-editor {
        min-height: 100px;
        background-color: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        padding: 12px;
      }
    `,
    script: `
      (function(model, editor) {
        function initializeRedactor(model) {
          console.log('initializeRedactor called');
          const wrapper = model.getEl();
          if (!wrapper) return;
          const contentEl = wrapper.querySelector('.redactor-content');
          if (!contentEl) return;
          // Загрузка Quill
          if (!window.Quill) {
            const script = document.createElement('script');
            script.src = 'https://cdn.quilljs.com/1.3.6/quill.min.js';
            script.onload = () => {
              const link = document.createElement('link');
              link.rel = 'stylesheet';
              link.href = 'https://cdn.quilljs.com/1.3.6/quill.snow.css';
              document.head.appendChild(link);
              setupRedactor(model, contentEl);
            };
            document.head.appendChild(script);
          } else {
            setupRedactor(model, contentEl);
          }
        }
        function setupRedactor(model, contentEl) {
          const quill = new Quill(contentEl, {
            theme: 'snow',
            modules: { toolbar: [['bold', 'italic'], ['link'], [{ 'list': 'ordered'}, { 'list': 'bullet' }]] }
          });
          const initialContent = model.getTrait('content')?.getValue() || '<p>Edit this text</p>';
          quill.root.innerHTML = initialContent;
          quill.on('text-change', () => {
            const content = quill.root.innerHTML;
            model.getTrait('content').setValue(content);
          });
        }
        function updateRedactor(model) {
          console.log('updateRedactor called:', model.changed);
          const wrapper = model.getEl();
          if (!wrapper) return;
          const contentEl = wrapper.querySelector('.redactor-content');
          if (!contentEl) return;
          if (!contentEl.classList.contains('ql-container')) {
            initializeRedactor(model);
          } else {
            const quill = contentEl.quill || window.Quill.find(contentEl);
            if (quill) {
              const content = model.getTrait('content')?.getValue() || '<p>Edit this text</p>';
              if (quill.root.innerHTML !== content) {
                quill.root.innerHTML = content;
              }
            }
          }
        }
        if (model && model.getEl()) updateRedactor(model);
        model.on('change:content', () => updateRedactor(model));
      })(model, editor);
    `,
    styleConfig: {
      sectors: []
    }
  },

  {
    id: 'grouper',
    type: 'grouper',
    label: 'Grouper',
    category: 'Containers',
    content: {
      tagName: 'div',
      attributes: { class: 'grouper-wrapper', 'data-type': 'default' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'grouper-header' },
          content: '<span class="grouper-title">Panel</span>',
          selectable: false,
          draggable: false,
          hoverable: true
        },
        {
          tagName: 'div',
          attributes: { class: 'grouper-content' },
          content: '',
          droppable: true,
          editable: true,
          selectable: false,
          draggable: false
        },
        {
          tagName: 'canvas',
          attributes: { class: 'grouper-canvas' }
        }
      ],
      droppable: false,
      selectable: false,
      draggable: false,
      editable: true
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_131_18220)">
  <path d="M11.9998 5.34002C13.0547 5.34002 13.9098 4.48488 13.9098 3.43002C13.9098 2.37516 13.0547 1.52002 11.9998 1.52002C10.945 1.52002 10.0898 2.37516 10.0898 3.43002C10.0898 4.48488 10.945 5.34002 11.9998 5.34002Z" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M9.14062 8.19997C9.14062 7.44145 9.44195 6.71399 9.9783 6.17764C10.5147 5.64129 11.2421 5.33997 12.0006 5.33997C12.7591 5.33997 13.4866 5.64129 14.023 6.17764C14.5593 6.71399 14.8606 7.44145 14.8606 8.19997" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M19.6405 20.61C20.6953 20.61 21.5505 19.7549 21.5505 18.7C21.5505 17.6452 20.6953 16.79 19.6405 16.79C18.5856 16.79 17.7305 17.6452 17.7305 18.7C17.7305 19.7549 18.5856 20.61 19.6405 20.61Z" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M16.7695 23.48C16.7695 22.7188 17.0719 21.9888 17.6101 21.4506C18.1484 20.9124 18.8784 20.61 19.6395 20.61C20.399 20.6126 21.1264 20.9162 21.6625 21.4541C22.1985 21.9921 22.4995 22.7205 22.4995 23.48" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M4.35922 20.61C5.41408 20.61 6.26922 19.7549 6.26922 18.7C6.26922 17.6452 5.41408 16.79 4.35922 16.79C3.30436 16.79 2.44922 17.6452 2.44922 18.7C2.44922 19.7549 3.30436 20.61 4.35922 20.61Z" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M1.5 23.48C1.5 22.7205 1.801 21.9921 2.33706 21.4541C2.87313 20.9162 3.60056 20.6126 4.36 20.61C5.12117 20.61 5.85117 20.9124 6.3894 21.4506C6.92763 21.9888 7.23 22.7188 7.23 23.48" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M12 9.16003V13.93" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  <path d="M8.17969 16.8001L11.9997 13.9301L15.8197 16.8001" stroke="white" stroke-width="2" stroke-miterlimit="10"/>
  </g>
  <defs>
  <clipPath id="clip0_131_18220">
  <rect width="24" height="24" fill="white"/>
  </clipPath>
  </defs>
  </svg>
  `,
    traits: [
      {
        id: 'title',
        name: 'title',
        label: 'Title',
        type: 'text',
        changeProp: true,
        value: 'Panel'
      },
      {
        id: 'type',
        name: 'type',
        label: 'Type',
        type: 'select',
        options: [
          { id: 'default', name: 'default', value: 'default' },
          { id: 'alternative', name: 'alternative', value: 'alternative' }
        ],
        value: 'default',
        changeProp: true
      }
    ],
    styles: `
    .grouper-wrapper {
      width: 440px;
      height: 244px;
      position: relative;
      font-family: 'Roboto', sans-serif;
      transition: height 0.3s ease;
      box-sizing: border-box;
    }
    .grouper-wrapper[data-type="alternative"] {
      height: calc(244px - 2.5px * 2);
    }
    .grouper-header {
      height: 58px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      position: relative;
      z-index: 2;
      transition: height 0.3s ease;
      border-bottom: 2.5px solid #3D3AB8;
    }
    .grouper-wrapper[data-type="alternative"] .grouper-header {
      height: 0;
      padding: 0;
      border: none;
    }
    .grouper-title {
      color: #FFFFFF;
      font-size: 20px;
      font-weight: 500;
      position: absolute;
      top: 16px;
      left: 16px;
      right: 16px;
      z-index: 3;
      transition: all 0.3s ease;
    }
    .grouper-wrapper[data-type="alternative"] .grouper-title {
      top: 0px;
      font-size: 20px;
      left: 12px;
      right: auto;
      padding: 0 4px;
      color: #FFFFFF;
      transform: translateY(-50%);
      background: transparent;
    }
    .grouper-content {
      padding: 16px;
      height: calc(244px - 58px - 2.5px * 2);
      overflow-y: auto;
      display: block;
      transition: height 0.3s ease;
      position: relative;
      z-index: 2;
    }
    .grouper-wrapper[data-type="alternative"] .grouper-content {
      height: calc(244px - 2.5px * 2);
      padding-top: 24px;
    }
    .grouper-canvas {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }
  `,
    script: `
    function updateGrouper(model, editor) {
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const titleEl = wrapper.querySelector('.grouper-title');
      const canvas = wrapper.querySelector('.grouper-canvas');
      const ctx = canvas.getContext('2d');
      const traits = model.getTraits();
      
      // Update canvas size
      canvas.width = wrapper.offsetWidth;
      canvas.height = wrapper.offsetHeight;

      // Update title
      const title = traits.find(t => t.getName() === 'title')?.getValue() || 'Panel';
      titleEl.textContent = title;

      // Update type
      const type = traits.find(t => t.getName() === 'type')?.getValue() || 'default';
      wrapper.setAttribute('data-type', type);

      // Draw border
      function drawBorder() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#3D3AB8';
        ctx.lineWidth = 2.5;

        if (type === 'alternative') {
          const titleRect = titleEl.getBoundingClientRect();
          const wrapperRect = wrapper.getBoundingClientRect();
          const labelX = titleRect.left - wrapperRect.left;
          const labelWidth = titleRect.width;

          // Draw rounded border with gap for title
          const radius = 12;
          ctx.beginPath();
          ctx.moveTo(0, radius);
          ctx.arcTo(0, 0, radius, 0, radius);
          ctx.lineTo(labelX, 0);
          ctx.moveTo(labelX + labelWidth, 0);
          ctx.lineTo(canvas.width - radius, 0);
          ctx.arcTo(canvas.width, 0, canvas.width, radius, radius);
          ctx.lineTo(canvas.width, canvas.height - radius);
          ctx.arcTo(canvas.width, canvas.height, canvas.width - radius, canvas.height, radius);
          ctx.lineTo(radius, canvas.height);
          ctx.arcTo(0, canvas.height, 0, canvas.height - radius, radius);
          ctx.lineTo(0, radius);
          ctx.stroke();
        } else {
          // Draw full rounded border for default type
          const radius = 12;
          ctx.beginPath();
          ctx.moveTo(0, radius);
          ctx.arcTo(0, 0, radius, 0, radius);
          ctx.lineTo(canvas.width - radius, 0);
          ctx.arcTo(canvas.width, 0, canvas.width, radius, radius);
          ctx.lineTo(canvas.width, canvas.height - radius);
          ctx.arcTo(canvas.width, canvas.height, canvas.width - radius, canvas.height, radius);
          ctx.lineTo(radius, canvas.height);
          ctx.arcTo(0, canvas.height, 0, canvas.height - radius, radius);
          ctx.closePath();
          ctx.stroke();
        }
      }

      drawBorder();

      // Handle resize
      const resizeObserver = new ResizeObserver(() => {
        canvas.width = wrapper.offsetWidth;
        canvas.height = wrapper.offsetHeight;
        drawBorder();
      });
      resizeObserver.observe(wrapper);

      console.log('Grouper updated:', { title, type });
    }

    if (model && model.getEl()) {
      updateGrouper(model, editor);
    } else {
      console.error('Model or element not available');
    }

    model.on('change:title change:type', () => {
      updateGrouper(model, editor);
    });
  `,
    styleConfig: {
      sectors: [
        {
          id: 'Dimension',
          name: 'Dimension',
          open: true,
          properties: [
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'number',
              default: '440',
              units: ['px', '%']
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              default: '244',
              units: ['px', '%']
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              default: '0',
              units: ['px', '%']
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              default: '0',
              units: ['px', '%']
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
              units: ['px', '%']
            }
          ]
        }
      ]
    }
  }
];

const registeredTypes = new Set<string>();

const executeScript = (model, script, context = model.view.el) => {
  if (!script) return;
  try {
    new Function('model', script).call(context, model);
  } catch (error) {
    console.error(`Script error in ${model.get('type')}:`, error);
    alert(`Failed to execute script for ${model.get('type')}. Check console.`);
  }
};

const createUniversalScript = (
  componentId: string,
  script: string,
  traits: any[] = []
) => {
  return `
(function() {
  const componentId = '${componentId}';
  const element = document.getElementById(componentId);
  const traitsData = ${JSON.stringify(traits)};
  
  if (!element) {
    console.warn('Element not found:', componentId);
    return;
  }

  function getTraitValue(traitName) {
    if (typeof model !== 'undefined' && model && model.getTrait) {
      const trait = model.getTrait(traitName);
      return trait ? trait.getValue() : null;
    }
    return element.getAttribute('data-' + traitName);
  }

  function getStyle(property) {
    if (typeof model !== 'undefined' && model && model.getStyle) {
      return model.getStyle()[property];
    }
    return element.style[property] || getComputedStyle(element)[property];
  }

  function updateElement() {
    try {
      ${script}
    } catch (error) {
      console.error('Error in component script:', error);
    }
  }

  // Инициализация
  if (typeof model !== 'undefined') {
    // В редакторе
    if (model && model.on) {
      model.on('change change:traits change:attributes', updateElement);
      updateElement();
    }
  } else {
    // На финальной странице
    updateElement();
  }
})();
  `.trim();
};

export function registerComponents(editor: Editor) {
  const registeredTypes = new Set();

  // Добавляем флаг для отслеживания применения стилей
  const appliedStyles = new Set();

  // Улучшенная функция applyInitialStyles
  const applyInitialStyles = (model, styleConfig) => {
    if (!styleConfig?.sectors) {
      console.warn(
        'No styleConfig sectors found for model:',
        model.get('type')
      );
      return;
    }

    const componentId = model.getId();

    // Проверяем, не применялись ли уже стили для этого компонента
    if (appliedStyles.has(componentId)) {
      console.log(
        `Styles already applied for component ${componentId}, skipping`
      );
      return;
    }

    const componentType = model.get('type');
    console.log(
      `Processing styles for ${componentType} component (ID: ${componentId})`
    );

    // УНИВЕРСАЛЬНАЯ ЛОГИКА ДЛЯ ВСЕХ КОМПОНЕНТОВ
    const rootStyles = {};

    // Собираем только корневые стили
    styleConfig.sectors.forEach((sector) => {
      sector.properties.forEach((prop) => {
        if (prop.default !== undefined && prop.property) {
          let value = prop.default;

          // Обрабатываем числовые значения с единицами измерения
          if (prop.type === 'number' && prop.units) {
            const match = String(prop.default).match(/^(-?\d*\.?\d*)(\D+)?$/);
            if (match && match[1] && !match[2]) {
              value = `${match[1]}${prop.units[0] || ''}`;
            }
          }

          // Нормализуем название свойства
          const normalizedProperty = prop.property.replace(
            /[A-Z]/g,
            (m) => `-${m.toLowerCase()}`
          );

          // Добавляем только если это не селекторный стиль
          if (!prop.selector || prop.selector === 'root') {
            rootStyles[normalizedProperty] = value;
          }
        }
      });
    });

    console.log('Root styles to apply:', rootStyles);

    // Применяем только если есть стили
    if (Object.keys(rootStyles).length > 0) {
      // Получаем текущие стили и объединяем с новыми
      const currentStyles = model.getStyle() || {};
      const mergedStyles = { ...currentStyles, ...rootStyles };

      model.setStyle(mergedStyles);
      appliedStyles.add(componentId);
      console.log('Applied root styles to component', componentId);
    }
  };
  editor.Components.addType('table-header-cell', {
    model: {
      defaults: {
        tagName: 'th',
        droppable: true,
        draggable: false,
        selectable: true,
        hoverable: true,
        resizable: {
          cr: true, // Resize right (width/column)
          bc: true, // Resize bottom (height/row)
          minDim: 20,
          maxDim: 1000,
          // Optional: Custom update if needed
          updateTarget: (el, rect, component) => {
            el.style.width = `${rect.w}px`;
            el.style.height = `${rect.h}px`;
            component.setAttributes({
              ...component.getAttributes(),
              style: `width: ${rect.w}px; height: ${rect.h}px;`
            });
          }
        }
      }
    }
  });

  // Define table-cell type
  editor.Components.addType('table-cell', {
    model: {
      defaults: {
        tagName: 'td',
        droppable: true,
        draggable: false,
        selectable: true,
        hoverable: true,
        resizable: {
          cr: true, // Resize right (width/column)
          bc: true, // Resize bottom (height/row)
          minDim: 20,
          maxDim: 1000,
          updateTarget: (el, rect) => {
            el.style.width = `${rect.w}px`;
            el.style.height = `${rect.h}px`;
          }
        }
      }
    }
  });

  editor.Components.addType('tabs', {
    model: {
      defaults: {
        type: 'tabs',
        tagName: 'div',
        attributes: { class: 'tabs-wrapper' },
        draggable: '.container-wrapper, div',
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 100,
          maxDim: 1200,
          updateTarget: (el, rect) => {
            el.style.width = `${rect.w}px`;
            el.style.height = `${rect.h}px`;
          }
        }
      },
      init() {
        this.on('change:attributes', this.updateTabs.bind(this));
        this.on('change:orientation', this.updateTabs.bind(this));
      }
    },
    view: {
      onRender() {
        executeScript(
          this.model,
          components.find((c) => c.type === 'tabs')?.script,
          editor
        );
      }
    }
  });

  // Команды для Tabs (добавьте в registerComponents)
  editor.Commands.add('add-tab', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'tabs') {
        editor.Modal.open({
          title: 'Error',
          content: 'Please select a Tabs component.'
        });
        return;
      }
      const tabsTrait = component.getTrait('tabs');
      let tabs = [];
      try {
        tabs = JSON.parse(tabsTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing tabs JSON:', e);
      }
      if (tabs.length >= 10) {
        editor.Modal.open({
          title: 'Error',
          content: 'Maximum 10 tabs allowed.'
        });
        return;
      }
      const newTab = {
        value: `tab${tabs.length + 1}-${Date.now()}`,
        label: `Tab ${tabs.length + 1}`,
        components: []
      };
      tabs.push(newTab);
      tabsTrait.setValue(JSON.stringify(tabs));
      executeScript(
        component,
        components.find((c) => c.type === 'tabs')?.script,
        editor
      );
      editor.Modal.open({
        title: 'Success',
        content: 'Tab added successfully!'
      });
    }
  });

  editor.Commands.add('remove-last-tab', {
    run: (editor, sender, options = {}) => {
      const component = options.component || editor.getSelected();
      if (!component || component.get('type') !== 'tabs') {
        editor.Modal.open({
          title: 'Error',
          content: 'Please select a Tabs component.'
        });
        return;
      }
      const tabsTrait = component.getTrait('tabs');
      let tabs = [];
      try {
        tabs = JSON.parse(tabsTrait.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing tabs JSON:', e);
      }
      if (tabs.length <= 1) {
        editor.Modal.open({
          title: 'Error',
          content: 'At least one tab must remain.'
        });
        return;
      }
      tabs.pop();
      tabsTrait.setValue(JSON.stringify(tabs));
      executeScript(
        component,
        components.find((c) => c.type === 'tabs')?.script,
        editor
      );
      editor.Modal.open({
        title: 'Success',
        content: 'Last tab removed successfully!'
      });
    }
  });

  editor.Components.addType('grid-cell', {
    model: {
      defaults: {
        type: 'grid-cell',
        tagName: 'div',
        attributes: {
          class: 'mui-grid-cell',
          'data-cell-id': '',
          'data-cell-width': '100px',
          'data-cell-height': '100px'
        },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          tl: true,
          tr: true,
          bl: true,
          br: true,
          minDim: 50,
          maxDim: 400,
          updateTarget: function (el, rect, component) {
            const size = Math.max(rect.w, rect.h);
            const clampedSize = Math.max(50, Math.min(400, size));
            console.log('Resizing Grid Cell to:', { size: clampedSize });

            // Обновляем стили ячейки
            el.style.width = `${clampedSize}px`;
            el.style.height = `${clampedSize}px`;
            el.style.minWidth = `${clampedSize}px`;
            el.style.minHeight = `${clampedSize}px`;
            el.style.aspectRatio = '1/1';
            el.style.setProperty('--cell-size', `${clampedSize}px`);

            // Обновляем атрибуты ячейки
            const currentAttributes =
              typeof component.getAttributes === 'function'
                ? component.getAttributes()
                : el.attributes
                  ? Object.fromEntries(
                      Array.from(el.attributes).map((attr) => [
                        attr.name,
                        attr.value
                      ])
                    )
                  : {};
            if (typeof component.set === 'function') {
              component.set('attributes', {
                ...currentAttributes,
                'data-cell-width': `${clampedSize}px`,
                'data-cell-height': `${clampedSize}px`
              });
            } else {
              console.warn(
                'component.set is not available, updating attributes directly on element'
              );
              el.setAttribute('data-cell-width', `${clampedSize}px`);
              el.setAttribute('data-cell-height', `${clampedSize}px`);
            }

            // Обновляем стили в styleConfig
            const currentStyles =
              typeof component.getStyle === 'function'
                ? component.getStyle()
                : {};
            if (typeof component.setStyle === 'function') {
              component.setStyle({
                ...currentStyles,
                width: `${clampedSize}px`,
                height: `${clampedSize}px`,
                'min-width': `${clampedSize}px`,
                'min-height': `${clampedSize}px`,
                'aspect-ratio': '1/1'
              });
            }

            // Обновляем родительский Grid
            const parent = component.closest('grid');
            if (parent && parent.getEl()) {
              parent
                .getEl()
                .style.setProperty('--cell-size', `${clampedSize}px`);
              executeScript(
                parent,
                components.find((c) => c.type === 'grid')?.script,
                editor
              );
              // Обновляем minMax родителя, если размер > 135px
              if (clampedSize > 135 && parent.getTrait('minMax')) {
                parent.getTrait('minMax').setValue('max');
              }
            }

            console.log('Resized grid-cell to:', clampedSize + 'px');
          }
        }
      }
    }
  });

  editor.Components.addType('column-subcolumn', {
    model: {
      defaults: {
        type: 'column-subcolumn',
        tagName: 'div',
        attributes: { class: 'mui-column-subcolumn', 'data-subcolumn-id': '' },
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect, component) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));

            // Применяем стили к DOM
            el.style.width = `${clampedSize}px`;
            el.style.height = `${clampedSize}px`;
            el.style.minWidth = `${clampedSize}px`;
            el.style.minHeight = `${clampedSize}px`;
            el.style.aspectRatio = '1/1';

            // Сохраняем стили в модель GrapesJS
            component.setStyle({
              width: `${clampedSize}px`,
              height: `${clampedSize}px`,
              'min-width': `${clampedSize}px`,
              'min-height': `${clampedSize}px`,
              'aspect-ratio': '1/1'
            });

            console.log('Resized subcolumn to:', clampedSize + 'px');
          }
        }
      },
      init() {
        // Слушатель для сохранения стилей при изменении
        this.on('change:style', () => {
          console.log('Subcolumn styles changed:', this.getStyle());
        });

        this.on('change:attributes', () => {
          console.log('Subcolumn attributes changed:', this.getAttributes());
        });
      }
    }
  });

  editor.Components.addType('row-column', {
    model: {
      defaults: {
        type: 'row-column',
        tagName: 'div',
        attributes: { class: 'mui-row-column', 'data-column-id': '' },
        draggable: true,
        droppable: true,
        editable: true,
        selectable: true,
        resizable: {
          cr: true,
          bc: true,
          minDim: 50,
          maxDim: 1200,
          updateTarget: (el, rect, component) => {
            const width = rect.width || rect.w;
            const height = rect.height || rect.h;
            const size = Math.max(width, height);
            const clampedSize = Math.max(50, Math.min(1200, size));

            // Применяем стили к DOM
            el.style.width = `${clampedSize}px`;
            el.style.height = `${clampedSize}px`;
            el.style.minWidth = `${clampedSize}px`;
            el.style.minHeight = `${clampedSize}px`;
            el.style.aspectRatio = '1/1';

            // Сохраняем стили в модель GrapesJS
            component.setStyle({
              width: `${clampedSize}px`,
              height: `${clampedSize}px`,
              'min-width': `${clampedSize}px`,
              'min-height': `${clampedSize}px`,
              'aspect-ratio': '1/1'
            });

            console.log('Resized subcolumn to:', clampedSize + 'px');
          }
        }
      }
    }
  });

  editor.Components.addType('counter-value', {
    isComponent: (el) =>
      el.tagName === 'SPAN' && el.classList.contains('counter-value'),
    model: {
      defaults: {
        type: 'counter-value',
        tagName: 'span',
        attributes: { class: 'counter-value' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-increment', {
    isComponent: (el) =>
      el.tagName === 'BUTTON' && el.classList.contains('counter-increment'),
    model: {
      defaults: {
        type: 'counter-increment',
        tagName: 'button',
        attributes: { class: 'counter-increment', 'data-action': 'increment' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-decrement', {
    isComponent: (el) =>
      el.tagName === 'BUTTON' && el.classList.contains('counter-decrement'),
    model: {
      defaults: {
        type: 'counter-decrement',
        tagName: 'button',
        attributes: { class: 'counter-decrement', 'data-action': 'decrement' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-controls', {
    isComponent: (el) =>
      el.tagName === 'div' && el.classList.contains('counter-controls'),
    model: {
      defaults: {
        type: 'counter-controls',
        tagName: 'div',
        attributes: { class: 'counter-controls flex items-center space-x-2' },
        draggable: false,
        droppable: true,
        selectable: true
      }
    }
  });

  components.forEach((config) => {
    if (registeredTypes.has(config.type)) {
      console.warn(
        `Component type ${config.type} already registered, skipping.`
      );
      return;
    }

    let traits = config.traits || [];

    // Регистрация компонента
    editor.Components.addType(config.type, {
      isComponent: (el) => {
        const tagName = isComponentContent(config.content)
          ? config.content.tagName?.toUpperCase()
          : 'DIV';
        const className = isComponentContent(config.content)
          ? config.content.attributes?.class
          : config.type;

        return el.tagName === tagName && el.classList.contains(className);
      },
      model: {
        defaults: {
          type: config.type,
          tagName: isComponentContent(config.content)
            ? config.content.tagName
            : 'div',
          draggable: config.content.draggable || '.container-wrapper, div',
          droppable: config.content.droppable || false,
          attributes: isComponentContent(config.content)
            ? config.content.attributes || { class: config.type }
            : { class: config.type },
          components: isComponentContent(config.content)
            ? config.content.components
            : undefined,
          traits: traits,
          styles: config.styles,
          script: createUniversalScript(
            '${component.getId()}',
            config.script || '',
            traits
          ),
          'script-props': traits
            .map((trait) => trait.name || trait.id)
            .filter(Boolean),
          resizable: config.content.resizable
        },
        init() {
          // Применяем стили только один раз при инициализации
          applyInitialStyles(this, config.styleConfig);

          // Выполняем скрипт
          executeScript(this, config.script, editor);

          // Настраиваем обработчики для трейтов
          traits.forEach((trait) => {
            if (trait.changeProp) {
              this.on(`change:${trait.name}`, () => {
                const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
                const traitValue = this.getTrait(trait.name)?.getValue();
                this.addAttributes({ [attrName]: traitValue });
                executeScript(this, config.script, editor);
                this.view?.render();
              });
            }
          });
        }
      },
      view: {
        onRender() {
          // В view только выполняем скрипт, стили уже применены в model.init
          executeScript(this.model, config.script, editor);
          this.renderChildren();
        },

        // Добавляем обработчик удаления компонента для очистки appliedStyles
        onRemove() {
          appliedStyles.delete(this.model.getId());
        }
      }
    });

    // Регистрация блока
    if (config.block !== false) {
      editor.BlockManager.add(config.id, {
        label: config.label,
        content: {
          type: config.type,
          attributes: isComponentContent(config.content)
            ? config.content.attributes
            : { class: config.type }
        },
        category: config.category,
        media: config.icon,
        select: true
      });
    }

    registeredTypes.add(config.type);
  });
}
