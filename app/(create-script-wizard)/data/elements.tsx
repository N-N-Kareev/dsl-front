import { Editor } from 'grapesjs';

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
  options: { id: string; name: string; value: string }[];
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

// Base interface for Trait
interface BaseTrait {
  id: string;
  name: string;
  label: string;
  changeProp?: boolean;
}

interface TextTrait extends BaseTrait {
  type: 'text';
  value?: string;
}

interface NumberTrait extends BaseTrait {
  type: 'number';
  value?: number;
  min?: number;
  max?: number;
  units?: string[];
}

interface CheckboxTrait extends BaseTrait {
  type: 'checkbox';
  value?: boolean;
}

interface SelectTrait extends BaseTrait {
  type: 'select';
  options: { id: string; name: string; value: string }[];
  value?: string;
}

interface FileTrait extends BaseTrait {
  type: 'file';
  value?: string; // URL or path
}

interface IconTrait extends BaseTrait {
  type: 'select-icon';
  value?: string; // URL or path
}

interface ColorTrait extends BaseTrait {
  type: 'color';
  value?: string; // HEX, RGB, etc.
}

interface ButtonTrait extends BaseTrait {
  type: 'button';
  command: string; // Имя команды для выполнения
}

export type Trait =
  | TextTrait
  | NumberTrait
  | CheckboxTrait
  | SelectTrait
  | FileTrait
  | ColorTrait
  | ButtonTrait
  | IconTrait;

export interface ComponentContent {
  type?: string;
  tagName?: string;
  attributes?: Record<string, string>;
  content?: string;
  styles?: string;
  droppable?: boolean;
  draggable?: boolean;
  components?: ComponentContent[];
  editable?: boolean;
  selectable?: boolean;
  resizable?: {
    tl?: boolean; // Top-left corner
    tc?: boolean; // Top-center
    tr?: boolean; // Top-right
    cl?: boolean; // Center-left
    cr?: boolean; // Center-right
    bl?: boolean; // Bottom-left
    bc?: boolean; // Bottom-center
    br?: boolean; // Bottom-right
    minDim?: number; // Минимальная ширина/высота
    maxDim?: number; // Максимальная ширина/высота
    updateTarget?: (
      el: HTMLElement,
      rect: { width: number; height: number },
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

// Type guard to check if content is ComponentContent
export function isComponentContent(
  content: unknown
): content is ComponentContent {
  // Проверяем, что content существует и является объектом
  if (!content || typeof content !== 'object') {
    return false;
  }

  // Приводим content к объекту для безопасного доступа к свойствам
  const obj = content as Record<string, unknown>;

  // Проверяем наличие tagName (должно быть строкой) или components (должно быть массивом)
  return (
    (typeof obj.tagName === 'string' && obj.tagName !== '') ||
    (Array.isArray(obj.components) &&
      obj.components.every((item) => isComponentContent(item)))
  );
}

// Компоненты
export const components: ComponentConfig[] = [
  {
    id: 'container',
    type: 'container',
    label: 'Container',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: { class: 'container-wrapper' },
      components: [],
      droppable: true,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.07989 4 7.2V8M4 11V13M4 16V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.07989 20 7.2 20H8M11 20H13M16 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V16M20 13V11M20 8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H16M13 4H11" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    traits: [],
    styles: `
      .container-wrapper {
        min-width:800px;
        width:100%;
        max-width: auto;
        min-height:100%;
        height:100%;
        max-height:auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: var(--align, center);
        align-items: var(--align, center);
        box-sizing: border-box;
        border:1px solid #3D3AB8;
      }
    `,
    script: `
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
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '600px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['%', 'px', 'rem', 'vw', 'auto'],
              default: '100%'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'section',
    type: 'section',
    label: 'Section',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: { class: 'section-wrapper' },
      components: [
        {
          tagName: 'section',
          attributes: { class: 'section-inner', 'data-section-id': 'section1' },
          components: [
            {
              tagName: 'div',
              attributes: {
                class: 'section-header',
                'data-section-id': 'section1'
              },
              content: `
              <span class="section-title">Section 1</span>
              <span class="section-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            `,
              droppable: false,
              selectable: true,
              draggable: false
            },
            {
              tagName: 'div',
              attributes: {
                class: 'section-content',
                'data-section-id': 'section1'
              },
              draggable: false,
              droppable: true,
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
                updateTarget: (el, rect, component) => {
                  console.log('Resizing triggered for element:', el);
                  console.log('New dimensions:', rect);
                  el.style.height = rect.h + 'px';
                  console.log(`Section-content resized to height: ${rect.h}px`);

                  // Получаем родительский компонент (section-wrapper)
                  const parentModel = component?.closest?.(
                    (c) => c.get('type') === 'section'
                  );
                  if (!parentModel || !parentModel.getAttributes) {
                    console.error(
                      'Parent model not found or getAttributes not available:',
                      parentModel
                    );
                    return;
                  }

                  // Обновляем высоту в data-sections
                  const sectionId = el.getAttribute('data-section-id');
                  let sectionsAttr =
                    parentModel.getAttributes()['data-sections'] || '[]';
                  let sections = JSON.parse(sectionsAttr);
                  sections = sections.map((section: { id: string | null }) =>
                    section.id === sectionId
                      ? { ...section, height: '${rect.h}px' }
                      : section
                  );
                  parentModel.set('attributes', {
                    ...parentModel.getAttributes(),
                    'data-sections': JSON.stringify(sections)
                  });
                  console.log(
                    'Updated data-sections with new height:',
                    sections
                  );
                }
              }
            }
          ]
        }
      ],
      droppable: false,
      editable: true,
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
        id: 'sections',
        name: 'sections',
        type: 'list',
        label: 'Sections',
        changeProp: true,
        value: JSON.stringify([
          {
            id: 'section1',
            title: 'Option 1',
            value: 'option1',
            label: 'Option 1',
            collapsed: false,
            height: '100px' // Добавляем начальную высоту
          },
          {
            id: 'section2',
            title: 'Option 2',
            value: 'option2',
            label: 'Option 2',
            collapsed: false,
            height: '100px' // Добавляем начальную высоту
          }
        ]),
        options: {
          item: [
            {
              id: 'title',
              name: 'title',
              label: 'Section Title',
              type: 'text',
              changeProp: true
            },
            {
              id: 'collapsed',
              name: 'collapsed',
              label: 'Collapsed',
              type: 'checkbox',
              changeProp: true,
              value: false
            }
          ]
        }
      }
    ],
    styles: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap');
    .section-wrapper {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px;
      background-color: transparent !important;
      overflow-y: auto;
      width: 100%;
      box-sizing: border-box;
      position: relative; /* Для ресайзинга .section-wrapper, если нужно */
      font-family: Montserrat;
    }

    .section-inner {
      display: flex;
      flex-direction: column;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px;
    }

    .section-title {
      font-size: 20px;
      font-weight: bold;
      color: #FFFFFF;
    }

    .section-toggle {
      cursor: pointer;
    }

    .section-content {
      display: flex;
      flex-direction: column;
      padding: 16px;
      background-color: var(--bg-color, #3D3AB899);
      border-radius: 6px;
      min-height: 100px; /* Минимальная высота для пустого контента */
      position: relative; /* Необходимо для ресайзинга */
      width: 100%; /* По умолчанию полная ширина */
      box-sizing: border-box;
      overflow: visible; /* Убедитесь, что маркеры не обрезаются */
      height:auto;
    }

    .section-content.collapsed {
      display: none !important;
    }

    /* Tablet (≤ 992px) */
    @media (max-width: 992px) {
      .section-wrapper {
        padding: 12px;
        gap: 6px;
      }
      .section-header {
        padding: 6px;
      }
      .section-title {
        font-size: 18px;
      }
      .section-content {
        padding: 12px;
      }
    }

    /* Mobile (≤ 768px) */
    @media (max-width: 768px) {
      .section-wrapper {
        padding: 8px;
        gap: 4px;
        border-radius: 6px;
        border: 1px solid #3D3AB8;
      }
      .section-header {
        padding: 4px;
      }
      .section-title {
        font-size: 16px;
      }
      .section-content {
        padding: 8px;
      }
      .section-toggle svg {
        width: 12px;
        height: 12px;
      }
    }

    /* Стилизация маркеров ресайзинга */
    .gjs-resizer {
      background-color: #3D3AB8;
      border: 2px solid #FFFFFF;
      z-index: 1000;
    }`,
    //     script: `
    // function updateSection(model) {
    //   console.log('updateSection called:', model.changed);
    //   const wrapper = model.getEl();
    //   if (!wrapper || !(wrapper instanceof HTMLElement)) {
    //     console.error('No wrapper element or not an HTMLElement:', wrapper);
    //     return;
    //   }
    //   console.log('Wrapper element:', wrapper);

    //   // Получаем данные секций из атрибута data-sections
    //   let sections = [];
    //   try {
    //     const sectionsAttr = model.getAttributes()['data-sections'] || '[]';
    //     sections = JSON.parse(sectionsAttr);
    //   } catch (e) {
    //     console.error('Invalid JSON in data-sections attribute:', e);
    //     return;
    //   }

    //   // Если data-sections пуст, синхронизируем с начальной структурой
    //   if (sections.length === 0) {
    //     sections = [
    //       { id: 'section1', title: 'Section 1', value: 'section1', label: 'Section 1', collapsed: false }
    //     ];
    //     model.set('attributes', {
    //       ...model.getAttributes(),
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
    //         height: section.height || 'auto' // Сохраняем высоту, если она была задана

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
    //         <div class="section-content \${section.collapsed ? 'collapsed' : ''}" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false" data-gjs-droppable="true">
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
    //             const currentAttributes = model.getAttributes();
    //             model.set('attributes', { ...currentAttributes, 'data-sections': JSON.stringify(newSections) });
    //             console.log('data-sections attribute updated:', newSections);
    //             console.log('New data-sections value:', model.getAttributes()['data-sections']);
    //             // Вызываем событие для обновления DOM
    //             model.trigger('change:attributes');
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
    // if (model && model.getEl()) {
    //   model.on('load', () => {
    //     console.log('Model loaded, initializing section');
    //     updateSection(model);
    //   });

    //   model.on('change:attributes', () => {
    //     console.log('Attributes changed, updating section');
    //     updateSection(model);
    //   });

    //   model.on('component:update component:add component:remove', () => {
    //     console.log('Component updated, added or removed, updating section');
    //     updateSection(model);
    //   });
    // } else {
    //   console.error('Model or element not available during initialization');
    // }
    // `,
    script: `function updateSection(model) {
  // Проверяем, что скрипт не выполняется на сервере
  if (typeof window === 'undefined') {
    console.warn('updateSection: Skipping execution on server-side');
    return;
  }

  console.log('updateSection called:', model?.changed);
  const wrapper = model?.getEl?.();
  if (!wrapper || !(wrapper instanceof HTMLElement)) {
    console.error('No wrapper element or not an HTMLElement:', wrapper);
    return;
  }
  console.log('Wrapper element:', wrapper);

  // Получаем данные секций из атрибута data-sections
  let sections = [];
  try {
    const sectionsAttr = model.getAttributes?.()['data-sections'] || '[]';
    sections = JSON.parse(sectionsAttr);
  } catch (e) {
    console.error('Invalid JSON in data-sections attribute:', e);
    return;
  }

  // Если data-sections пуст, синхронизируем с начальной структурой
  if (sections.length === 0) {
    sections = [
      { id: 'section1', title: 'Section 1', value: 'section1', label: 'Section 1', collapsed: false, height: '100px' }
    ];
    model.set?.('attributes', {
      ...model.getAttributes?.(),
      'data-sections': JSON.stringify(sections)
    });
    console.log('Initialized data-sections:', sections);
  }

  // Нормализуем данные секций
  sections = sections.map((section, index) => ({
    ...section,
    id: section.id || \`section\${index + 1}\`,
    title: section.label || section.title || \`Section \${index + 1}\`,
    value: section.value || \`section\${index + 1}\`,
    label: section.label || section.title || \`Section \${index + 1}\`,
    collapsed: section.collapsed !== undefined ? section.collapsed : false,
    height: section.height || '100px' // Устанавливаем высоту по умолчанию
  }));
  console.log('Sections from data-sections:', sections);

  // Сохраняем существующий контент .section-content
  const contentMap = new Map();
  wrapper.querySelectorAll('.section-content').forEach(contentEl => {
    const sectionId = contentEl.getAttribute('data-section-id');
    if (sectionId) {
      contentMap.set(sectionId, Array.from(contentEl.childNodes));
      console.log(\`Saved content for section \${sectionId}\`, contentMap.get(sectionId));
    }
  });

  // Обновляем DOM
  const currentSections = Array.from(wrapper.querySelectorAll('.section-inner'));
  if (currentSections.length !== sections.length || sections.some((s, i) => s.id !== currentSections[i]?.getAttribute('data-section-id'))) {
    console.log('Rebuilding DOM due to missing or mismatched sections');
    wrapper.innerHTML = '';
    sections.forEach(section => {
      console.log(\`Creating section \${section.id}\`);
      const sectionEl = document.createElement('section');
      sectionEl.className = 'section-inner';
      sectionEl.setAttribute('data-section-id', section.id);
      sectionEl.setAttribute('draggable', 'false');
      sectionEl.setAttribute('data-gjs-draggable', 'false');
      sectionEl.innerHTML = \`
        <div class="section-header" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false">
          <span class="section-title">\${section.title}</span>
          <span class="section-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </div>
        <div class="section-content \${section.collapsed ? 'collapsed' : ''}" data-section-id="\${section.id}" draggable="false" data-gjs-draggable="false" data-gjs-droppable="true" data-gjs-resizable="true" style="height: \${section.height};">
        </div>
      \`;
      wrapper.appendChild(sectionEl);

      // Восстанавливаем сохранённый контент
      const contentEl = sectionEl.querySelector('.section-content');
      if (contentEl && contentMap.has(section.id)) {
        const savedContent = contentMap.get(section.id);
        console.log(\`Restoring content for section \${section.id}\`, savedContent);
        savedContent.forEach(node => contentEl.appendChild(node));
      }

      // Применяем настройки resizable к .section-content
      if (contentEl && model?.editor) {
        model.editor.getWrapper().find(contentEl).forEach(comp => {
          comp.set({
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
              updateTarget: (el, rect, component) => {
                console.log('Resizing triggered for element:', el);
                console.log('New dimensions:', rect);
                el.style.height = \`\${rect.h}px\`;
                console.log(\`Section-content resized to height: \${rect.h}px\`);

                // Получаем родительский компонент (section-wrapper)
                const parentModel = component?.closest?.(c => c.get('type') === 'section');
                if (!parentModel || !parentModel.getAttributes) {
                  console.error('Parent model not found or getAttributes not available:', parentModel);
                  return;
                }

                // Обновляем высоту в data-sections
                const sectionId = el.getAttribute('data-section-id');
                let sectionsAttr = parentModel.getAttributes()['data-sections'] || '[]';
                let sections = JSON.parse(sectionsAttr);
                sections = sections.map(section =>
                  section.id === sectionId ? { ...section, height: \`\${rect.h}px\` } : section
                );
                parentModel.set('attributes', {
                  ...parentModel.getAttributes(),
                  'data-sections': JSON.stringify(sections)
                });
                console.log('Updated data-sections with new height:', sections);
              }
            }
          });
        });
      }
    });
  }

  // Обновляем состояние секций и добавляем обработчики
  wrapper.querySelectorAll('.section-inner').forEach(sectionEl => {
    const sectionId = sectionEl.getAttribute('data-section-id');
    const sectionData = sections.find(s => s.id === sectionId);
    if (sectionData) {
      const titleEl = sectionEl.querySelector('.section-title');
      const content = sectionEl.querySelector('.section-content');
      const toggle = sectionEl.querySelector('.section-toggle');

      if (titleEl && titleEl.textContent !== sectionData.title) {
        console.log(\`Updating title for section \${sectionId}: \${sectionData.title}\`);
        titleEl.textContent = sectionData.title;
      }

      if (content && toggle) {
        content.classList.toggle('collapsed', sectionData.collapsed);
        toggle.classList.toggle('collapsed', sectionData.collapsed);
        console.log(\`Section \${sectionId} collapsed state: \${sectionData.collapsed}\`);

        // Устанавливаем высоту из данных секции
        content.style.height = sectionData.height;

        // Запрещаем перетаскивание для дочерних компонентов
        content.querySelectorAll('[data-gjs-type]').forEach(child => {
          child.setAttribute('draggable', 'false');
          child.setAttribute('data-gjs-draggable', 'false');
          console.log(\`Set draggable=false for child component in section \${sectionId}\`, child);
        });

        // Удаляем старый обработчик
        if (toggle._clickHandler) {
          toggle.removeEventListener('click', toggle._clickHandler);
        }

        // Добавляем новый обработчик
        toggle._clickHandler = () => {
          console.log(\`Toggle clicked for section \${sectionId}\`);
          const newSections = sections.map(s =>
            s.id === sectionId ? { ...s, collapsed: !s.collapsed } : s
          );
          try {
            // Обновляем атрибут data-sections
            const currentAttributes = model.getAttributes?.();
            model.set?.('attributes', { ...currentAttributes, 'data-sections': JSON.stringify(newSections) });
            console.log('data-sections attribute updated:', newSections);
            console.log('New data-sections value:', model.getAttributes?.()['data-sections']);
            // Вызываем событие для обновления DOM
            model.trigger?.('change:attributes');
          } catch (e) {
            console.error('Error updating data-sections attribute:', e);
          }
        };
        toggle.addEventListener('click', toggle._clickHandler);
      } else {
        console.warn(\`Section \${sectionId} missing content or toggle element\`);
      }
    } else {
      console.log(\`Removing section \${sectionId} from DOM as it is not in trait\`);
      sectionEl.remove();
    }
  });
}

// Инициализация
if (typeof window !== 'undefined' && model && model.getEl?.()) {
  model.on?.('load', () => {
    console.log('Model loaded, initializing section');
    updateSection(model);
  });

  model.on?.('change:attributes', () => {
    console.log('Attributes changed, updating section');
    updateSection(model);
  });

  model.on?.('component:update component:add component:remove', () => {
    console.log('Component updated, added or removed, updating section');
    updateSection(model);
  });
} else {
  console.error('Model or element not available during initialization');
}`,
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
              default: '100vw'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px', 'rem', 'vw', 'auto'],
              default: '100vw'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', 'rem', 'vh', 'auto'],
              default: '50vh'
            },
            {
              id: 'min-height',
              name: 'Min Height',
              property: 'min-height',
              type: 'number',
              units: ['px', 'rem', 'vh', 'auto'],
              default: '50vh'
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
              id: 'border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: '#3D3AB8',
              selector: '.section-wrapper'
            },
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 1,
              selector: '.section-wrapper'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 6,
              selector: '.section-wrapper'
            }
          ]
        }
      ]
    }
  },
  {
    id: 'row',
    type: 'row',
    label: 'Row',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-row-wrapper',
        'data-component-id': 'row',
        'data-row-height': '120px'
      },
      components: [],
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        bc: true,
        minDim: 50,
        maxDim: 800,
        updateTarget: (el, rect, component) => {
          console.log('Resizing Row triggered for element:', el);
          console.log('New dimensions:', rect);
          el.style.height = `${rect.h}px`;
          console.log(`Row resized to height: ${rect.h}px`);

          component.set('attributes', {
            ...component.getAttributes(),
            'data-row-height': `${rect.h}px`
          });
          console.log(
            'Updated data-row-height:',
            component.getAttributes()['data-row-height']
          );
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
        type: 'checkbox',
        label: 'Scrollable',
        value: false,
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
      </svg>`
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
      </svg>`
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
      </svg>`
          },
          {
            value: 'space-between',
            label: 'Space Between',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
      </svg>`
          },
          {
            value: 'space-around',
            label: 'Space Around',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
</svg>
`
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
      </svg>`
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 19H0L0 17H20V19Z" fill="white"/>
        <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
        <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
      </svg>`
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
        <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
        <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
      </svg>`
          },
          {
            value: 'stretch',
            label: 'Stretch',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
        <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
        <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
      </svg>`
          }
        ],
        value: 'stretch',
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
      }
    ],
    styles: `
    .mui-row-wrapper {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      gap: var(--spacing, 16px);
      padding: 16px;
      background-color: #3D3AB84D;
      border: 2px solid #3D3AB8;
      border-radius: 8px;
      min-height: 120px;
      width: var(--row-width, 620px); /* Фиксированная ширина для 4 ячеек при min */
      box-sizing: border-box;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      font-family: 'Roboto', sans-serif;
      overflow-x: var(--scrollable, hidden);
      overflow-y: visible !important;
      justify-content: var(--main-axis-alignment, flex-start);
      align-items: var(--cross-axis-alignment, stretch);
      position: relative;
      -webkit-overflow-scrolling: touch; /* Плавная прокрутка на мобильных */
      scrollbar-width: none; /* Для Firefox */
      -ms-overflow-style: none; /* Для IE/Edge */
    }
    .mui-row-wrapper::-webkit-scrollbar {
      display: none;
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
      flex: 0 0 auto; /* Отключаем растяжение подколонок */
      width: var(--cell-size, 135px);
      height: var(--cell-size, 135px); /* Гарантируем квадратную форму */
      min-width: var(--cell-size, 135px);
      min-height: var(--cell-size, 135px);
      aspect-ratio: 1/1 !important;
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
        gap: calc(var(--spacing, 16px) / 2);
        width: auto; /* Адаптивная ширина на мобильных */
      }
      .mui-column-subcolumn {
        width: var(--cell-size, 135px);
        height: var(--cell-size, 135px);
        min-width: var(--cell-size, 135px);
        min-height: var(--cell-size, 135px);
      }
    }
  `,
    script: `
    let subcolumnCounter = 0;
    function updateRow(model) {
      console.log('updateRow called:', model.changed);
      const wrapper = model.getEl();
      if (!wrapper) {
        console.error('Wrapper element not found');
        return;
      }
      const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '4');
      const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
      const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
      const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
      const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
      const minMax = model.getTrait('minMax')?.getValue() || 'min';
      const cellSize = minMax === 'min' ? 135 : 270;

      // Рассчитываем ширину контейнера для ровно 4 ячеек
      const fixedSubcolumns = 4; // Фиксированное количество ячеек для расчёта ширины
      const rowWidth = (fixedSubcolumns * cellSize) + ((fixedSubcolumns - 1) * spacing) + (2 * 16);

      console.log('Row config:', { subcolumns, spacing, scrollable, mainAxisAlignment, crossAxisAlignment, minMax, rowWidth });

      // Устанавливаем стили для родительского контейнера
      wrapper.style.gap = \`\${spacing}px\`;
      wrapper.style.overflowX = scrollable;
      wrapper.style.setProperty('--cell-size', \`\${cellSize}px\`);
      wrapper.style.setProperty('--row-width', \`\${rowWidth}px\`);
      wrapper.style.justifyContent = mainAxisAlignment;
      wrapper.style.alignItems = crossAxisAlignment;
      wrapper.style.height = 'auto'; // Позволяем родителю подстраиваться под содержимое
      wrapper.style.minHeight = \`\${cellSize + 32}px\`; // Учитываем padding (16px сверху и снизу)

      // Применяем размеры к подколонкам
      const subcolumnElements = model.find('.mui-column-subcolumn');
      subcolumnElements.forEach(subcol => {
        const el = subcol.getEl();
        el.style.width = \`\${cellSize}px\`;
        el.style.height = \`\${cellSize}px\`; // Гарантируем квадратную форму
        el.style.minWidth = \`\${cellSize}px\`;
        el.style.minHeight = \`\${cellSize}px\`;
        el.style.aspectRatio = '1/1'; // Принудительно задаём квадратное соотношение
      });

      const currentSubcolumns = subcolumnElements.length;
      console.log('Current subcolumns:', currentSubcolumns);
      if (subcolumns > currentSubcolumns) {
        // Ограничиваем добавление ячеек, если scrollable = false
        const maxSubcolumns = scrollable ? subcolumns : Math.min(subcolumns, fixedSubcolumns);
        for (let i = currentSubcolumns; i < maxSubcolumns; i++) {
          subcolumnCounter++;
          model.append({
            type: 'column-subcolumn',
            tagName: 'div',
            attributes: {
              class: 'mui-column-subcolumn',
              'data-subcolumn-id': \`subcolumn-\${subcolumnCounter}\`,
              style: \`width: \${cellSize}px; height: \${cellSize}px; min-width: \${cellSize}px; min-height: \${cellSize}px; aspect-ratio: 1/1;\`
            },
            draggable: false,
            droppable: true,
            editable: true,
            selectable: true
          });
          console.log('Added subcolumn:', subcolumnCounter);
        }
        if (!scrollable && subcolumns > fixedSubcolumns) {
          console.log('Limiting subcolumns to 4 as scrollable is false');
          model.getTrait('subcolumns').setValue(fixedSubcolumns);
        }
      } else if (subcolumns < currentSubcolumns) {
        const subcolumnsToRemove = model.find('.mui-column-subcolumn').slice(subcolumns);
        subcolumnsToRemove.forEach(subcol => subcol.remove());
        console.log('Removed subcolumns:', currentSubcolumns - subcolumns);
      }
    }
    function addRowColumn({ component, editor }) {
      console.log('add-row-column command triggered');
      if (!component || component.get('type') !== 'row') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
        return;
      }
      const subcolumnsTrait = component.getTrait('subcolumns');
      const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
      const scrollable = component.getTrait('scrollable')?.getValue();
      if (!scrollable && currentSubcolumns >= 4) {
        editor.Modal.open({ title: 'Warning', content: 'Cannot add more than 4 columns unless Scrollable is enabled.' });
        return;
      }
      subcolumnsTrait.setValue(currentSubcolumns + 1);
      console.log('Incremented subcolumns to:', currentSubcolumns + 1);
      updateRow(component);
      editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
    }
    function removeRowColumn({ component, editor }) {
      console.log('remove-row-column command triggered');
      if (!component || component.get('type') !== 'row') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
        return;
      }
      const subcolumnsTrait = component.getTrait('subcolumns');
      const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
      if (currentSubcolumns <= 1) {
        editor.Modal.open({ title: 'Warning', content: 'At least one column is required.' });
        return;
      }
      subcolumnsTrait.setValue(currentSubcolumns - 1);
      console.log('Decremented subcolumns to:', currentSubcolumns - 1);
      updateRow(component);
      editor.Modal.open({ title: 'Success', content: 'Column removed successfully!' });
    }
    editor.Components.addType('column-subcolumn', {
      model: {
        defaults: {
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: { class: 'mui-column-subcolumn', 'data-subcolumn-id': '' },
          draggable: true,
          droppable: true,
          editable: true,
          selectable: true
        }
      }
    });
    editor.Commands.add('add-row-column', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        addRowColumn({ component, editor });
      }
    });
    editor.Commands.add('remove-row-column', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        removeRowColumn({ component, editor });
      }
    });
    if (model && model.getEl()) {
      console.log('Initial updateRow call');
      updateRow(model);
    }
    model.on('change:subcolumns change:spacing change:scrollable change:main-axis-alignment change:cross-axis-alignment change:minMax', () => {
      console.log('Trait changed, updating row');
      updateRow(model);
    });
    model.on('change:attributes', () => {
      console.log('Attributes changed, updating row height');
      const wrapper = model.getEl();
      if (wrapper) {
        const rowHeight = 'auto';
        wrapper.style.height = rowHeight;
        console.log('Updated row height:', rowHeight);
      }
    });
  `,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'column',
    type: 'column',
    label: 'Column',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-column-wrapper',
        'data-component-id': 'column'
      },
      components: [],
      droppable: true,
      editable: true,
      selectable: true
    },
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
        value: 4, // Изменено на 4 по аналогии с Row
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
        type: 'checkbox',
        label: 'Scrollable',
        value: false,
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
      </svg>`
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
      </svg>`
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 20V15H15V5H18V0H20V20H18ZM0 20V0H2V5H5V15H2V20H0Z" fill="white"/>
      </svg>`
          },
          {
            value: 'space-between',
            label: 'Space Between',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM13 15V5H16V15H13ZM4 15V5H7V15H4Z" fill="white"/>
      </svg>`
          },
          {
            value: 'space-around',
            label: 'Space Around',
            icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18 20V0H20V20H18ZM0 20V0H2V20H0ZM11 15V10V5H14V15H11ZM6 15V10V5H9V10V15H6Z" fill="white"/>
</svg>
`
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
      </svg>`
          },
          {
            value: 'center',
            label: 'Center',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 19H0L0 17H20V19Z" fill="white"/>
        <path d="M20 2L0 2L0 0L20 0V2Z" fill="white"/>
        <path d="M11 17V12V7H14V12V17H11ZM7 17V12V7H10V12V17H7Z" fill="white"/>
      </svg>`
          },
          {
            value: 'flex-end',
            label: 'End',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
        <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
        <path d="M10 2L10 9.5V17H7L7 9.5L7 2H10ZM14 2V9.5L14 17H11V9.5L11 2H14Z" fill="white"/>
      </svg>`
          },
          {
            value: 'stretch',
            label: 'Stretch',
            icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0L20 0V2L0 2V0Z" fill="white"/>
        <path d="M0 17L20 17V19L0 19V17Z" fill="white"/>
        <path d="M10 4L10 9.5V15H7L7 9.5L7 4H10ZM14 4L14 9.5V15H11V9.5L11 4H14Z" fill="white"/>
      </svg>`
          }
        ],
        value: 'stretch',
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
      }
    ],
    styles: `
    .mui-column-wrapper {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      gap: var(--spacing, 16px);
      padding: 16px;
      background-color: #3D3AB84D;
      border: 2px solid #3D3AB8;
      border-radius: 8px;
      height: var(--column-height, 620px); /* Фиксированная высота для 4 ячеек при min */
      width: 120px;
      box-sizing: border-box;
      font-family: 'Roboto', sans-serif;
      overflow-y: var(--scrollable, hidden);
      justify-content: var(--main-axis-alignment, flex-start);
      align-items: var(--cross-axis-alignment, stretch);
      position: relative;
      -webkit-overflow-scrolling: touch; /* Плавная прокрутка на мобильных */
      scrollbar-width: none; /* Для Firefox */
      -ms-overflow-style: none; /* Для IE/Edge */
    }
    .mui-column-wrapper::-webkit-scrollbar {
      display: none;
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
      flex: 0 0 auto; /* Отключаем растяжение ячеек */
      width: var(--cell-size, 135px);
      height: var(--cell-size, 135px); /* Гарантируем квадратную форму */
      min-width: var(--cell-size, 135px);
      min-height: var(--cell-size, 135px);
      aspect-ratio: 1/1 !important;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;
    }
    .mui-row-column:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
    }
    @media (max-width: 600px) {
      .mui-column-wrapper {
        gap: calc(var(--spacing, 16px) / 2);
        height: auto; /* Адаптивная высота на мобильных */
      }
      .mui-row-column {
        width: var(--cell-size, 135px);
        height: var(--cell-size, 135px);
        min-width: var(--cell-size, 135px);
        min-height: var(--cell-size, 135px);
      }
    }
  `,
    script: `
    let columnCounter = 0;
    function updateColumn(model) {
      console.log('updateColumn called:', model.changed);
      const wrapper = model.getEl();
      if (!wrapper) {
        console.error('Wrapper element not found');
        return;
      }
      const info = editor.Components.getType('row-column');
      console.log(info);
      const columns = parseInt(model.getTrait('columns')?.getValue() || '4');
      const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
      const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
      const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
      const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
      const minMax = model.getTrait('minMax')?.getValue() || 'min';
      const cellSize = minMax === 'min' ? 135 : 270;

      // Рассчитываем высоту контейнера для ровно 4 ячеек
      const fixedColumns = 4; // Фиксированное количество ячеек для расчёта высоты
      const columnHeight = (fixedColumns * cellSize) + ((fixedColumns - 1) * spacing) + (2 * 16);

      console.log('Column config:', { columns, spacing, scrollable, mainAxisAlignment, crossAxisAlignment, minMax, columnHeight });

      // Устанавливаем стили для родительского контейнера
      wrapper.style.gap = \`\${spacing}px\`;
      wrapper.style.overflowY = scrollable;
      wrapper.style.setProperty('--cell-size', \`\${cellSize}px\`);
      wrapper.style.setProperty('--column-height', \`\${columnHeight}px\`);
      wrapper.style.justifyContent = mainAxisAlignment;
      wrapper.style.alignItems = crossAxisAlignment;
      wrapper.style.width = 'auto'; // Позволяем ширине подстраиваться под содержимое
      wrapper.style.minWidth = \`\${cellSize + 32}px\`; // Учитываем padding (16px слева и справа)

      // Применяем размеры к ячейкам
      const columnElements = model.find('.mui-row-column');
      columnElements.forEach(col => {
        const el = col.getEl();
        el.style.width = \`\${cellSize}px\`;
        el.style.height = \`\${cellSize}px\`; // Гарантируем квадратную форму
        el.style.minWidth = \`\${cellSize}px\`;
        el.style.minHeight = \`\${cellSize}px\`;
        el.style.aspectRatio = '1/1'; // Принудительно задаём квадратное соотношение
      });

      const currentColumns = columnElements.length;
      console.log('Current columns:', currentColumns);
      if (columns > currentColumns) {
        // Ограничиваем добавление ячеек, если scrollable = false
        const maxColumns = scrollable ? columns : Math.min(columns, fixedColumns);
        for (let i = currentColumns; i < maxColumns; i++) {
          columnCounter++;
          model.append({
            type: 'row-column',
            tagName: 'div',
            attributes: {
              class: 'mui-row-column',
              'data-column-id': \`column-\${columnCounter}\`,
              style: \`width: \${cellSize}px; height: \${cellSize}px; min-width: \${cellSize}px; min-height: \${cellSize}px; aspect-ratio: 1/1;\`
            },
            draggable: false,
            droppable: true,
            editable: true,
            selectable: true
          });
          console.log('Added column:', columnCounter);
        }
        if (!scrollable && columns > fixedColumns) {
          console.log('Limiting columns to 4 as scrollable is false');
          model.getTrait('columns').setValue(fixedColumns);
        }
      } else if (columns < currentColumns) {
        const columnsToRemove = model.find('.mui-row-column').slice(columns);
        columnsToRemove.forEach(col => col.remove());
        console.log('Removed columns:', currentColumns - columns);
      }
    }
    function addRowColumn({ component, editor }) {
      console.log('add-row-column command triggered');
      if (!component || component.get('type') !== 'column') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
        return;
      }
      const columnsTrait = component.getTrait('columns');
      const currentColumns = parseInt(columnsTrait.getValue() || '0');
      const scrollable = component.getTrait('scrollable')?.getValue();
      if (!scrollable && currentColumns >= 4) {
        editor.Modal.open({ title: 'Warning', content: 'Cannot add more than 4 rows unless Scrollable is enabled.' });
        return;
      }
      columnsTrait.setValue(currentColumns + 1);
      console.log('Incremented columns to:', currentColumns + 1);
      updateColumn(component);
      editor.Modal.open({ title: 'Success', content: 'Row added successfully!' });
    }
    function removeRowColumn({ component, editor }) {
      console.log('remove-row-column command triggered');
      if (!component || component.get('type') !== 'column') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
        return;
      }
      const columnsTrait = component.getTrait('columns');
      const currentColumns = parseInt(columnsTrait.getValue() || '0');
      if (currentColumns <= 1) {
        editor.Modal.open({ title: 'Warning', content: 'At least one row is required.' });
        return;
      }
      columnsTrait.setValue(currentColumns - 1);
      console.log('Decremented columns to:', currentColumns - 1);
      updateColumn(component);
      editor.Modal.open({ title: 'Success', content: 'Row removed successfully!' });
    }
    editor.Components.addType('row-column', {
      model: {
        defaults: {
          type: 'row-column',
          tagName: 'div',
          attributes: { class: 'mui-row-column', 'data-column-id': '' },
          draggable: true,
          droppable: true,
          editable: true,
          selectable: true
        }
      }
    });
    editor.Commands.add('add-row-column', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        addRowColumn({ component, editor });
      }
    });
    editor.Commands.add('remove-row-column', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        removeRowColumn({ component, editor });
      }
    });
    if (model && model.getEl()) {
      console.log('Initial updateColumn call');
      updateColumn(model);
    }
    model.on('change:columns change:spacing change:scrollable change:main-axis-alignment change:cross-axis-alignment change:minMax', () => {
      console.log('Trait changed, updating column');
      updateColumn(model);
    });
  `,
    styleConfig: {
      sectors: []
    }
  },
  //   {
  //     id: 'column',
  //     type: 'column',
  //     label: 'Column',
  //     category: 'Templates',
  //     content: {
  //       tagName: 'div',
  //       attributes: {
  //         class: 'mui-column-wrapper',
  //         'data-component-id': 'column'
  //       },
  //       components: [],
  //       droppable: true,
  //       editable: true,
  //       selectable: true
  //     },
  //     block: true,
  //     icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path opacity="0.4" d="M18.9 12.5L3.1 12.5C1.6 12.5 1 13.14 1 14.73L1 18.77C1 20.36 1.6 21 3.1 21H18.9C20.4 21 21 20.36 21 18.77V14.73C21 13.14 20.4 12.5 18.9 12.5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  // <path d="M18.9 1L3.1 1C1.6 1 1 1.64 1 3.23L1 7.27C1 8.86 1.6 9.5 3.1 9.5L18.9 9.5C20.4 9.5 21 8.86 21 7.27V3.23C21 1.64 20.4 1 18.9 1Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  // </svg>`,
  //     traits: [
  //       {
  //         id: 'columns',
  //         name: 'columns',
  //         type: 'number',
  //         label: 'Number of Rows',
  //         min: 1,
  //         max: 12,
  //         value: 1,
  //         changeProp: true
  //       },
  //       {
  //         id: 'spacing',
  //         name: 'spacing',
  //         type: 'number',
  //         label: 'Gap',
  //         min: 0,
  //         max: 32,
  //         value: 16,
  //         changeProp: true
  //       },
  //       {
  //         id: 'scrollable',
  //         name: 'scrollable',
  //         type: 'checkbox',
  //         label: 'Scrollable',
  //         value: false,
  //         changeProp: true
  //       },
  //       {
  //         id: 'main-axis-alignment',
  //         name: 'main-axis-alignment',
  //         type: 'select',
  //         label: 'Main Axis Alignment',
  //         options: [
  //           { value: 'flex-start', label: 'Start' },
  //           { value: 'center', label: 'Center' },
  //           { value: 'flex-end', label: 'End' },
  //           { value: 'space-between', label: 'Space Between' },
  //           { value: 'space-around', label: 'Space Around' },
  //           { value: 'space-evenly', label: 'Space Evenly' }
  //         ],
  //         value: 'flex-start',
  //         changeProp: true
  //       },
  //       {
  //         id: 'cross-axis-alignment',
  //         name: 'cross-axis-alignment',
  //         type: 'select',
  //         label: 'Cross Axis Alignment',
  //         options: [
  //           { value: 'flex-start', label: 'Start' },
  //           { value: 'center', label: 'Center' },
  //           { value: 'flex-end', label: 'End' },
  //           { value: 'stretch', label: 'Stretch' }
  //         ],
  //         value: 'stretch',
  //         changeProp: true
  //       }
  //     ],
  //     styles: `
  //     .mui-column-wrapper {
  //       display: flex;
  //       flex-direction: column;
  //       flex-wrap: nowrap;
  //       gap: var(--spacing, 16px);
  //       padding: 16px;
  //       background-color: #3D3AB84D;
  //       border: 2px solid #3D3AB8;
  //       border-radius: 8px;
  //       min-height: 120px;
  //       width: 120px;
  //       box-sizing: border-box;
  //       font-family: 'Roboto', sans-serif;
  //       overflow-y: var(--scrollable, hidden);
  //       justify-content: var(--main-axis-alignment, flex-start);
  //       align-items: var(--cross-axis-alignment, stretch);
  //     }
  //     .mui-row-column {
  //       background-color: #3D3AB84D;
  //       border: 2px solid #3D3AB8;
  //       color: #ffffff;
  //       padding: 16px;
  //       border-radius: 4px;
  //       min-height: 80px;
  //       box-sizing: border-box;
  //       transition: transform 0.2s, box-shadow 0.2s;
  //     }
  //     .mui-row-column:hover {
  //       transform: translateY(-2px);
  //     }
  //     @media (max-width: 600px) {
  //       .mui-row-wrapper {
  //         gap: calc(var(--spacing, 16px) / 2);
  //       }
  //     }
  //   `,
  //     styleConfig: {
  //       sectors: []
  //     },
  //     script: `
  //     let columnCounter = 0;
  //     function updateColumn(model) {
  //       console.log('updateColumn called:', model.changed);
  //       const wrapper = model.getEl();
  //       if (!wrapper) {
  //         console.error('Wrapper element not found');
  //         return;
  //       }
  //       const columns = parseInt(model.getTrait('columns')?.getValue() || '4');
  //       const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //       const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
  //       const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  //       const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  //       console.log('Column config:', { columns, spacing, scrollable, mainAxisAlignment, crossAxisAlignment });
  //       wrapper.style.gap = \`\${spacing}px\`;
  //       wrapper.style.overflowY = scrollable;
  //       wrapper.style.justifyContent = mainAxisAlignment;
  //       wrapper.style.alignItems = crossAxisAlignment;
  //       const currentColumns = model.find('.mui-row-column').length;
  //       console.log('Current columns:', currentColumns);
  //       if (columns > currentColumns) {
  //         for (let i = currentColumns; i < columns; i++) {
  //           columnCounter++;
  //           model.append({
  //             type: 'row-column',
  //             tagName: 'div',
  //             attributes: {
  //               class: 'mui-row-column',
  //               'data-column-id': \`column-\${columnCounter}\`
  //             },
  //             draggable: false,
  //             droppable: true,
  //             editable: true,
  //             selectable: true
  //           });
  //           console.log('Added column:', columnCounter);
  //         }
  //       } else if (columns < currentColumns) {
  //         const columnsToRemove = model.find('.mui-row-column').slice(columns);
  //         columnsToRemove.forEach(col => col.remove());
  //         console.log('Removed columns:', currentColumns - columns);
  //       }
  //     }
  //     function addRowColumn({ component, editor }) {
  //       console.log('add-row-column command triggered');
  //       if (!component || component.get('type') !== 'column') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
  //         return;
  //       }
  //       const columnsTrait = component.getTrait('columns');
  //       const currentColumns = parseInt(columnsTrait.getValue() || '0');
  //       columnsTrait.setValue(currentColumns + 1);
  //       console.log('Incremented columns to:', currentColumns + 1);
  //       updateColumn(component);
  //       editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
  //     }
  //     function removeRowColumn({ component, editor }) {
  //       console.log('remove-row-column command triggered');
  //       if (!component || component.get('type') !== 'column') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
  //         return;
  //       }
  //       const columnsTrait = component.getTrait('columns');
  //       const currentColumns = parseInt(columnsTrait.getValue() || '0');
  //       if (currentColumns <= 1) {
  //         editor.Modal.open({ title: 'Warning', content: 'At least one column is required.' });
  //         return;
  //       }
  //       columnsTrait.setValue(currentColumns - 1);
  //       console.log('Decremented columns to:', currentColumns - 1);
  //       updateColumn(component);
  //       editor.Modal.open({ title: 'Success', content: 'Column removed successfully!' });
  //     }
  //     editor.Components.addType('row-column', {
  //       model: {
  //         defaults: {
  //           type: 'row-column',
  //           tagName: 'div',
  //           attributes: { class: 'mui-row-column', 'data-column-id': '' },
  //           draggable: true,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         }
  //       }
  //     });
  //     editor.Commands.add('add-row-column', {
  //       run: (editor, sender, options = {}) => {
  //         const component = options.component || editor.getSelected();
  //         addRowColumn({ component, editor });
  //       }
  //     });
  //     editor.Commands.add('remove-row-column', {
  //       run: (editor, sender, options = {}) => {
  //         const component = options.component || editor.getSelected();
  //         removeRowColumn({ component, editor });
  //       }
  //     });
  //     if (model && model.getEl()) {
  //       console.log('Initial updateColumn call');
  //       updateColumn(model);
  //     }
  //     model.on('change:columns change:spacing change:scrollable change:main-axis-alignment change:cross-axis-alignment', () => {
  //       console.log('Trait changed, updating column');
  //       updateColumn(model);
  //     });
  //   `
  //   },
  // Grid
  {
    id: 'grid',
    type: 'grid',
    label: 'Grid',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-grid-wrapper',
        'data-component-id': 'grid',
        'data-grid-width': '100%',
        'data-grid-height': '836px' // (370 + 32) × 2 + 2 × 16
      },
      components: [], // Пустой массив, ячейки добавляются через скрипт
      droppable: true,
      editable: true,
      selectable: true,
      resizable: {
        cr: true, // Правая сторона для ширины
        bc: true, // Нижняя сторона для высоты
        minDim: 100,
        maxDim: 1200,
        updateTarget: (el, rect, component) => {
          console.log('Resizing Grid triggered for element:', el);
          console.log('New dimensions:', rect);
          el.style.width = `${rect.w}px`;
          el.style.height = `${rect.h}px`;
          console.log(
            `Grid resized to width: ${rect.w}px, height: ${rect.h}px`
          );
          component.set('attributes', {
            ...component.getAttributes(),
            'data-grid-width': `${rect.w}px`,
            'data-grid-height': `${rect.h}px`
          });
          console.log('Updated attributes:', component.getAttributes());
          component.set('resized', true); // Отмечаем ручное изменение
          component.trigger('change:attributes');
        }
      }
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  </svg>`,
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
        value: 'row', // По умолчанию ряд
        changeProp: true
      },
      {
        id: 'mainAxisCount',
        name: 'mainAxisCount',
        type: 'number',
        label: 'Main Axis Count',
        min: 1,
        max: 12,
        value: 3, // 3 по главной оси
        changeProp: true
      },
      {
        id: 'crossAxisCount',
        name: 'crossAxisCount',
        type: 'number',
        label: 'Cross Axis Count',
        min: 1,
        max: 12,
        value: 2, // 2 по поперечной оси
        changeProp: true
      },
      {
        id: 'gapX',
        name: 'gapX',
        type: 'number',
        label: 'Gap X',
        min: 0,
        max: 32,
        value: '16px', // Значение с единицей
        units: ['px', '%', 'auto'], // Добавлены единицы
        changeProp: true
      },
      {
        id: 'gapY',
        name: 'gapY',
        type: 'number',
        label: 'Gap Y',
        min: 0,
        max: 32,
        value: '32px', // Значение с единицей
        units: ['px', '%', 'auto'], // Добавлены единицы
        changeProp: true
      },
      {
        id: 'childAspectRatio',
        name: 'childAspectRatio',
        type: 'number',
        label: 'Child Aspect Ratio',
        min: 0.1,
        step: 0.1,
        value: 1, // 1:1 по умолчанию
        changeProp: true
      },
      {
        id: 'minMax',
        name: 'minMax',
        type: 'select', // Используем select для радиокнопок
        label: 'Size',
        options: [
          { id: 'min', name: 'min', value: 'min' },
          { id: 'max', name: 'max', value: 'max' }
        ],
        value: 'min', // По умолчанию min
        changeProp: true
      },
      {
        id: 'scrollable',
        name: 'scrollable',
        type: 'checkbox',
        label: 'Scrollable',
        value: false,
        changeProp: true
      }
    ],
    styles: `
    .mui-grid-wrapper {
      display: grid;
      grid-template-columns: var(--grid-template-columns, repeat(3, 1fr));
      grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
      row-gap: var(--gap-y, 32px);
      column-gap: var(--gap-x, 16px);
      padding: 16px;
      background-color: #3D3AB899;
      border-radius: 8px;
      min-height: 120px;
      height: var(--grid-height, 836px);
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
      color: #ffffff;
      padding: 16px;
      border-radius: 4px;
      width: 100%; 
      height: 100%;
      aspect-ratio: var(--child-aspect-ratio, 1);
      box-sizing: border-box;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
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
  let cellCounter = 0;
  function parseUnitValue(value) {
    if (!value || typeof value !== 'string' || value === 'auto') {
      return { value: value === 'auto' ? 'auto' : '0', unit: value === 'auto' ? 'auto' : 'px' };
    }
    const match = value.match(/^(\d*\.?\d+)?([a-zA-Z%]*)$/);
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
    console.log('updateGrid called:', model.changed);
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
    const padding = 16;

    // Определение размеров ячеек в зависимости от minMax
    const cellSize = minMax === 'min' ? 100 : 300; // 100px для min, 300px для max
    console.log('Grid config:', { axis, mainAxisCount, crossAxisCount, gapX, gapY, childAspectRatio, scrollable, minMax, cellSize, padding });

    // Установка CSS-переменных
    wrapper.style.setProperty('--gap-x', gapX);
    wrapper.style.setProperty('--gap-y', gapY);
    wrapper.style.setProperty('--child-aspect-ratio', childAspectRatio);
    wrapper.style.overflow = scrollable ? 'auto' : 'visible';
    console.log('Applied gap:', { columnGap: gapX, rowGap: gapY });

    // Установка размеров ячеек
    const cells = model.find('.mui-grid-cell');
    cells.forEach(cell => {
      cell.getEl().style.minHeight = \`\${cellSize}px\`;
      cell.getEl().style.minWidth = \`\${cellSize}px\`;
      cell.getEl().style.width = \`\${cellSize}px\`;
      cell.getEl().style.height = \`\${cellSize}px\`;
    });
    console.log('Applied cell size:', { minHeight: \`\${cellSize}px\`, minWidth: \`\${cellSize}px\` });

    // Расчет строк и столбцов
    let rows, columns;
    if (axis === 'row') {
      columns = mainAxisCount;
      rows = crossAxisCount;
    } else {
      rows = mainAxisCount;
      columns = crossAxisCount;
    }

    // Установка фиксированных размеров для grid-template
    wrapper.style.gridTemplateColumns = \`repeat(\${columns}, \${cellSize}px)\`;
    wrapper.style.gridTemplateRows = \`repeat(\${rows}, \${cellSize}px)\`;
    console.log('Grid layout:', { columns, rows, gridTemplateColumns: wrapper.style.gridTemplateColumns, gridTemplateRows: wrapper.style.gridTemplateRows });

    // Расчет размеров контейнера
    const gapXValue = gapX === 'auto' ? 16 : parseFloat(gapX) || 16;
    const gapYValue = gapY === 'auto' ? 32 : parseFloat(gapY) || 32;
    const calculatedWidth = columns * cellSize + (columns - 1) * gapXValue + 2 * padding;
    const calculatedHeight = rows * cellSize + (rows - 1) * gapYValue + 2 * padding;
    const currentWidth = model.getAttributes()['data-grid-width'] || '100%';
    const currentHeight = model.getAttributes()['data-grid-height'] || '836px';

    // Сброс resized при изменении gapX или gapY
    if (model.changed.gapX || model.changed.gapY || model.changed.mainAxisCount || model.changed.crossAxisCount || model.changed.minMax) {
      model.set('resized', false);
    }

    // Применение размеров контейнера
    if (!model.get('resized')) {
      wrapper.style.width = \`\${calculatedWidth}px\`;
      wrapper.style.height = \`\${calculatedHeight}px\`;
      model.set('attributes', {
        ...model.getAttributes(),
        'data-grid-width': \`\${calculatedWidth}px\`,
        'data-grid-height': \`\${calculatedHeight}px\`
      });
    } else {
      wrapper.style.width = currentWidth;
      wrapper.style.height = currentHeight;
    }
    console.log('Applied container dimensions:', { width: wrapper.style.width, height: wrapper.style.height });

    // Обновление ячеек
    const currentCells = model.find('.mui-grid-cell').length;
    const requiredCells = mainAxisCount * crossAxisCount;
    console.log('Current cells:', currentCells, 'Required cells:', requiredCells);
    if (requiredCells > currentCells) {
      for (let i = currentCells; i < requiredCells; i++) {
        cellCounter++;
        model.append({
          type: 'grid-cell',
          tagName: 'div',
          attributes: {
            class: 'mui-grid-cell',
            'data-cell-id': \`cell-\${cellCounter}\`
          },
          components: [],
          draggable: false,
          droppable: true,
          editable: true,
          selectable: true
        });
        console.log('Added cell:', cellCounter);
        const newCell = model.find('.mui-grid-cell')[i];
        if (newCell) {
          newCell.getEl().style.minHeight = \`\${cellSize}px\`;
          newCell.getEl().style.minWidth = \`\${cellSize}px\`;
          newCell.getEl().style.width = \`\${cellSize}px\`;
          newCell.getEl().style.height = \`\${cellSize}px\`;
        }
      }
    } else if (requiredCells < currentCells) {
      const cellsToRemove = model.find('.mui-grid-cell').slice(requiredCells);
      cellsToRemove.forEach(cell => cell.remove());
      console.log('Removed cells:', currentCells - requiredCells);
    }
  }
  editor.Components.addType('grid-cell', {
    model: {
      defaults: {
        type: 'grid-cell',
        tagName: 'div',
        attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
        components: [],
        draggable: false,
        droppable: true,
        editable: true,
        selectable: true
      }
    }
  });
  if (model && model.getEl()) {
    console.log('Grid component initialized:', model);
    console.log('Resizable config:', model.get('resizable'));
    updateGrid(model);
  }
  model.on('change:axis change:mainAxisCount change:crossAxisCount change:gapX change:gapY change:childAspectRatio change:minMax change:scrollable', () => {
    console.log('Trait changed, updating grid');
    updateGrid(model);
  });
  model.on('change:attributes', () => {
    console.log('Attributes changed, updating grid dimensions');
    const wrapper = model.getEl();
    if (wrapper) {
      const width = model.getAttributes()['data-grid-width'] || '100%';
      const height = model.getAttributes()['data-grid-height'] || '836px';
      wrapper.style.width = width;
      wrapper.style.height = height;
      console.log('Updated grid dimensions:', { width, height });
    }
  });
`
    //   script: `
    //   let cellCounter = 0;
    //   function parseUnitValue(value) {
    //     if (!value || typeof value !== 'string') return { value: 0, unit: 'px' };
    //     const match = value.match(/^(\d*\.?\d+)?([a-zA-Z%]*)$/);
    //     if (!match) return { value: 0, unit: 'px' };
    //     const [, num, unit] = match;
    //     return { value: parseFloat(num || '0'), unit: unit || 'px' };
    //   }
    //   function validateUnitValue(trait, value, unit) {
    //     const min = trait.attributes.min ?? 0;
    //     const max = trait.attributes.max ?? Infinity;
    //     if (unit === 'auto') return 'auto';
    //     const numValue = parseFloat(value) || 0;
    //     const clampedValue = Math.max(min, Math.min(max, numValue));
    //     return \`\${clampedValue}\${unit}\`;
    //   }
    //   function updateGrid(model) {
    //     console.log('updateGrid called:', model.changed);
    //     const wrapper = model.getEl();
    //     if (!wrapper) {
    //       console.error('Wrapper element not found');
    //       return;
    //     }
    //     const axis = model.getTrait('axis')?.getValue() || 'row';
    //     const mainAxisCount = parseInt(model.getTrait('mainAxisCount')?.getValue() || '3');
    //     const crossAxisCount = parseInt(model.getTrait('crossAxisCount')?.getValue() || '2');
    //     const gapXData = parseUnitValue(model.getTrait('gapX')?.getValue() || '16px');
    //     const gapYData = parseUnitValue(model.getTrait('gapY')?.getValue() || '32px');
    //     const gapX = validateUnitValue(model.getTrait('gapX'), gapXData.value, gapXData.unit);
    //     const gapY = validateUnitValue(model.getTrait('gapY'), gapYData.value, gapYData.unit);
    //     const childAspectRatio = parseFloat(model.getTrait('childAspectRatio')?.getValue() || '1');
    //     const size = parseInt(model.getTrait('size')?.getValue() || '6');
    //     const scrollable = model.getTrait('scrollable')?.getValue() || false;
    //     const padding = 16;
    //     console.log('Grid config:', { axis, mainAxisCount, crossAxisCount, gapX, gapY, childAspectRatio, size, scrollable, padding });
    //     wrapper.style.setProperty('--gap-x', gapX);
    //     wrapper.style.setProperty('--gap-y', gapY);
    //     wrapper.style.setProperty('--child-aspect-ratio', childAspectRatio);
    //     wrapper.style.overflow = scrollable ? 'auto' : 'visible';
    //     console.log('Applied gap:', { columnGap: gapX, rowGap: gapY });
    //     let rows, columns;
    //     if (axis === 'row') {
    //       columns = mainAxisCount;
    //       rows = Math.ceil(size / mainAxisCount);
    //     } else {
    //       rows = mainAxisCount;
    //       columns = Math.ceil(size / mainAxisCount);
    //     }
    //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
    //     wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
    //     console.log('Grid layout:', { columns, rows });
    //     const calculatedHeight = (370 + (gapY === 'auto' ? 32 : parseFloat(gapY) || 32)) * (axis === 'row' ? rows : crossAxisCount) + 2 * padding;
    //     const currentHeight = model.getAttributes()['data-grid-height'];
    //     if (!currentHeight || currentHeight === '836px' || !model.get('resized')) {
    //       wrapper.style.height = \`\${calculatedHeight}px\`;
    //       model.set('attributes', {
    //         ...model.getAttributes(),
    //         'data-grid-height': \`\${calculatedHeight}px\`
    //       });
    //       model.set('resized', false);
    //     } else {
    //       wrapper.style.height = currentHeight;
    //     }
    //     wrapper.style.width = model.getAttributes()['data-grid-width'] || '100%';
    //     console.log('Calculated rows:', rows, 'columns:', columns, 'height:', calculatedHeight);
    //     const currentCells = model.find('.mui-grid-cell').length;
    //     console.log('Current cells:', currentCells, 'Required cells:', size);
    //     if (size > currentCells) {
    //       for (let i = currentCells; i < size; i++) {
    //         cellCounter++;
    //         model.append({
    //           type: 'grid-cell',
    //           tagName: 'div',
    //           attributes: {
    //             class: 'mui-grid-cell',
    //             'data-cell-id': \`cell-\${cellCounter}\`
    //           },
    //           components: [],
    //           draggable: false,
    //           droppable: true,
    //           editable: true,
    //           selectable: true
    //         });
    //         console.log('Added cell:', cellCounter);
    //       }
    //     } else if (size < currentCells) {
    //       const cellsToRemove = model.find('.mui-grid-cell').slice(size);
    //       cellsToRemove.forEach(cell => cell.remove());
    //       console.log('Removed cells:', currentCells - size);
    //     }
    //   }
    //   editor.Components.addType('grid-cell', {
    //     model: {
    //       defaults: {
    //         type: 'grid-cell',
    //         tagName: 'div',
    //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
    //         components: [],
    //         draggable: false,
    //         droppable: true,
    //         editable: true,
    //         selectable: true
    //       }
    //     }
    //   });
    //   if (model && model.getEl()) {
    //     console.log('Grid component initialized:', model);
    //     console.log('Resizable config:', model.get('resizable'));
    //     updateGrid(model);
    //   }
    //   model.on('change:axis change:mainAxisCount change:crossAxisCount change:gapX change:gapY change:childAspectRatio change:size change:scrollable', () => {
    //     console.log('Trait changed, updating grid');
    //     updateGrid(model);
    //   });
    //   model.on('change:attributes', () => {
    //     console.log('Attributes changed, updating grid dimensions');
    //     const wrapper = model.getEl();
    //     if (wrapper) {
    //       const width = model.getAttributes()['data-grid-width'] || '100%';
    //       const height = model.getAttributes()['data-grid-height'] || '836px';
    //       wrapper.style.width = width;
    //       wrapper.style.height = height;
    //       console.log('Updated grid dimensions:', { width, height });
    //     }
    //   });
    // `
  },
  // {
  //   id: 'grid',
  //   type: 'grid',
  //   label: 'Grid',
  //   category: 'Templates',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-grid-wrapper',
  //       'data-component-id': 'grid',
  //       'data-grid-width': '100%',
  //       'data-grid-height': '836px' // (370 + 32) × 2 + 2 × 16
  //     },
  //     components: [], // Пустой массив, ячейки добавляются через скрипт
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true, // Правая сторона для ширины
  //       bc: true, // Нижняя сторона для высоты
  //       minDim: 100,
  //       maxDim: 1200,
  //       updateTarget: (el, rect, component) => {
  //         console.log('Resizing Grid triggered for element:', el);
  //         console.log('New dimensions:', rect);
  //         el.style.width = `${rect.w}px`;
  //         el.style.height = `${rect.h}px`;
  //         console.log(
  //           `Grid resized to width: ${rect.w}px, height: ${rect.h}px`
  //         );
  //         component.set('attributes', {
  //           ...component.getAttributes(),
  //           'data-grid-width': `${rect.w}px`,
  //           'data-grid-height': `${rect.h}px`
  //         });
  //         console.log('Updated attributes:', component.getAttributes());
  //         component.set('resized', true); // Отмечаем ручное изменение
  //         component.trigger('change:attributes');
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'axis',
  //       name: 'axis',
  //       type: 'select',
  //       label: 'Axis',
  //       options: [
  //         { id: 'row', name: 'Row', value: 'row' },
  //         { id: 'column', name: 'Column', value: 'column' }
  //       ],
  //       value: 'row', // По умолчанию ряд
  //       changeProp: true
  //     },
  //     {
  //       id: 'mainAxisCount',
  //       name: 'mainAxisCount',
  //       type: 'number',
  //       label: 'Main Axis Count',
  //       min: 1,
  //       max: 12,
  //       value: 3, // 3 по главной оси
  //       changeProp: true
  //     },
  //     {
  //       id: 'crossAxisCount',
  //       name: 'crossAxisCount',
  //       type: 'number',
  //       label: 'Cross Axis Count',
  //       min: 1,
  //       max: 12,
  //       value: 2, // 2 по поперечной оси
  //       changeProp: true
  //     },
  //     {
  //       id: 'gapX',
  //       name: 'gapX',
  //       type: 'number',
  //       label: 'Gap X',
  //       min: 0,
  //       max: 32,
  //       value: 16,
  //       changeProp: true
  //     },
  //     {
  //       id: 'gapY',
  //       name: 'gapY',
  //       type: 'number',
  //       label: 'Gap Y',
  //       min: 0,
  //       max: 32,
  //       value: 32, // Изменено на 32px
  //       changeProp: true
  //     },
  //     {
  //       id: 'childAspectRatio',
  //       name: 'childAspectRatio',
  //       type: 'number',
  //       label: 'Child Aspect Ratio',
  //       min: 0.1,
  //       step: 0.1,
  //       value: 1, // 1:1 по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'size',
  //       name: 'size',
  //       type: 'number',
  //       label: 'Size',
  //       min: 0,
  //       value: 6, // 6 ячеек
  //       changeProp: true
  //     },
  //     {
  //       id: 'scrollable',
  //       name: 'scrollable',
  //       type: 'checkbox',
  //       label: 'Scrollable',
  //       value: false,
  //       changeProp: true
  //     }
  //   ],
  //   styles: `
  //   .mui-grid-wrapper {
  //     display: grid;
  //     grid-template-columns: var(--grid-template-columns, repeat(3, 1fr));
  //     grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //     row-gap: var(--gap-y, 32px);
  //     column-gap: var(--gap-x, 16px);
  //     padding: 16px;
  //     background-color: #3D3AB899;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     height: var(--grid-height, 836px); /* (370 + 32) × 2 + 2 × 16 */
  //     width: var(--grid-width, 100%);
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     position: relative;
  //     overflow: var(--overflow, visible);
  //     z-index: 1;
  //   }
  //   .mui-grid-cell {
  //     background-color: #3D3AB899;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 370px;
  //     min-width: 45px;
  //     aspect-ratio: var(--child-aspect-ratio, 1);
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //     z-index: 1;
  //   }
  //   .mui-grid-cell:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .gjs-resizer {
  //     background-color: red !important;
  //     border: 2px solid yellow !important;
  //     z-index: 100000 !important;
  //     width: 16px !important;
  //     height: 16px !important;
  //     cursor: move !important;
  //     opacity: 1 !important;
  //     display: block !important;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-grid-wrapper {
  //       grid-template-columns: repeat(1, 1fr);
  //       row-gap: var(--gap-y, 32px);
  //       column-gap: var(--gap-x, 16px);
  //     }
  //   }
  // `,
  //   styleConfig: {}, // Пустой объект
  //   script: `
  //   let cellCounter = 0;
  //   function updateGrid(model) {
  //     console.log('updateGrid called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const axis = model.getTrait('axis')?.getValue() || 'row';
  //     const mainAxisCount = parseInt(model.getTrait('mainAxisCount')?.getValue() || '3');
  //     const crossAxisCount = parseInt(model.getTrait('crossAxisCount')?.getValue() || '2');
  //     const gapX = parseInt(model.getTrait('gapX')?.getValue() || '16');
  //     const gapY = parseInt(model.getTrait('gapY')?.getValue() || '32');
  //     const childAspectRatio = parseFloat(model.getTrait('childAspectRatio')?.getValue() || '1');
  //     const size = parseInt(model.getTrait('size')?.getValue() || '6');
  //     const scrollable = model.getTrait('scrollable')?.getValue() || false;
  //     const padding = 16; // Жёстко заданное значение
  //     console.log('Grid config:', { axis, mainAxisCount, crossAxisCount, gapX, gapY, childAspectRatio, size, scrollable, padding });
  //     // Устанавливаем стили сетки
  //     wrapper.style.setProperty('--gap-x', \`\${gapX}px\`);
  //     wrapper.style.setProperty('--gap-y', \`\${gapY}px\`);
  //     wrapper.style.setProperty('--child-aspect-ratio', childAspectRatio);
  //     wrapper.style.overflow = scrollable ? 'auto' : 'visible';
  //     console.log('Applied gap:', { columnGap: gapX, rowGap: gapY });
  //     // Рассчитываем размеры сетки
  //     let rows, columns;
  //     if (axis === 'row') {
  //       columns = mainAxisCount;
  //       rows = Math.ceil(size / mainAxisCount);
  //     } else {
  //       rows = mainAxisCount;
  //       columns = Math.ceil(size / mainAxisCount);
  //     }
  //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
  //     wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
  //     console.log('Grid layout:', { columns, rows });
  //     // Рассчитываем высоту
  //     const calculatedHeight = (370 + gapY) * (axis === 'row' ? rows : crossAxisCount) + 2 * padding;
  //     const currentHeight = model.getAttributes()['data-grid-height'];
  //     if (!currentHeight || currentHeight === '836px' || !model.get('resized')) {
  //       wrapper.style.height = \`\${calculatedHeight}px\`;
  //       model.set('attributes', {
  //         ...model.getAttributes(),
  //         'data-grid-height': \`\${calculatedHeight}px\`
  //       });
  //       model.set('resized', false);
  //     } else {
  //       wrapper.style.height = currentHeight;
  //     }
  //     wrapper.style.width = model.getAttributes()['data-grid-width'] || '100%';
  //     console.log('Calculated rows:', rows, 'columns:', columns, 'height:', calculatedHeight);
  //     // Управление ячейками
  //     const currentCells = model.find('.mui-grid-cell').length;
  //     console.log('Current cells:', currentCells, 'Required cells:', size);
  //     if (size > currentCells) {
  //       for (let i = currentCells; i < size; i++) {
  //         cellCounter++;
  //         model.append({
  //           type: 'grid-cell',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-grid-cell',
  //             'data-cell-id': \`cell-\${cellCounter}\`
  //           },
  //           components: [], // Пустое содержимое
  //           draggable: false,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added cell:', cellCounter);
  //       }
  //     } else if (size < currentCells) {
  //       const cellsToRemove = model.find('.mui-grid-cell').slice(size);
  //       cellsToRemove.forEach(cell => cell.remove());
  //       console.log('Removed cells:', currentCells - size);
  //     }
  //   }
  //   editor.Components.addType('grid-cell', {
  //     model: {
  //       defaults: {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //         components: [], // Пустое содержимое
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Grid component initialized:', model);
  //     console.log('Resizable config:', model.get('resizable'));
  //     updateGrid(model);
  //   }
  //   model.on('change:axis change:mainAxisCount change:crossAxisCount change:gapX change:gapY change:childAspectRatio change:size change:scrollable', () => {
  //     console.log('Trait changed, updating grid');
  //     updateGrid(model);
  //   });
  //   model.on('change:attributes', () => {
  //     console.log('Attributes changed, updating grid dimensions');
  //     const wrapper = model.getEl();
  //     if (wrapper) {
  //       const width = model.getAttributes()['data-grid-width'] || '100%';
  //       const height = model.getAttributes()['data-grid-height'] || '836px';
  //       wrapper.style.width = width;
  //       wrapper.style.height = height;
  //       console.log('Updated grid dimensions:', { width, height });
  //     }
  //   });
  // `
  // },
  // {
  //   id: 'grid',
  //   type: 'grid',
  //   label: 'Grid',
  //   category: 'Templates',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-grid-wrapper',
  //       'data-component-id': 'grid',
  //       'data-grid-width': '100%',
  //       'data-grid-height': 'auto' // (135 + 16) × 2 + 2 × 16
  //     },
  //     components: [], // Пустой массив, ячейки добавляются через скрипт
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true, // Правая сторона для ширины
  //       bc: true, // Нижняя сторона для высоты
  //       minDim: 100,
  //       maxDim: 1200,
  //       updateTarget: (el, rect, component) => {
  //         console.log('Resizing Grid triggered for element:', el);
  //         console.log('New dimensions:', rect);
  //         el.style.width = `${rect.w}px`;
  //         el.style.height = `${rect.h}px`;
  //         console.log(
  //           `Grid resized to width: ${rect.w}px, height: ${rect.h}px`
  //         );
  //         component.set('attributes', {
  //           ...component.getAttributes(),
  //           'data-grid-width': `${rect.w}px`,
  //           'data-grid-height': `${rect.h}px`
  //         });
  //         console.log('Updated attributes:', component.getAttributes());
  //         component.trigger('change:attributes');
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'columns',
  //       name: 'columns',
  //       type: 'number',
  //       label: 'Columns',
  //       min: 1,
  //       max: 12,
  //       value: 3, // 3 столбца
  //       changeProp: true
  //     },
  //     {
  //       id: 'rows',
  //       name: 'rows',
  //       type: 'number',
  //       label: 'Rows',
  //       min: 1,
  //       max: 12,
  //       value: 2, // 2 строки
  //       changeProp: true
  //     },
  //     {
  //       id: 'spacing',
  //       name: 'spacing',
  //       type: 'number',
  //       label: 'Spacing',
  //       min: 0,
  //       max: 32,
  //       value: 16,
  //       changeProp: true
  //     },
  //     {
  //       id: 'cells',
  //       name: 'cells',
  //       type: 'number',
  //       label: 'Number of Cells',
  //       min: 0,
  //       value: 6, // 6 ячеек
  //       changeProp: true
  //     },
  //     {
  //       id: 'addCell',
  //       name: 'addCell',
  //       label: 'Add Cell',
  //       type: 'button',
  //       command: 'add-grid-cell'
  //     },
  //     {
  //       id: 'removeCell',
  //       name: 'removeCell',
  //       label: 'Remove Cell',
  //       type: 'button',
  //       command: 'remove-grid-cell'
  //     },
  //     {
  //       id: 'removeRow',
  //       name: 'removeRow',
  //       label: 'Remove Row',
  //       type: 'button',
  //       command: 'remove-grid-row'
  //     }
  //   ],
  //   styles: `
  //   .mui-grid-wrapper {
  //     display: grid;
  //     grid-template-columns: var(--grid-template-columns, repeat(3, 1fr));
  //     grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //     gap: var(--spacing, 16px);
  //     padding: var(--padding, 16px);
  //     background-color: #3D3AB899 !important;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     height: var(--grid-height, 334px); /* (135 + 16) × 2 + 2 × 16 */
  //     width: var(--grid-width, 100%);
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     position: relative;
  //     overflow: visible !important;
  //     z-index: 1;
  //   }
  //   .mui-grid-cell {
  //     background-color: #3D3AB899;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 370px;
  //     min-width: 45px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //     z-index: 1;
  //   }
  //   .mui-grid-cell:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .gjs-resizer {
  //     background-color: red !important;
  //     border: 2px solid yellow !important;
  //     z-index: 100000 !important;
  //     width: 16px !important;
  //     height: 16px !important;
  //     cursor: move !important;
  //     opacity: 1 !important;
  //     display: block !important;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-grid-wrapper {
  //       grid-template-columns: repeat(1, 1fr);
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'grid-styles',
  //         name: 'Grid Styles',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'spacing',
  //             name: 'Spacing',
  //             property: 'gap',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'padding',
  //             name: 'Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'background-color',
  //             name: 'Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899'
  //           },
  //           {
  //             id: 'border-radius',
  //             name: 'Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 8
  //           }
  //         ]
  //       },
  //       {
  //         id: 'grid-layout',
  //         name: 'Grid Layout',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'justify-items',
  //             name: 'Justify Items',
  //             property: 'justify-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           },
  //           {
  //             id: 'align-items',
  //             name: 'Align Items',
  //             property: 'align-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'cell-styles',
  //         name: 'Cell Styles',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'cell-background-color',
  //             name: 'Cell Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899',
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-padding',
  //             name: 'Cell Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16,
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-border-radius',
  //             name: 'Cell Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 4,
  //             selector: '.mui-grid-cell'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   let cellCounter = 0;
  //   function updateGrid(model) {
  //     console.log('updateGrid called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const columns = parseInt(model.getTrait('columns')?.getValue() || '3');
  //     const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //     const padding = parseInt(model.getStyle()?.padding || '16');
  //     let cells = parseInt(model.getTrait('cells')?.getValue() || '6');
  //     console.log('Grid config:', { columns, rows, spacing, cells, padding });
  //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
  //     wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
  //     wrapper.style.gap = \`\${spacing}px\`;
  //     wrapper.style.width = model.getAttributes()['data-grid-width'] || '100%';
  //     // Рассчитываем высоту: (135px + spacing) × rows + 2 × padding
  //     const calculatedHeight = (135 + spacing) * rows + 2 * padding;
  //     // Используем data-grid-height, если она задана пользователем, иначе рассчитываем
  //     const currentHeight = model.getAttributes()['data-grid-height'];
  //     if (!currentHeight || currentHeight === '334px') {
  //       wrapper.style.height = \`\${calculatedHeight}px\`;
  //       model.set('attributes', {
  //         ...model.getAttributes(),
  //         'data-grid-height': \`\${calculatedHeight}px\`
  //       });
  //     } else {
  //       wrapper.style.height = currentHeight;
  //     }
  //     console.log('Calculated height:', calculatedHeight);
  //     const currentCells = model.find('.mui-grid-cell').length;
  //     console.log('Current cells:', currentCells);
  //     if (cells > currentCells) {
  //       for (let i = currentCells; i < cells; i++) {
  //         cellCounter++;
  //         model.append({
  //           type: 'grid-cell',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-grid-cell',
  //             'data-cell-id': \`cell-\${cellCounter}\`
  //           },
  //           components: [], // Пустое содержимое
  //           draggable: false,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added cell:', cellCounter);
  //       }
  //     } else if (cells < currentCells) {
  //       const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
  //       cellsToRemove.forEach(cell => cell.remove());
  //       console.log('Removed cells:', currentCells - cells);
  //     }
  //   }
  //   function addGridCell({ component, editor }) {
  //     console.log('add-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     cellsTrait.setValue(currentCells + 1);
  //     console.log('Incremented cells to:', currentCells + 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
  //   }
  //   function removeGridCell({ component, editor }) {
  //     console.log('remove-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     if (currentCells === 0) {
  //       editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
  //       return;
  //     }
  //     cellsTrait.setValue(currentCells - 1);
  //     console.log('Decremented cells to:', currentCells - 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
  //   }
  //   function removeGridRow({ component, editor }) {
  //     console.log('remove-grid-row command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const rowsTrait = component.getTrait('rows');
  //     const currentRows = parseInt(rowsTrait.getValue() || '2');
  //     if (currentRows <= 1) {
  //       editor.Modal.open({ title: 'Warning', content: 'At least one row is required.' });
  //       return;
  //     }
  //     rowsTrait.setValue(currentRows - 1);
  //     console.log('Decremented rows to:', currentRows - 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Row removed successfully!' });
  //   }
  //   editor.Components.addType('grid-cell', {
  //     model: {
  //       defaults: {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //         components: [], // Пустое содержимое
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     }
  //   });
  //   editor.Commands.add('add-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       addGridCell({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeGridCell({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-grid-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeGridRow({ component, editor });
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Grid component initialized:', model);
  //     console.log('Resizable config:', model.get('resizable'));
  //     updateGrid(model);
  //   }
  //   model.on('change:columns change:rows change:spacing change:cells', () => {
  //     console.log('Trait changed, updating grid');
  //     updateGrid(model);
  //   });
  //   model.on('change:attributes', () => {
  //     console.log('Attributes changed, updating grid dimensions');
  //     const wrapper = model.getEl();
  //     if (wrapper) {
  //       const width = model.getAttributes()['data-grid-width'] || '100%';
  //       const height = model.getAttributes()['data-grid-height'] || '334px';
  //       wrapper.style.width = width;
  //       wrapper.style.height = height;
  //       console.log('Updated grid dimensions:', { width, height });
  //     }
  //   });
  // `
  // },
  // {
  //   id: 'grid',
  //   type: 'grid',
  //   label: 'Grid',
  //   category: 'Templates',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-grid-wrapper',
  //       'data-component-id': 'grid',
  //       'data-grid-width': '100%',
  //       'data-grid-height': '240px' // Начальная высота для 2 строк
  //     },
  //     components: [], // Пустой массив, ячейки добавляются через скрипт
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true, // Правая сторона для изменения ширины
  //       bc: true, // Нижняя сторона для изменения высоты
  //       minDim: 100, // Минимальная ширина и высота
  //       maxDim: 1200, // Максимальная ширина и высота
  //       updateTarget: (el, rect, component) => {
  //         console.log('Resizing Grid triggered for element:', el);
  //         console.log('New dimensions:', rect);
  //         el.style.width = `${rect.w}px`;
  //         el.style.height = `${rect.h}px`;
  //         console.log(
  //           `Grid resized to width: ${rect.w}px, height: ${rect.h}px`
  //         );
  //         component.set('attributes', {
  //           ...component.getAttributes(),
  //           'data-grid-width': `${rect.w}px`,
  //           'data-grid-height': `${rect.h}px`
  //         });
  //         console.log('Updated attributes:', component.getAttributes());
  //         component.trigger('change:attributes');
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'columns',
  //       name: 'columns',
  //       type: 'number',
  //       label: 'Columns',
  //       min: 1,
  //       max: 12,
  //       value: 3, // 3 столбца по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'rows',
  //       name: 'rows',
  //       type: 'number',
  //       label: 'Rows',
  //       min: 1,
  //       max: 12,
  //       value: 2, // 2 строки по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'spacing',
  //       name: 'spacing',
  //       type: 'number',
  //       label: 'Spacing',
  //       min: 0,
  //       max: 32,
  //       value: 16,
  //       changeProp: true
  //     },
  //     {
  //       id: 'cells',
  //       name: 'cells',
  //       type: 'number',
  //       label: 'Number of Cells',
  //       min: 0,
  //       value: 6, // 6 ячеек по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'addCell',
  //       name: 'addCell',
  //       label: 'Add Cell',
  //       type: 'button',
  //       command: 'add-grid-cell'
  //     },
  //     {
  //       id: 'removeCell',
  //       name: 'removeCell',
  //       label: 'Remove Cell',
  //       type: 'button',
  //       command: 'remove-grid-cell'
  //     },
  //     {
  //       id: 'removeRow',
  //       name: 'removeRow',
  //       label: 'Remove Row',
  //       type: 'button',
  //       command: 'remove-grid-row'
  //     }
  //   ],
  //   styles: `
  //   .mui-grid-wrapper {
  //     display: grid;
  //     grid-template-columns: var(--grid-template-columns, repeat(3, 1fr));
  //     grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //     gap: var(--spacing, 16px);
  //     padding: var(--padding, 16px);
  //     background-color: #3D3AB899 !important;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     height: var(--grid-height, 240px);
  //     width: var(--grid-width, 100%);
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     position: relative; /* Необходимо для ресайзинга */
  //     overflow: visible !important; /* Гарантируем видимость маркеров */
  //     z-index: 1; /* Низкий z-index для контейнера */
  //   }
  //   .mui-grid-cell {
  //     background-color: #3D3AB899;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 45px;
  //     min-width: 45px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //     z-index: 1; /* Низкий z-index для ячеек */
  //   }
  //   .mui-grid-cell:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .gjs-resizer {
  //     background-color: red !important;
  //     border: 2px solid yellow !important;
  //     z-index: 100000 !important; /* Высокий z-index для маркеров */
  //     width: 16px !important;
  //     height: 16px !important;
  //     cursor: move !important; /* Курсор для ресайзинга по ширине и высоте */
  //     opacity: 1 !important;
  //     display: block !important;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-grid-wrapper {
  //       grid-template-columns: repeat(1, 1fr);
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'grid-styles',
  //         name: 'Grid Styles',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'spacing',
  //             name: 'Spacing',
  //             property: 'gap',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'padding',
  //             name: 'Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'background-color',
  //             name: 'Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899'
  //           },
  //           {
  //             id: 'border-radius',
  //             name: 'Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 8
  //           }
  //         ]
  //       },
  //       {
  //         id: 'grid-layout',
  //         name: 'Grid Layout',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'justify-items',
  //             name: 'Justify Items',
  //             property: 'justify-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           },
  //           {
  //             id: 'align-items',
  //             name: 'Align Items',
  //             property: 'align-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'cell-styles',
  //         name: 'Cell Styles',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'cell-background-color',
  //             name: 'Cell Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899',
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-padding',
  //             name: 'Cell Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16,
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-border-radius',
  //             name: 'Cell Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 4,
  //             selector: '.mui-grid-cell'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   let cellCounter = 0;
  //   function updateGrid(model) {
  //     console.log('updateGrid called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const columns = parseInt(model.getTrait('columns')?.getValue() || '3');
  //     const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //     let cells = parseInt(model.getTrait('cells')?.getValue() || '6');
  //     console.log('Grid config:', { columns, rows, spacing, cells });
  //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
  //     wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
  //     wrapper.style.gap = \`\${spacing}px\`;
  //     wrapper.style.width = model.getAttributes()['data-grid-width'] || '100%';
  //     wrapper.style.height = model.getAttributes()['data-grid-height'] || '240px';
  //     const currentCells = model.find('.mui-grid-cell').length;
  //     console.log('Current cells:', currentCells);
  //     if (cells > currentCells) {
  //       for (let i = currentCells; i < cells; i++) {
  //         cellCounter++;
  //         model.append({
  //           type: 'grid-cell',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-grid-cell',
  //             'data-cell-id': \`cell-\${cellCounter}\`
  //           },
  //           draggable: true,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added cell:', cellCounter);
  //       }
  //     } else if (cells < currentCells) {
  //       const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
  //       cellsToRemove.forEach(cell => cell.remove());
  //       console.log('Removed cells:', currentCells - cells);
  //     }
  //   }
  //   function addGridCell({ component, editor }) {
  //     console.log('add-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     cellsTrait.setValue(currentCells + 1);
  //     console.log('Incremented cells to:', currentCells + 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
  //   }
  //   function removeGridCell({ component, editor }) {
  //     console.log('remove-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     if (currentCells === 0) {
  //       editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
  //       return;
  //     }
  //     cellsTrait.setValue(currentCells - 1);
  //     console.log('Decremented cells to:', currentCells - 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
  //   }
  //   function removeGridRow({ component, editor }) {
  //     console.log('remove-grid-row command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const rowsTrait = component.getTrait('rows');
  //     const currentRows = parseInt(rowsTrait.getValue() || '2');
  //     if (currentRows <= 1) {
  //       editor.Modal.open({ title: 'Warning', content: 'At least one row is required.' });
  //       return;
  //     }
  //     rowsTrait.setValue(currentRows - 1);
  //     console.log('Decremented rows to:', currentRows - 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Row removed successfully!' });
  //   }
  //   editor.Components.addType('grid-cell', {
  //     model: {
  //       defaults: {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     }
  //   });
  //   editor.Commands.add('add-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       addGridCell({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeGridCell({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-grid-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeGridRow({ component, editor });
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Grid component initialized:', model);
  //     console.log('Resizable config:', model.get('resizable'));
  //     updateGrid(model);
  //   }
  //   model.on('change:columns change:rows change:spacing change:cells', () => {
  //     console.log('Trait changed, updating grid');
  //     updateGrid(model);
  //   });
  //   model.on('change:attributes', () => {
  //     console.log('Attributes changed, updating grid dimensions');
  //     const wrapper = model.getEl();
  //     if (wrapper) {
  //       const width = model.getAttributes()['data-grid-width'] || '100%';
  //       const height = model.getAttributes()['data-grid-height'] || '240px';
  //       wrapper.style.width = width;
  //       wrapper.style.height = height;
  //       console.log('Updated grid dimensions:', { width, height });
  //     }
  //   });
  // `
  // },
  // {
  //   id: 'grid',
  //   type: 'grid',
  //   label: 'Grid',
  //   category: 'Templates',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-grid-wrapper',
  //       'data-component-id': 'grid',
  //       'data-grid-width': '100%',
  //       'data-grid-height': '240px' // Начальная высота для 2 строк
  //     },
  //     components: [
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-1' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       },
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-2' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       },
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-3' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       },
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-4' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       },
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-5' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       },
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': 'cell-6' },
  //         draggable: false,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     ],
  //     droppable: true,
  //     editable: true,
  //     selectable: true,
  //     resizable: {
  //       cr: true, // Правая сторона для изменения ширины
  //       bc: true, // Нижняя сторона для изменения высоты
  //       minDim: 100, // Минимальная ширина и высота
  //       maxDim: 1200, // Максимальная ширина и высота
  //       updateTarget: (el, rect, component) => {
  //         console.log('Resizing Grid triggered for element:', el);
  //         console.log('New dimensions:', rect);
  //         el.style.width = `${rect.w}px`;
  //         el.style.height = `${rect.h}px`;
  //         console.log(
  //           `Grid resized to width: ${rect.w}px, height: ${rect.h}px`
  //         );
  //         component.set('attributes', {
  //           ...component.getAttributes(),
  //           'data-grid-width': `${rect.w}px`,
  //           'data-grid-height': `${rect.h}px`
  //         });
  //         console.log('Updated attributes:', component.getAttributes());
  //         component.trigger('change:attributes');
  //       }
  //     }
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'columns',
  //       name: 'columns',
  //       type: 'number',
  //       label: 'Columns',
  //       min: 1,
  //       max: 12,
  //       value: 3, // 3 столбца по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'rows',
  //       name: 'rows',
  //       type: 'number',
  //       label: 'Rows',
  //       min: 1,
  //       max: 12,
  //       value: 2, // 2 строки по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'spacing',
  //       name: 'spacing',
  //       type: 'number',
  //       label: 'Spacing',
  //       min: 0,
  //       max: 32,
  //       value: 16,
  //       changeProp: true
  //     },
  //     {
  //       id: 'cells',
  //       name: 'cells',
  //       type: 'number',
  //       label: 'Number of Cells',
  //       min: 0,
  //       value: 6, // 6 ячеек по умолчанию
  //       changeProp: true
  //     },
  //     {
  //       id: 'addCell',
  //       name: 'addCell',
  //       label: 'Add Cell',
  //       type: 'button',
  //       command: 'add-grid-cell'
  //     },
  //     {
  //       id: 'removeCell',
  //       name: 'removeCell',
  //       label: 'Remove Cell',
  //       type: 'button',
  //       command: 'remove-grid-cell'
  //     },
  //     {
  //       id: 'removeRow',
  //       name: 'removeRow',
  //       label: 'Remove Row',
  //       type: 'button',
  //       command: 'remove-grid-row'
  //     }
  //   ],
  //   styles: ` .mui-grid-wrapper {
  //     display: grid;
  //     grid-template-columns: var(--grid-template-columns, repeat(3, 1fr));
  //     grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //     gap: var(--spacing, 16px);
  //     padding: var(--padding, 16px);
  //     background-color: #3D3AB899 !important;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     height: var(--grid-height, 240px);
  //     width: var(--grid-width, 100%);
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     position: relative; /* Необходимо для ресайзинга */
  //     overflow: visible !important; /* Гарантируем видимость маркеров */
  //     z-index: 1; /* Низкий z-index для контейнера */
  //   }
  //   .mui-grid-cell {
  //     background-color: #3D3AB899;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 45px;
  //     min-width: 45px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //     z-index: 1; /* Низкий z-index для ячеек */
  //   }
  //   .mui-grid-cell:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .gjs-resizer {
  //     background-color: red !important;
  //     border: 2px solid yellow !important;
  //     z-index: 100000 !important; /* Высокий z-index для маркеров */
  //     width: 16px !important;
  //     height: 16px !important;
  //     cursor: move !important; /* Курсор для ресайзинга по ширине и высоте */
  //     opacity: 1 !important;
  //     display: block !important;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-grid-wrapper {
  //       grid-template-columns: repeat(1, 1fr);
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'grid-styles',
  //         name: 'Grid Styles',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'spacing',
  //             name: 'Spacing',
  //             property: 'gap',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'padding',
  //             name: 'Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16
  //           },
  //           {
  //             id: 'background-color',
  //             name: 'Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899'
  //           },
  //           {
  //             id: 'border-radius',
  //             name: 'Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 8
  //           }
  //         ]
  //       },
  //       {
  //         id: 'grid-layout',
  //         name: 'Grid Layout',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'justify-items',
  //             name: 'Justify Items',
  //             property: 'justify-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           },
  //           {
  //             id: 'align-items',
  //             name: 'Align Items',
  //             property: 'align-items',
  //             type: 'select',
  //             options: [
  //               { id: 'start', name: 'Start', value: 'start' },
  //               { id: 'center', name: 'Center', value: 'center' },
  //               { id: 'end', name: 'End', value: 'end' },
  //               { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //             ],
  //             default: 'stretch'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'cell-styles',
  //         name: 'Cell Styles',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'cell-background-color',
  //             name: 'Cell Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB899',
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-padding',
  //             name: 'Cell Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16,
  //             selector: '.mui-grid-cell'
  //           },
  //           {
  //             id: 'cell-border-radius',
  //             name: 'Cell Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 4,
  //             selector: '.mui-grid-cell'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //       let cellCounter = 0;
  //       function updateGrid(model) {
  //         console.log('updateGrid called:', model.changed);
  //         const wrapper = model.getEl();
  //         if (!wrapper) {
  //           console.error('Wrapper element not found');
  //           return;
  //         }
  //         const columns = parseInt(model.getTrait('columns')?.getValue() || '3');
  //         const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
  //         const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //         const cells = parseInt(model.getTrait('cells')?.getValue() || '0');
  //         console.log('Grid config:', { columns, rows, spacing, cells });
  //         wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 2fr)\`;
  //         wrapper.style.gridTemplateRows = \`repeat(\${rows}, 3fr)\`;
  //         wrapper.style.gap = \`\${spacing}px\`;
  //         const currentCells = model.find('.mui-grid-cell').length;
  //         console.log('Current cells:', currentCells);
  //         if (cells > currentCells) {
  //           for (let i = currentCells; i < cells; i++) {
  //             cellCounter++;
  //             model.append({
  //               type: 'grid-cell',
  //               tagName: 'div',
  //               attributes: {
  //                 class: 'mui-grid-cell',
  //                 'data-cell-id': \`cell-\${cellCounter}\`
  //               },
  //               draggable: false,
  //               droppable: true,
  //               editable: true,
  //               selectable: true
  //             });
  //             console.log('Added cell:', cellCounter);
  //           }
  //         } else if (cells < currentCells) {
  //           const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
  //           cellsToRemove.forEach(cell => cell.remove());
  //           console.log('Removed cells:', currentCells - cells);
  //         }
  //       }
  //       function addGridCell({ component, editor }) {
  //         console.log('add-grid-cell command triggered');
  //         if (!component || component.get('type') !== 'grid') {
  //           editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //           return;
  //         }
  //         const cellsTrait = component.getTrait('cells');
  //         const currentCells = parseInt(cellsTrait.getValue() || '0');
  //         cellsTrait.setValue(currentCells + 1);
  //         console.log('Incremented cells to:', currentCells + 1);
  //         updateGrid(component);
  //         editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
  //       }
  //       function removeGridCell({ component, editor }) {
  //         console.log('remove-grid-cell command triggered');
  //         if (!component || component.get('type') !== 'grid') {
  //           editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //           return;
  //         }
  //         const cellsTrait = component.getTrait('cells');
  //         const currentCells = parseInt(cellsTrait.getValue() || '0');
  //         if (currentCells === 0) {
  //           editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
  //           return;
  //         }
  //         cellsTrait.setValue(currentCells - 1);
  //         console.log('Decremented cells to:', currentCells - 1);
  //         updateGrid(component);
  //         editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
  //       }
  //       editor.Components.addType('grid-cell', {
  //         model: {
  //           defaults: {
  //             type: 'grid-cell',
  //             tagName: 'div',
  //             attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //             draggable: false,
  //             droppable: true,
  //             editable: true,
  //             selectable: true
  //           }
  //         }
  //       });
  //       editor.Commands.add('add-grid-cell', {
  //         run: (editor, sender, options = {}) => {
  //           const component = options.component || editor.getSelected();
  //           addGridCell({ component, editor });
  //         }
  //       });
  //       editor.Commands.add('remove-grid-cell', {
  //         run: (editor, sender, options = {}) => {
  //           const component = options.component || editor.getSelected();
  //           removeGridCell({ component, editor });
  //         }
  //       });
  //       if (model && model.getEl()) {
  //         console.log('Initial updateGrid call');
  //         updateGrid(model);
  //       }
  //       model.on('change:columns change:rows change:spacing change:cells', () => {
  //         console.log('Trait changed, updating grid');
  //         updateGrid(model);
  //       });
  //     `
  //   //   script: `
  //   //   let cellCounter = 6; // Начинаем с 6, так как 6 ячеек по умолчанию
  //   //   function updateGrid(model) {
  //   //     console.log('updateGrid called:', model.changed);
  //   //     const wrapper = model.getEl();
  //   //     if (!wrapper) {
  //   //       console.error('Wrapper element not found');
  //   //       return;
  //   //     }
  //   //     const columns = parseInt(model.getTrait('columns')?.getValue() || '3');
  //   //     const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
  //   //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //   //     let cells = parseInt(model.getTrait('cells')?.getValue() || '6');
  //   //     console.log('Grid config:', { columns, rows, spacing, cells });
  //   //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
  //   //     wrapper.style.gridTemplateRows =tsk:0.1s ease-in-out;
  //   //     wrapper.style.gap = \`\${spacing}px\`;
  //   //     wrapper.style.width = model.getAttributes()['data-grid-width'] || '100%';
  //   //     wrapper.style.height = model.getAttributes()['data-grid-height'] || '240px';
  //   //     const currentCells = model.find('.mui-grid-cell').length;
  //   //     console.log('Current cells:', currentCells);
  //   //     if (cells > currentCells) {
  //   //       for (let i = currentCells; i < cells; i++) {
  //   //         cellCounter++;
  //   //         model.append({
  //   //           type: 'grid-cell',
  //   //           tagName: 'div',
  //   //           attributes: {
  //   //             class: 'mui-grid-cell',
  //   //             'data-cell-id': \`cell-\${cellCounter}\`
  //   //           },
  //   //           draggable: true,
  //   //           droppable: true,
  //   //           editable: true,
  //   //           selectable: true
  //   //         });
  //   //         console.log('Added cell:', cellCounter);
  //   //       }
  //   //     } else if (cells < currentCells) {
  //   //       const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
  //   //       cellsToRemove.forEach(cell => cell.remove());
  //   //       console.log('Removed cells:', currentCells - cells);
  //   //     }
  //   //   }
  //   //   function addGridCell({ component, editor }) {
  //   //     console.log('add-grid-cell command triggered');
  //   //     if (!component || component.get('type') !== 'grid') {
  //   //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //   //       return;
  //   //     }
  //   //     const cellsTrait = component.getTrait('cells');
  //   //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //   //     cellsTrait.setValue(currentCells + 1);
  //   //     console.log('Incremented cells to:', currentCells + 1);
  //   //     updateGrid(component);
  //   //     editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
  //   //   }
  //   //   function removeGridCell({ component, editor }) {
  //   //     console.log('remove-grid-cell command triggered');
  //   //     if (!component || component.get('type') !== 'grid') {
  //   //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //   //       return;
  //   //     }
  //   //     const cellsTrait = component.getTrait('cells');
  //   //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //   //     if (currentCells === 0) {
  //   //       editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
  //   //       return;
  //   //     }
  //   //     cellsTrait.setValue(currentCells - 1);
  //   //     console.log('Decremented cells to:', currentCells - 1);
  //   //     updateGrid(component);
  //   //     editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
  //   //   }
  //   //   function removeGridRow({ component, editor }) {
  //   //     console.log('remove-grid-row command triggered');
  //   //     if (!component || component.get('type') !== 'grid') {
  //   //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //   //       return;
  //   //     }
  //   //     const rowsTrait = component.getTrait('rows');
  //   //     const currentRows = parseInt(rowsTrait.getValue() || '2');
  //   //     if (currentRows <= 1) {
  //   //       editor.Modal.open({ title: 'Warning', content: 'At least one row is required.' });
  //   //       return;
  //   //     }
  //   //     rowsTrait.setValue(currentRows - 1);
  //   //     console.log('Decremented rows to:', currentRows - 1);
  //   //     updateGrid(component);
  //   //     editor.Modal.open({ title: 'Success', content: 'Row removed successfully!' });
  //   //   }
  //   //   editor.Components.addType('grid-cell', {
  //   //     model: {
  //   //       defaults: {
  //   //         type: 'grid-cell',
  //   //         tagName: 'div',
  //   //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //   //         draggable: true,
  //   //         droppable: true,
  //   //         editable: true,
  //   //         selectable: true
  //   //       }
  //   //     }
  //   //   });
  //   //   editor.Commands.add('add-grid-cell', {
  //   //     run: (editor, sender, options = {}) => {
  //   //       const component = options.component || editor.getSelected();
  //   //       addGridCell({ component, editor });
  //   //     }
  //   //   });
  //   //   editor.Commands.add('remove-grid-cell', {
  //   //     run: (editor, sender, options = {}) => {
  //   //       const component = options.component || editor.getSelected();
  //   //       removeGridCell({ component, editor });
  //   //     }
  //   //   });
  //   //   editor.Commands.add('remove-grid-row', {
  //   //     run: (editor, sender, options = {}) => {
  //   //       const component = options.component || editor.getSelected();
  //   //       removeGridRow({ component, editor });
  //   //     }
  //   //   });
  //   //   if (model && model.getEl()) {
  //   //     console.log('Grid component initialized:', model);
  //   //     console.log('Resizable config:', model.get('resizable'));
  //   //     updateGrid(model);
  //   //   }
  //   //   model.on('change:columns change:rows change:spacing change:cells', () => {
  //   //     console.log('Trait changed, updating grid');
  //   //     updateGrid(model);
  //   //   });
  //   //   model.on('change:attributes', () => {
  //   //     console.log('Attributes changed, updating grid dimensions');
  //   //     const wrapper = model.getEl();
  //   //     if (wrapper) {
  //   //       const width = model.getAttributes()['data-grid-width'] || '100%';
  //   //       const height = model.getAttributes()['data-grid-height'] || '240px';
  //   //       wrapper.style.width = width;
  //   //       wrapper.style.height = height;
  //   //       console.log('Updated grid dimensions:', { width, height });
  //   //     }
  //   //   });
  //   // `
  // },
  //   {
  //     id: 'grid',
  //     type: 'grid',
  //     label: 'Grid',
  //     category: 'Templates',
  //     content: {
  //       tagName: 'div',
  //       attributes: {
  //         class: 'mui-grid-wrapper',
  //         'data-component-id': 'grid'
  //       },
  //       components: [],
  //       droppable: true,
  //       editable: true,
  //       selectable: true
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path fill-rule="evenodd" clip-rule="evenodd" d="M15.6 21.6H21.6V15.6H15.6V21.6ZM13.2 24H24V13.2H13.2V24ZM2.4 21.6H8.4V15.6H2.4V21.6ZM0 24H10.8V13.2H0V24ZM15.6 8.4H21.6V2.4H15.6V8.4ZM13.2 10.8H24V0H13.2V10.8ZM2.4 8.4H8.4V2.4H2.4V8.4ZM0 10.8H10.8V0H0V10.8Z" fill="white"/>
  // </svg>
  // `,
  //     traits: [
  //       {
  //         id: 'columns',
  //         name: 'columns',
  //         type: 'number',
  //         label: 'Columns',
  //         min: 1,
  //         max: 12,
  //         value: 2,
  //         changeProp: true
  //       },
  //       {
  //         id: 'rows',
  //         name: 'rows',
  //         type: 'number',
  //         label: 'Rows',
  //         min: 1,
  //         max: 12,
  //         value: 2,
  //         changeProp: true
  //       },
  //       {
  //         id: 'spacing',
  //         name: 'spacing',
  //         type: 'number',
  //         label: 'Spacing',
  //         min: 0,
  //         max: 32,
  //         value: 16,
  //         changeProp: true
  //       },
  //       {
  //         id: 'cells',
  //         name: 'cells',
  //         type: 'number',
  //         label: 'Number of Cells',
  //         min: 0,
  //         value: 0,
  //         changeProp: true
  //       },
  //       {
  //         id: 'addCell',
  //         name: 'addCell',
  //         label: 'Add Cell',
  //         type: 'button',
  //         command: 'add-grid-cell'
  //       },
  //       {
  //         id: 'removeCell',
  //         name: 'removeCell',
  //         label: 'Remove Cell',
  //         type: 'button',
  //         command: 'remove-grid-cell'
  //       },
  //       {
  //         id: 'removeRow',
  //         name: 'removeRow',
  //         label: 'Remove Row',
  //         type: 'button',
  //         command: 'remove-grid-row'
  //       }
  //     ],
  //     styles: `
  //       .mui-grid-wrapper {
  //         display: grid;
  //         grid-template-columns: var(--grid-template-columns, repeat(2, 1fr));
  //         grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //         gap: var(--spacing, 16px);
  //         padding: var(--padding, 16px);
  //         background-color: #3D3AB899 !important;
  //         border-radius: 8px;
  //         min-height: 120px;
  //         width: 100%;
  //         box-sizing: border-box;
  //         box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //         font-family: 'Roboto', sans-serif;
  //       }
  //       .mui-grid-cell {
  //         background-color: #3D3AB899;
  //         color: #ffffff;
  //         padding: 16px;
  //         border-radius: 4px;
  //         min-height: 45px;
  //         min-width:45px;
  //         box-sizing: border-box;
  //         box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //         transition: transform 0.2s, box-shadow 0.2s;
  //       }
  //       .mui-grid-cell:hover {
  //         transform: translateY(-2px);
  //         box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //       }
  //       @media (max-width: 600px) {
  //         .mui-grid-wrapper {
  //           grid-template-columns: repeat(1, 1fr);
  //         }
  //       }
  //     `,
  //     styleConfig: {
  //       sectors: [
  //         {
  //           id: 'grid-styles',
  //           name: 'Grid Styles',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'spacing',
  //               name: 'Spacing',
  //               property: 'gap',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 16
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
  //               default: '#3D3AB899'
  //             },
  //             {
  //               id: 'border-radius',
  //               name: 'Border Radius',
  //               property: 'border-radius',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 8
  //             }
  //           ]
  //         },
  //         {
  //           id: 'grid-layout',
  //           name: 'Grid Layout',
  //           open: false,
  //           properties: [
  //             {
  //               id: 'justify-items',
  //               name: 'Justify Items',
  //               property: 'justify-items',
  //               type: 'select',
  //               options: [
  //                 { id: 'start', name: 'Start', value: 'start' },
  //                 { id: 'center', name: 'Center', value: 'center' },
  //                 { id: 'end', name: 'End', value: 'end' },
  //                 { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //               ],
  //               default: 'stretch'
  //             },
  //             {
  //               id: 'align-items',
  //               name: 'Align Items',
  //               property: 'align-items',
  //               type: 'select',
  //               options: [
  //                 { id: 'start', name: 'Start', value: 'start' },
  //                 { id: 'center', name: 'Center', value: 'center' },
  //                 { id: 'end', name: 'End', value: 'end' },
  //                 { id: 'stretch', name: 'Stretch', value: 'stretch' }
  //               ],
  //               default: 'stretch'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'cell-styles',
  //           name: 'Cell Styles',
  //           open: false,
  //           properties: [
  //             {
  //               id: 'cell-background-color',
  //               name: 'Cell Background Color',
  //               property: 'background-color',
  //               type: 'color',
  //               default: '#3D3AB899',
  //               selector: '.mui-grid-cell'
  //             },
  //             {
  //               id: 'cell-padding',
  //               name: 'Cell Padding',
  //               property: 'padding',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 16,
  //               selector: '.mui-grid-cell'
  //             },
  //             {
  //               id: 'cell-border-radius',
  //               name: 'Cell Border Radius',
  //               property: 'border-radius',
  //               type: 'number',
  //               units: ['px', 'rem'],
  //               default: 4,
  //               selector: '.mui-grid-cell'
  //             }
  //           ]
  //         }
  //       ]
  //     },
  // script: `
  //   let cellCounter = 0;
  //   function updateGrid(model) {
  //     console.log('updateGrid called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const columns = parseInt(model.getTrait('columns')?.getValue() || '2');
  //     const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //     const cells = parseInt(model.getTrait('cells')?.getValue() || '0');
  //     console.log('Grid config:', { columns, rows, spacing, cells });
  //     wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
  //     wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
  //     wrapper.style.gap = \`\${spacing}px\`;
  //     const currentCells = model.find('.mui-grid-cell').length;
  //     console.log('Current cells:', currentCells);
  //     if (cells > currentCells) {
  //       for (let i = currentCells; i < cells; i++) {
  //         cellCounter++;
  //         model.append({
  //           type: 'grid-cell',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-grid-cell',
  //             'data-cell-id': \`cell-\${cellCounter}\`
  //           },
  //           draggable: true,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added cell:', cellCounter);
  //       }
  //     } else if (cells < currentCells) {
  //       const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
  //       cellsToRemove.forEach(cell => cell.remove());
  //       console.log('Removed cells:', currentCells - cells);
  //     }
  //   }
  //   function addGridCell({ component, editor }) {
  //     console.log('add-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     cellsTrait.setValue(currentCells + 1);
  //     console.log('Incremented cells to:', currentCells + 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
  //   }
  //   function removeGridCell({ component, editor }) {
  //     console.log('remove-grid-cell command triggered');
  //     if (!component || component.get('type') !== 'grid') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
  //       return;
  //     }
  //     const cellsTrait = component.getTrait('cells');
  //     const currentCells = parseInt(cellsTrait.getValue() || '0');
  //     if (currentCells === 0) {
  //       editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
  //       return;
  //     }
  //     cellsTrait.setValue(currentCells - 1);
  //     console.log('Decremented cells to:', currentCells - 1);
  //     updateGrid(component);
  //     editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
  //   }
  //   editor.Components.addType('grid-cell', {
  //     model: {
  //       defaults: {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     }
  //   });
  //   editor.Commands.add('add-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       addGridCell({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-grid-cell', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeGridCell({ component, editor });
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Initial updateGrid call');
  //     updateGrid(model);
  //   }
  //   model.on('change:columns change:rows change:spacing change:cells', () => {
  //     console.log('Trait changed, updating grid');
  //     updateGrid(model);
  //   });
  // `
  //   },
  // Button Component
  {
    id: 'button',
    type: 'custom-button',
    label: 'Button',
    category: 'Components',
    content: {
      tagName: 'button',
      content: 'Enter text',
      attributes: {
        class: 'component-button',
        'data-component-id': 'button'
      },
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
              name: 'Active Border Color',
              property: 'border-color',
              type: 'color',
              default: '#2563eb'
            },
            {
              id: 'gap',
              name: 'Gap',
              property: 'gap',
              type: 'number',
              default: '10px',
              units: ['px', '%', 'auto', 'vw']
            },
            {
              id: 'background-color',
              name: 'Active Color',
              property: 'background-color',
              type: 'color',
              default: '#4170FF'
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
              default: 131,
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
              default: 90,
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
        label: 'Header',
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
      }
    ],
    styles: `
      .component-button {
        padding: 8px 16px;
        border: 1px solid #4170FF;
        display: flex;
        text-align:center;
        justify-content: center;
        align-items: center;
        flex-direction: var(--flex-direction, row);
        align-self: var(--button-align, flex-start);
        border-radius:6px;
        background-color: var(--background-color, #4170FF);
        border-color: var(--active-border-color, #4170FF);
        color: var(--color, #ffffff);
        cursor: pointer;
        transition: background-color 0.2s;
      }
      .component-button:hover {
        background-color: #1d4ed8;
      }
    `,
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M0 5.33334C0 2.38781 2.38781 0 5.33334 0C8.27885 0 10.6667 2.38781 10.6667 5.33334C10.6667 8.27885 8.27885 10.6667 5.33334 10.6667C2.38781 10.6667 0 8.27885 0 5.33334ZM5.33334 9.33334C3.1242 9.33334 1.33334 7.54248 1.33334 5.33334C1.33334 3.1242 3.1242 1.33334 5.33334 1.33334C7.54248 1.33334 9.33334 3.1242 9.33334 5.33334C9.33334 7.54248 7.54248 9.33334 5.33334 9.33334ZM0 24V13.3334H10.6667V24H0ZM1.33334 22.6666V14.6666H9.33334V22.6666H1.33334ZM24 10.6667L18 0L12 10.6667H24ZM21.7203 9.33334L18 2.71964L14.2797 9.33334H21.7203ZM17.3334 24V19.3334H12.6666V18H17.3334V13.3334H18.6666V18H23.3334V19.3334H18.6666V24H17.3334Z" fill="white"/>
</svg>
`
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
          content: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 7L6 4.5L3.5 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          tagName: 'button',
          attributes: {
            class: 'mui-number-arrow mui-number-arrow-down',
            type: 'button'
          },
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
    id: '9',
    type: 'mui-link',
    label: 'Link',
    category: 'Basic',
    content: {
      tagName: 'a',
      attributes: {
        href: '#',
        class: 'mui-link',
        'data-component-id': '9'
      },
      content: 'Link',
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="22" height="14" viewBox="0 0 22 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7 13C4.17157 13 2.75736 13 1.87868 12.1213C1 11.2426 1 9.8284 1 7C1 4.17157 1 2.75736 1.87868 1.87868C2.75736 1 4.17157 1 7 1C9.8284 1 11.2426 1 12.1213 1.87868C13 2.75736 13 4.17157 13 7" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 7C9 9.8284 9 11.2426 9.8787 12.1213C10.7574 13 12.1716 13 15 13C17.8284 13 19.2426 13 20.1213 12.1213C21 11.2426 21 9.8284 21 7C21 4.17157 21 2.75736 20.1213 1.87868C19.2426 1 17.8284 1 15 1" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
    traits: [
      {
        id: 'href',
        name: 'href',
        type: 'text',
        label: 'URL',
        changeProp: true,
        value: '#'
      }
      // {
      //   id: 'text',
      //   name: 'text',
      //   type: 'text',
      //   label: 'Text',
      //   changeProp: true,
      //   value: 'Link'
      // },
      // {
      //   id: 'target',
      //   name: 'target',
      //   type: 'select',
      //   label: 'Target',
      //   options: [
      //     { id: 'self', name: 'Self', value: '_self' },
      //     { id: 'blank', name: 'New Tab', value: '_blank' }
      //   ],
      //   value: '_self',
      //   changeProp: true
      // }
    ],
    styles: `
    .mui-link {
      display: inline-block;
      height:fit-content;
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
      console.log('updateLink called:', model.changed);
      const link = model.getEl();
      if (!link) {
        console.error('Link element not found');
        return;
      }
      const href = model.getTrait('href')?.getValue() || '#';
      const text = model.getTrait('text')?.getValue() || 'Link';
      const target = model.getTrait('target')?.getValue() || '_self';
      link.setAttribute('href', href);
      link.textContent = text;
      link.setAttribute('target', target);
      console.log('Updated link:', { href, text, target });
    }
    
    if (model && model.getEl()) {
      console.log('Initial updateLink call');
      updateLink(model);
    }
    
    model.on('change:href change:text change:target', () => {
      console.log('Trait changed, updating link');
      updateLink(model);
    });
  `
  },
  // Download Component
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
              tagName: 'span',
              attributes: { class: 'mui-download-file-name' },
              content: 'File name'
            },
            {
              tagName: 'span',
              attributes: { class: 'mui-download-file-size' },
              content: ''
            },
            {
              tagName: 'button',
              attributes: { class: 'mui-download-remove-btn', type: 'button' },
              content: 'x',
              draggable: false,
              droppable: false
            },
            {
              tagName: 'button',
              attributes: {
                class: 'mui-download-add-btn',
                type: 'button',
                disabled: 'true'
              },
              content: '+',
              draggable: false,
              droppable: false
            }
          ]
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
          ]
        }
      ],
      draggable: true,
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
      gap: 12px;
      padding: 16px;
      background-color: #121212;
      border-radius: 8px;
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      font-family: 'Roboto', sans-serif;
      border-width: 1px;
      border-style: solid;
      border-color: #ffffff;
    }
    .mui-download-file-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
    }
    .mui-download-file-name {
      flex-grow: 1;
      font-size: 16px;
      color: #ffffff;
    }
    .mui-download-file-size {
      font-size: 14px;
      color: #cccccc;
    }
    .mui-download-remove-btn {
      background-color: #ff4444;
      color: #ffffff;
      padding: 4px 8px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-family: 'Roboto', sans-serif;
    }
    .mui-download-remove-btn:hover {
      background-color: #cc0000;
    }
    .mui-download-add-btn {
      background-color: #3D3AB8;
      color: #ffffff;
      padding: 4px 8px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-family: 'Roboto', sans-serif;
    }
    .mui-download-add-btn:disabled {
      background-color: #4a4a4a;
      cursor: not-allowed;
    }
    .mui-download-button-row {
      display: flex;
      justify-content: center;
    }
    .mui-download-choose-btn {
      background-color: #3D3AB8;
      color: #ffffff;
      padding: 10px 20px;
      border: 1px solid #ffffff;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-family: 'Roboto', sans-serif;
      transition: background-color 0.2s, transform 0.2s;
      width: 200px;
      height: 40px;
    }
    .mui-download-choose-btn:hover {
      background-color: #2a2a8a;
      transform: translateY(-2px);
    }
    @media (max-width: 600px) {
      .mui-download-wrapper {
        padding: 12px;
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
              default: 1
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
              default: 'solid'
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
              default: '#3D3AB8',
              selector:
                '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
            },
            {
              id: 'button-border-color',
              name: 'Border Color',
              property: 'border-color',
              type: 'color',
              default: 'transparent',
              selector:
                '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
            },
            {
              id: 'button-border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 0,
              selector:
                '.counter-wrapper .counter-increment, .counter-wrapper .counter-decrement'
            }
          ]
        },
        ,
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
              default: 40,
              selector: '.mui-download-choose-btn'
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
              default: 100,
              selector: '.mui-download-file-row'
            },
            {
              id: 'file-row-height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 40,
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
              units: ['px', '%'],
              default: 100
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'number',
              units: ['px', 'auto'],
              default: 100
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'number',
              units: ['px'],
              default: 0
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
              units: ['px'],
              default: 400
            },
            {
              id: 'max-height',
              name: 'Max Height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'auto'],
              default: 100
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
        // {
        //   id: 'style',
        //   name: 'Style',
        //   open: true,
        //   properties: [
        //     {
        //       id: 'background-color',
        //       name: 'Background Color',
        //       property: 'background-color',
        //       type: 'color',
        //       default: 'rgba(65, 112, 175, 0.8)'
        //     },
        //     {
        //       id: 'border-color',
        //       name: 'Border Color',
        //       property: 'border-color',
        //       type: 'color',
        //       default: '#4170FF'
        //     },
        //     {
        //       id: 'border-width',
        //       name: 'Border Width',
        //       property: 'border-width',
        //       type: 'number',
        //       units: ['px'],
        //       default: 1
        //     },
        //     {
        //       id: 'border-style',
        //       name: 'Border Type',
        //       property: 'border-color',
        //       type: 'select',
        //       options: [
        //         { id: 'solid', name: 'Solid', value: 'solid' },
        //         { id: 'dash', name: 'Dashed', value: 'dashed' },
        //         { id: 'dot', name: 'Dotted', value: 'dotted' }
        //       ],
        //       default: 'dash'
        //     }
        //   ]
        // },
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
    category: 'Data Visualization',
    content: {
      tagName: 'canvas',
      attributes: {
        class: 'chart-canvas w-full h-[300px]',
        'data-component-id': 'chart'
      },
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.76 19.24L11.56 10.6L16.36 15.4L23.08 3.88M1 1V25H25" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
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
        label: 'Chart Title',
        type: 'text',
        changeProp: true,
        value: 'My Chart'
      },
      // Point 1
      {
        id: 'point1-x',
        name: 'point1-x',
        label: 'X',
        type: 'number',
        changeProp: true,
        value: 0
      },
      {
        id: 'point1-y',
        name: 'point1-y',
        label: 'Y',
        type: 'number',
        changeProp: true,
        value: 10
      },
      {
        id: 'point1-color',
        name: 'point1-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff0000'
      },
      // Point 2
      {
        id: 'point2-x',
        name: 'point2-x',
        label: 'X',
        type: 'number',
        changeProp: true,
        value: 1
      },
      {
        id: 'point2-y',
        name: 'point2-y',
        label: 'Y',
        type: 'number',
        changeProp: true,
        value: 20
      },
      {
        id: 'point2-color',
        name: 'point2-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#00ff00'
      },
      // Point 3
      {
        id: 'point3-x',
        name: 'point3-x',
        label: 'X',
        type: 'number',
        changeProp: true,
        value: 2
      },
      {
        id: 'point3-y',
        name: 'point3-y',
        label: 'Y',
        type: 'number',
        changeProp: true,
        value: 15
      },
      {
        id: 'point3-color',
        name: 'point3-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#0000ff'
      },
      // Point 4
      {
        id: 'point4-x',
        name: 'point4-x',
        label: 'X',
        type: 'number',
        changeProp: true,
        value: 3
      },
      {
        id: 'point4-y',
        name: 'point4-y',
        label: 'Y',
        type: 'number',
        changeProp: true,
        value: 25
      },
      {
        id: 'point4-color',
        name: 'point4-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ffff00'
      },
      // Point 5
      {
        id: 'point5-x',
        name: 'point5-x',
        label: 'X',
        type: 'number',
        changeProp: true,
        value: 4
      },
      {
        id: 'point5-y',
        name: 'point5-y',
        label: 'Y',
        type: 'number',
        changeProp: true,
        value: 30
      },
      {
        id: 'point5-color',
        name: 'point5-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff00ff'
      },
      // Add Point Button
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'add-point'
      },
      // Remove Point Button
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Last Point',
        type: 'button',
        command: 'remove-point'
      }
    ],
    styles: `
      .chart-canvas {
        background-color: #2d3748;
        border: 1px solid #4a5568;
        border-radius: 4px;
        padding: 16px;
        box-sizing: border-box;
        max-width: 100vw;
        max-height: calc(100vh - 32px);
        width: 100%;
        height: 300px;
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'general',
          name: 'General',
          open: true,
          properties: [
            {
              id: 'background-color',
              name: 'background-color',
              property: 'background-color',
              type: 'color',
              default: '#2d3748'
            },
            {
              id: 'border-color',
              name: 'border-color',
              property: 'border-color',
              type: 'color',
              default: '#4a5568'
            },
            {
              id: 'border-radius',
              name: 'border-radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', '%'],
              default: 4
            },
            {
              id: 'padding',
              name: 'padding',
              property: 'padding',
              type: 'composite',
              properties: [
                {
                  id: 'padding-top',
                  name: 'padding-top',
                  property: 'padding-top',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-right',
                  name: 'padding-right',
                  property: 'padding-right',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-bottom',
                  name: 'padding-bottom',
                  property: 'padding-bottom',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-left',
                  name: 'padding-left',
                  property: 'padding-left',
                  type: 'number',
                  units: ['px'],
                  default: 16
                }
              ],
              default: '16px'
            }
          ]
        },
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'width',
              property: 'width',
              type: 'select',
              options: [
                { id: 'auto', name: 'Auto', value: 'auto' },
                { id: 'full', name: 'Full', value: '100%' },
                { id: 'half', name: 'Half', value: '50%' }
              ],
              default: '100%'
            },
            {
              id: 'max-width',
              name: 'max-width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'vw'],
              default: 800
            },
            {
              id: 'height',
              name: 'height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 300
            },
            {
              id: 'max-height',
              name: 'max-height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'vh'],
              default: 600
            }
          ]
        }
      ]
    },
    script: `
      // Ensure Chart.js is loaded
      if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = () => updateChart.call(this, model);
        document.head.appendChild(script);
      } else {
        updateChart.call(this, model);
      }

      // Add point command
      function addPoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        const nextPointNum = Math.max(...pointNumbers, 0) + 1;

        component.addTraits([
          {
            id: 'point' + nextPointNum + '-x',
            name: 'point' + nextPointNum + '-x',
            label: 'X',
            type: 'number',
            changeProp: true,
            value: nextPointNum - 1
          },
          {
            id: 'point' + nextPointNum + '-y',
            name: 'point' + nextPointNum + '-y',
            label: 'Y',
            type: 'number',
            changeProp: true,
            value: 10
          },
          {
            id: 'point' + nextPointNum + '-color',
            name: 'point' + nextPointNum + '-color',
            label: 'Color',
            type: 'color',
            changeProp: true,
            value: '#ffffff'
          }
        ]);

        updateChart.call(this, component);
      }

      // Remove point command
      function removePoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        if (pointNumbers.length === 0) return;

        const lastPointNum = Math.max(...pointNumbers);
        const traitsToRemove = [
          'point' + lastPointNum + '-x',
          'point' + lastPointNum + '-y',
          'point' + lastPointNum + '-color'
        ];

        traitsToRemove.forEach(traitName => {
          const trait = component.getTrait(traitName);
          if (trait) component.removeTrait(traitName);
        });

        updateChart.call(this, component);
      }

      // Register commands
      if (typeof editor !== 'undefined') {
        editor.Commands.add('add-point', addPoint);
        editor.Commands.add('remove-point', removePoint);
      }

      function updateChart(model) {
        const canvas = this;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          console.warn('Canvas context not available');
          return;
        }

        const attributes = model.getAttributes();
        const styles = getComputedStyle(canvas);
        const traits = model.getTraits();

        const chartType = attributes['data-chart-type'] || 'line';
        const title = attributes['data-title'] || 'My Chart';

        // Collect points from traits
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointGroups = {};
        pointTraits.forEach(trait => {
          const match = trait.getName().match(/point(\\d+)-(x|y|color)/);
          if (match) {
            const pointNum = match[1];
            const prop = match[2];
            if (!pointGroups[pointNum]) pointGroups[pointNum] = {};
            pointGroups[pointNum][prop] = trait.getValue();
          }
        });

        const points = Object.entries(pointGroups).map(([num, props]) => ({
          x: parseFloat(props.x) || 0,
          y: parseFloat(props.y) || 0,
          color: props.color || '#ffffff'
        })).sort((a, b) => a.x - b.x);

        // Validate points
        const validPoints = points.filter(p => !isNaN(p.x) && !isNaN(p.y) && p.color);
        if (validPoints.length === 0) {
          console.warn('No valid points provided, using default points');
          validPoints.push(...[
            { x: 0, y: 10, color: '#ff0000' },
            { x: 1, y: 20, color: '#00ff00' },
            { x: 2, y: 15, color: '#0000ff' },
            { x: 3, y: 25, color: '#ffff00' },
            { x: 4, y: 30, color: '#ff00ff' }
          ]);
        }

        const labels = validPoints.map(p => p.x.toString());
        const values = validPoints.map(p => p.y);
        const backgroundColors = validPoints.map(p => chartType === 'bar-bg' ? p.color : (chartType === 'bar' ? p.color + '80' : p.color));
        const borderColors = validPoints.map(p => p.color);

        const backgroundColor = styles.backgroundColor || '#2d3748';
        const borderColor = styles.borderColor || '#4a5568';

        // Destroy existing chart if it exists
        if (canvas.chart) {
          canvas.chart.destroy();
        }

        // Configure chart based on type
        let config = {
          type: chartType === 'line' ? 'line' : 'bar',
          data: {
            labels: labels,
            datasets: [{
              label: title,
              data: values,
              backgroundColor: backgroundColors,
              borderColor: borderColors,
              borderWidth: chartType === 'line' ? 2 : 1,
              fill: chartType === 'line' || chartType === 'bar-bg',
              tension: chartType === 'line' ? 0.4 : 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              title: {
                display: true,
                text: title,
                color: '#ffffff',
                font: { size: 14 }
              },
              legend: {
                labels: {
                  color: '#ffffff'
                }
              }
            },
            scales: {
              x: {
                title: {
                  display: chartType === 'table',
                  text: 'X Axis',
                  color: '#ffffff'
                },
                ticks: { color: '#ffffff' },
                grid: { color: '#4a5568' }
              },
              y: {
                title: {
                  display: chartType === 'table',
                  text: 'Y Axis',
                  color: '#ffffff'
                },
                ticks: { color: '#ffffff' },
                grid: { color: '#4a5568' }
              }
            }
          }
        };

        // Special handling for 'table' and 'main-text' types
        if (chartType === 'table') {
          config.options.plugins.legend = { display: false };
          config.options.scales.x.grid = { display: true };
          config.options.scales.y.grid = { display: true };
        } else if (chartType === 'main-text') {
          config.options.plugins.legend = { display: false };
          config.options.plugins.title = {
            display: true,
            text: title,
            color: '#ffffff',
            font: { size: 16 }
          };
        }

        // Create new chart
        try {
          canvas.chart = new Chart(ctx, config);
        } catch (error) {
          console.error('Error creating chart:', error);
        }
      }
    `
  },
  //   {
  //     id: 'table',
  //     type: 'table',
  //     label: 'Table',
  //     category: 'Data',
  //     content: {
  //       tagName: 'div',
  //       attributes: { class: 'table-wrapper' },
  //       components: [
  //         {
  //           tagName: 'table',
  //           attributes: { class: 'table-content' },
  //           components: [
  //             {
  //               tagName: 'thead',
  //               components: [
  //                 {
  //                   tagName: 'tr',
  //                   components: [
  //                     { tagName: 'th', content: 'Column 1' },
  //                     { tagName: 'th', content: 'Column 2' }
  //                   ]
  //                 }
  //               ]
  //             },
  //             {
  //               tagName: 'tbody',
  //               components: [
  //                 {
  //                   tagName: 'tr',
  //                   components: [
  //                     { tagName: 'td', content: 'Cell 1' },
  //                     { tagName: 'td', content: 'Cell 2' }
  //                   ]
  //                 },
  //                 {
  //                   tagName: 'tr',
  //                   components: [
  //                     { tagName: 'td', content: 'Cell 3' },
  //                     { tagName: 'td', content: 'Cell 4' }
  //                   ]
  //                 }
  //               ]
  //             }
  //           ]
  //         }
  //       ]
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M4 18.385V5.615C4 5.171 4.15833 4.791 4.475 4.475C4.791 4.15833 5.171 4 5.615 4H18.385C18.829 4 19.209 4.15833 19.525 4.475C19.8417 4.791 20 5.171 20 5.615V18.385C20 18.829 19.8417 19.209 19.525 19.525C19.209 19.8417 18.829 20 18.385 20H5.615C5.171 20 4.791 19.8417 4.475 19.525C4.15833 19.209 4 18.829 4 18.385ZM5 9.154H19V5.615C19 5.43567 18.9423 5.28833 18.827 5.173C18.7117 5.05767 18.5643 5 18.385 5H5.615C5.43567 5 5.28833 5.05767 5.173 5.173C5.05767 5.28833 5 5.43567 5 5.615V9.154ZM9.998 14.077H14.002V10.154H9.998V14.077ZM9.998 19H14.002V15.077H9.998V19ZM5 14.077H8.998V10.154H5V14.077ZM15.002 14.077H19V10.154H15.002V14.077ZM5.615 19H8.998V15.077H5V18.385C5 18.5643 5.05767 18.7117 5.173 18.827C5.28833 18.9423 5.43567 19 5.615 19ZM15.002 19H18.385C18.5643 19 18.7117 18.9423 18.827 18.827C18.9423 18.7117 19 18.5643 19 18.385V15.077H15.002V19Z" fill="white"/>
  // </svg>
  // `,
  //     traits: [
  //       {
  //         id: 'columns',
  //         name: 'columns',
  //         label: 'Columns (JSON)',
  //         type: 'text',
  //         changeProp: true,
  //         value: '["Column 1", "Column 2"]'
  //       },
  //       {
  //         id: 'data',
  //         name: 'data',
  //         label: 'Data (JSON)',
  //         type: 'text',
  //         changeProp: true,
  //         value: '[["Cell 1", "Cell 2"], ["Cell 3", "Cell 4"]]'
  //       },
  //       {
  //         id: 'addColumn',
  //         name: 'addColumn',
  //         label: 'Add Column',
  //         type: 'button',
  //         command: 'add-table-column'
  //       },
  //       {
  //         id: 'addRow',
  //         name: 'addRow',
  //         label: 'Add Row',
  //         type: 'button',
  //         command: 'add-table-row'
  //       }
  //     ],
  //     styles: `
  //     .table-wrapper {
  //       max-width: 800px;
  //       padding: 16px;
  //       background-color: #f7fafc;
  //       border: 2px solid #e2e8f0;
  //       border-radius: 4px;
  //       overflow-x: auto;
  //     }
  //     .table-content {
  //       width: 100%;
  //       border-collapse: collapse;
  //       background-color: #fff;
  //     }
  //     .table-content th,
  //     .table-content td {
  //       padding: 12px;
  //       text-align: left;
  //       border: 1px solid #e2e8f0;
  //       color: #4a5568;
  //     }
  //     .table-content th {
  //       background-color: #edf2f7;
  //       font-weight: 600;
  //     }
  //     .table-content tr:nth-child(even) {
  //       background-color: #f7fafc;
  //     }
  //     .table-content tr:hover {
  //       background-color: #edf2f7;
  //     }
  //   `,
  //     script: `
  //     (function(model, editor) {
  //       function updateTable(model) {
  //         console.log('updateTable called:', model.changed);
  //         if (!model || !model.getEl()) {
  //           console.error('No model or wrapper element');
  //           return;
  //         }
  //         const wrapper = model.getEl();
  //         const table = wrapper.querySelector('.table-content');
  //         if (!table) {
  //           console.error('Table element not found');
  //           return;
  //         }
  //         const traits = model.getTraits();
  //         try {
  //           const columns = JSON.parse(traits.find(t => t.getName() === 'columns')?.getValue() || '["Column 1", "Column 2"]');
  //           const data = JSON.parse(traits.find(t => t.getName() === 'data')?.getValue() || '[["Cell 1", "Cell 2"], ["Cell 3", "Cell 4"]]');

  //           // Обновление заголовков
  //           const thead = table.querySelector('thead');
  //           if (thead) {
  //             thead.innerHTML = \`<tr>\${columns.map(col => \`<th>\${col}</th>\`).join('')}</tr>\`;
  //           }

  //           // Обновление данных
  //           const tbody = table.querySelector('tbody');
  //           if (tbody) {
  //             tbody.innerHTML = data.map(row => {
  //               // Убедимся, что строка имеет столько же ячеек, сколько столбцов
  //               const cells = Array(columns.length).fill('');
  //               row.forEach((cell, i) => {
  //                 if (i < columns.length) cells[i] = cell;
  //               });
  //               return \`<tr>\${cells.map(cell => \`<td>\${cell}</td>\`).join('')}</tr>\`;
  //             }).join('');
  //           }
  //           console.log('Table updated:', { columns, data });
  //         } catch (e) {
  //           console.error('Error updating table:', e);
  //           alert('Failed to update table. Check JSON format in traits.');
  //         }
  //       }

  //       // Функция для добавления столбца
  //       function addColumn({ component, editor }) {
  //         console.log('add-table-column command triggered');
  //         if (!component) {
  //           console.error('No component provided');
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'No table component selected.'
  //           });
  //           return;
  //         }
  //         const columnsTrait = component.getTrait('columns');
  //         const dataTrait = component.getTrait('data');
  //         if (!columnsTrait || !dataTrait) {
  //           console.error('Traits not found');
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'Table traits not found.'
  //           });
  //           return;
  //         }
  //         try {
  //           let columns = JSON.parse(columnsTrait.getValue() || '[]');
  //           let data = JSON.parse(dataTrait.getValue() || '[]');
  //           columns.push(\`Column \${columns.length + 1}\`);
  //           // Добавляем пустую ячейку в каждую строку
  //           data = data.map(row => [...row, '']);
  //           columnsTrait.setValue(JSON.stringify(columns));
  //           dataTrait.setValue(JSON.stringify(data));
  //           updateTable(component);
  //           editor.Modal.open({
  //             title: 'Success',
  //             content: \`Column \${columns.length} added successfully!\`
  //           });
  //         } catch (e) {
  //           console.error('Error adding column:', e);
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'Failed to add column. Check JSON format.'
  //           });
  //         }
  //       }

  //       // Функция для добавления строки
  //       function addRow({ component, editor }) {
  //         console.log('add-table-row command triggered');
  //         if (!component) {
  //           console.error('No component provided');
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'No table component selected.'
  //           });
  //           return;
  //         }
  //         const columnsTrait = component.getTrait('columns');
  //         const dataTrait = component.getTrait('data');
  //         if (!columnsTrait || !dataTrait) {
  //           console.error('Traits not found');
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'Table traits not found.'
  //           });
  //           return;
  //         }
  //         try {
  //           let columns = JSON.parse(columnsTrait.getValue() || '[]');
  //           let data = JSON.parse(dataTrait.getValue() || '[]');
  //           // Создаем новую строку с пустыми ячейками
  //           const newRow = Array(columns.length).fill('');
  //           data.push(newRow);
  //           dataTrait.setValue(JSON.stringify(data));
  //           updateTable(component);
  //           editor.Modal.open({
  //             title: 'Success',
  //             content: \`Row \${data.length} added successfully!\`
  //           });
  //         } catch (e) {
  //           console.error('Error adding row:', e);
  //           editor.Modal.open({
  //             title: 'Error',
  //             content: 'Failed to add row. Check JSON format.'
  //           });
  //         }
  //       }

  //       // Регистрация команд
  //       editor.Commands.add('add-table-column', {
  //         run: (editor, sender, options = {}) => {
  //           const component = options.component || editor.getSelected();
  //           addColumn({ component, editor });
  //         }
  //       });

  //       editor.Commands.add('add-table-row', {
  //         run: (editor, sender, options = {}) => {
  //           const component = options.component || editor.getSelected();
  //           addRow({ component, editor });
  //         }
  //       });

  //       // Инициализация и обновление при изменении
  //       if (model && model.getEl()) {
  //         updateTable(model);
  //       } else {
  //         console.error('Model or element not available');
  //       }
  //       model.on('change:columns change:data', () => {
  //         console.log('Model traits changed:', model.changed);
  //         updateTable(model);
  //       });
  //     })(model, editor);
  //   `,
  //     styleConfig: {
  //       sectors: []
  //     }
  //   },

  // {
  //   id: 'table',
  //   type: 'table',
  //   label: 'Table',
  //   category: 'Interactive',
  //   content: {
  //     tagName: 'div',
  //     attributes: { class: 'table-wrapper' },
  //     components: [
  //       {
  //         tagName: 'h3',
  //         attributes: { class: 'table-header' },
  //         content: '',
  //         droppable: false,
  //         draggable: false,
  //         selectable: true
  //       },
  //       {
  //         tagName: 'div',
  //         attributes: { class: 'table-content' },
  //         components: [
  //           {
  //             tagName: 'table',
  //             components: [
  //               {
  //                 tagName: 'thead',
  //                 components: [
  //                   {
  //                     tagName: 'tr',
  //                     components: [
  //                       {
  //                         tagName: 'th',
  //                         content: 'Header 1',
  //                         droppable: true,
  //                         draggable: false
  //                       },
  //                       {
  //                         tagName: 'th',
  //                         content: 'Header 2',
  //                         droppable: true,
  //                         draggable: false
  //                       }
  //                     ]
  //                   }
  //                 ]
  //               },
  //               {
  //                 tagName: 'tbody',
  //                 components: [
  //                   {
  //                     tagName: 'tr',
  //                     components: [
  //                       {
  //                         tagName: 'td',
  //                         content: 'Row 1, Col 1',
  //                         droppable: true,
  //                         draggable: false
  //                       },
  //                       {
  //                         tagName: 'td',
  //                         content: 'Row 1, Col 2',
  //                         droppable: true,
  //                         draggable: false
  //                       }
  //                     ]
  //                   }
  //                 ]
  //               }
  //             ],
  //             attributes: { class: 'table' },
  //             droppable: false,
  //             draggable: false,
  //             selectable: true
  //           }
  //         ],
  //         droppable: false,
  //         draggable: false,
  //         selectable: true
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path d="M4 18.385V5.615C4 5.171 4.15833 4.791 4.475 4.475C4.791 4.15833 5.171 4 5.615 4H18.385C18.829 4 19.209 4.15833 19.525 4.475C19.8417 4.791 20 5.171 20 5.615V18.385C20 18.829 19.8417 19.209 19.525 19.525C19.209 19.8417 18.829 20 18.385 20H5.615C5.171 20 4.791 19.8417 4.475 19.525C4.15833 19.209 4 18.829 4 18.385ZM5 9.154H19V5.615C19 5.43567 18.9423 5.28833 18.827 5.173C18.7117 5.05767 18.5643 5 18.385 5H5.615C5.43567 5 5.28833 5.05767 5.173 5.173C5.05767 5.28833 5 5.43567 5 5.615V9.154ZM9.998 14.077H14.002V10.154H9.998V14.077ZM9.998 19H14.002V15.077H9.998V19ZM5 14.077H8.998V10.154H5V14.077ZM15.002 14.077H19V10.154H15.002V14.077ZM5.615 19H8.998V15.077H5V18.385C5 18.5643 5.05767 18.7117 5.173 18.827C5.28833 18.9423 5.43567 19 5.615 19ZM15.002 19H18.385C18.5643 19 18.7117 18.9423 18.827 18.827C18.9423 18.7117 19 18.5643 19 18.385V15.077H15.002V19Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'table-data',
  //       name: 'table-data',
  //       type: 'json',
  //       label: 'Table Data',
  //       changeProp: true,
  //       value: JSON.stringify([
  //         ['Header 1', 'Header 2'],
  //         ['Row 1, Col 1', 'Row 1, Col 2']
  //       ])
  //     },
  //     {
  //       id: 'orientation',
  //       name: 'orientation',
  //       type: 'select',
  //       label: 'Type',
  //       options: [
  //         { id: 'horizontal', value: 'horizontal', label: 'Horizontal' },
  //         { id: 'vertical', value: 'vertical', label: 'Vertical' }
  //       ],
  //       value: 'horizontal',
  //       changeProp: true
  //     },
  //     {
  //       id: 'header',
  //       name: 'header',
  //       type: 'text',
  //       label: 'Header Text',
  //       changeProp: true,
  //       value: ''
  //     },
  //     {
  //       id: 'stickyHeader',
  //       name: 'stickyHeader',
  //       type: 'checkbox',
  //       label: 'Sticky Header',
  //       changeProp: true,
  //       value: false
  //     },
  //     {
  //       id: 'showHeader',
  //       name: 'showHeader',
  //       type: 'checkbox',
  //       label: 'Show Header',
  //       changeProp: true,
  //       value: true
  //     },
  //     {
  //       id: 'headerColor',
  //       name: 'headerColor',
  //       type: 'color',
  //       label: 'Header Color',
  //       changeProp: true,
  //       value: '#10161C'
  //     },
  //     {
  //       id: 'headerBorderColor',
  //       name: 'headerBorderColor',
  //       type: 'color',
  //       label: 'Header Border Color',
  //       changeProp: true,
  //       value: '#3D3AB8'
  //     },
  //     {
  //       id: 'headerBorderWidth',
  //       name: 'headerBorderWidth',
  //       type: 'number',
  //       label: 'Header Border Width',
  //       changeProp: true,
  //       value: '1',
  //       units: ['px']
  //     },
  //     {
  //       id: 'headerFontSize',
  //       name: 'headerFontSize',
  //       type: 'number',
  //       label: 'Header Font Size',
  //       changeProp: true,
  //       value: '16',
  //       units: ['px']
  //     },
  //     {
  //       id: 'headerFontColor',
  //       name: 'headerFontColor',
  //       type: 'color',
  //       label: 'Header Font Color',
  //       changeProp: true,
  //       value: '#ffffff'
  //     }
  //   ],
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'Table Style',
  //         name: 'Table Style',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             default: '50%',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             default: '752px',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'color',
  //             name: 'Color',
  //             property: 'color',
  //             type: 'color',
  //             default: '#FFFFFF26'
  //           },
  //           {
  //             id: 'border-color',
  //             name: 'Border Color',
  //             property: 'border-color',
  //             type: 'color',
  //             default: '#3D3AB8'
  //           },
  //           {
  //             id: 'border-width',
  //             name: 'Border Width',
  //             property: 'border-width',
  //             type: 'number',
  //             default: '2',
  //             units: ['px']
  //           }
  //         ]
  //       },
  //       {
  //         id: 'Table Text',
  //         name: 'Table Text',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             default: '16',
  //             units: ['px']
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   styles: `
  //   .table-wrapper {
  //     width: var(--width, auto);
  //     min-width: var(--min-width, 50%);
  //     max-width: var(--max-width, 752px);
  //     height: var(--height, auto);
  //     min-height: var(--min-height, auto);
  //     max-height: var(--max-height, auto);
  //     padding: 16px;
  //     background-color: var(--bg-color, #10161C80);
  //     border: var(--border-width, 2px) solid var(--border-color, #3D3AB8);
  //     border-radius: 12px;
  //     text-align: left;
  //     display: flex;
  //     flex-direction: var(--orientation, column);
  //     // gap: 12px;
  //   }
  //   .table-header {
  //     color: var(--header-font-color, #ffffff);
  //     font-size: var(--header-font-size, 16px);
  //     margin: 0 auto;
  //     display: var(--header-display, block);
  //   }
  //   .table-content {
  //     // background-color: #10161C;
  //     padding: 12px;
  //     border-radius: 4px;
  //     flex: 1;
  //     overflow-x: auto;
  //   }
  //   .table {
  //     width: 100%;
  //     border-collapse: collapse;
  //     color: var(--color, #FFFFFF26);
  //     font-size: var(--font-size, 16px);
  //   }
  //   .table th {
  //     background-color: var(--header-color, #10161C);
  //     color: var(--header-font-color, #ffffff);
  //     font-size: var(--header-font-size, 16px);
  //     border: var(--header-border-width, 1px) solid var(--header-border-color, #3D3AB8);
  //     border-radius: 4px;
  //     padding: 8px 16px;
  //     text-align: left;
  //     max-width: 150px;
  //     overflow: hidden;
  //     text-overflow: ellipsis;
  //     white-space: nowrap;
  //     position: var(--header-position, static);
  //     top: var(--header-top, auto);
  //   }
  //   .table td {
  //     background-color: #10161C80;
  //     border: var(--header-border-width, 1px) solid var(--header-border-color, #3D3AB8);
  //     border-radius: 4px;
  //     padding: 8px 16px;
  //     text-align: left;
  //     max-width: 150px;
  //     overflow: hidden;
  //     text-overflow: ellipsis;
  //     white-space: nowrap;
  //   }
  //   @media (max-width: 600px) {
  //     .table-wrapper {
  //       flex-direction: column;
  //       min-width: 100%;
  //       width: 100%;
  //       max-width: none;
  //     }
  //     .table th,
  //     .table td {
  //       max-width: 100px;
  //       font-size: var(--font-size, 14px);
  //     }
  //   }
  // `,
  //   script: `
  //   function updateTable(model, editor) {
  //     console.log('updateTable called:', model.changed);
  //     if (!model || !model.getEl() || !editor) {
  //       console.error('No model, editor, or wrapper element');
  //       return;
  //     }
  //     const wrapper = model.getEl();
  //     const traits = model.getTraits();
  //     try {
  //       const contentEl = wrapper.querySelector('.table-content');
  //       const tableEl = contentEl.querySelector('.table');
  //       const headerEl = wrapper.querySelector('.table-header');
  //       if (contentEl && tableEl && headerEl) {
  //         const tableTrait = traits.find(t => t.getName() === 'table-data');
  //         const headerText = traits.find(t => t.getName() === 'header')?.getValue() || '';
  //         const stickyHeader = traits.find(t => t.getName() === 'stickyHeader')?.getValue() || false;
  //         const showHeader = traits.find(t => t.getName() === 'showHeader')?.getValue() !== false;
  //         const headerColor = traits.find(t => t.getName() === 'headerColor')?.getValue() || '#10161C';
  //         const headerBorderColor = traits.find(t => t.getName() === 'headerBorderColor')?.getValue() || '#3D3AB8';
  //         const headerBorderWidth = traits.find(t => t.getName() === 'headerBorderWidth')?.getValue() || '1';
  //         const headerFontSize = traits.find(t => t.getName() === 'headerFontSize')?.getValue() || '16';
  //         const headerFontColor = traits.find(t => t.getName() === 'headerFontColor')?.getValue() || '#ffffff';
  //         const orientation = traits.find(t => t.getName() === 'orientation')?.getValue() || 'horizontal';

  //         // Устанавливаем ориентацию
  //         wrapper.style.setProperty('--orientation', orientation === 'vertical' ? 'row' : 'column');

  //         // Устанавливаем стили из styleConfig
  //         const styles = model.getStyle() || {};
  //         wrapper.style.setProperty('--width', styles.width || 'auto');
  //         wrapper.style.setProperty('--height', styles.height || 'auto');
  //         wrapper.style.setProperty('--min-width', styles['min-width'] || '50%');
  //         wrapper.style.setProperty('--min-height', styles['min-height'] || 'auto');
  //         wrapper.style.setProperty('--max-width', styles['max-width'] || '752px');
  //         wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
  //         wrapper.style.setProperty('--bg-color', '#10161C80');
  //         wrapper.style.setProperty('--border-color', styles['border-color'] || '#3D3AB8');
  //         wrapper.style.setProperty('--border-width', styles['border-width'] || '2px');
  //         wrapper.style.setProperty('--color', styles.color || '#FFFFFF26');
  //         wrapper.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '16px');

  //         // Устанавливаем стили заголовков
  //         wrapper.style.setProperty('--header-color', headerColor);
  //         wrapper.style.setProperty('--header-border-color', headerBorderColor);
  //         wrapper.style.setProperty('--header-border-width', \`\${headerBorderWidth}px\`);
  //         wrapper.style.setProperty('--header-font-size', \`\${headerFontSize}px\`);
  //         wrapper.style.setProperty('--header-font-color', headerFontColor);
  //         wrapper.style.setProperty('--header-position', stickyHeader ? 'sticky' : 'static');
  //         wrapper.style.setProperty('--header-top', stickyHeader ? '0' : 'auto');
  //         wrapper.style.setProperty('--header-display', headerText ? 'block' : 'none');
  //         headerEl.textContent = headerText;

  //         // Обновляем содержимое таблицы
  //         let tableData = [];
  //         try {
  //           tableData = tableTrait?.getValue() ? JSON.parse(tableTrait.getValue()) : [
  //             ['Header 1', 'Header 2'],
  //             ['Row 1, Col 1', 'Row 1, Col 2']
  //           ];
  //         } catch (e) {
  //           console.error('Invalid JSON in table-data trait:', e);
  //         }
  //         tableEl.innerHTML = '';
  //         if (showHeader) {
  //           const thead = document.createElement('thead');
  //           const tr = document.createElement('tr');
  //           tableData[0].forEach((cell, j) => {
  //             const th = document.createElement('th');
  //             th.textContent = cell;
  //             th.setAttribute('data-droppable', 'true');
  //             tr.appendChild(th);
  //           });
  //           thead.appendChild(tr);
  //           tableEl.appendChild(thead);
  //         }
  //         const tbody = document.createElement('tbody');
  //         tableData.slice(showHeader ? 1 : 0).forEach((row, i) => {
  //           const tr = document.createElement('tr');
  //           row.forEach((cell, j) => {
  //             const td = document.createElement('td');
  //             td.textContent = cell;
  //             td.setAttribute('data-droppable', 'true');
  //             tr.appendChild(td);
  //           });
  //           tbody.appendChild(tr);
  //         });
  //         tableEl.appendChild(tbody);

  //         // Обновляем компоненты в ячейках
  //         tableData.forEach((row, i) => {
  //           row.forEach((_, j) => {
  //             const selector = i === 0 && showHeader
  //               ? \`th:nth-child(\${j + 1})\`
  //               : \`tbody tr:nth-child(\${i - (showHeader ? 1 : 0)})\ td:nth-child(\${j + 1})\`;
  //             const cellModel = editor.getWrapper().find(\`.table \${selector}\`)[0];
  //             if (cellModel && tableData[i][j].components) {
  //               cellModel.components(tableData[i][j].components);
  //             }
  //           });
  //         });

  //         // Сохраняем компоненты в трейт
  //         editor.on('component:add component:remove component:update', (component) => {
  //           if (component.closest('.table')) {
  //             const updatedData = [];
  //             if (showHeader) {
  //               const headerRow = Array.from(tableEl.querySelectorAll('thead tr th')).map(th => th.textContent);
  //               updatedData.push(headerRow);
  //             }
  //             tableEl.querySelectorAll('tbody tr').forEach((tr, i) => {
  //               const row = Array.from(tr.querySelectorAll('td')).map((td, j) => {
  //                 const cellModel = editor.getWrapper().find(\`.table tbody tr:nth-child(\${i + 1}) td:nth-child(\${j + 1})\`)[0];
  //                 return cellModel ? cellModel.getEl().textContent : tableData[showHeader ? i + 1 : i][j];
  //               });
  //               updatedData.push(row);
  //             });
  //             tableTrait.setValue(JSON.stringify(updatedData));
  //             console.log('Table data updated:', updatedData);
  //           }
  //         });

  //         // Перехватываем изменение трейтов
  //         editor.on('trait:change', (trait) => {
  //           if (trait.getName() === 'table-data') {
  //             let tableData = [];
  //             try {
  //               tableData = JSON.parse(trait.getValue() || '[]');
  //             } catch (e) {
  //               console.error('Error parsing table-data JSON:', e);
  //             }
  //             if (tableData.length > 20) {
  //               tableData = tableData.slice(0, 20);
  //               editor.Modal.open({ title: 'Warning', content: 'Maximum 20 rows allowed.' });
  //             }
  //             if (tableData.length > 0 && tableData[0].length > 10) {
  //               tableData = tableData.map(row => row.slice(0, 10));
  //               editor.Modal.open({ title: 'Warning', content: 'Maximum 10 columns allowed.' });
  //             }
  //             tableTrait.setValue(JSON.stringify(tableData));
  //           }
  //           updateTable(model, editor);
  //           console.log('Trait updated:', trait.getName());
  //         });

  //         console.log('Table updated:', { tableData, orientation });
  //       } else {
  //         console.error('Missing table elements');
  //       }
  //     } catch (e) {
  //       console.error('Error updating table:', e);
  //     }
  //   }

  //   // Команда для добавления строки
  //   editor.Commands.add('add-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData.length >= 20) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 20 rows allowed.' });
  //         return;
  //       }
  //       const newRow = Array(tableData[0]?.length || 2).fill('New Cell');
  //       tableData.push(newRow);
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Row added:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Row added successfully!' });
  //     }
  //   });

  //   // Команда для удаления последней строки
  //   editor.Commands.add('remove-last-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one row must remain.' });
  //         return;
  //       }
  //       tableData.pop();
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Last row removed:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Last row removed successfully!' });
  //     }
  //   });

  //   // Команда для добавления столбца
  //   editor.Commands.add('add-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData[0]?.length >= 10) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 10 columns allowed.' });
  //         return;
  //       }
  //       tableData = tableData.map((row, i) => [...row, i === 0 ? 'New Header' : 'New Cell']);
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Column added:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
  //     }
  //   });

  //   // Команда для удаления последнего столбца
  //   editor.Commands.add('remove-last-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData[0]?.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one column must remain.' });
  //         return;
  //       }
  //       tableData = tableData.map(row => row.slice(0, -1));
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Last column removed:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Last column removed successfully!' });
  //     }
  //   });

  //   if (model && model.getEl()) {
  //     console.log('Initial updateTable call');
  //     updateTable(model, editor);
  //   }
  //   model.on('change', () => {
  //     console.log('Model changed:', model.changed);
  //     updateTable(model, editor);
  //   });
  // `
  // },

  // {
  //   id: 'table',
  //   type: 'table',
  //   label: 'Table',
  //   category: 'Interactive',
  //   content: {
  //     tagName: 'div',
  //     attributes: { class: 'table-wrapper' },
  //     components: [
  //       {
  //         tagName: 'h3',
  //         attributes: { class: 'table-header' },
  //         content: 'Table',
  //         droppable: false,
  //         draggable: false,
  //         selectable: true
  //       },
  //       {
  //         tagName: 'div',
  //         attributes: { class: 'table-content' },
  //         components: [
  //           {
  //             tagName: 'table',
  //             components: [
  //               {
  //                 tagName: 'thead',
  //                 components: [
  //                   {
  //                     tagName: 'tr',
  //                     components: [
  //                       {
  //                         tagName: 'th',
  //                         content: 'Header 1',
  //                         droppable: true,
  //                         draggable: false
  //                       },
  //                       {
  //                         tagName: 'th',
  //                         content: 'Header 2',
  //                         droppable: true,
  //                         draggable: false
  //                       }
  //                     ]
  //                   }
  //                 ]
  //               },
  //               {
  //                 tagName: 'tbody',
  //                 components: [
  //                   {
  //                     tagName: 'tr',
  //                     components: [
  //                       {
  //                         tagName: 'td',
  //                         content: 'Row 1, Col 1',
  //                         droppable: true,
  //                         draggable: false
  //                       },
  //                       {
  //                         tagName: 'td',
  //                         content: 'Row 1, Col 2',
  //                         droppable: true,
  //                         draggable: false
  //                       }
  //                     ]
  //                   }
  //                 ]
  //               }
  //             ],
  //             attributes: { class: 'table' },
  //             droppable: false,
  //             draggable: false,
  //             selectable: true
  //           }
  //         ],
  //         droppable: false,
  //         draggable: false,
  //         selectable: true
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <path d="M4 18.385V5.615C4 5.171 4.15833 4.791 4.475 4.475C4.791 4.15833 5.171 4 5.615 4H18.385C18.829 4 19.209 4.15833 19.525 4.475C19.8417 4.791 20 5.171 20 5.615V18.385C20 18.829 19.8417 19.209 19.525 19.525C19.209 19.8417 18.829 20 18.385 20H5.615C5.171 20 4.791 19.8417 4.475 19.525C4.15833 19.209 4 18.829 4 18.385ZM5 9.154H19V5.615C19 5.43567 18.9423 5.28833 18.827 5.173C18.7117 5.05767 18.5643 5 18.385 5H5.615C5.43567 5 5.28833 5.05767 5.173 5.173C5.05767 5.28833 5 5.43567 5 5.615V9.154ZM9.998 14.077H14.002V10.154H9.998V14.077ZM9.998 19H14.002V15.077H9.998V19ZM5 14.077H8.998V10.154H5V14.077ZM15.002 14.077H19V10.154H15.002V14.077ZM5.615 19H8.998V15.077H5V18.385C5 18.5643 5.05767 18.7117 5.173 18.827C5.28833 18.9423 5.43567 19 5.615 19ZM15.002 19H18.385C18.5643 19 18.7117 18.9423 18.827 18.827C18.9423 18.7117 19 18.5643 19 18.385V15.077H15.002V19Z" fill="white"/>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'table-data',
  //       name: 'table-data',
  //       type: 'json',
  //       label: 'Table Data',
  //       changeProp: true,
  //       value: JSON.stringify([
  //         ['Header 1', 'Header 2'],
  //         ['Row 1, Col 1', 'Row 1, Col 2']
  //       ])
  //     },
  //     {
  //       id: 'orientation',
  //       name: 'orientation',
  //       type: 'select',
  //       label: 'Type',
  //       options: [
  //         { id: 'horizontal', value: 'horizontal', label: 'Horizontal' },
  //         { id: 'vertical', value: 'vertical', label: 'Vertical' }
  //       ],
  //       value: 'horizontal',
  //       changeProp: true
  //     },
  //     {
  //       id: 'header',
  //       name: 'header',
  //       type: 'text',
  //       label: 'Header Text',
  //       changeProp: true,
  //       value: 'Table'
  //     },
  //     {
  //       id: 'stickyHeader',
  //       name: 'stickyHeader',
  //       type: 'checkbox',
  //       label: 'Sticky Header',
  //       changeProp: true,
  //       value: false
  //     },
  //     {
  //       id: 'showHeader',
  //       name: 'showHeader',
  //       type: 'checkbox',
  //       label: 'Show Header',
  //       changeProp: true,
  //       value: true
  //     },
  //     {
  //       id: 'headerColor',
  //       name: 'headerColor',
  //       type: 'color',
  //       label: 'Header Background Color',
  //       changeProp: true,
  //       value: '#10161C'
  //     },
  //     {
  //       id: 'headerBorderColor',
  //       name: 'headerBorderColor',
  //       type: 'color',
  //       label: 'Header Border Color',
  //       changeProp: true,
  //       value: '#3D3AB8'
  //     },
  //     {
  //       id: 'headerBorderWidth',
  //       name: 'headerBorderWidth',
  //       type: 'number',
  //       label: 'Header Border Width',
  //       changeProp: true,
  //       value: '1',
  //       units: ['px']
  //     },
  //     {
  //       id: 'headerFontSize',
  //       name: 'headerFontSize',
  //       type: 'number',
  //       label: 'Header Font Size',
  //       changeProp: true,
  //       value: '16',
  //       units: ['px']
  //     },
  //     {
  //       id: 'headerFontColor',
  //       name: 'headerFontColor',
  //       type: 'color',
  //       label: 'Header Font Color',
  //       changeProp: true,
  //       value: '#ffffff'
  //     }
  //   ],
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'Table Style',
  //         name: 'Table Style',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             default: '50%',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             default: '752px',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'color',
  //             name: 'Color',
  //             property: 'color',
  //             type: 'color',
  //             default: '#FFFFFF26'
  //           },
  //           {
  //             id: 'border-color',
  //             name: 'Border Color',
  //             property: 'border-color',
  //             type: 'color',
  //             default: '#3D3AB8'
  //           },
  //           {
  //             id: 'border-width',
  //             name: 'Border Width',
  //             property: 'border-width',
  //             type: 'number',
  //             default: '2',
  //             units: ['px']
  //           }
  //         ]
  //       },
  //       {
  //         id: 'Table Text',
  //         name: 'Table Text',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             default: '16',
  //             units: ['px']
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   styles: `
  //   .table-wrapper {
  //     width: var(--width, auto);
  //     min-width: var(--min-width, 50%);
  //     max-width: var(--max-width, 752px);
  //     height: var(--height, auto);
  //     min-height: var(--min-height, auto);
  //     max-height: var(--max-height, auto);
  //     padding: 0;
  //     background-color: var(--bg-color, #10161C80);
  //     border: var(--border-width, 2px) solid var(--border-color, #3D3AB8);
  //     border-radius: 12px;
  //     text-align: left;
  //     display: flex;
  //     flex-direction: var(--orientation, column);
  //   }
  //   .table-header {
  //     background-color: var(--header-color, #10161C);
  //     color: var(--header-font-color, #ffffff);
  //     font-size: var(--header-font-size, 20px);
  //     border: var(--header-border-width, 1px) solid var(--header-border-color, #3D3AB8);
  //     margin: 0;
  //     min-height:44px;
  //     text-align: center;
  //     display: var(--header-display, block);
  //     position: var(--header-position, static);
  //     top: var(--header-top, auto);
  //     border-top-left-radius: 12px;
  // border-top-right-radius: 12px;
  //   }
  //   .table-content {
  //     padding: 12px;
  //     flex: 1;
  //     overflow-x: auto;
  //   }
  //   .table {
  //     width: 100%;
  //     border-collapse: collapse;
  //     color: var(--color, #FFFFFF26);
  //     font-size: var(--font-size, 16px);
  //   }
  //   .table th {
  //     background-color: #10161C;
  //     color: #ffffff;
  //     font-size: var(--font-size, 16px);
  //     border: 1px solid #FFFFFF26;
  //     padding: 8px 16px;
  //     text-align: left;
  //     max-width: 150px;
  //     overflow: hidden;
  //     text-overflow: ellipsis;
  //     white-space: nowrap;
  //   }
  //   .table td {
  //     background-color: #10161C80;
  //     border: 1px solid #FFFFFF26;
  //     padding: 8px 16px;
  //     text-align: left;
  //     max-width: 150px;
  //     overflow: hidden;
  //     text-overflow: ellipsis;
  //     white-space: nowrap;
  //   }
  //   @media (max-width: 600px) {
  //     .table-wrapper {
  //       flex-direction: column;
  //       min-width: 100%;
  //       width: 100%;
  //       max-width: none;
  //     }
  //     .table th,
  //     .table td {
  //       max-width: 100px;
  //       font-size: var(--font-size, 14px);
  //     }
  //   }
  // `,
  //   script: `
  //   function updateTable(model, editor) {
  //     console.log('updateTable called:', model.changed);
  //     if (!model || !model.getEl() || !editor) {
  //       console.error('No model, editor, or wrapper element');
  //       return;
  //     }
  //     const wrapper = model.getEl();
  //     const traits = model.getTraits();
  //     try {
  //       const contentEl = wrapper.querySelector('.table-content');
  //       const tableEl = contentEl.querySelector('.table');
  //       const headerEl = wrapper.querySelector('.table-header');
  //       if (contentEl && tableEl && headerEl) {
  //         const tableTrait = traits.find(t => t.getName() === 'table-data');
  //         const headerText = traits.find(t => t.getName() === 'header')?.getValue() || 'Table';
  //         const stickyHeader = traits.find(t => t.getName() === 'stickyHeader')?.getValue() || false;
  //         const showHeader = traits.find(t => t.getName() === 'showHeader')?.getValue() !== false;
  //         const headerColor = traits.find(t => t.getName() === 'headerColor')?.getValue() || '#10161C';
  //         const headerBorderColor = traits.find(t => t.getName() === 'headerBorderColor')?.getValue() || '#3D3AB8';
  //         const headerBorderWidth = traits.find(t => t.getName() === 'headerBorderWidth')?.getValue() || '1';
  //         const headerFontSize = traits.find(t => t.getName() === 'headerFontSize')?.getValue() || '16';
  //         const headerFontColor = traits.find(t => t.getName() === 'headerFontColor')?.getValue() || '#ffffff';
  //         const orientation = traits.find(t => t.getName() === 'orientation')?.getValue() || 'horizontal';

  //         // Устанавливаем ориентацию
  //         wrapper.style.setProperty('--orientation', orientation === 'vertical' ? 'row' : 'column');

  //         // Устанавливаем стили из styleConfig
  //         const styles = model.getStyle() || {};
  //         wrapper.style.setProperty('--width', styles.width || 'auto');
  //         wrapper.style.setProperty('--height', styles.height || 'auto');
  //         wrapper.style.setProperty('--min-width', styles['min-width'] || '50%');
  //         wrapper.style.setProperty('--min-height', styles['min-height'] || 'auto');
  //         wrapper.style.setProperty('--max-width', styles['max-width'] || '752px');
  //         wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
  //         wrapper.style.setProperty('--bg-color', '#10161C80');
  //         wrapper.style.setProperty('--border-color', styles['border-color'] || '#3D3AB8');
  //         wrapper.style.setProperty('--border-width', styles['border-width'] || '2px');
  //         wrapper.style.setProperty('--color', styles.color || '#FFFFFF26');
  //         wrapper.style.setProperty('--font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '16px');

  //         // Устанавливаем стили заголовка таблицы
  //         wrapper.style.setProperty('--header-color', headerColor);
  //         wrapper.style.setProperty('--header-border-color', headerBorderColor);
  //         wrapper.style.setProperty('--header-border-width', \`\${headerBorderWidth}px\`);
  //         wrapper.style.setProperty('--header-font-size', \`\${headerFontSize}px\`);
  //         wrapper.style.setProperty('--header-font-color', headerFontColor);
  //         wrapper.style.setProperty('--header-position', stickyHeader ? 'sticky' : 'static');
  //         wrapper.style.setProperty('--header-top', stickyHeader ? '0' : 'auto');
  //         wrapper.style.setProperty('--header-display', showHeader && headerText ? 'block' : 'none');
  //         headerEl.textContent = headerText;

  //         // Обновляем содержимое таблицы
  //         let tableData = [];
  //         try {
  //           tableData = tableTrait?.getValue() ? JSON.parse(tableTrait.getValue()) : [
  //             ['Header 1', 'Header 2'],
  //             ['Row 1, Col 1', 'Row 1, Col 2']
  //           ];
  //         } catch (e) {
  //           console.error('Invalid JSON in table-data trait:', e);
  //         }
  //         tableEl.innerHTML = '';
  //         const thead = document.createElement('thead');
  //         const tr = document.createElement('tr');
  //         tableData[0].forEach((cell, j) => {
  //           const th = document.createElement('th');
  //           th.textContent = cell;
  //           th.setAttribute('data-droppable', 'true');
  //           tr.appendChild(th);
  //         });
  //         thead.appendChild(tr);
  //         tableEl.appendChild(thead);
  //         const tbody = document.createElement('tbody');
  //         tableData.slice(1).forEach((row, i) => {
  //           const tr = document.createElement('tr');
  //           row.forEach((cell, j) => {
  //             const td = document.createElement('td');
  //             td.textContent = cell;
  //             td.setAttribute('data-droppable', 'true');
  //             tr.appendChild(td);
  //           });
  //           tbody.appendChild(tr);
  //         });
  //         tableEl.appendChild(tbody);

  //         // Обновляем компоненты в ячейках
  //         tableData.forEach((row, i) => {
  //           row.forEach((_, j) => {
  //             const selector = i === 0
  //               ? \`th:nth-child(\${j + 1})\`
  //               : \`tbody tr:nth-child(\${i})\ td:nth-child(\${j + 1})\`;
  //             const cellModel = editor.getWrapper().find(\`.table \${selector}\`)[0];
  //             if (cellModel && tableData[i][j].components) {
  //               cellModel.components(tableData[i][j].components);
  //             }
  //           });
  //         });

  //         // Сохраняем компоненты в трейт
  //         editor.on('component:add component:remove component:update', (component) => {
  //           if (component.closest('.table')) {
  //             const updatedData = [];
  //             const headerRow = Array.from(tableEl.querySelectorAll('thead tr th')).map(th => th.textContent);
  //             updatedData.push(headerRow);
  //             tableEl.querySelectorAll('tbody tr').forEach((tr, i) => {
  //               const row = Array.from(tr.querySelectorAll('td')).map((td, j) => {
  //                 const cellModel = editor.getWrapper().find(\`.table tbody tr:nth-child(\${i + 1}) td:nth-child(\${j + 1})\`)[0];
  //                 return cellModel ? cellModel.getEl().textContent : tableData[i + 1][j];
  //               });
  //               updatedData.push(row);
  //             });
  //             tableTrait.setValue(JSON.stringify(updatedData));
  //             console.log('Table data updated:', updatedData);
  //           }
  //         });

  //         // Перехватываем изменение трейтов
  //         editor.on('trait:change', (trait) => {
  //           if (trait.getName() === 'table-data') {
  //             let tableData = [];
  //             try {
  //               tableData = JSON.parse(trait.getValue() || '[]');
  //             } catch (e) {
  //               console.error('Error parsing table-data JSON:', e);
  //             }
  //             if (tableData.length > 20) {
  //               tableData = tableData.slice(0, 20);
  //               editor.Modal.open({ title: 'Warning', content: 'Maximum 20 rows allowed.' });
  //             }
  //             if (tableData.length > 0 && tableData[0].length > 10) {
  //               tableData = tableData.map(row => row.slice(0, 10));
  //               editor.Modal.open({ title: 'Warning', content: 'Maximum 10 columns allowed.' });
  //             }
  //             tableTrait.setValue(JSON.stringify(tableData));
  //           }
  //           updateTable(model, editor);
  //           console.log('Trait updated:', trait.getName());
  //         });

  //         console.log('Table updated:', { tableData, orientation });
  //       } else {
  //         console.error('Missing table elements');
  //       }
  //     } catch (e) {
  //       console.error('Error updating table:', e);
  //     }
  //   }

  //   // Команда для добавления строки
  //   editor.Commands.add('add-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData.length >= 20) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 20 rows allowed.' });
  //         return;
  //       }
  //       const newRow = Array(tableData[0]?.length || 2).fill('New Cell');
  //       tableData.push(newRow);
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Row added:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Row added successfully!' });
  //     }
  //   });

  //   // Команда для удаления последней строки
  //   editor.Commands.add('remove-last-row', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one row must remain.' });
  //         return;
  //       }
  //       tableData.pop();
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Last row removed:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Last row removed successfully!' });
  //     }
  //   });

  //   // Команда для добавления столбца
  //   editor.Commands.add('add-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData[0]?.length >= 10) {
  //         editor.Modal.open({ title: 'Error', content: 'Maximum 10 columns allowed.' });
  //         return;
  //       }
  //       tableData = tableData.map((row, i) => [...row, i === 0 ? 'New Header' : 'New Cell']);
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Column added:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
  //     }
  //   });

  //   // Команда для удаления последнего столбца
  //   editor.Commands.add('remove-last-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       if (!component || component.get('type') !== 'table') {
  //         editor.Modal.open({ title: 'Error', content: 'Please select a Table component.' });
  //         return;
  //       }
  //       const tableTrait = component.getTrait('table-data');
  //       let tableData = [];
  //       try {
  //         tableData = JSON.parse(tableTrait.getValue() || '[]');
  //       } catch (e) {
  //         console.error('Error parsing table-data JSON:', e);
  //       }
  //       if (tableData[0]?.length <= 1) {
  //         editor.Modal.open({ title: 'Error', content: 'At least one column must remain.' });
  //         return;
  //       }
  //       tableData = tableData.map(row => row.slice(0, -1));
  //       tableTrait.setValue(JSON.stringify(tableData));
  //       console.log('Last column removed:', tableData);
  //       updateTable(component, editor);
  //       editor.Modal.open({ title: 'Success', content: 'Last column removed successfully!' });
  //     }
  //   });

  //   if (model && model.getEl()) {
  //     console.log('Initial updateTable call');
  //     updateTable(model, editor);
  //   }
  //   model.on('change', () => {
  //     console.log('Model changed:', model.changed);
  //     updateTable(model, editor);
  //   });
  // `
  // },
  {
    id: 'table',
    type: 'table',
    label: 'Table',
    category: 'Interactive',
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
                          draggable: false
                        },
                        {
                          tagName: 'th',
                          content: 'Header 2',
                          droppable: true,
                          draggable: false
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
                          draggable: false
                        },
                        {
                          tagName: 'td',
                          content: 'Row 1, Col 2',
                          droppable: true,
                          draggable: false
                        }
                      ]
                    }
                  ]
                }
              ],
              attributes: { class: 'table' },
              droppable: false,
              draggable: false,
              selectable: true
            }
          ],
          droppable: false,
          draggable: false,
          selectable: true
        }
      ]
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
          { id: 'horizontal', value: 'horizontal', label: 'Horizontal' },
          { id: 'vertical', value: 'vertical', label: 'Vertical' }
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
        value: '1',
        units: ['px']
      },
      {
        id: 'headerFontSize',
        name: 'headerFontSize',
        type: 'number',
        label: 'Header Font Size',
        changeProp: true,
        value: '20',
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
      border-collapse: collapse;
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
        const contentEl = wrapper.querySelector('.table-content');
        const tableEl = contentEl.querySelector('.table');
        const headerEl = wrapper.querySelector('.table-header');
        if (contentEl && tableEl && headerEl) {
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

          // Устанавливаем ориентацию
          wrapper.style.setProperty('--orientation', orientation === 'vertical' ? 'row' : 'column');

          // Устанавливаем стили из styleConfig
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

          // Устанавливаем стили заголовка таблицы
          wrapper.style.setProperty('--header-color', headerColor);
          wrapper.style.setProperty('--header-border-color', headerBorderColor);
          wrapper.style.setProperty('--header-border-width', \`\${headerBorderWidth}px\`);
          wrapper.style.setProperty('--header-font-size', \`\${headerFontSize}px\`);
          wrapper.style.setProperty('--header-font-color', headerFontColor);
          wrapper.style.setProperty('--header-position', stickyHeader ? 'sticky' : 'static');
          wrapper.style.setProperty('--header-top', stickyHeader ? '0' : 'auto');
          wrapper.style.setProperty('--header-display', showHeader && headerText ? 'flex' : 'none');
          headerEl.textContent = headerText;

          // Обновляем содержимое таблицы
          let tableData = [];
          try {
            tableData = tableTrait?.getValue() ? JSON.parse(tableTrait.getValue()) : [
              ['Header 1', 'Header 2'],
              ['Row 1, Col 1', 'Row 1, Col 2']
            ];
          } catch (e) {
            console.error('Invalid JSON in table-data trait:', e);
          }
          tableEl.innerHTML = '';
          const thead = document.createElement('thead');
          const tr = document.createElement('tr');
          tableData[0].forEach((cell, j) => {
            const th = document.createElement('th');
            th.textContent = cell;
            th.setAttribute('data-droppable', 'true');
            tr.appendChild(th);
          });
          thead.appendChild(tr);
          tableEl.appendChild(thead);
          const tbody = document.createElement('tbody');
          tableData.slice(1).forEach((row, i) => {
            const tr = document.createElement('tr');
            row.forEach((cell, j) => {
              const td = document.createElement('td');
              td.textContent = cell;
              td.setAttribute('data-droppable', 'true');
              tr.appendChild(td);
            });
            tbody.appendChild(tr);
          });
          tableEl.appendChild(tbody);

          // Обновляем компоненты в ячейках
          tableData.forEach((row, i) => {
            row.forEach((_, j) => {
              const selector = i === 0
                ? \`th:nth-child(\${j + 1})\`
                : \`tbody tr:nth-child(\${i})\ td:nth-child(\${j + 1})\`;
              const cellModel = editor.getWrapper().find(\`.table \${selector}\`)[0];
              if (cellModel && tableData[i][j].components) {
                cellModel.components(tableData[i][j].components);
              }
            });
          });

          // Сохраняем компоненты в трейт
          editor.on('component:add component:remove component:update', (component) => {
            if (component.closest('.table')) {
              const updatedData = [];
              const headerRow = Array.from(tableEl.querySelectorAll('thead tr th')).map(th => th.textContent);
              updatedData.push(headerRow);
              tableEl.querySelectorAll('tbody tr').forEach((tr, i) => {
                const row = Array.from(tr.querySelectorAll('td')).map((td, j) => {
                  const cellModel = editor.getWrapper().find(\`.table tbody tr:nth-child(\${i + 1}) td:nth-child(\${j + 1})\`)[0];
                  return cellModel ? cellModel.getEl().textContent : tableData[i + 1][j];
                });
                updatedData.push(row);
              });
              tableTrait.setValue(JSON.stringify(updatedData));
              console.log('Table data updated:', updatedData);
            }
          });

          // Перехватываем изменение трейтов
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
              tableTrait.setValue(JSON.stringify(tableData));
            }
            updateTable(model, editor);
            console.log('Trait updated:', trait.getName());
          });

          console.log('Table updated:', { tableData, orientation });
        } else {
          console.error('Missing table elements');
        }
      } catch (e) {
        console.error('Error updating table:', e);
      }
    }

    // Команда для добавления строки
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
        const newRow = Array(tableData[0]?.length || 2).fill('New Cell');
        tableData.push(newRow);
        tableTrait.setValue(JSON.stringify(tableData));
        console.log('Row added:', tableData);
        updateTable(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Row added successfully!' });
      }
    });

    // Команда для удаления последней строки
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

    // Команда для добавления столбца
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
        tableData = tableData.map((row, i) => [...row, i === 0 ? 'New Header' : 'New Cell']);
        tableTrait.setValue(JSON.stringify(tableData));
        console.log('Column added:', tableData);
        updateTable(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
      }
    });

    // Команда для удаления последнего столбца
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
  {
    id: 'circle-chart',
    type: 'circle-chart',
    label: 'Pie-Chart',
    category: 'Data Visualization',
    content: {
      tagName: 'canvas',
      attributes: {
        class: 'circle-chart-canvas w-full h-[300px]',
        'data-component-id': 'circle-chart'
      },
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M11.25 0V12.975L23.2103 16.563C23.676 15.4072 24 14.016 24 12.4282C24 5.56425 17.5898 0 11.25 0ZM9.75 2.25C4.52175 2.796 0 7.5195 0 13.125C0 19.131 4.869 24 10.875 24C15.2977 24 19.0973 21.3555 20.7968 17.5635L9.75 14.25V2.25Z" fill="white"/>
</svg>
`,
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
        label: 'Chart Title',
        type: 'text',
        changeProp: true,
        value: 'My Circle Chart'
      },
      // Point 1
      {
        id: 'point1-label',
        name: 'point1-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Red'
      },
      {
        id: 'point1-value',
        name: 'point1-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 30
      },
      {
        id: 'point1-color',
        name: 'point1-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff0000'
      },
      // Point 2
      {
        id: 'point2-label',
        name: 'point2-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Green'
      },
      {
        id: 'point2-value',
        name: 'point2-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 20
      },
      {
        id: 'point2-color',
        name: 'point2-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#00ff00'
      },
      // Point 3
      {
        id: 'point3-label',
        name: 'point3-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Blue'
      },
      {
        id: 'point3-value',
        name: 'point3-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 25
      },
      {
        id: 'point3-color',
        name: 'point3-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#0000ff'
      },
      // Point 4
      {
        id: 'point4-label',
        name: 'point4-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Yellow'
      },
      {
        id: 'point4-value',
        name: 'point4-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 15
      },
      {
        id: 'point4-color',
        name: 'point4-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ffff00'
      },
      // Point 5
      {
        id: 'point5-label',
        name: 'point5-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Magenta'
      },
      {
        id: 'point5-value',
        name: 'point5-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 10
      },
      {
        id: 'point5-color',
        name: 'point5-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff00ff'
      },
      // Add Point Button
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'add-point'
      },
      // Remove Point Button
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Last Point',
        type: 'button',
        command: 'remove-point'
      }
    ],
    styles: `
      .circle-chart-canvas {
        background-color: #2d3748;
        border: 1px solid #4a5568;
        border-radius: 4px;
        padding: 16px;
        box-sizing: border-box;
        max-width: 100vw;
        max-height: calc(100vh - 32px);
        width: 100%;
        height: 300px;
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'general',
          name: 'General',
          open: true,
          properties: [
            {
              id: 'background-color',
              name: 'background-color',
              property: 'background-color',
              type: 'color',
              default: '#2d3748'
            },
            {
              id: 'border-color',
              name: 'border-color',
              property: 'border-color',
              type: 'color',
              default: '#4a5568'
            },
            {
              id: 'border-radius',
              name: 'border-radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', '%'],
              default: 4
            },
            {
              id: 'padding',
              name: 'padding',
              property: 'padding',
              type: 'composite',
              properties: [
                {
                  id: 'padding-top',
                  name: 'padding-top',
                  property: 'padding-top',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-right',
                  name: 'padding-right',
                  property: 'padding-right',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-bottom',
                  name: 'padding-bottom',
                  property: 'padding-bottom',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-left',
                  name: 'padding-left',
                  property: 'padding-left',
                  type: 'number',
                  units: ['px'],
                  default: 16
                }
              ],
              default: '16px'
            }
          ]
        },
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'width',
              property: 'width',
              type: 'select',
              options: [
                { id: 'auto', name: 'Auto', value: 'auto' },
                { id: 'full', name: 'Full', value: '100%' },
                { id: 'half', name: 'Half', value: '50%' }
              ],
              default: '100%'
            },
            {
              id: 'max-width',
              name: 'max-width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'vw'],
              default: 800
            },
            {
              id: 'height',
              name: 'height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 300
            },
            {
              id: 'max-height',
              name: 'max-height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'vh'],
              default: 600
            }
          ]
        }
      ]
    },
    script: `
      // Ensure Chart.js is loaded
      if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = () => updateCircleChart.call(this, model);
        script.onerror = () => console.error('Failed to load Chart.js');
        document.head.appendChild(script);
      } else {
        updateCircleChart.call(this, model);
      }

      // Add point command
      function addPoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        const nextPointNum = Math.max(...pointNumbers, 0) + 1;

        component.addTraits([
          {
            id: 'point' + nextPointNum + '-label',
            name: 'point' + nextPointNum + '-label',
            label: 'Label',
            type: 'text',
            changeProp: true,
            value: 'Segment ' + nextPointNum
          },
          {
            id: 'point' + nextPointNum + '-value',
            name: 'point' + nextPointNum + '-value',
            label: 'Value',
            type: 'number',
            changeProp: true,
            value: 10
          },
          {
            id: 'point' + nextPointNum + '-color',
            name: 'point' + nextPointNum + '-color',
            label: 'Color',
            type: 'color',
            changeProp: true,
            value: '#ffffff'
          }
        ]);

        updateCircleChart.call(this, component);
      }

      // Remove point command
      function removePoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        if (pointNumbers.length <= 1) return; // Keep at least one point

        const lastPointNum = Math.max(...pointNumbers);
        const traitsToRemove = [
          'point' + lastPointNum + '-label',
          'point' + lastPointNum + '-value',
          'point' + lastPointNum + '-color'
        ];

        traitsToRemove.forEach(traitName => {
          const trait = component.getTrait(traitName);
          if (trait) component.removeTrait(traitName);
        });

        updateCircleChart.call(this, component);
      }

      // Register commands
      if (typeof editor !== 'undefined') {
        editor.Commands.add('add-point', addPoint);
        editor.Commands.add('remove-point', removePoint);
      }

      function updateCircleChart(model) {
        const canvas = this;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          console.warn('Canvas context not available');
          return;
        }

        const attributes = model.getAttributes();
        const styles = getComputedStyle(canvas);
        const traits = model.getTraits();

        const chartType = attributes['data-chart-type'] || 'pie';
        const title = attributes['data-title'] || 'My Circle Chart';

        // Collect points from traits
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointGroups = {};
        pointTraits.forEach(trait => {
          const match = trait.getName().match(/point(\\d+)-(label|value|color)/);
          if (match) {
            const pointNum = match[1];
            const prop = match[2];
            if (!pointGroups[pointNum]) pointGroups[pointNum] = {};
            pointGroups[pointNum][prop] = trait.getValue();
          }
        });

        const points = Object.entries(pointGroups)
          .map(([num, props]) => ({
            label: props.label || 'Segment ' + num,
            value: parseFloat(props.value) || 0,
            color: props.color || '#ffffff'
          }))
          .filter(p => p.value >= 0); // Allow points with valid values

        // Ensure at least one valid point
        let validPoints = points.length > 0 ? points : [
          { label: 'Default', value: 1, color: '#ffffff' }
        ];

        // If no valid points, use defaults
        if (points.length === 0) {
          console.warn('No valid points provided, using default points');
          validPoints = [
            { label: 'Red', value: 30, color: '#ff0000' },
            { label: 'Green', value: 20, color: '#00ff00' },
            { label: 'Blue', value: 25, color: '#0000ff' },
            { label: 'Yellow', value: 15, color: '#ffff00' },
            { label: 'Magenta', value: 10, color: '#ff00ff' }
          ];
        }

        const labels = validPoints.map(p => p.label);
        const values = validPoints.map(p => p.value);
        const backgroundColors = validPoints.map(p => p.color);
        const borderColors = validPoints.map(p => p.color);

        const backgroundColor = styles.backgroundColor || '#2d3748';
        const borderColor = styles.borderColor || '#4a5568';

        // Destroy existing chart if it exists
        if (canvas.chart) {
          canvas.chart.destroy();
        }

        // Configure chart
        const config = {
          type: chartType,
          data: {
            labels: labels,
            datasets: [{
              label: title,
              data: values,
              backgroundColor: backgroundColors,
              borderColor: borderColors,
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              title: {
                display: true,
                text: title,
                color: '#ffffff',
                font: { size: 14 }
              },
              legend: {
                position: 'top',
                labels: {
                  color: '#ffffff'
                }
              }
            }
          }
        };

        // Create new chart
        try {
          canvas.chart = new Chart(ctx, config);
        } catch (error) {
          console.error('Error creating circle chart:', error);
        }
      }
    `
  },
  {
    id: 'bar-chart',
    type: 'bar-chart',
    label: 'BarChart',
    category: 'Data Visualization',
    content: {
      tagName: 'canvas',
      attributes: {
        class: 'bar-chart-canvas w-full h-[300px]',
        'data-component-id': 'bar-chart'
      },
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10 4H14V20H10V4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14 9H18V20H14V9Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6 13H10V20H6V13Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M3 20H21" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
    traits: [
      {
        id: 'chart-type',
        name: 'chart-type',
        label: 'Chart Type',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'vertical', name: 'Vertical Bar', value: 'bar' },
          { id: 'horizontal', name: 'Horizontal Bar', value: 'horizontalBar' }
        ],
        value: 'bar'
      },
      {
        id: 'title',
        name: 'title',
        label: 'Chart Title',
        type: 'text',
        changeProp: true,
        value: 'My Bar Chart'
      },
      // Point 1
      {
        id: 'point1-label',
        name: 'point1-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Jan'
      },
      {
        id: 'point1-value',
        name: 'point1-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 40
      },
      {
        id: 'point1-color',
        name: 'point1-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff0000'
      },
      // Point 2
      {
        id: 'point2-label',
        name: 'point2-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Feb'
      },
      {
        id: 'point2-value',
        name: 'point2-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 30
      },
      {
        id: 'point2-color',
        name: 'point2-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#00ff00'
      },
      // Point 3
      {
        id: 'point3-label',
        name: 'point3-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Mar'
      },
      {
        id: 'point3-value',
        name: 'point3-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 50
      },
      {
        id: 'point3-color',
        name: 'point3-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#0000ff'
      },
      // Point 4
      {
        id: 'point4-label',
        name: 'point4-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Apr'
      },
      {
        id: 'point4-value',
        name: 'point4-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 20
      },
      {
        id: 'point4-color',
        name: 'point4-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ffff00'
      },
      // Point 5
      {
        id: 'point5-label',
        name: 'point5-label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'May'
      },
      {
        id: 'point5-value',
        name: 'point5-value',
        label: 'Value',
        type: 'number',
        changeProp: true,
        value: 35
      },
      {
        id: 'point5-color',
        name: 'point5-color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#ff00ff'
      },
      // Add Point Button
      {
        id: 'add-point',
        name: 'add-point',
        label: 'Add Point',
        type: 'button',
        command: 'add-point'
      },
      // Remove Point Button
      {
        id: 'remove-point',
        name: 'remove-point',
        label: 'Remove Last Point',
        type: 'button',
        command: 'remove-point'
      }
    ],
    styles: `
      .bar-chart-canvas {
        background-color: #2d3748;
        border: 1px solid #4a5568;
        border-radius: 4px;
        padding: 16px;
        box-sizing: border-box;
        max-width: 100vw;
        max-height: calc(100vh - 32px);
        width: 100%;
        height: 300px;
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'general',
          name: 'General',
          open: true,
          properties: [
            {
              id: 'background-color',
              name: 'background-color',
              property: 'background-color',
              type: 'color',
              default: '#2d3748'
            },
            {
              id: 'border-color',
              name: 'border-color',
              property: 'border-color',
              type: 'color',
              default: '#4a5568'
            },
            {
              id: 'border-radius',
              name: 'border-radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', '%'],
              default: 4
            },
            {
              id: 'padding',
              name: 'padding',
              property: 'padding',
              type: 'composite',
              properties: [
                {
                  id: 'padding-top',
                  name: 'padding-top',
                  property: 'padding-top',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-right',
                  name: 'padding-right',
                  property: 'padding-right',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-bottom',
                  name: 'padding-bottom',
                  property: 'padding-bottom',
                  type: 'number',
                  units: ['px'],
                  default: 16
                },
                {
                  id: 'padding-left',
                  name: 'padding-left',
                  property: 'padding-left',
                  type: 'number',
                  units: ['px'],
                  default: 16
                }
              ],
              default: '16px'
            }
          ]
        },
        {
          id: 'dimensions',
          name: 'Dimensions',
          open: false,
          properties: [
            {
              id: 'width',
              name: 'width',
              property: 'width',
              type: 'select',
              options: [
                { id: 'auto', name: 'Auto', value: 'auto' },
                { id: 'full', name: 'Full', value: '100%' },
                { id: 'half', name: 'Half', value: '50%' }
              ],
              default: '100%'
            },
            {
              id: 'max-width',
              name: 'max-width',
              property: 'max-width',
              type: 'number',
              units: ['px', 'vw'],
              default: 800
            },
            {
              id: 'height',
              name: 'height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 300
            },
            {
              id: 'max-height',
              name: 'max-height',
              property: 'max-height',
              type: 'number',
              units: ['px', 'vh'],
              default: 600
            }
          ]
        }
      ]
    },
    script: `
      // Ensure Chart.js is loaded
      if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = () => updateBarChart.call(this, model);
        script.onerror = () => console.error('Failed to load Chart.js');
        document.head.appendChild(script);
      } else {
        updateBarChart.call(this, model);
      }

      // Add point command
      function addPoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        const nextPointNum = Math.max(...pointNumbers, 0) + 1;

        component.addTraits([
          {
            id: 'point' + nextPointNum + '-label',
            name: 'point' + nextPointNum + '-label',
            label: 'Label',
            type: 'text',
            changeProp: true,
            value: 'Point ' + nextPointNum
          },
          {
            id: 'point' + nextPointNum + '-value',
            name: 'point' + nextPointNum + '-value',
            label: 'Value',
            type: 'number',
            changeProp: true,
            value: 10
          },
          {
            id: 'point' + nextPointNum + '-color',
            name: 'point' + nextPointNum + '-color',
            label: 'Color',
            type: 'color',
            changeProp: true,
            value: '#ffffff'
          }
        ]);

        updateBarChart.call(this, component);
      }

      // Remove point command
      function removePoint({ component }) {
        const traits = component.getTraits();
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointNumbers = pointTraits
          .map(t => parseInt(t.getName().match(/point(\\d+)/)?.[1] || '0'))
          .filter(n => !isNaN(n));
        if (pointNumbers.length <= 1) return; // Keep at least one point

        const lastPointNum = Math.max(...pointNumbers);
        const traitsToRemove = [
          'point' + lastPointNum + '-label',
          'point' + lastPointNum + '-value',
          'point' + lastPointNum + '-color'
        ];

        traitsToRemove.forEach(traitName => {
          const trait = component.getTrait(traitName);
          if (trait) component.removeTrait(traitName);
        });

        updateBarChart.call(this, component);
      }

      // Register commands
      if (typeof editor !== 'undefined') {
        editor.Commands.add('add-point', addPoint);
        editor.Commands.add('remove-point', removePoint);
      }

      function updateBarChart(model) {
        const canvas = this;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          console.warn('Canvas context not available');
          return;
        }

        const attributes = model.getAttributes();
        const styles = getComputedStyle(canvas);
        const traits = model.getTraits();

        const chartType = attributes['data-chart-type'] || 'bar';
        const title = attributes['data-title'] || 'My Bar Chart';

        // Collect points from traits
        const pointTraits = traits.filter(t => t.getName().startsWith('point'));
        const pointGroups = {};
        pointTraits.forEach(trait => {
          const match = trait.getName().match(/point(\\d+)-(label|value|color)/);
          if (match) {
            const pointNum = match[1];
            const prop = match[2];
            if (!pointGroups[pointNum]) pointGroups[pointNum] = {};
            pointGroups[pointNum][prop] = trait.getValue();
          }
        });

        const points = Object.entries(pointGroups)
          .map(([num, props]) => ({
            label: props.label || 'Point ' + num,
            value: parseFloat(props.value) || 0,
            color: props.color || '#ffffff'
          }))
          .filter(p => p.value >= 0); // Allow points with valid values

        // Ensure at least one valid point
        let validPoints = points.length > 0 ? points : [
          { label: 'Default', value: 1, color: '#ffffff' }
        ];

        // If no valid points, use defaults
        if (points.length === 0) {
          console.warn('No valid points provided, using default points');
          validPoints = [
            { label: 'Jan', value: 40, color: '#ff0000' },
            { label: 'Feb', value: 30, color: '#00ff00' },
            { label: 'Mar', value: 50, color: '#0000ff' },
            { label: 'Apr', value: 20, color: '#ffff00' },
            { label: 'May', value: 35, color: '#ff00ff' }
          ];
        }

        const labels = validPoints.map(p => p.label);
        const values = validPoints.map(p => p.value);
        const backgroundColors = validPoints.map(p => p.color);
        const borderColors = validPoints.map(p => p.color);

        const backgroundColor = styles.backgroundColor || '#2d3748';
        const borderColor = styles.borderColor || '#4a5568';

        // Destroy existing chart if it exists
        if (canvas.chart) {
          canvas.chart.destroy();
        }

        // Configure chart
        const config = {
          type: chartType === 'horizontalBar' ? 'bar' : 'bar',
          data: {
            labels: labels,
            datasets: [{
              label: title,
              data: values,
              backgroundColor: backgroundColors,
              borderColor: borderColors,
              borderWidth: 1
            }]
          },
          options: {
            indexAxis: chartType === 'horizontalBar' ? 'y' : 'x',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              title: {
                display: true,
                text: title,
                color: '#ffffff',
                font: { size: 14 }
              },
              legend: {
                display: false
              }
            },
            scales: {
              x: {
                display: chartType !== 'horizontalBar',
                title: {
                  display: true,
                  text: 'Categories',
                  color: '#ffffff'
                },
                ticks: { color: '#ffffff' },
                grid: { color: '#4a5568' }
              },
              y: {
                display: chartType === 'horizontalBar',
                title: {
                  display: true,
                  text: 'Values',
                  color: '#ffffff'
                },
                ticks: { color: '#ffffff' },
                grid: { color: '#4a5568' }
              }
            }
          }
        };

        // Create new chart
        try {
          canvas.chart = new Chart(ctx, config);
        } catch (error) {
          console.error('Error creating bar chart:', error);
        }
      }
    `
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
    id: 'road-map',
    type: 'road-map',
    label: 'Road Map',
    category: 'Data Visualization',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.5 10.5H18.3C19.4201 10.5 19.9802 10.5 20.408 10.718C20.7843 10.9097 21.0903 11.2157 21.282 11.592C21.5 12.0198 21.5 12.5799 21.5 13.7V17.3C21.5 18.4201 21.5 18.9802 21.282 19.408C21.0903 19.7843 20.7843 20.0903 20.408 20.282C19.9802 20.5 19.4201 20.5 18.3 20.5H5.7C4.5799 20.5 4.01984 20.5 3.59202 20.282C3.21569 20.0903 2.90973 19.7843 2.71799 19.408C2.5 18.9802 2.5 18.4201 2.5 17.3V13.7C2.5 12.5799 2.5 12.0198 2.71799 11.592C2.90973 11.2157 3.21569 10.9097 3.59202 10.718C4.01984 10.5 4.5799 10.5 5.7 10.5H7.5" stroke="white" stroke-linecap="round"/>
<path d="M5.5 20.5L7.5 10.5M18.5 20.5L16.5 10.5" stroke="white" stroke-linecap="round"/>
<path d="M12 17.5V15.5" stroke="white" stroke-linecap="round"/>
<path d="M12 7.5V4C12 3.7643 12 3.64645 12.0732 3.57322C12.1464 3.5 12.2643 3.5 12.5 3.5H18.5L16.5 5.5L18.5 7.5H12ZM12 7.5V12" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
    traits: [
      {
        id: 'type',
        name: 'type',
        label: 'Roadmap Type',
        type: 'select',
        changeProp: true,
        options: [
          { id: 'vertical', name: 'Vertical', value: 'vertical' },
          { id: 'horizontal', name: 'Horizontal', value: 'horizontal' },
          { id: 'compact', name: 'Compact', value: 'compact' },
          { id: 'card-based', name: 'Card-based', value: 'card-based' },
          { id: 'stepped', name: 'Stepped', value: 'stepped' },
          { id: 'circular', name: 'Circular', value: 'circular' },
          { id: 'tree-like', name: 'Tree-like', value: 'tree-like' },
          { id: 'minimal', name: 'Minimal', value: 'minimal' }
        ],
        value: 'vertical'
      },
      {
        id: 'milestone1-title',
        name: 'milestone1-title',
        label: 'Milestone 1 Title',
        type: 'text',
        changeProp: true,
        value: 'Milestone 1'
      },
      {
        id: 'milestone1-description',
        name: 'milestone1-description',
        label: 'Milestone 1 Description',
        type: 'text',
        changeProp: true,
        value: 'Description'
      },
      {
        id: 'milestone1-date',
        name: 'milestone1-date',
        label: 'Milestone 1 Date',
        type: 'text',
        changeProp: true,
        value: '2025-01-01'
      },
      {
        id: 'milestone1-completed',
        name: 'milestone1-completed',
        label: 'Milestone 1 Completed',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'remove-milestone-1',
        name: 'remove-milestone-1',
        label: 'Remove Milestone 1',
        type: 'button',
        command: 'remove-milestone-1'
      },
      {
        id: 'add-milestone',
        name: 'add-milestone',
        label: 'Add Milestone',
        type: 'button',
        command: 'add-milestone'
      }
    ],
    content: {
      tagName: 'div',
      attributes: { class: 'road-map', 'data-type': 'vertical' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'timeline' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'timeline-item', 'data-milestone-num': '1' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'timeline-opposite' },
                  components: [
                    {
                      tagName: 'span',
                      attributes: { class: 'timeline-date' },
                      content: '2025-01-01'
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'timeline-separator' },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'timeline-connector' }
                    },
                    {
                      tagName: 'div',
                      attributes: {
                        class: 'timeline-dot',
                        'data-milestone-num': '1'
                      },
                      components: [
                        {
                          tagName: 'svg',
                          attributes: {
                            class: 'completed-icon',
                            viewBox: '0 0 24 24',
                            style: 'display: none;'
                          },
                          content: '<path fill="#fff" d="M20 6L9 17l-5-5"/>'
                        }
                      ]
                    },
                    {
                      tagName: 'div',
                      attributes: { class: 'timeline-connector' }
                    }
                  ]
                },
                {
                  tagName: 'div',
                  attributes: { class: 'timeline-content' },
                  components: [
                    {
                      tagName: 'h3',
                      attributes: { class: 'timeline-title' },
                      content: 'Milestone 1'
                    },
                    {
                      tagName: 'p',
                      attributes: { class: 'timeline-description' },
                      content: 'Description'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    styles: `
    .road-map {
      max-width: 900px;
      margin: 0 auto;
      padding: 24px;
      background: #121212;
      color: #e0e0e0;
      font-family: 'Roboto', sans-serif;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      border-radius: 8px;
    }
    .timeline {
      position: relative;
      padding: 0;
      list-style: none;
    }
    .timeline-item {
      opacity: 0;
      animation: slideIn 0.5s ease forwards;
      animation-delay: calc(0.1s * var(--milestone-index));
    }
    @keyframes slideIn {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .timeline-content {
      background: #1e1e1e;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      transition: background 0.3s, transform 0.3s;
    }
    .timeline-content:hover {
      background: #252525;
      transform: translateY(-2px);
    }
    .timeline-title {
      margin: 0;
      font-size: 18px;
      font-weight: 500;
      color: #e0e0e0;
    }
    .timeline-description {
      margin: 8px 0 0;
      font-size: 14px;
      color: #b0b0b0;
    }
    .timeline-date {
      display: inline-block;
      background: #1e1e1e;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      color: #b0b0b0;
    }
    .timeline-connector {
      background: #424242;
    }
    .timeline-dot {
      width: 16px;
      height: 16px;
      background: #1976d2;
      border-radius: 50%;
      margin: 10px 0;
      position: relative;
      transition: transform 0.3s, background 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .timeline-dot:hover {
      transform: scale(1.2);
    }
    .timeline-dot.completed {
      background: #388e3c !important;
    }
    .completed-icon {
      width: 12px;
      height: 12px;
      display: none;
    }
    .timeline-dot.completed .completed-icon {
      display: block;
    }
    /* Vertical */
    .road-map[data-type="vertical"] .timeline:before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 4px;
      background: #424242;
      left: 50%;
      margin-left: -2px;
      z-index: 0;
    }
    .road-map[data-type="vertical"] .timeline-item {
      display: flex;
      align-items: center;
      position: relative;
      margin: 24px 0;
    }
    .road-map[data-type="vertical"] .timeline-item:nth-child(odd) .timeline-content {
      order: 1;
      text-align: left;
      padding-left: 24px;
    }
    .road-map[data-type="vertical"] .timeline-item:nth-child(odd) .timeline-opposite {
      order: 0;
      text-align: right;
      padding-right: 24px;
    }
    .road-map[data-type="vertical"] .timeline-item:nth-child(even) .timeline-content {
      order: 0;
      text-align: right;
      padding-right: 24px;
    }
    .road-map[data-type="vertical"] .timeline-item:nth-child(even) .timeline-opposite {
      order: 1;
      text-align: left;
      padding-left: 24px;
    }
    .road-map[data-type="vertical"] .timeline-separator {
      flex: 0 0 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: absolute;
      left: 50%;
      z-index: 1;
    }
    .road-map[data-type="vertical"] .timeline-connector {
      width: 4px;
      flex: 1;
    }
    /* Horizontal */
    .road-map[data-type="horizontal"] .timeline {
      display: flex;
      flex-direction: row;
      align-items: center;
    }
    .road-map[data-type="horizontal"] .timeline:before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      background: #424242;
      top: 50%;
      margin-top: -2px;
      z-index: 0;
    }
    .road-map[data-type="horizontal"] .timeline-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 0 12px;
    }
    .road-map[data-type="horizontal"] .timeline-opposite {
      order: 0;
      text-align: center;
      padding-bottom: 12px;
    }
    .road-map[data-type="horizontal"] .timeline-content {
      order: 1;
      text-align: center;
      padding-top: 12px;
    }
    .road-map[data-type="horizontal"] .timeline-separator {
      position: static;
      flex-direction: row;
      justify-content: center;
      margin: 12px 0;
    }
    .road-map[data-type="horizontal"] .timeline-connector {
      width: auto;
      height: 4px;
      flex: 1;
    }
    /* Compact */
    .road-map[data-type="compact"] .timeline:before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 4px;
      background: #424242;
      left: 8px;
      margin-left: 0;
      z-index: 0;
    }
    .road-map[data-type="compact"] .timeline-item {
      flex-direction: column;
      align-items: flex-start;
      margin: 24px 0;
    }
    .road-map[data-type="compact"] .timeline-opposite {
      order: 0;
      text-align: left;
      padding: 0 24px 12px;
    }
    .road-map[data-type="compact"] .timeline-content {
      order: 1;
      text-align: left;
      padding: 12px 24px;
    }
    .road-map[data-type="compact"] .timeline-separator {
      align-items: flex-start;
      margin-left: 4px;
      position: static;
    }
    .road-map[data-type="compact"] .timeline-dot {
      left: -6px;
    }
    /* Card-based */
    .road-map[data-type="card-based"] .timeline {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }
    .road-map[data-type="card-based"] .timeline-item {
      display: flex;
      flex-direction: column;
      margin: 0;
      background: #1e1e1e;
      border-radius: 8px;
      padding: 16px;
    }
    .road-map[data-type="card-based"] .timeline-opposite {
      order: 0;
      text-align: left;
      padding-bottom: 8px;
    }
    .road-map[data-type="card-based"] .timeline-content {
      order: 1;
      padding: 0;
      box-shadow: none;
      background: none;
    }
    .road-map[data-type="card-based"] .timeline-separator {
      display: none;
    }
    /* Stepped */
    .road-map[data-type="stepped"] .timeline {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .road-map[data-type="stepped"] .timeline-item {
      display: flex;
      align-items: flex-start;
      margin: 0;
    }
    .road-map[data-type="stepped"] .timeline-opposite {
      display: none;
    }
    .road-map[data-type="stepped"] .timeline-separator {
      flex: 0 0 40px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 16px;
    }
    .road-map[data-type="stepped"] .timeline-dot {
      width: 32px;
      height: 32px;
      background: #1976d2;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: #fff;
      margin: 0;
    }
    .road-map[data-type="stepped"] .timeline-dot:before {
      content: counter(step-counter);
      counter-increment: step-counter;
    }
    .road-map[data-type="stepped"] .timeline-dot.completed:before {
      content: none;
    }
    .road-map[data-type="stepped"] .timeline-dot.completed .completed-icon {
      display: block;
      width: 20px;
      height: 20px;
    }
    .road-map[data-type="stepped"] .timeline-content {
      flex: 1;
      padding: 12px;
    }
    .road-map[data-type="stepped"] .timeline-connector {
      display: none;
    }
    .road-map[data-type="stepped"] .timeline {
      counter-reset: step-counter;
    }
    /* Circular */
    .road-map[data-type="circular"] .timeline {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }
    .road-map[data-type="circular"] .timeline-item {
      position: absolute;
      width: 150px;
      text-align: center;
      transform-origin: center;
    }
    .road-map[data-type="circular"] .timeline-item:nth-child(1) { transform: rotate(0deg) translate(200px) rotate(0deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(2) { transform: rotate(45deg) translate(200px) rotate(-45deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(3) { transform: rotate(90deg) translate(200px) rotate(-90deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(4) { transform: rotate(135deg) translate(200px) rotate(-135deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(5) { transform: rotate(180deg) translate(200px) rotate(-180deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(6) { transform: rotate(225deg) translate(200px) rotate(-225deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(7) { transform: rotate(270deg) translate(200px) rotate(-270deg); }
    .road-map[data-type="circular"] .timeline-item:nth-child(8) { transform: rotate(315deg) translate(200px) rotate(-315deg); }
    .road-map[data-type="circular"] .timeline-opposite {
      padding-bottom: 8px;
    }
    .road-map[data-type="circular"] .timeline-content {
      padding: 12px;
    }
    .road-map[data-type="circular"] .timeline-separator {
      display: flex;
      justify-content: center;
      margin-bottom: 8px;
    }
    .road-map[data-type="circular"] .timeline-connector {
      display: none;
    }
    .road-map[data-type="circular"] .timeline-dot {
      margin: 0 auto;
    }
    /* Tree-like */
    .road-map[data-type="tree-like"] .timeline {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }
    .road-map[data-type="tree-like"] .timeline-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      width: 100%;
    }
    .road-map[data-type="tree-like"] .timeline-opposite {
      order: 0;
      padding-bottom: 8px;
    }
    .road-map[data-type="tree-like"] .timeline-content {
      order: 1;
      width: 200px;
      text-align: center;
    }
    .road-map[data-type="tree-like"] .timeline-separator {
      position: relative;
      margin-bottom: 12px;
    }
    .road-map[data-type="tree-like"] .timeline-connector {
      width: 4px;
      height: 24px;
      position: absolute;
      top: -24px;
      background: #424242;
    }
    .road-map[data-type="tree-like"] .timeline-item:first-child .timeline-connector:first-child {
      display: none;
    }
    .road-map[data-type="tree-like"] .timeline-dot {
      margin: 0 auto;
    }
    /* Minimal */
    .road-map[data-type="minimal"] .timeline {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .road-map[data-type="minimal"] .timeline-item {
      display: flex;
      flex-direction: column;
      margin: 0;
    }
    .road-map[data-type="minimal"] .timeline-opposite {
      padding-bottom: 4px;
      font-size: 12px;
    }
    .road-map[data-type="minimal"] .timeline-content {
      padding: 8px 0;
      background: none;
      box-shadow: none;
    }
    .road-map[data-type="minimal"] .timeline-separator {
      display: none;
    }
    /* Responsive */
    @media (max-width: 600px) {
      .road-map[data-type="vertical"] .timeline:before,
      .road-map[data-type="horizontal"] .timeline:before,
      .road-map[data-type="tree-like"] .timeline:before {
        left: 8px;
        margin-left: 0;
      }
      .road-map[data-type="vertical"] .timeline-item,
      .road-map[data-type="horizontal"] .timeline-item {
        flex-direction: column;
        align-items: flex-start;
      }
      .road-map[data-type="vertical"] .timeline-item:nth-child(odd) .timeline-content,
      .road-map[data-type="vertical"] .timeline-item:nth-child(even) .timeline-content,
      .road-map[data-type="horizontal"] .timeline-content {
        order: 1;
        text-align: left;
        padding: 12px 24px;
      }
      .road-map[data-type="vertical"] .timeline-item:nth-child(odd) .timeline-opposite,
      .road-map[data-type="vertical"] .timeline-item:nth-child(even) .timeline-opposite,
      .road-map[data-type="horizontal"] .timeline-opposite {
        order: 0;
        text-align: left;
        padding: 0 24px 12px;
      }
      .road-map[data-type="vertical"] .timeline-separator,
      .road-map[data-type="horizontal"] .timeline-separator {
        align-items: flex-start;
        margin-left: 4px;
        position: static;
      }
      .road-map[data-type="vertical"] .timeline-dot,
      .road-map[data-type="horizontal"] .timeline-dot {
        left: -6px;
      }
      .road-map[data-type="circular"] .timeline {
        flex-direction: column;
        min-height: auto;
      }
      .road-map[data-type="circular"] .timeline-item {
        position: static;
        width: 100%;
        transform: none;
        margin: 12px 0;
      }
      .road-map[data-type="card-based"] .timeline {
        grid-template-columns: 1fr;
      }
    }
  `,
    styleConfig: {
      sectors: [
        {
          id: 'roadmap-styles',
          name: 'Roadmap Styles',
          open: true,
          properties: [
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#121212'
            },
            {
              id: 'padding',
              name: 'Padding',
              property: 'padding',
              type: 'composite',
              properties: [
                {
                  id: 'padding-top',
                  name: 'Top',
                  property: 'padding-top',
                  type: 'number',
                  units: ['px', 'rem'],
                  default: 24
                },
                {
                  id: 'padding-right',
                  name: 'Right',
                  property: 'padding-right',
                  type: 'number',
                  units: ['px', 'rem'],
                  default: 24
                },
                {
                  id: 'padding-bottom',
                  name: 'Bottom',
                  property: 'padding-bottom',
                  type: 'number',
                  units: ['px', 'rem'],
                  default: 24
                },
                {
                  id: 'padding-left',
                  name: 'Left',
                  property: 'padding-left',
                  type: 'number',
                  units: ['px', 'rem'],
                  default: 24
                }
              ],
              default: '24px 24px 24px 24px'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', '%'],
              default: 8
            }
          ]
        },
        {
          id: 'timeline-styles',
          name: 'Timeline Styles',
          open: false,
          properties: [
            {
              id: 'timeline-color',
              name: 'Timeline Color',
              property: 'background',
              selector: '.timeline:before, .timeline-connector',
              type: 'color',
              default: '#424242'
            },
            {
              id: 'dot-color',
              name: 'Dot Color',
              property: 'background',
              selector: '.timeline-dot',
              type: 'color',
              default: '#1976d2'
            },
            {
              id: 'dot-completed-color',
              name: 'Dot Completed Color',
              property: 'background',
              selector: '.timeline-dot.completed',
              type: 'color',
              default: '#388e3c'
            }
          ]
        },
        {
          id: 'content-styles',
          name: 'Content Styles',
          open: false,
          properties: [
            {
              id: 'content-background',
              name: 'Content Background',
              property: 'background',
              selector: '.timeline-content',
              type: 'color',
              default: '#1e1e1e'
            },
            {
              id: 'title-color',
              name: 'Title Color',
              property: 'color',
              selector: '.timeline-title',
              type: 'color',
              default: '#e0e0e0'
            },
            {
              id: 'description-color',
              name: 'Description Color',
              property: 'color',
              selector: '.timeline-description',
              type: 'color',
              default: '#b0b0b0'
            }
          ]
        }
      ]
    }
  },
  // {
  //   id: 'counter',
  //   type: 'counter',
  //   label: 'Counter',
  //   category: 'Interactive',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'counter-wrapper'
  //     },
  //     components: [
  //       {
  //         tagName: 'div',
  //         attributes: {
  //           class: 'counter-controls flex items-center space-x-2'
  //         },
  //         components: [
  //           {
  //             tagName: 'button',
  //             attributes: {
  //               class: 'counter-decrement',
  //               'data-action': 'decrement'
  //             },
  //             content:
  //               '<svg width="17" height="2" viewBox="0 0 17 2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  //           },
  //           {
  //             tagName: 'span',
  //             attributes: {
  //               class: 'counter-value text-lg font-semibold'
  //             },
  //             content: '0'
  //           },
  //           {
  //             tagName: 'button',
  //             attributes: {
  //               class: 'counter-increment',
  //               'data-action': 'increment'
  //             },
  //             content:
  //               '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5V19.5M19.5 12H4.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M21.6 0H15.6C14.9635 0 14.353 0.31607 13.9029 0.87868C13.4529 1.44129 13.2 2.20435 13.2 3V21C13.2 21.7957 13.4529 22.5587 13.9029 23.1213C14.353 23.6839 14.9635 24 15.6 24H21.6C22.2365 24 22.847 23.6839 23.2971 23.1213C23.7471 22.5587 24 21.7957 24 21V3C24 2.20435 23.7471 1.44129 23.2971 0.87868C22.847 0.31607 22.2365 0 21.6 0ZM21.6 21H15.6V3H21.6V21ZM10.8 3V21C10.8 21.7957 10.5471 22.5587 10.0971 23.1213C9.64697 23.6839 9.03652 24 8.4 24H1.2C0.88174 24 0.576515 23.842 0.351472 23.5607C0.126428 23.2794 0 22.8978 0 22.5C0 22.1022 0.126428 21.7206 0.351472 21.4393C0.576515 21.158 0.88174 21 1.2 21H8.4V13.5H2.4C2.08174 13.5 1.77652 13.342 1.55147 13.0607C1.32643 12.7794 1.2 12.3978 1.2 12C1.2 11.6022 1.32643 11.2206 1.55147 10.9393C1.77652 10.658 2.08174 10.5 2.4 10.5H8.4V3H1.2C0.88174 3 0.576515 2.84196 0.351472 2.56066C0.126428 2.27936 0 1.89782 0 1.5C0 1.10218 0.126428 0.720645 0.351472 0.43934C0.576515 0.158036 0.88174 0 1.2 0H8.4C9.03652 0 9.64697 0.31607 10.0971 0.87868C10.5471 1.44129 10.8 2.20435 10.8 3Z" fill="#EC1313"/>\n</svg>',
  //   traits: [
  //     {
  //       id: 'start',
  //       name: 'start',
  //       label: 'Value Percent',
  //       type: 'number',
  //       changeProp: true,
  //       value: 0
  //     },
  //     {
  //       id: 'button-color',
  //       name: 'button-color',
  //       label: 'Button Background Color',
  //       type: 'color',
  //       changeProp: true,
  //       value: '#3D3AB8'
  //     },
  //     {
  //       id: 'button-border-color',
  //       name: 'button-border-color',
  //       label: 'Button Border Color',
  //       type: 'color',
  //       changeProp: true,
  //       value: 'transparent'
  //     }
  //   ],
  //   styles:
  //     "@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&display=swap');\n.counter-wrapper {\n  width: 188px;\n  min-width: 188px;\n  max-width: 100%;\n  padding: 16px;\n  border-radius: 4px;\n  text-align: center;\n}\n.counter-label {\n  display: block;\n  font-size: 16px;\n  font-weight: bold;\n  color: #FFFFFF;\n  margin-bottom: 8px;\n  font-family: 'Montserrat', sans-serif;\n}\n.counter-controls {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 8px;\n}\n.counter-value {\n background:#D9D9D980; \n font-size: 18px;\n  min-width: 50px;\n  text-align: center;\n  border-radius: 4px;\n  padding: 10px 18px;\n  font-family: 'Montserrat', sans-serif;\n}\nbutton.counter-increment, button.counter-decrement {\n  width: 40px;\n  height: 40px;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background-color 0.3s, border-color 0.3s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}",
  //   script:
  //     "function increment({ component }) {\n  const startTrait = component.getTrait('start');\n  const stepTrait = component.getTrait('step') || { getValue: () => '1' };\n  const currentValue = parseFloat(startTrait?.getValue() || '0');\n  const step = parseFloat(stepTrait.getValue());\n  const newValue = currentValue + step;\n  startTrait?.setValue(newValue);\n  updateCounter(component);\n}\n\nfunction decrement({ component }) {\n  const startTrait = component.getTrait('start');\n  const stepTrait = component.getTrait('step') || { getValue: () => '1' };\n  const currentValue = parseFloat(startTrait?.getValue() || '0');\n  const step = parseFloat(stepTrait.getValue());\n  const newValue = currentValue - step;\n  startTrait?.setValue(newValue);\n  updateCounter(component);\n}\n\nfunction updateCounter(model) {\n  if (!model?.getEl()) {\n    console.warn('No model or wrapper element found for updateCounter');\n    return;\n  }\n  const wrapper = model.getEl();\n  const valueEl = wrapper.querySelector('.counter-value');\n  const startTrait = model.getTrait('start');\n  const buttonColorTrait = model.getTrait('button-color');\n  const buttonBorderColorTrait = model.getTrait('button-border-color');\n  const buttonBorderWidthTrait = model.getTrait('button-border-width');\n  const inputColorTrait = model.getTrait('input-color');\n  const inputBackgroundTrait = model.getTrait('input-background');\n  const inputBorderColorTrait = model.getTrait('input-border-color');\n  const inputBorderWidthTrait = model.getTrait('input-border-width');\n\n  if (valueEl && startTrait) {\n    valueEl.textContent = startTrait.getValue() || '0';\n  }\n\n  // Применение стилей для counter-value\n  if (valueEl) {\n    if (inputColorTrait) valueEl.style.color = inputColorTrait.getValue() || '#FFFFFF';\n    if (inputBackgroundTrait) valueEl.style.backgroundColor = inputBackgroundTrait.getValue() || '#D9D9D980';\n    if (inputBorderColorTrait) valueEl.style.borderColor = inputBorderColorTrait.getValue() || 'transparent';\n    if (inputBorderWidthTrait) valueEl.style.borderWidth = inputBorderWidthTrait.getValue() + 'px' || '0px';\n    valueEl.style.borderStyle = inputBorderWidthTrait && inputBorderWidthTrait.getValue() > 0 ? 'solid' : 'none';\n    console.log('Applied input styles:', {\n      color: valueEl.style.color,\n      background: valueEl.style.backgroundColor,\n      borderColor: valueEl.style.borderColor,\n      borderWidth: valueEl.style.borderWidth\n    });\n  }\n\n  // Применение стилей для кнопок\n  const incrementBtn = wrapper.querySelector('.counter-increment');\n  const decrementBtn = wrapper.querySelector('.counter-decrement');\n  if (incrementBtn && decrementBtn) {\n    if (buttonColorTrait) {\n      incrementBtn.style.backgroundColor = buttonColorTrait.getValue() || '#3D3AB8';\n      decrementBtn.style.backgroundColor = buttonColorTrait.getValue() || '#3D3AB8';\n    }\n    if (buttonBorderColorTrait) {\n      incrementBtn.style.borderColor = buttonBorderColorTrait.getValue() || 'transparent';\n      decrementBtn.style.borderColor = buttonBorderColorTrait.getValue() || 'transparent';\n    }\n    if (buttonBorderWidthTrait) {\n      incrementBtn.style.borderWidth = buttonBorderWidthTrait.getValue() + 'px' || '0px';\n      decrementBtn.style.borderWidth = buttonBorderWidthTrait.getValue() + 'px' || '0px';\n      incrementBtn.style.borderStyle = buttonBorderWidthTrait.getValue() > 0 ? 'solid' : 'none';\n      decrementBtn.style.borderStyle = buttonBorderWidthTrait.getValue() > 0 ? 'solid' : 'none';\n    }\n    console.log('Applied button styles:', {\n      background: incrementBtn.style.backgroundColor,\n      borderColor: incrementBtn.style.borderColor,\n      borderWidth: incrementBtn.style.borderWidth\n    });\n  }\n\n  // Отладка StyleManager\n  if (editor?.StyleManager) {\n    const buttonColorProp = editor.StyleManager.getProperty('button-style', 'button-color');\n    console.log('Button color from StyleManager:', buttonColorProp?.getValue());\n  }\n}\n\ntry {\n  if (model?.getEl()) {\n    console.log('Initializing Counter component');\n    updateCounter(model);\n    const wrapper = model.getEl();\n    const incrementBtn = wrapper.querySelector('.counter-increment');\n    const decrementBtn = wrapper.querySelector('.counter-decrement');\n    if (incrementBtn) {\n      incrementBtn.onclick = () => increment({ component: model });\n    }\n    if (decrementBtn) {\n      decrementBtn.onclick = () => decrement({ component: model });\n    }\n  }\n} catch (err) {\n  console.error('Error during initial counter render:', err);\n}\n\nmodel.on('change', () => updateCounter(model));\n\n['button-color', 'button-border-color', 'button-border-width', 'input-color', 'input-background', 'input-border-color', 'input-border-width'].forEach(trait => {\n  model.on(`change:${trait}`, () => {\n    console.log(`${trait} changed`);\n    updateCounter(model);\n  });\n});\n\nif (editor?.StyleManager) {\n  editor.on('style:property:change', (prop) => {\n    if (prop.getId() === 'button-color') {\n      updateCounter(model);\n    }\n  });\n}",
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'box-dimension',
  //         name: 'Box Dimension',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'box-width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 188,
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'box-height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 'fit-content',
  //             selector: '.counter-wrapper'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'dimension',
  //         name: 'Dimension',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'width',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 188,
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'height',
  //             name: 'Height',
  //             property: 'height',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 'fit-content',
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min-Width',
  //             property: 'min-width',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 188,
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min-Height',
  //             property: 'min-height',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: '34px',
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max-Width',
  //             property: 'max-width',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: '100%',
  //             selector: '.counter-wrapper'
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max-Height',
  //             property: 'max-height',
  //             type: 'number',
  //             units: ['px', '%'],
  //             default: 'auto',
  //             selector: '.counter-wrapper'
  //           }
  //         ]
  //       },
  //       {
  //         id: 'form-text',
  //         name: 'Form Text',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'form-font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             units: ['px', 'rem', 'em'],
  //             default: 18,
  //             selector: '.counter-value'
  //           }
  //         ]
  //       }
  //     ]
  //   }
  // },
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
          components: [
            {
              tagName: 'button',
              attributes: {
                class: 'counter-decrement',
                'data-action': 'decrement'
              },
              content:
                '<svg width="17" height="2" viewBox="0 0 17 2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1H16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            },
            {
              tagName: 'span',
              attributes: {
                class: 'counter-value text-lg font-semibold'
              },
              content: '0'
            },
            {
              tagName: 'button',
              attributes: {
                class: 'counter-increment',
                'data-action': 'increment'
              },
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
        label: 'Value Percent',
        type: 'number',
        changeProp: true,
        value: 0
      },
      {
        id: 'button-color',
        name: 'button-color',
        label: 'Button Background Color',
        type: 'color',
        changeProp: true,
        value: '#3D3AB8'
      },
      {
        id: 'button-border-color',
        name: 'button-border-color',
        label: 'Button Border Color',
        type: 'color',
        changeProp: true,
        value: 'transparent'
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
    }
    .counter-controls {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
    }
    .counter-value {
      background: var(--input-background, rgba(217, 217, 217, 0.5));
      color: var(--color, #FFFFFF);
      font-size: var(--font-size, 18px);
      font-family: var(--font-family, 'Montserrat', sans-serif);
      min-width: 50px;
      text-align: center;
      border-radius: 4px;
      padding: 10px 18px;
      box-sizing: border-box;
    }
    button.counter-increment, button.counter-decrement {
      width: 40px;
      height: 40px;
      background-color: var(--button-background-color, #3D3AB8);
      border-color: var(--button-border-color, transparent);
      border-width: var(--button-border-width, 0px);
      border-style: solid;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s, border-color 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    button.counter-increment:hover, button.counter-decrement:hover {
      opacity: 0.9;
    }
    button.counter-increment:focus, button.counter-decrement:focus {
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
      const startTrait = model.getTrait('start');
      const styles = model.getStyle() || {};
      
      // Update value
      if (valueEl && startTrait) {
        valueEl.textContent = startTrait.getValue() || '0';
      }

      // Apply styles
      wrapper.style.setProperty('--width', styles['width'] || '188px');
      wrapper.style.setProperty('--min-width', styles['min-width'] || '188px');
      wrapper.style.setProperty('--max-width', styles['max-width'] || '100%');
      wrapper.style.setProperty('--height', styles['height'] || 'fit-content');
      wrapper.style.setProperty('--min-height', styles['min-height'] || '34px');
      wrapper.style.setProperty('--max-height', styles['max-height'] || 'auto');
      wrapper.style.setProperty('--font-size', styles['font-size'] || '18px');
      wrapper.style.setProperty('--color', styles['color'] || '#FFFFFF');
      wrapper.style.setProperty('--input-background', styles['input-background'] || '#D9D9D980');
      wrapper.style.setProperty('--input-min-width', styles['input-min-width'] || '90px');
      wrapper.style.setProperty('--input-height', styles['input-height'] || '40px');
      wrapper.style.setProperty('--input-border-radius', styles['input-border-radius'] || '4px');
      wrapper.style.setProperty('--button-background-color', styles['background-color'] || '#3D3AB8');
      wrapper.style.setProperty('--button-border-color', styles['border-color'] || 'transparent');
      wrapper.style.setProperty('--button-border-width', styles['border-width'] || '0px');
      
      console.log('Counter updated:', {
        value: startTrait?.getValue(),
        styles: styles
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
              selector: '.counter-increment, .counter-decrement'
            },
            {
              id: 'button-border-color',
              name: 'Button Border Color',
              property: 'border-color',
              type: 'color',
              default: 'transparent',
              selector: '.counter-increment, .counter-decrement'
            },
            {
              id: 'button-border-width',
              name: 'Button Border Width',
              property: 'border-width',
              type: 'number',
              units: ['px'],
              default: 0,
              selector: '.counter-increment, .counter-decrement'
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
    category: 'Decorative',
    content: {
      tagName: 'img',
      attributes: {
        class: 'icon-element',
        src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4=',
        alt: 'Icon'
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
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4='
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
      if (selectImageTrait && selectImageTrait.getValue()) {
        const src = selectImageTrait.getValue();
        if (typeof src === 'string' && src.startsWith('data:image')) {
          img.src = src;
          console.log('Image updated with data URL:', src);
        } else {
          console.error('Invalid image source:', src);
        }
      }
    }
    if (model && model.getEl()) {
      updateImage(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change:selectImage', () => {
      console.log('Trait selectImage changed:', model.changed);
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
    category: 'Form',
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
            id: 'password-input',
            placeholder: 'Enter password'
          }
        },
        {
          tagName: 'button',
          attributes: {
            type: 'button',
            class: 'password-toggle'
          },
          components: [
            {
              tagName: 'img',
              attributes: {
                class: 'password-toggle-icon',
                src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA5Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA5Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
              }
            }
          ]
        },
        {
          tagName: 'a',
          attributes: {
            class: 'password-footer-link',
            href: '#'
          },
          content: 'Forget Password?'
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.9983 10V14M10.2659 11L13.73 13M13.7297 11L10.2656 13" stroke="white" stroke-linecap="round"/>
<path d="M6.73265 10V14M5.00023 11L8.46433 13M8.4641 11L5 13" stroke="white" stroke-linecap="round"/>
<path d="M17.2679 10V14M15.5354 11L18.9995 13M18.9993 11L15.5352 13" stroke="white" stroke-linecap="round"/>
<path d="M22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C21.4816 5.82475 21.7706 6.69989 21.8985 8" stroke="white" stroke-linecap="round"/>
</svg>`,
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
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMTBDMTIuNSAxMS4zODA3IDExLjM4MDcgMTIuNSA9Ljk5OTk4IDEyLjVDOC42MTkzMSAxMi41IDcuNSAxMS4zODA3IDcuNSAxMEM3LjUgOC42MTkyNSA4LjYxOTMxIDcuNSA9Ljk5OTk4IDcuNUMxMS4zODA3IDcuNSAxMi41IDguNjE5MjUgMTIuNSAxMFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTAuMDAyNiA0LjE2NjYzQzYuMjcxMjUgNC4xNjY2MyAzLjExMjY4IDYuNjE5MDMgMi4wNTA3OCA5Ljk5OTk2QzMuMTEyNjYgMTMuMzgwOSA2LjI3MTI1IDE1LjgzMzMgMTAuMDAyNiAxNS44MzMzQzEzLjczNCAxNS44MzMzIDE2Ljg5MjUgMTMuMzgwOSAxNy45NTQ1IDkuOTk5OTZDMTYuODkyNSA2LjYxOTA1IDEzLjczNCA0LjE2NjYzIDEwLjAwMjYgNC4xNjY2M1oiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4='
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
          const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
          inputEl.placeholder = placeholder;
          inputEl.required = required;
          console.log('Input updated: placeholder=', placeholder, 'required=', required);
        } else {
          console.error('Input element (.password-input) not found');
        }

        // Update toggle button
        const toggleEl = container.querySelector('.password-toggle');
        if (toggleEl) {
          const showToggle = model.get('showToggle') !== undefined ? model.get('showToggle') : (traits.find(t => t.getName() === 'showToggle')?.getValue() || true);
          console.log('showToggle value from model:', showToggle);
          console.log('showToggle value from traits:', traits.find(t => t.getName() === 'showToggle')?.getValue());
          
          toggleEl.style.display = showToggle ? 'inline-block' : 'none';
          console.log('Toggle display set to:', toggleEl.style.display);

          const iconEl = toggleEl.querySelector('.password-toggle-icon');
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
            console.error('Icon element (.password-toggle-icon) or selectImage trait not found');
          }

          // Remove existing listeners to prevent duplicates
          if (toggleEl._clickHandler) {
            toggleEl.removeEventListener('click', toggleEl._clickHandler);
          }
          toggleEl._clickHandler = () => {
            if (inputEl.type === 'password') {
              inputEl.type = 'text';
              console.log('Password field set to text');
            } else {
              inputEl.type = 'password';
              console.log('Password field set to password');
            }
          };
          toggleEl.addEventListener('click', toggleEl._clickHandler);
        } else {
          console.error('Toggle element (.password-toggle) not found');
        }

        // Update footer link text
        const footerLinkEl = container.querySelector('.password-footer-link');
        if (footerLinkEl) {
          const footerText = traits.find(t => t.getName() === 'footerText')?.getValue() || 'Forget Password ?';
          footerLinkEl.textContent = footerText;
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

    if (model && model.getEl()) {
      console.log('Initializing password field');
      updatePasswordField(model);
    } else {
      console.error('Model or element not available');
    }

    model.on('change', () => {
      console.log('Model changed:', model.changed);
      console.log('Current showToggle value:', model.get('showToggle'));
      updatePasswordField(model);
    });
    model.on('change:style', () => {
      console.log('Style changed');
      updatePasswordField(model);
    });
    model.on('load', () => {
      console.log('Model loaded');
      updatePasswordField(model);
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

  {
    id: 'email',
    type: 'email',
    label: 'Email Input',
    category: 'Form',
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
    //     script: `
    //   function updateEmailField(model) {
    //   console.log('updateEmailField called:', model.changed);
    //   if (!model || !model.getEl()) {
    //     console.error('No model or wrapper element found');
    //     return;
    //   }

    //   const container = model.getEl();
    //   const traits = model.getTraits();

    //   try {
    //     // Update input field
    //     const inputEl = container.querySelector('.email-input');
    //     if (inputEl) {
    //       const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter email';
    //       const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
    //       inputEl.placeholder = placeholder;
    //       inputEl.required = required;
    //       console.log('Input updated: placeholder=', placeholder, 'required=', required);
    //     } else {
    //       console.error('Input element (.email-input) not found');
    //     }

    //     // Update toggle button
    //     const toggleEl = container.querySelector('.email-toggle');
    //     if (toggleEl) {
    //       // Try getting showIcon directly from model
    //       const showIcon = model.get('showIcon') !== undefined ? model.get('showIcon') : (traits.find(t => t.getName() === 'showIcon')?.getValue() || false);
    //       console.log('showIcon value from model:', showIcon);
    //       console.log('showIcon value from traits:', traits.find(t => t.getName() === 'showIcon')?.getValue());

    //       // Apply display style
    //       toggleEl.style.display = showIcon ? 'inline-block' : 'none';
    //       console.log('Toggle display set to:', toggleEl.style.display);

    //       const iconEl = toggleEl.querySelector('.email-toggle-icon');
    //       const selectImageTrait = traits.find(t => t.getName() === 'selectImage');
    //       if (iconEl && selectImageTrait && selectImageTrait.getValue()) {
    //         const src = selectImageTrait.getValue();
    //         if (typeof src === 'string' && src.startsWith('data:image')) {
    //           iconEl.src = src;
    //           console.log('Icon updated with data URL:', src);
    //         } else {
    //           console.error('Invalid image source:', src);
    //         }
    //       } else {
    //         console.error('Icon element (.email-toggle-icon) or selectImage trait not found');
    //       }
    //     } else {
    //       console.error('Toggle element (.email-toggle) not found');
    //     }

    //     // Update styles from model
    //     const styles = model.getStyle() || {};
    //     const defaultStyles = {
    //       'border-color': 'transparent',
    //       'background-color': '#FFFFFF1A',
    //       'border-width': '0px',
    //       'font-size': '16px',
    //       'color': '#FFFFFF'
    //     };
    //     Object.entries(defaultStyles).forEach(([prop, fallback]) => {
    //       const value = styles[prop] || fallback;
    //       inputEl.style.setProperty(prop, value);
    //       // Set CSS variables for consistency
    //       if (prop === 'font-size') {
    //         inputEl.style.setProperty('--font-size', value);
    //       } else if (prop === 'color') {
    //         inputEl.style.setProperty('--color', value);
    //       }
    //       console.log('Style applied:' + \`\${prop}=\${value}\`);
    //     });
    //   } catch (e) {
    //     console.error('Error updating email field:', e);
    //   }
    // }

    // if (model && model.getEl()) {
    //   updateEmailField(model);
    // } else {
    //   console.error('Model or element not available');
    // }

    // model.on('change:placeholder change:required change:showIcon change:selectImage', () => {
    //   console.log('Model changed:', model.changed);
    //   console.log('Current showIcon value:', model.get('showIcon'));
    //   updateEmailField(model);
    // });
    // model.on('change:style', () => {
    //   console.log('Style changed, updating email field');
    //   updateEmailField(model);
    // });`,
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
            // {
            //   id: 'font-size',
            //   name: 'Font Size',
            //   property: 'font-size',
            //   type: 'number',
            //   default: 16,
            //   units: ['px']
            // },
            // {
            //   id: 'color',
            //   name: 'Color',
            //   property: 'color',
            //   type: 'color',
            //   default: '#FFFFFF'
            // }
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
    id: 'phone',
    type: 'phone',
    label: 'Telephone Input',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'phone-wrapper' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'tel',
            class: 'phone-input',
            id: 'phone-input',
            placeholder: 'Enter phone number'
          }
        },
        {
          tagName: 'button',
          attributes: {
            type: 'button',
            class: 'phone-toggle'
          },
          components: [
            {
              tagName: 'img',
              attributes: {
                class: 'phone-toggle-icon',
                src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMiAxNC45Njg4TDAgNC4zNzg3OFYxOEgyNFY0LjM3ODc4TDEyIDE0Ljk2ODhaTTEyLjAwMTIgMTEuNzc0NEwwIDEuMTc3MjJWMEgyNFYxLjE3NzIyTDEyLjAwMTIgMTEuNzc0NFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
              }
            }
          ]
        }
      ]
    },
    block: true,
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
      .phone-wrapper {
        display:flex;
        max-width: 300px;
        padding: 16px;
        border-radius: 4px;
        text-align: left;
      }
      .phone-input {
        width: 100%;
        padding: 8px;
        flex:1;
        font-size: 14px;
        border-radius: 4px;
        outline: none;
        transition: border-color 0.2s;
      }
      .phone-input:focus {
        border-color: #3182ce;
      }
    `,
    script: `
      function updatePhoneField(model) {
        console.log('updatePhoneField called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const traits = model.getTraits();
        try {
          const labelEl = wrapper.querySelector('.phone-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Phone';
            labelEl.textContent = label;
          }
          const inputEl = wrapper.querySelector('.phone-input');
          if (inputEl) {
            const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter phone number';
            const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
            inputEl.placeholder = placeholder;
            inputEl.required = required;
          }
        } catch (e) {
          console.error('Error updating phone field:', e);
        }
      }
      if (model && model.getEl()) {
        updatePhoneField(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updatePhoneField(model);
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
          content: 'Range'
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
          }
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
              content: '50%'
            }
          ]
        }
      ]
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
        id: 'value',
        name: 'value',
        label: 'Default value',
        type: 'number',
        changeProp: true,
        value: 50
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
    .range-wrapper {
      max-width: var(--max-width, 300px);
      width: var(--width, 100%);
      height: var(--height, auto);
      min-width: var(--min-width, 150px);
      min-height: var(--min-height, 50px);
      max-height: var(--max-height, none);
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: left;
      box-sizing: border-box;
      position: relative;
      --thumb-color: #3182ce;
    }
    .range-label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      color: #1a202c;
      margin-bottom: 8px;
    }
    .range-input {
      width: 100%;
      padding: 0;
      background: transparent;
      -webkit-appearance: none !important;
      -moz-appearance: none !important;
      appearance: none !important;
      outline: none;
    }
    .range-input::-webkit-slider-thumb {
      -webkit-appearance: none !important;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--thumb-color) !important;
      cursor: pointer;
      border: 2px solid #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      margin-top: -6px;
    }
    .range-input::-moz-range-thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--thumb-color) !important;
      cursor: pointer;
      border: 2px solid #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .range-input::-webkit-slider-runnable-track {
      height: 8px;
      background: #e2e8f0;
      border-radius: 4px;
    }
    .range-input::-moz-range-track {
      height: 8px;
      background: #e2e8f0;
      border-radius: 4px;
    }
    .range-progress {
      display: none;
      position: relative;
      height: 30px;
      background: #e2e8f0;
      border-radius: 4px;
      overflow: hidden;
    }
    .range-progress-bar {
      height: 100%;
      background: var(--thumb-color);
      transition: width 0.2s ease;
    }
    .range-progress-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      white-space: nowrap;
    }
    .range-wrapper.filled-text .range-progress {
      display: block;
    }
    .range-wrapper.filled-text .range-input {
      display: none;
    }
  `,
    script: `
    function updateRangeField(model) {
      console.log('updateRangeField called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        // Обновление label
        const labelEl = wrapper.querySelector('.range-label');
        if (labelEl) {
          const label = traits.find(t => t.getName() === 'text')?.getValue() || 'Range';
          labelEl.textContent = label;
        }
        // Обновление input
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
          // Принудительное восстановление стилей
          inputEl.style.width = '100%';
          inputEl.style.padding = '0';
          inputEl.style.background = 'transparent';
          inputEl.style.webkitAppearance = 'none';
          inputEl.style.mozAppearance = 'none';
          inputEl.style.appearance = 'none';
          // Обновление события input
          const updateEvent = new Event('input', { bubbles: true });
          inputEl.dispatchEvent(updateEvent);
        }
        // Обновление цвета
        const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
        wrapper.style.setProperty('--thumb-color', color);
        // Принудительное обновление стилей для прогресс-бара и ползунка
        const progressBar = wrapper.querySelector('.range-progress-bar');
        if (progressBar) {
          progressBar.style.background = color;
        }
        if (inputEl && model.get('type') === 'basic') {
          // Принудительное обновление стилей ползунка
          inputEl.style.display = 'none';
          setTimeout(() => {
            inputEl.style.display = 'block';
            inputEl.style.background = 'transparent';
            inputEl.style.webkitAppearance = 'none';
            inputEl.style.mozAppearance = 'none';
            inputEl.style.appearance = 'none';
            const updateEvent = new Event('input', { bubbles: true });
            inputEl.dispatchEvent(updateEvent);
          }, 0);
        }
        // Обновление типа верстки
        const type = traits.find(t => t.getName() === 'type')?.getValue() || 'basic';
        wrapper.classList.remove('filled-text');
        if (type === 'filled-text') {
          wrapper.classList.add('filled-text');
          const progressText = wrapper.querySelector('.range-progress-text');
          if (inputEl && progressBar && progressText) {
            const updateProgress = () => {
              const min = parseFloat(inputEl.min) || 0;
              const max = parseFloat(inputEl.max) || 100;
              const value = parseFloat(inputEl.value) || defaultValue;
              const percentage = ((value - min) / (max - min)) * 100;
              progressBar.style.width = \`\${percentage}%\`;
              progressBar.style.background = color;
              progressText.textContent = \`\${Math.round(percentage)}%\`;
            };
            updateProgress();
            inputEl.removeEventListener('input', updateProgress);
            inputEl.addEventListener('input', updateProgress);
          }
        } else {
          inputEl.style.display = 'block';
        }
        // Принудительное обновление DOM
        wrapper.style.display = 'none';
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
      console.log('Model changed:', model.changed);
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
              default: 100,
              units: ['px', '%', 'vw']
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
        }
      ]
    }
  },
  // Radio Component
  //   {
  //     id: 'single-radio',
  //     type: 'single-radio',
  //     label: 'Radio',
  //     category: 'Form',
  //     content: {
  //       tagName: 'div',
  //       attributes: { class: 'radio-wrapper label-position-right' },
  //       components: [
  //         {
  //           tagName: 'input',
  //           attributes: {
  //             type: 'radio',
  //             class: 'radio-input',
  //             id: 'radio-input'
  //           }
  //         },
  //         {
  //           tagName: 'label',
  //           attributes: { class: 'radio-label' },
  //           content: 'Radio'
  //         }
  //       ]
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M12 22.5C6.21 22.5 1.5 17.79 1.5 12C1.5 6.21 6.21 1.5 12 1.5C17.79 1.5 22.5 6.21 22.5 12C22.5 17.79 17.79 22.5 12 22.5ZM12 3C7.035 3 3 7.035 3 12C3 16.965 7.035 21 12 21C16.965 21 21 16.965 21 12C21 7.035 16.965 3 12 3Z" fill="white"/>
  // <path d="M12 18C15.3137 18 18 15.2727 18 12C18 8.72727 15.3137 6 12 6C8.68629 6 6 8.72727 6 12C6 15.2727 8.68629 18 12 18Z" fill="white"/>
  // </svg>`,
  //     traits: [
  //       {
  //         id: 'label',
  //         name: 'label',
  //         label: 'Label',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'Radio'
  //       },
  //       {
  //         id: 'checked',
  //         name: 'checked',
  //         label: 'Checked',
  //         type: 'checkbox',
  //         changeProp: true,
  //         value: false
  //       },
  //       {
  //         id: 'color',
  //         name: 'color',
  //         label: 'Color',
  //         type: 'color',
  //         changeProp: true,
  //         value: '#3182ce'
  //       },
  //       {
  //         id: 'label-position',
  //         name: 'label-position',
  //         label: 'Label Position',
  //         type: 'select',
  //         changeProp: true,
  //         value: 'right',
  //         options: [
  //           { id: 'left', name: 'Left', value: 'left' },
  //           { id: 'right', name: 'Right', value: 'right' },
  //           { id: 'top', name: 'Top', value: 'top' },
  //           { id: 'bottom', name: 'Bottom', value: 'bottom' }
  //         ]
  //       }
  //     ],
  //     styles: `
  //     .radio-wrapper {
  //       max-width: var(--max-width, 300px);
  //       width: var(--width, auto);
  //       height: var(--height, auto);
  //       min-width: var(--min-width, 150px);
  //       min-height: var(--min-height, 50px);
  //       max-height: var(--max-height, none);
  //       border-radius: 4px;
  //       text-align: left;
  //       box-sizing: border-box;
  //       display: flex;
  //       align-items: center;
  //       gap: 8px;
  //       --label-color: #FFFFFF;
  //       --radio-color: #4170FF;
  //       --radio-width: 20px;
  //       --radio-height: 20px;
  //     }
  //     .radio-label {
  //       font-size: var(--font-size, 14px);
  //       font-weight: bold;
  //       color: var(--label-color);
  //       cursor: default;
  //     }
  //     .radio-input {
  //       margin: 0;
  //       cursor: pointer;
  //       transition: all 0.2s;
  //       width: var(--radio-width, 20px);
  //       height: var(--radio-height, 20px);
  //       accent-color: var(--radio-color);
  //       z-index: 1;
  //     }
  //     .radio-input:focus {
  //       outline: 2px solid var(--radio-color);
  //     }
  //     .radio-wrapper.label-position-left {
  //       flex-direction: row-reverse;
  //     }
  //     .radio-wrapper.label-position-top {
  //       flex-direction: column;
  //       align-items: flex-start;
  //     }
  //     .radio-wrapper.label-position-bottom {
  //       flex-direction: column-reverse;
  //       align-items: flex-start;
  //     }
  //   `,
  //     script: `
  //     function updateRadioField(model) {
  //       console.log('updateRadioField called:', model.changed);
  //       if (!model || !model.getEl()) {
  //         console.error('No model or wrapper element');
  //         return;
  //       }
  //       const wrapper = model.getEl();
  //       const traits = model.getTraits();
  //       try {
  //         // Обновление label
  //         const labelEl = wrapper.querySelector('.radio-label');
  //         if (labelEl) {
  //           const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Radio';
  //           labelEl.textContent = label;
  //           console.log('Label updated:', label);
  //         }
  //         // Обновление input
  //         const inputEl = wrapper.querySelector('.radio-input');
  //         if (inputEl) {
  //           const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
  //           const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
  //           const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
  //           inputEl.checked = checked;
  //           inputEl.style.accentColor = color;
  //           wrapper.style.setProperty('--radio-color', color);
  //           // Обновление позиции label
  //           wrapper.classList.remove('label-position-left', 'label-position-right', 'label-position-top', 'label-position-bottom');
  //           wrapper.classList.add(\`label-position-\${labelPosition}\`);
  //           // Обновление стилей из styleConfig
  //           const styles = model.getStyle() || {};
  //           console.log('Styles from model:', styles);
  //           // Инициализация дефолтных стилей
  //           const defaultStyles = {
  //             'font-size': '14px',
  //             'text-color': '#1a202c',
  //             'radio-width': '20px',
  //             'radio-height': '20px'
  //           };
  //           if (styles['font-size'] || defaultStyles['font-size']) {
  //             wrapper.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
  //           }
  //           if (styles['text-color'] || defaultStyles['text-color']) {
  //             const textColor = styles['text-color'] || defaultStyles['text-color'];
  //             wrapper.style.setProperty('--label-color', textColor);
  //             console.log('Label color updated:', textColor);
  //           }
  //           if (styles['radio-width'] || defaultStyles['radio-width']) {
  //             wrapper.style.setProperty('--radio-width', styles['radio-width'] || defaultStyles['radio-width']);
  //           }
  //           if (styles['radio-height'] || defaultStyles['radio-height']) {
  //             wrapper.style.setProperty('--radio-height', styles['radio-height'] || defaultStyles['radio-height']);
  //           }
  //           console.log('Radio updated:', { checked, color, labelPosition });
  //         } else {
  //           console.error('No .radio-input element found');
  //         }
  //       } catch (e) {
  //         console.error('Error updating radio field:', e);
  //       }
  //     }
  //     if (model && model.getEl()) {
  //       console.log('Initializing radio field');
  //       updateRadioField(model);
  //     } else {
  //       console.error('Model or element not available');
  //     }
  //     model.on('change', () => {
  //       console.log('Model changed:', model.changed);
  //       updateRadioField(model);
  //     });
  //     model.on('change:style', () => {
  //       console.log('Style changed');
  //       updateRadioField(model);
  //     });
  //     model.on('load', () => {
  //       console.log('Model loaded');
  //       updateRadioField(model);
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
  //               default: 100,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               default: '34px',
  //               units: ['px', '%', 'vh']
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min-Width',
  //               property: 'min-width',
  //               type: 'number',
  //               default: 150,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min-Height',
  //               property: 'min-height',
  //               type: 'number',
  //               default: 50,
  //               units: ['px', '%', 'vh']
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: 'max-width',
  //               type: 'number',
  //               default: 300,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: 'max-height',
  //               type: 'number',
  //               default: 0,
  //               units: ['px', '%', 'vh']
  //             }
  //           ]
  //         },
  //         {
  //           id: 'radio-text',
  //           name: 'Radio Text',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'font-size',
  //               name: 'Font Size',
  //               property: 'font-size',
  //               type: 'number',
  //               default: 14,
  //               units: ['px']
  //             },
  //             {
  //               id: 'text-color',
  //               name: 'Text Color',
  //               property: 'text-color',
  //               type: 'color',
  //               default: '#FFFFFF'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'radio-dimension',
  //           name: 'Radio Dimension',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'radio-width',
  //               name: 'Radio Width',
  //               property: 'radio-width',
  //               type: 'number',
  //               default: 20,
  //               units: ['px']
  //             },
  //             {
  //               id: 'radio-height',
  //               name: 'Radio Height',
  //               property: 'radio-height',
  //               type: 'number',
  //               default: 20,
  //               units: ['px']
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
  {
    id: 'single-radio',
    type: 'single-radio',
    label: 'Radio',
    category: 'Form',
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
          }
        },
        {
          tagName: 'label',
          attributes: { class: 'radio-label' }, // Удален атрибут for
          content: 'Radio'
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
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Radio'
      },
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
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#3182ce'
      },
      {
        id: 'label-position',
        name: 'label-position',
        label: 'Label Position',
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
      gap: 8px;
      --label-color: #FFFFFF;
      --radio-color: #3182ce;
      --radio-width: 20px;
      --radio-height: 20px;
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
      accent-color: var(--radio-color);
      z-index: 1; /* Гарантирует кликабельность */
    }
    .radio-input:focus {
      outline: 2px solid var(--radio-color);
    }
    .radio-wrapper.label-position-left {
      flex-direction: row-reverse;
    }
    .radio-wrapper.label-position-top {
      flex-direction: column;
      align-items: flex-start;
    }
    .radio-wrapper.label-position-bottom {
      flex-direction: column-reverse;
      align-items: flex-start;
    }
  `,
    script: `
function updateRadioField(model) {
  console.log('updateRadioField called:', model.changed);
  if (!model || !model.getEl()) {
    console.error('No model or wrapper element');
    return;
  }
  const wrapper = model.getEl();
  const traits = model.getTraits();
  try {
    // Обновление label
    const labelEl = wrapper.querySelector('.radio-label');
    if (labelEl) {
      const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Radio';
      labelEl.textContent = label;
      console.log('Label updated:', label);
    }
    // Обновление input
    const inputEl = wrapper.querySelector('.radio-input');
    if (inputEl) {
      const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
      const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
      const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
      inputEl.checked = checked;
      inputEl.style.accentColor = color;
      wrapper.style.setProperty('--radio-color', color);
      // Обновление позиции label
      wrapper.classList.remove('label-position-left', 'label-position-right', 'label-position-top', 'label-position-bottom');
      wrapper.classList.add(\`label-position-\${labelPosition}\`);
      // Обновление стилей из styleConfig
      const styles = model.getStyle() || {};
      console.log('Styles from model:', styles);
      // Инициализация дефолтных стилей
      const defaultStyles = {
        'font-size': '14px',
        'text-color': '#FFFFFF',
        'radio-width': '20px',
        'radio-height': '20px'
      };
      if (styles['font-size'] || defaultStyles['font-size']) {
        wrapper.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
      }
      if (styles['text-color'] || defaultStyles['text-color']) {
        const textColor = styles['text-color'] || defaultStyles['text-color'];
        wrapper.style.setProperty('--label-color', textColor);
        console.log('Label color updated:', textColor);
      }
      if (styles['radio-width'] || defaultStyles['radio-width']) {
        wrapper.style.setProperty('--radio-width', styles['radio-width'] || defaultStyles['radio-width']);
      }
      if (styles['radio-height'] || defaultStyles['radio-height']) {
        wrapper.style.setProperty('--radio-height', styles['radio-height'] || defaultStyles['radio-height']);
      }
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
      console.log('Radio updated:', { checked, color, labelPosition });
    } else {
      console.error('No .radio-input element found');
    }
  } catch (e) {
    console.error('Error updating radio field:', e);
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
model.on('change:style', () => {
  console.log('Style changed');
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
        },
        {
          id: 'radio-dimension',
          name: 'Radio Dimension',
          open: true,
          properties: [
            {
              id: 'radio-width',
              name: 'Radio Width',
              property: 'radio-width',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'radio-height',
              name: 'Radio Height',
              property: 'radio-height',
              type: 'number',
              default: 20,
              units: ['px']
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
    category: 'Form',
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
          attributes: { class: 'checkbox-label' }, // Удален атрибут for
          content: 'Check-box'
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
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Check-box'
      },
      {
        id: 'checked',
        name: 'checked',
        label: 'Checked',
        type: 'checkbox',
        changeProp: true,
        value: false // Установлено false для тестирования
      },
      {
        id: 'color',
        name: 'color',
        label: 'Checkbox Color',
        type: 'color',
        changeProp: true,
        value: '#4170FF'
      },
      {
        id: 'label-position',
        name: 'label-position',
        label: 'Label Position',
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
      align-items: center;
      gap: 8px;
      --label-color: #FFFFFF;
      --checkbox-color: #4170FF;
      --checkbox-width: 20px;
      --checkbox-height: 20px;
    }
    .checkbox-label {
      font-size: var(--font-size, 14px);
      font-weight: bold;
      color: var(--label-color, #FFFFFF);
      cursor: default; /* Изменено с pointer на default, чтобы метка не выглядела кликабельной */
    }
    .checkbox-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
      width: var(--checkbox-width, 20px);
      height: var(--checkbox-height, 20px);
      accent-color: var(--checkbox-color);
      z-index: 1; /* Добавлено для гарантии кликабельности */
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
      const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Check-box';
      labelEl.textContent = label;
      console.log('Label updated:', label);
    }
    // Обновление input
    const inputEl = wrapper.querySelector('.checkbox-input');
    if (inputEl) {
      const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
      const checkboxColor = traits.find(t => t.getName() === 'color')?.getValue() || '#4170FF';
      const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
      inputEl.checked = checked;
      inputEl.style.accentColor = checkboxColor;
      wrapper.style.setProperty('--checkbox-color', checkboxColor);
      // Обновление позиции label
      wrapper.classList.remove('label-position-left', 'label-position-right', 'label-position-top', 'label-position-bottom');
      wrapper.classList.add(\`label-position-\${labelPosition}\`);
      // Обновление стилей из styleConfig
      const styles = model.getStyle() || {};
      console.log('Styles from model:', styles);
      // Инициализация дефолтных стилей
      const defaultStyles = {
        'font-size': '14px',
        'text-color': '#FFFFFF',
        'checkbox-width': '20px',
        'checkbox-height': '20px'
      };
      if (styles['font-size'] || defaultStyles['font-size']) {
        wrapper.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
      }
      if (styles['text-color'] || defaultStyles['text-color']) {
        const textColor = styles['text-color'] || defaultStyles['text-color'];
        wrapper.style.setProperty('--label-color', textColor);
        console.log('Label color updated:', textColor);
      }
      if (styles['checkbox-width'] || defaultStyles['checkbox-width']) {
        wrapper.style.setProperty('--checkbox-width', styles['checkbox-width'] || defaultStyles['checkbox-width']);
      }
      if (styles['checkbox-height'] || defaultStyles['checkbox-height']) {
        wrapper.style.setProperty('--checkbox-height', styles['checkbox-height'] || defaultStyles['checkbox-height']);
      }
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
        // Состояние inputEl.checked обновится после клика, поэтому диспатчим change
        inputEl.dispatchEvent(new Event('change'));
      };
      inputEl.addEventListener('click', inputEl._clickHandler);
      console.log('Checkbox updated:', { checked, checkboxColor, labelPosition });
    } else {
      console.error('No .checkbox-input element found');
    }
  } catch (e) {
    console.error('Error updating checkbox field:', e);
  }
}
if (model && model.getEl()) {
  console.log('Initializing checkbox field');
  updateCheckboxField(model);
} else {
  console.error('Model or element not available');
}
model.on('change', () => {
  console.log('Model changed:', model.changed);
  updateCheckboxField(model);
});
model.on('change:style', () => {
  console.log('Style changed');
  updateCheckboxField(model);
});
model.on('load', () => {
  console.log('Model loaded');
  updateCheckboxField(model);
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
              name: 'Max directrice',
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
        },
        {
          id: 'checkbox-dimension',
          name: 'Check-box Dimension',
          open: true,
          properties: [
            {
              id: 'checkbox-width',
              name: 'Checkbox Width',
              property: 'checkbox-width',
              type: 'number',
              default: 20,
              units: ['px']
            },
            {
              id: 'checkbox-height',
              name: 'Checkbox Height',
              property: 'checkbox-height',
              type: 'number',
              default: 20,
              units: ['px']
            }
          ]
        }
      ]
    }
  },
  //   {
  //     id: 'switch',
  //     type: 'switch',
  //     label: 'Switch',
  //     category: 'Form',
  //     content: {
  //       tagName: 'div',
  //       attributes: { class: 'switch-wrapper' },
  //       components: [
  //         {
  //           tagName: 'label',
  //           attributes: { class: 'switch' },
  //           components: [
  //             {
  //               tagName: 'input',
  //               attributes: {
  //                 type: 'checkbox',
  //                 class: 'switch-input',
  //                 id: 'switch-input'
  //               }
  //             },
  //             {
  //               tagName: 'span',
  //               attributes: { class: 'slider' }
  //             }
  //           ]
  //         }
  //       ]
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M17.25 18C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6C13.9363 6 11.25 8.68629 11.25 12C11.25 15.3137 13.9363 18 17.25 18Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
  // <path d="M17.25 6H6.75C3.43629 6 0.75 8.68629 0.75 12C0.75 15.3137 3.43629 18 6.75 18H17.25C20.5637 18 23.25 15.3137 23.25 12C23.25 8.68629 20.5637 6 17.25 6Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
  // </svg>
  // `,
  //     traits: [
  //       {
  //         id: 'color',
  //         name: 'color',
  //         label: 'Active Color',
  //         type: 'color',
  //         changeProp: true,
  //         value: '#3182ce'
  //       },
  //       {
  //         id: 'speed-switching',
  //         name: 'speed-switching',
  //         label: 'Speed Switching (s)',
  //         type: 'number',
  //         changeProp: true,
  //         value: 0.4,
  //         min: 0.1,
  //         max: 2
  //       }
  //     ],
  //     styles: `
  //    .switch-wrapper {
  //   max-width: var(--max-width, fit-content);
  //   width: var(--width, auto);
  //   height: var(--height, auto);
  //   min-width: var(--min-width, 90px);
  //   min-height: var(--min-height, 34px);
  //   max-height: var(--max-height, none);
  //   border-radius: 4px;
  //   text-align: left;
  //   box-sizing: border-box;
  //   display: flex;
  //   align-items: center;
  //   gap: 8px;
  //   --label-color: #FFFFFF;
  //   --switch-color: #3182ce;
  //   --switch-width: 50px;
  //   --switch-height: 30px;
  // }
  // .switch-label {
  //   font-size: var(--font-size, 14px);
  //   font-weight: bold;
  //   color: var(--label-color, #FFFFFF);
  // }
  // .switch {
  //   position: relative;
  //   display: inline-block;
  //   width: var(--switch-width, 50px);
  //   height: var(--switch-height, 30px);
  // }
  // .switch-input {
  //   opacity: 0;
  //   width: 0;
  //   height: 0;
  // }
  // .slider {
  //   position: absolute;
  //   cursor: pointer;
  //   top: 0;
  //   left: 0;
  //   right: 0;
  //   bottom: 0;
  //   background-color: #ccc;
  //   transition: all 1s;
  //   border-radius: 50px;
  //   transition: background-color var(--transition-duration, 0.4s);
  //   pointer-events: none; /* Ensure clicks pass through to the input */
  // }
  // .slider:before {
  //   position: absolute;
  //   content: "";
  //   height: calc(var(--switch-height, 30px) - 4px);
  //   width: calc(var(--switch-height, 30px) - 4px);
  //   left: 2px;
  //   bottom: 2px;
  //   background-color: white;
  //   transition: all 0.4s;
  //   border-radius: 50%;
  //   transition: transform var(--transition-duration, 0.4s);
  //   pointer-events: none; /* Ensure clicks pass through */
  // }
  // .switch-input:checked + .slider {
  //   background-color: var(--switch-color, #3182ce);
  // }
  // .switch-input:checked + .slider:before {
  //   transform: translateX(calc(var(--switch-width, 50px) - var(--switch-height, 30px)));
  // }
  // .switch-input:focus + .slider {
  //   outline: 2px solid #3182ce;
  //   outline-offset: 2px;
  // }
  // .switch-wrapper.label-position-left {
  //   flex-direction: row-reverse;
  // }
  // .switch-wrapper.label-position-top {
  //   flex-direction: column;
  //   align-items: flex-start;
  // }
  // .switch-wrapper.label-position-bottom {
  //   flex-direction: column-reverse;
  //   align-items: flex-start;
  // }
  //   `,
  //     script: `
  // function updateSwitchField(model) {
  //   console.log('updateSwitchField called:', model.changed);
  //   if (!model || !model.getEl()) {
  //     console.error('No model or wrapper element');
  //     return;
  //   }
  //   const wrapper = model.getEl();
  //   const traits = model.getTraits();
  //   try {
  //     const inputEl = wrapper.querySelector('.switch-input');
  //     const switchEl = wrapper.querySelector('.switch');
  //     if (inputEl && switchEl) {
  //       const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
  //       const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
  //       const speed = traits.find(t => t.getName() === 'speed-switching')?.getValue() || 0.4;
  //       inputEl.checked = checked;
  //       switchEl.style.setProperty('--switch-color', color);
  //       switchEl.style.setProperty('--transition-duration', \`\${speed}s\`);
  //       // Remove existing listeners to prevent duplicates
  //       if (inputEl._changeHandler) {
  //         inputEl.removeEventListener('change', inputEl._changeHandler);
  //       }
  //       if (switchEl._clickHandler) {
  //         switchEl.removeEventListener('click', switchEl._clickHandler);
  //       }
  //       // Add change handler for input
  //       inputEl._changeHandler = () => {
  //         console.log('Input change event, new state:', inputEl.checked);
  //         const checkedTrait = traits.find(t => t.getName() === 'checked');
  //         if (checkedTrait) {
  //           checkedTrait.setValue(inputEl.checked);
  //         } else {
  //           console.error('Checked trait not found');
  //         }
  //       };
  //       inputEl.addEventListener('change', inputEl._changeHandler);
  //       // Add click handler for switch label
  //       switchEl._clickHandler = () => {
  //         console.log('Switch label clicked, toggling input');
  //         inputEl.checked = !inputEl.checked;
  //         inputEl.dispatchEvent(new Event('change'));
  //       };
  //       switchEl.addEventListener('click', switchEl._clickHandler);
  //       console.log('Switch updated:', { checked, color, speed });
  //     } else {
  //       console.error('No .switch-input or .switch element found');
  //     }
  //   } catch (e) {
  //     console.error('Error updating switch field:', e);
  //   }
  // }
  // if (model && model.getEl()) {
  //   updateSwitchField(model);
  // }
  // model.on('change', () => {
  //   console.log('Model changed:', model.changed);
  //   updateSwitchField(model);
  // });
  // model.on('change:style', () => {
  //   console.log('Style changed');
  //   updateSwitchField(model);
  // });
  // `,
  //     //     script: `
  //     // function updateSwitchField(model) {
  //     //   console.log('updateSwitchField called:', model.changed);
  //     //   if (!model || !model.getEl()) {
  //     //     console.error('No model or wrapper element');
  //     //     return;
  //     //   }
  //     //   const wrapper = model.getEl();
  //     //   const traits = model.getTraits();
  //     //   try {
  //     //     const labelEl = wrapper.querySelector('.switch-label');
  //     //     if (labelEl) {
  //     //       const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Switch';
  //     //       labelEl.textContent = label;
  //     //       console.log('Label updated:', label);
  //     //     }
  //     //     const inputEl = wrapper.querySelector('.switch-input');
  //     //     const switchEl = wrapper.querySelector('.switch');
  //     //     if (inputEl && switchEl) {
  //     //       const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
  //     //       const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
  //     //       const size = traits.find(t => t.getName() === 'size')?.getValue() || 30;
  //     //       const labelPosition = traits.find(t => t.getName() === 'label-position')?.getValue() || 'right';
  //     //       inputEl.checked = checked;
  //     //       switchEl.style.setProperty('--switch-height', \`\${size}px\`);
  //     //       switchEl.style.setProperty('--switch-width', \`\${size * 1.7}px\`);
  //     //       switchEl.style.setProperty('--switch-color', color);
  //     //       wrapper.classList.remove('label-position-left', 'label-position-right', 'label-position-top', 'label-position-bottom');
  //     //       wrapper.classList.add(\`label-position-\${labelPosition}\`);
  //     //       const styles = model.getStyle() || {};
  //     //       const defaultStyles = {
  //     //         'font-size': '14px',
  //     //         'text-color': '#FFFFFF',
  //     //         'switch-width': \`\${size * 1.7}px\`,
  //     //         'switch-height': \`\${size}px\`
  //     //       };
  //     //       Object.entries(defaultStyles).forEach(([prop, fallback]) => {
  //     //         if (styles[prop] || fallback) {
  //     //           wrapper.style.setProperty(\`--\${prop}\`, styles[prop] || fallback);
  //     //         }
  //     //       });
  //     //       // Remove existing listeners to prevent duplicates
  //     //       if (inputEl._changeHandler) {
  //     //         inputEl.removeEventListener('change', inputEl._changeHandler);
  //     //       }
  //     //       if (switchEl._clickHandler) {
  //     //         switchEl.removeEventListener('click', switchEl._clickHandler);
  //     //       }
  //     //       // Add change handler for input
  //     //       inputEl._changeHandler = () => {
  //     //         console.log('Input change event, new state:', inputEl.checked);
  //     //         model.set('checked', inputEl.checked, { silent: false });
  //     //       };
  //     //       inputEl.addEventListener('change', inputEl._changeHandler);
  //     //       // Add click handler for switch label
  //     //       switchEl._clickHandler = () => {
  //     //         console.log('Switch label clicked, toggling input');
  //     //         inputEl.checked = !inputEl.checked;
  //     //         inputEl.dispatchEvent(new Event('change'));
  //     //       };
  //     //       switchEl.addEventListener('click', switchEl._clickHandler);
  //     //       console.log('Switch updated:', { checked, color, size, labelPosition });
  //     //     } else {
  //     //       console.error('No .switch-input or .switch element found');
  //     //     }
  //     //   } catch (e) {
  //     //     console.error('Error updating switch field:', e);
  //     //   }
  //     // }
  //     // if (model && model.getEl()) {
  //     //   updateSwitchField(model);
  //     // }
  //     // model.on('change', () => {
  //     //   console.log('Model changed:', model.changed);
  //     //   updateSwitchField(model);
  //     // });
  //     // model.on('change:style', () => {
  //     //   console.log('Style changed');
  //     //   updateSwitchField(model);
  //     // });
  //     // `,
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
  //               default: 'fit-content',
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               default: '34px',
  //               units: ['px', '%', 'vh']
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
  //               default: 34,
  //               units: ['px', '%', 'vh']
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: 'max-width',
  //               type: 'number',
  //               default: 300,
  //               units: ['px', '%', 'vw']
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: 'max-height',
  //               type: 'number',
  //               default: 0,
  //               units: ['px', '%', 'vh']
  //             }
  //           ]
  //         },
  //         {
  //           id: 'switch-text',
  //           name: 'Switch Text',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'font-size',
  //               name: 'Font Size',
  //               property: 'font-size',
  //               type: 'number',
  //               default: 14,
  //               units: ['px']
  //             },
  //             {
  //               id: 'text-color',
  //               name: 'Text Color',
  //               property: 'text-color',
  //               type: 'color',
  //               default: '#FFFFFF'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'switch-dimension',
  //           name: 'Switch Dimension',
  //           open: true,
  //           properties: [
  //             {
  //               id: 'switch-width',
  //               name: 'Switch Width',
  //               property: 'switch-width',
  //               type: 'number',
  //               default: 50,
  //               units: ['px']
  //             },
  //             {
  //               id: 'switch-height',
  //               name: 'Switch Height',
  //               property: 'switch-height',
  //               type: 'number',
  //               default: 30,
  //               units: ['px']
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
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
        label: 'Speed Switching (s)',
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
        },
        {
          id: 'switch-text',
          name: 'Switch Text',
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
        },
        {
          id: 'switch-dimension',
          name: 'Switch Dimension',
          open: true,
          properties: [
            {
              id: 'switch-width',
              name: 'Switch Width',
              property: 'switch-width',
              type: 'number',
              default: 50,
              units: ['px']
            },
            {
              id: 'switch-height',
              name: 'Switch Height',
              property: 'switch-height',
              type: 'number',
              default: 30,
              units: ['px']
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
          }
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
  //   {
  //     id: 'circle-image',
  //     type: 'circle-image',
  //     label: 'Circle Image',
  //     category: 'Media',
  //     content: {
  //       tagName: 'img',
  //       attributes: {
  //         class: 'circle-image',
  //         src: '/images/CircleAltImage.svg',
  //         alt: 'Circle Image'
  //       }
  //     },
  //     block: true,
  //     icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M12 13.5C14.0711 13.5 15.75 11.8211 15.75 9.75C15.75 7.67894 14.0711 6 12 6C9.92894 6 8.25 7.67894 8.25 9.75C8.25 11.8211 9.92894 13.5 12 13.5Z" fill="white"/>
  // <path fill-rule="evenodd" clip-rule="evenodd" d="M12 24C18.6275 24 24 18.6275 24 12C24 5.37258 18.6275 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6275 5.37258 24 12 24ZM9 15C7.20436 15 5.65436 16.0518 4.9324 17.5728C3.72227 16.0401 3 14.1044 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 14.1044 20.2778 16.0401 19.0676 17.5728C18.3456 16.0518 16.7957 15 15 15H9Z" fill="white"/>
  // </svg>
  // `,
  //     traits: [
  //       {
  //         id: 'selectImage',
  //         name: 'selectImage',
  //         label: 'Select Image',
  //         type: 'file',
  //         changeProp: true,
  //         accept: 'image/*'
  //       },
  //       {
  //         id: 'alt',
  //         name: 'alt',
  //         label: 'Alt Text',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'Circle Image'
  //       }
  //     ],
  //     styles: `
  //     .circle-image {
  //       width: 150px;
  //       height: 150px;
  //       object-fit: cover;
  //       border-radius: 50%;
  //       border: 2px solid #e2e8f0;
  //       box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  //       display: block;
  //       max-width: 200px;
  //       margin: 16px auto;
  //     }
  //   `,
  //     script: `
  //     function updateImage(model) {
  //       console.log('updateImage called:', model.changed);
  //       if (!model || !model.getEl()) {
  //         console.error('No model or image element');
  //         return;
  //       }
  //       const img = model.getEl();
  //       if (!img || !img.classList.contains('circle-image')) {
  //         console.error('Image element not found or incorrect');
  //         return;
  //       }
  //       const selectImageTrait = model.getTrait('selectImage');
  //       const altTrait = model.getTrait('alt');

  //       // Отладка значения трейта
  //       const fileValue = selectImageTrait ? selectImageTrait.getValue() : null;
  //       console.log('selectImage value:', fileValue, 'type:', typeof fileValue);

  //        if (selectImageTrait && selectImageTrait.getValue()) {
  //           const file = selectImageTrait.getValue();
  //           if (file instanceof File) {
  //             const reader = new FileReader();
  //             reader.onload = (e) => {
  //               img.src = e.target.result;
  //               console.log('Image updated with new file:', e.target.result);
  //             };
  //             reader.onerror = (e) => {
  //               console.error('Error reading file:', e);
  //             };
  //             reader.readAsDataURL(file);
  //           } else if (typeof file === 'string' && file.startsWith('data:image')) {
  //             img.src = file;
  //             console.log('Image updated with data URL:', file);
  //           }
  //         }
  //         if (altTrait) {
  //           img.alt = altTrait.getValue() || 'Circle Image';
  //           console.log('Alt text updated:', img.alt);
  //         }

  //       // if (selectImageTrait && fileValue) {
  //       //   if (fileValue instanceof File) {
  //       //     console.log('Processing File object:', fileValue.name);
  //       //     const reader = new FileReader();
  //       //     reader.onload = (e) => {
  //       //       img.src = e.target.result;
  //       //       console.log('Image updated with new file:', e.target.result);
  //       //     };
  //       //     reader.onerror = (e) => {
  //       //       console.error('Error reading file:', e);
  //       //       img.src = '/images/CircleAltImage.svg'; // Возврат к дефолтному изображению
  //       //     };
  //       //     reader.readAsDataURL(fileValue);
  //       //   } else if (typeof fileValue === 'string') {
  //       //     if (fileValue.startsWith('data:image') || fileValue.match(/\.(jpeg|jpg|png|gif|svg)$/i)) {
  //       //       img.src = fileValue;
  //       //       console.log('Image updated with URL:', fileValue);
  //       //     } else {
  //       //       console.warn('Invalid image URL:', fileValue);
  //       //       img.src = '/images/CircleAltImage.svg'; // Возврат к дефолтному изображению
  //       //     }
  //       //   } else {
  //       //     console.warn('Unsupported file value:', fileValue);
  //       //     img.src = '/images/CircleAltImage.svg'; // Возврат к дефолтному изображению
  //       //   }
  //       // } else {
  //       //   console.log('No file selected, using default image');
  //       //   img.src = '/images/CircleAltImage.svg'; // Возврат к дефолтному изображению
  //       // }

  //       if (altTrait) {
  //         img.alt = altTrait.getValue() || 'Circle Image';
  //         console.log('Alt text updated:', img.alt);
  //       }
  //     }
  //     if (model && model.getEl()) {
  //       updateImage(model);
  //     } else {
  //       console.error('Model or element not available');
  //     }
  //     model.on('change:selectImage change:alt', () => {
  //       console.log('Model traits changed:', model.changed);
  //       updateImage(model);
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
  //               units: ['px', '%'],
  //               default: 150,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: 'height',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 150,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min-Width',
  //               property: 'min-width',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 100,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min-Height',
  //               property: 'min-height',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 100,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: 'max-width',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 200,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: 'max-height',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 200,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'border-radius',
  //               name: 'Radius',
  //               property: 'border-radius',
  //               type: 'number',
  //               units: ['%', 'px'],
  //               default: 50,
  //               selector: '.circle-image'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'border',
  //           name: 'Border',
  //           open: false,
  //           properties: [
  //             {
  //               id: 'border-width',
  //               name: 'Border Width',
  //               property: 'border-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 2,
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'border-color',
  //               name: 'Border Color',
  //               property: 'border-color',
  //               type: 'color',
  //               default: '#e2e8f0',
  //               selector: '.circle-image'
  //             },
  //             {
  //               id: 'border-style',
  //               name: 'Border Style',
  //               property: 'border-style',
  //               type: 'select',
  //               options: [
  //                 { id: 'solid', name: 'Solid', value: 'solid' },
  //                 { id: 'dashed', name: 'Dashed', value: 'dashed' },
  //                 { id: 'dotted', name: 'Dotted', value: 'dotted' }
  //               ],
  //               default: 'solid',
  //               selector: '.circle-image'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'shadow',
  //           name: 'Shadow',
  //           open: false,
  //           properties: [
  //             {
  //               id: 'box-shadow',
  //               name: 'Box Shadow',
  //               property: 'box-shadow',
  //               type: 'text',
  //               default: '0 2px 4px rgba(0, 0, 0, 0.1)',
  //               selector: '.circle-image'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
  {
    id: 'button-icon',
    type: 'button-icon',
    label: 'Button Icon',
    category: 'Basic',
    content: {
      tagName: 'button',
      attributes: { class: 'button-icon' },
      components: [
        {
          tagName: 'img',
          attributes: {
            class: 'icon-element',
            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4=',
            alt: 'Icon'
          }
        },
        {
          tagName: 'span',
          attributes: { class: 'label' },
          content: 'Button'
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
        label: 'File icon',
        type: 'select-icon',
        changeProp: true,
        value:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgc3Ryb2tlPSIjNDE3MEZGIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48L3N2Zz4='
      },
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Button'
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
        id: 'textColor',
        name: 'textColor',
        label: 'Text/Icon Color',
        type: 'color',
        changeProp: true,
        value: '#ffffff'
      }
    ],
    styles: `
    .button-icon {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: var(--bg-color, #3182ce);
      color: var(--text-color, #ffffff);
      border: none;
      border-radius: 6px;
      height: var(--button-height, 40px);
      padding: 0 16px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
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
      width: var(--image-width, 24px);
      height: var(--image-height, 24px);
      min-width: var(--image-min-width, 10px);
      min-height: var(--image-min-height, 10px);
      max-width: var(--image-max-width, 40px);
      max-height: var(--image-max-height, 40px);
      object-fit: contain;
    }
    .label {
      line-height: 1;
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
        const labelEl = buttonEl.querySelector('.label');
        const selectImageTrait = model.getTrait('selectImage');
        const labelTrait = model.getTrait('label');
        const bgColorTrait = model.getTrait('bgColor');
        const textColorTrait = model.getTrait('textColor');
        const sizeTrait = model.getTrait('size');
        if (imgEl && selectImageTrait && selectImageTrait.getValue()) {
          const src = selectImageTrait.getValue();
          if (typeof src === 'string' && src.startsWith('data:image')) {
            imgEl.src = src;
            console.log('Image updated with data URL:', src);
          } else {
            console.error('Invalid image source:', src);
          }
        }
        if (labelEl && labelTrait) {
          labelEl.textContent = labelTrait.getValue() || 'Button';
        }
        if (bgColorTrait) {
          buttonEl.style.setProperty('--bg-color', bgColorTrait.getValue() || '#3182ce');
        }
        if (textColorTrait) {
          buttonEl.style.setProperty('--text-color', textColorTrait.getValue() || '#ffffff');
        }
        if (sizeTrait) {
          buttonEl.style.setProperty('--button-height', \`\${sizeTrait.getValue() || 40}px\`);
        }
        console.log('Button Icon updated:', {
          src: selectImageTrait?.getValue(),
          label: labelTrait?.getValue(),
          bgColor: bgColorTrait?.getValue(),
          textColor: textColorTrait?.getValue(),
          size: sizeTrait?.getValue()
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
              property: '--image-width',
              type: 'number',
              units: ['px'],
              default: '24',
              selector: '.icon-element'
            },
            {
              id: 'height',
              name: 'Height',
              property: '--image-height',
              type: 'number',
              units: ['px'],
              default: '24',
              selector: '.icon-element'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: '--image-min-width',
              type: 'number',
              units: ['px'],
              default: '10',
              selector: '.icon-element'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: '--image-min-height',
              type: 'number',
              units: ['px'],
              default: '10',
              selector: '.icon-element'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: '--image-max-width',
              type: 'number',
              units: ['px'],
              default: '40',
              selector: '.icon-element'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: '--image-max-height',
              type: 'number',
              units: ['px'],
              default: '40',
              selector: '.icon-element'
            }
          ]
        }
      ]
    }
  },
  //   {
  //     id: 'iframe',
  //     type: 'iframe',
  //     label: 'iFrame',
  //     category: 'Media',
  //     content: {
  //       tagName: 'iframe',
  //       attributes: {
  //         class: 'iframe-content',
  //         src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  //         frameborder: '0'
  //       }
  //     },
  //     block: true,
  //     icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M16.0006 6.9997C18.2101 6.9997 20.0013 8.7909 20.0013 11.0003C20.0013 12.0154 19.6232 12.9422 19.0003 13.6475L19.0002 18.2484C19.0002 18.8192 18.3957 19.1678 17.9101 18.9173L17.8206 18.8632L16.0003 17.5909L14.1806 18.8632C13.7127 19.1901 13.0807 18.8943 13.008 18.3527L13.0011 18.2484L13.0001 13.6465C12.3777 12.9413 12 12.0149 12 11.0003C12 8.7909 13.7911 6.9997 16.0006 6.9997ZM17.4994 14.7108C17.0365 14.8979 16.5306 15.001 16.0006 15.001C15.4699 15.001 14.9633 14.8976 14.4999 14.71L14.5003 16.8089L15.5711 16.0618C15.7968 15.9041 16.0878 15.8844 16.3298 16.0027L16.4302 16.0618L17.4993 16.8089L17.4994 14.7108ZM17.25 0.00390625C18.7125 0.00390625 19.9084 1.14561 19.995 2.58638L20 2.75391L20.0014 7.9998C19.5971 7.4616 19.0867 7.0076 18.5013 6.66887L18.5 2.75391C18.5 2.1067 18.0081 1.57437 17.3778 1.51036L17.25 1.50391H2.75C2.10279 1.50391 1.57047 1.99578 1.50645 2.6261L1.5 2.75391V12.2539C1.5 12.9011 1.99187 13.4334 2.62219 13.4975L2.75 13.5039L11.6716 13.5051L11.7955 13.7076L11.9291 13.9043L12 13.9977L11.999 15.0039H2.75C1.28747 15.0039 0.0915999 13.8622 0.0050199 12.4214L0 12.2539V2.75391C0 1.29137 1.1417 0.0954961 2.58248 0.00891614L2.75 0.00390625H17.25ZM16.0006 8.4997C14.6196 8.4997 13.5 9.6193 13.5 11.0003C13.5 12.3814 14.6196 13.501 16.0006 13.501C17.3817 13.501 18.5013 12.3814 18.5013 11.0003C18.5013 9.6193 17.3817 8.4997 16.0006 8.4997ZM9.25 9.4997C9.6642 9.4997 10 9.8355 10 10.2497C10 10.6294 9.7178 10.9432 9.3518 10.9929L9.25 10.9997H4.75C4.33579 10.9997 4 10.6639 4 10.2497C4 9.87 4.28215 9.5562 4.64823 9.5065L4.75 9.4997H9.25ZM15.25 3.9997C15.6642 3.9997 16 4.33549 16 4.7497C16 5.1294 15.7178 5.44319 15.3518 5.49286L15.25 5.4997H4.75C4.33579 5.4997 4 5.16392 4 4.7497C4 4.37001 4.28215 4.05621 4.64823 4.00655L4.75 3.9997H15.25Z" fill="white"/>
  // </svg>`,
  //     traits: [
  //       {
  //         id: 'src',
  //         name: 'src',
  //         label: 'URL',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'https://www.example.com'
  //       }
  //     ],
  //     styles: `
  //     .iframe-content {
  //       width: var(--iframe-width, auto);
  //       height: var(--iframe-height, auto);
  //       min-width: var(--iframe-min-width, auto);
  //       min-height: var(--iframe-min-height, auto);
  //       max-width: var(--iframe-max-width, none);
  //       max-height: var(--iframe-max-height, none);
  //       background: #FFFFFF26;
  //       border: 2px solid #e2e8f0;
  //       border-radius: 4px;
  //       transition: all 0.2s;
  //     }
  //     `,
  //     script: `
  //     function updateIframe(model) {
  //       console.log('updateIframe called:', model.changed);
  //       if (!model || !model.getEl()) {
  //         console.error('No model or iframe element');
  //         return;
  //       }
  //       const iframeEl = model.getEl();
  //       try {
  //         const traits = model.getTraits();
  //         const src = traits.find(t => t.getName() === 'src')?.getValue() || 'https://www.example.com';
  //         iframeEl.src = src;
  //         console.log('Iframe updated:', { src });
  //       } catch (e) {
  //         console.error('Error updating iframe:', e);
  //       }
  //     }
  //     if (model && model.getEl()) {
  //       updateIframe(model);
  //     } else {
  //       console.error('Model or element not available');
  //     }
  //     model.on('change', () => {
  //       console.log('Model changed:', model.changed);
  //       updateIframe(model);
  //     });
  //     `,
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
  //               property: '--iframe-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: '--iframe-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min-Width',
  //               property: '--iframe-min-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min-Height',
  //               property: '--iframe-min-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: '--iframe-max-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'none',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: '--iframe-max-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'none',
  //               selector: '.iframe-content'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
  //   {
  //     id: 'iframe',
  //     type: 'iframe',
  //     label: 'iFrame',
  //     category: 'Media',
  //     content: {
  //       tagName: 'iframe',
  //       attributes: {
  //         class: 'iframe-content',
  //         src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  //         frameborder: '0',
  //         allowfullscreen: 'true'
  //       }
  //     },
  //     block: true,
  //     icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
  // <path d="M16.0006 6.9997C18.2101 6.9997 20.0013 8.7909 20.0013 11.0003C20.0013 12.0154 19.6232 12.9422 19.0003 13.6475L19.0002 18.2484C19.0002 18.8192 18.3957 19.1678 17.9101 18.9173L17.8206 18.8632L16.0003 17.5909L14.1806 18.8632C13.7127 19.1901 13.0807 18.8943 13.008 18.3527L13.0011 18.2484L13.0001 13.6465C12.3777 12.9413 12 12.0149 12 11.0003C12 8.7909 13.7911 6.9997 16.0006 6.9997ZM17.4994 14.7108C17.0365 14.8979 16.5306 15.001 16.0006 15.001C15.4699 15.001 14.9633 14.8976 14.4999 14.71L14.5003 16.8089L15.5711 16.0618C15.7968 15.9041 16.0878 15.8844 16.3298 16.0027L16.4302 16.0618L17.4993 16.8089L17.4994 14.7108ZM17.25 0.00390625C18.7125 0.00390625 19.9084 1.14561 19.995 2.58638L20 2.75391L20.0014 7.9998C19.5971 7.4616 19.0867 7.0076 18.5013 6.66887L18.5 2.75391C18.5 2.1067 18.0081 1.57437 17.3778 1.51036L17.25 1.50391H2.75C2.10279 1.50391 1.57047 1.99578 1.50645 2.6261L1.5 2.75391V12.2539C1.5 12.9011 1.99187 13.4334 2.62219 13.4975L2.75 13.5039L11.6716 13.5051L11.7955 13.7076L11.9291 13.9043L12 13.9977L11.999 15.0039H2.75C1.28747 15.0039 0.0915999 13.8622 0.0050199 12.4214L0 12.2539V2.75391C0 1.29137 1.1417 0.0954961 2.58248 0.00891614L2.75 0.00390625H17.25ZM16.0006 8.4997C14.6196 8.4997 13.5 9.6193 13.5 11.0003C13.5 12.3814 14.6196 13.501 16.0006 13.501C17.3817 13.501 18.5013 12.3814 18.5013 11.0003C18.5013 9.6193 17.3817 8.4997 16.0006 8.4997ZM9.25 9.4997C9.6642 9.4997 10 9.8355 10 10.2497C10 10.6294 9.7178 10.9432 9.3518 10.9929L9.25 10.9997H4.75C4.33579 10.9997 4 10.6639 4 10.2497C4 9.87 4.28215 9.5562 4.64823 9.5065L4.75 9.4997H9.25ZM15.25 3.9997C15.6642 3.9997 16 4.33549 16 4.7497C16 5.1294 15.7178 5.44319 15.3518 5.49286L15.25 5.4997H4.75C4.33579 5.4997 4 5.16392 4 4.7497C4 4.37001 4.28215 4.05621 4.64823 4.00655L4.75 3.9997H15.25Z" fill="white"/>
  // </svg>`,
  //     traits: [
  //       {
  //         id: 'src',
  //         name: 'src',
  //         label: 'URL',
  //         type: 'text',
  //         changeProp: true,
  //         value: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  //         placeholder: 'Enter iframe URL'
  //       }
  //     ],
  //     styles: `
  //     .iframe-content {
  //       width: var(--iframe-width, 100%);
  //       height: var(--iframe-height, 400px);
  //       min-width: var(--iframe-min-width, auto);
  //       min-height: var(--iframe-min-height, auto);
  //       max-width: var(--iframe-max-width, none);
  //       max-height: var(--iframe-max-height, none);
  //       background: #FFFFFF26;
  //       border: var(--iframe-border-width, 2px) solid var(--iframe-border-color, #e2e8f0);
  //       border-radius: var(--iframe-border-radius, 4px);
  //       transition: all 0.2s;
  //       display: block;
  //       margin: 0 auto;
  //     }
  //   `,
  //     script: `
  //     function updateIframe(model) {
  //       console.log('updateIframe called:', model.changed);
  //       if (!model || !model.getEl()) {
  //         console.error('No model or iframe element');
  //         return;
  //       }
  //       const iframeEl = model.getEl();
  //       const srcTrait = model.getTrait('src');
  //       try {
  //         let src = srcTrait ? srcTrait.getValue() : 'https://www.youtube.com/embed/dQw4w9WgXcQ';
  //         // Валидация URL
  //         if (src && !src.match(/^https?:\/\//)) {
  //           src = 'https://' + src;
  //           console.warn('Added https:// to src:', src);
  //         }
  //         if (!src) {
  //           src = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
  //           console.warn('No valid src, using default:', src);
  //         }
  //         iframeEl.src = src;
  //         console.log('Iframe updated:', { src });
  //       } catch (e) {
  //         console.error('Error updating iframe:', e);
  //         iframeEl.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
  //       }
  //     }
  //     if (model && model.getEl()) {
  //       updateIframe(model);
  //     } else {
  //       console.error('Model or element not available');
  //     }
  //     model.on('change:src', () => {
  //       console.log('src trait changed:', model.getTrait('src').getValue());
  //       updateIframe(model);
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
  //               property: '--iframe-width',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: '100%',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'height',
  //               name: 'Height',
  //               property: '--iframe-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 400,
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'min-width',
  //               name: 'Min-Width',
  //               property: '--iframe-min-width',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'min-height',
  //               name: 'Min-Height',
  //               property: '--iframe-min-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'auto',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'max-width',
  //               name: 'Max-Width',
  //               property: '--iframe-max-width',
  //               type: 'number',
  //               units: ['px', '%'],
  //               default: 'none',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'max-height',
  //               name: 'Max-Height',
  //               property: '--iframe-max-height',
  //               type: 'number',
  //               units: ['px'],
  //               default: 'none',
  //               selector: '.iframe-content'
  //             }
  //           ]
  //         },
  //         {
  //           id: 'border',
  //           name: 'Border',
  //           open: false,
  //           properties: [
  //             {
  //               id: 'border-width',
  //               name: 'Border Width',
  //               property: '--iframe-border-width',
  //               type: 'number',
  //               units: ['px'],
  //               default: 2,
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'border-color',
  //               name: 'Border Color',
  //               property: '--iframe-border-color',
  //               type: 'color',
  //               default: '#e2e8f0',
  //               selector: '.iframe-content'
  //             },
  //             {
  //               id: 'border-radius',
  //               name: 'Border Radius',
  //               property: '--iframe-border-radius',
  //               type: 'number',
  //               units: ['px'],
  //               default: 4,
  //               selector: '.iframe-content'
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   },
  {
    id: 'iframe',
    type: 'iframe',
    label: 'iFrame',
    category: 'Media',
    content: {
      tagName: 'iframe',
      attributes: {
        class: 'iframe-content',
        src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        frameborder: '0',
        allowfullscreen: 'true'
      }
    },
    block: true,
    icon: `<svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.0006 6.9997C18.2101 6.9997 20.0013 8.7909 20.0013 11.0003C20.0013 12.0154 19.6232 12.9422 19.0003 13.6475L19.0002 18.2484C19.0002 18.8192 18.3957 19.1678 17.9101 18.9173L17.8206 18.8632L16.0003 17.5909L14.1806 18.8632C13.7127 19.1901 13.0807 18.8943 13.008 18.3527L13.0011 18.2484L13.0001 13.6465C12.3777 12.9413 12 12.0149 12 11.0003C12 8.7909 13.7911 6.9997 16.0006 6.9997ZM17.4994 14.7108C17.0365 14.8979 16.5306 15.001 16.0006 15.001C15.4699 15.001 14.9633 14.8976 14.4999 14.71L14.5003 16.8089L15.5711 16.0618C15.7968 15.9041 16.0878 15.8844 16.3298 16.0027L16.4302 16.0618L17.4993 16.8089L17.4994 14.7108ZM17.25 0.00390625C18.7125 0.00390625 19.9084 1.14561 19.995 2.58638L20 2.75391L20.0014 7.9998C19.5971 7.4616 19.0867 7.0076 18.5013 6.66887L18.5 2.75391C18.5 2.1067 18.0081 1.57437 17.3778 1.51036L17.25 1.50391H2.75C2.10279 1.50391 1.57047 1.99578 1.50645 2.6261L1.5 2.75391V12.2539C1.5 12.9011 1.99187 13.4334 2.62219 13.4975L2.75 13.5039L11.6716 13.5051L11.7955 13.7076L11.9291 13.9043L12 13.9977L11.999 15.0039H2.75C1.28747 15.0039 0.0915999 13.8622 0.0050199 12.4214L0 12.2539V2.75391C0 1.29137 1.1417 0.0954961 2.58248 0.00891614L2.75 0.00390625H17.25ZM16.0006 8.4997C14.6196 8.4997 13.5 9.6193 13.5 11.0003C13.5 12.3814 14.6196 13.501 16.0006 13.501C17.3817 13.501 18.5013 12.3814 18.5013 11.0003C18.5013 9.6193 17.3817 8.4997 16.0006 8.4997ZM9.25 9.4997C9.6642 9.4997 10 9.8355 10 10.2497C10 10.6294 9.7178 10.9432 9.3518 10.9929L9.25 10.9997H4.75C4.33579 10.9997 4 10.6639 4 10.2497C4 9.87 4.28215 9.5562 4.64823 9.5065L4.75 9.4997H9.25ZM15.25 3.9997C15.6642 3.9997 16 4.33549 16 4.7497C16 5.1294 15.7178 5.44319 15.3518 5.49286L15.25 5.4997H4.75C4.33579 5.4997 4 5.16392 4 4.7497C4 4.37001 4.28215 4.05621 4.64823 4.00655L4.75 3.9997H15.25Z" fill="white"/>
</svg>`,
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
    styles: `
    .iframe-content {
      width: var(--iframe-width, 100%);
      height: var(--iframe-height, 400px);
      min-width: var(--iframe-min-width, auto);
      min-height: var(--iframe-min-height, auto);
      max-width: var(--iframe-max-width, none);
      max-height: var(--iframe-max-height, none);
      background: #FFFFFF26;
      border: var(--iframe-border-width, 2px) solid var(--iframe-border-color, #e2e8f0);
      border-radius: var(--iframe-border-radius, 4px);
      transition: all 0.2s;
      display: block;
      margin: 0 auto;
    }
  `,
    script: `
    function updateIframe(model) {
      console.log('updateIframe called:', model ? model.changed : 'no model');
      if (!model || !model.getEl()) {
        console.error('No model or iframe element');
        return;
      }
      const iframeEl = model.getEl();
      const srcTrait = model.getTrait('src');
      try {
        const src = srcTrait && srcTrait.getValue() ? srcTrait.getValue() : 'https://www.youtube.com/embed/dQw4w9WgXcQ';
        console.log('Updating iframe src:', src);
        iframeEl.src = src;
        console.log('Iframe updated successfully:', { src });
      } catch (e) {
        console.error('Error updating iframe:', e);
        iframeEl.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
      }
    }
    try {
      if (model && model.getEl()) {
        console.log('Initializing iframe component');
        updateIframe(model);
      } else {
        console.error('Model or element not available during initialization');
      }
    } catch (e) {
      console.error('Error during iframe initialization:', e);
    }
    try {
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        if (model.changed && model.changed.src !== undefined) {
          updateIframe(model);
        }
      });
    } catch (e) {
      console.error('Error setting up model change listener:', e);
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
              property: '--iframe-width',
              type: 'number',
              units: ['px', '%'],
              default: '100%',
              selector: '.iframe-content'
            },
            {
              id: 'height',
              name: 'Height',
              property: '--iframe-height',
              type: 'number',
              units: ['px'],
              default: 400,
              selector: '.iframe-content'
            },
            {
              id: 'min-width',
              name: 'Min-Width',
              property: '--iframe-min-width',
              type: 'number',
              units: ['px', '%'],
              default: 'auto',
              selector: '.iframe-content'
            },
            {
              id: 'min-height',
              name: 'Min-Height',
              property: '--iframe-min-height',
              type: 'number',
              units: ['px'],
              default: 'auto',
              selector: '.iframe-content'
            },
            {
              id: 'max-width',
              name: 'Max-Width',
              property: '--iframe-max-width',
              type: 'number',
              units: ['px', '%'],
              default: 'none',
              selector: '.iframe-content'
            },
            {
              id: 'max-height',
              name: 'Max-Height',
              property: '--iframe-max-height',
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
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'drag-element-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'drag-element', draggable: 'true' },
          content: 'Drag Me'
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
        id: 'content',
        name: 'content',
        label: 'Content',
        type: 'text',
        changeProp: true,
        value: 'Drag Me'
      },
      {
        id: 'bgColor',
        name: 'bgColor',
        label: 'Background Color',
        type: 'color',
        changeProp: true,
        value: '#e2e8f0'
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 50,
        value: 100
      },
      {
        id: 'borderColor',
        name: 'borderColor',
        label: 'Border Color',
        type: 'color',
        changeProp: true,
        value: '#3182ce'
      }
    ],
    styles: `
    .drag-element-wrapper {
      max-width: 300px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: center;
    }
    .drag-element {
      background-color: var(--bg-color, #e2e8f0);
      border: 2px solid var(--border-color, #3182ce);
      border-radius: 4px;
      width: var(--size, 100px);
      height: var(--size, 100px);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: move;
      transition: all 0.2s;
      user-select: none;
    }
    .drag-element:hover {
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  `,
    script: `
    function updateDragElement(model) {
      console.log('updateDragElement called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const dragEl = wrapper.querySelector('.drag-element');
        if (dragEl) {
          const content = traits.find(t => t.getName() === 'content')?.getValue() || 'Drag Me';
          const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#e2e8f0';
          const size = traits.find(t => t.getName() === 'size')?.getValue() || 100;
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#3182ce';
          dragEl.textContent = content;
          dragEl.style.setProperty('--bg-color', bgColor);
          dragEl.style.setProperty('--size', \`\${size}px\`);
          dragEl.style.setProperty('--border-color', borderColor);
          dragEl.setAttribute('draggable', 'true');
          dragEl.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', model.cid);
            console.log('Drag started:', model.cid);
          });
          console.log('Drag Element updated:', { content, bgColor, size, borderColor });
        } else {
          console.error('No .drag-element found');
        }
      } catch (e) {
        console.error('Error updating drag element:', e);
      }
    }
    if (model && model.getEl()) {
      updateDragElement(model);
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
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'drag-area-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'drag-area' },
          content: 'Drop Here'
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.0275 12.8199L24 17.5539L20.5964 18.5446L23.0292 22.8346L21.0464 24L18.6136 19.7112L16.0687 22.2169L16.0275 12.8199ZM13.7378 2.33089H16.0275V6.99267H21.7516C22.0552 6.99267 22.3464 7.11545 22.5611 7.33402C22.7758 7.55258 22.8964 7.84902 22.8964 8.15811V12.8199H20.6068V9.32356H9.15856V20.978H13.7378V23.3089H8.01374C7.71011 23.3089 7.41892 23.1861 7.20423 22.9675C6.98953 22.749 6.86892 22.4525 6.86892 22.1434V16.3162H4.57928V13.9853L5.60962 11.8875L6.86892 8.15811C6.86892 7.84902 6.98953 7.55258 7.20423 7.33402C7.41892 7.11545 13.4342 2.33089 13.7378 2.33089ZM4.57928 13.9853V16.3162H0V13.9853H4.57928ZM6.86892 9.32356L4.57928 13.9853H0V9.32356H6.86892ZM2.28964 2.33089H13.7378L6.86892 9.32356H0V2.33089H2.28964ZM4.57928 0V2.33089H0V0H4.57928ZM9.15856 0V2.33089H4.57928V0H9.15856ZM13.7378 0V2.33089H9.15856V0H13.7378ZM16.0275 0V2.33089H13.7378V0H16.0275Z" fill="white"/>
</svg>
`,
    traits: [
      {
        id: 'width',
        name: 'width',
        label: 'Width (px)',
        type: 'number',
        changeProp: true,
        min: 200,
        value: 400
      },
      {
        id: 'height',
        name: 'height',
        label: 'Height (px)',
        type: 'number',
        changeProp: true,
        min: 200,
        value: 300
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
        value: '#d1d5db'
      }
    ],
    styles: `
    .drag-area-wrapper {
      max-width: 600px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: center;
    }
    .drag-area {
      width: var(--area-width, 400px);
      height: var(--area-height, 300px);
      background-color: var(--bg-color, #f7fafc);
      border: 2px dashed var(--border-color, #d1d5db);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      position: relative;
    }
    .drag-area.drag-over {
      background-color: #edf2f7;
      border-color: #3182ce;
    }
  `,
    script: `
    function updateDragArea(model) {
      console.log('updateDragArea called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const areaEl = wrapper.querySelector('.drag-area');
        if (areaEl) {
          const width = traits.find(t => t.getName() === 'width')?.getValue() || 400;
          const height = traits.find(t => t.getName() === 'height')?.getValue() || 300;
          const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#d1d5db';
          areaEl.style.setProperty('--area-width', \`\${width}px\`);
          areaEl.style.setProperty('--area-height', \`\${height}px\`);
          areaEl.style.setProperty('--bg-color', bgColor);
          areaEl.style.setProperty('--border-color', borderColor);
          areaEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            areaEl.classList.add('drag-over');
            console.log('Drag over');
          });
          areaEl.addEventListener('dragleave', () => {
            areaEl.classList.remove('drag-over');
            console.log('Drag leave');
          });
          areaEl.addEventListener('drop', (e) => {
            e.preventDefault();
            areaEl.classList.remove('drag-over');
            const elementId = e.dataTransfer.getData('text/plain');
            console.log('Dropped element ID:', elementId);
            const element = document.querySelector(\'[data-gjs-cid="\${elementId}"]\');
            if (element && !areaEl.contains(element)) {
              areaEl.appendChild(element);
              console.log('Element appended to drag area');
            } else {
              console.warn('Element not found or already in area');
            }
          });
          console.log('Drag Area updated:', { width, height, bgColor, borderColor });
        } else {
          console.error('No .drag-area found');
        }
      } catch (e) {
        console.error('Error updating drag area:', e);
      }
    }
    if (model && model.getEl()) {
      updateDragArea(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateDragArea(model);
    });
  `,
    styleConfig: { sectors: [] }
  },
  {
    id: 'news',
    type: 'news',
    label: 'News',
    category: 'Content',
    content: {
      tagName: 'div',
      attributes: { class: 'news-wrapper' },
      components: [
        {
          tagName: 'h3',
          attributes: { class: 'news-title' },
          content: 'Breaking News'
        },
        {
          tagName: 'img',
          attributes: {
            class: 'news-image',
            src: 'https://via.placeholder.com/600x200'
          }
        },
        {
          tagName: 'p',
          attributes: { class: 'news-content' },
          content: 'This is a sample news article.'
        }
      ]
    },
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M21.2727 24H2.72727C2.00396 24 1.31026 23.7252 0.7988 23.2359C0.287337 22.7467 0 22.0832 0 21.3913V0.521739C0 0.383365 0.0574673 0.250659 0.15976 0.152814C0.262052 0.0549688 0.400791 0 0.545455 0H19.0909C19.2356 0 19.3743 0.0549688 19.4766 0.152814C19.5789 0.250659 19.6364 0.383365 19.6364 0.521739V7.82609H23.4545C23.5992 7.82609 23.7379 7.88106 23.8402 7.9789C23.9425 8.07675 24 8.20945 24 8.34783V21.3913C24 22.0832 23.7127 22.7467 23.2012 23.2359C22.6897 23.7252 21.996 24 21.2727 24ZM18.5455 21.3913V1.04348H1.09091V21.3913C1.09091 21.8064 1.26331 22.2045 1.57019 22.4981C1.87707 22.7916 2.29328 22.9565 2.72727 22.9565H19.1029C18.7432 22.5071 18.5474 21.9573 18.5455 21.3913ZM22.9091 8.86957H19.6364V21.3913C19.6364 21.8064 19.8088 22.2045 20.1156 22.4981C20.4225 22.7916 20.8387 22.9565 21.2727 22.9565C21.7067 22.9565 22.1229 22.7916 22.4298 22.4981C22.7367 22.2045 22.9091 21.8064 22.9091 21.3913V8.86957ZM2.72727 20.3478C2.72727 20.2095 2.78474 20.0767 2.88703 19.9789C2.98933 19.8811 3.12806 19.8261 3.27273 19.8261H8.18182C8.32648 19.8261 8.46522 19.8811 8.56751 19.9789C8.66981 20.0767 8.72727 20.2095 8.72727 20.3478C8.72727 20.4862 8.66981 20.6189 8.56751 20.7168C8.46522 20.8146 8.32648 20.8696 8.18182 20.8696H3.27273C3.12806 20.8696 2.98933 20.8146 2.88703 20.7168C2.78474 20.6189 2.72727 20.4862 2.72727 20.3478ZM5.27236 11.8513C5.2235 11.9011 5.16467 11.941 5.09937 11.9686C5.03407 11.9962 4.96364 12.011 4.89225 12.0121C4.82086 12.0132 4.74998 12.0005 4.6838 11.9749C4.61763 11.9492 4.55751 11.9111 4.50703 11.8628C4.45654 11.8146 4.41671 11.7571 4.38991 11.6938C4.36311 11.6305 4.34988 11.5627 4.35101 11.4944C4.35213 11.4261 4.36759 11.3587 4.39646 11.2963C4.42534 11.2338 4.46704 11.1775 4.51909 11.1308L7.74 8.04991C7.75471 8.0235 7.77206 7.99851 7.79182 7.9753C7.8976 7.88071 8.03701 7.82809 8.18182 7.82809C8.32663 7.82809 8.46603 7.88071 8.57182 7.9753C8.59139 7.99864 8.60873 8.02361 8.62364 8.04991L10.9091 10.236L12.1036 9.09339C12.1183 9.06698 12.1357 9.04199 12.1555 9.01878C12.2074 8.95721 12.2745 8.9089 12.3507 8.87816C12.4269 8.84741 12.5099 8.83519 12.5923 8.84258C12.6747 8.84997 12.7538 8.87673 12.8227 8.9205C12.8917 8.96426 12.9482 9.02366 12.9873 9.09339L15.1173 11.1308C15.1693 11.1775 15.211 11.2338 15.2399 11.2963C15.2688 11.3587 15.2842 11.4261 15.2854 11.4944C15.2865 11.5627 15.2733 11.6305 15.2465 11.6938C15.2196 11.7571 15.1798 11.8146 15.1293 11.8628C15.0789 11.9111 15.0187 11.9492 14.9526 11.9749C14.8864 12.0005 14.8155 12.0132 14.7441 12.0121C14.6727 12.011 14.6023 11.9962 14.537 11.9686C14.4717 11.941 14.4129 11.9011 14.364 11.8513L12.5455 10.1118L11.6624 10.9565L11.8445 11.1308C11.8966 11.1775 11.9383 11.2338 11.9672 11.2963C11.996 11.3587 12.0115 11.4261 12.0126 11.4944C12.0138 11.5627 12.0005 11.6305 11.9737 11.6938C11.9469 11.7571 11.9071 11.8146 11.8566 11.8628C11.8061 11.9111 11.746 11.9492 11.6798 11.9749C11.6137 12.0005 11.5428 12.0132 11.4714 12.0121C11.4 12.011 11.3296 11.9962 11.2643 11.9686C11.199 11.941 11.1401 11.9011 11.0913 11.8513L8.18182 9.06835L5.27236 11.8513ZM11.4545 14.6087H16.3636C16.5083 14.6087 16.647 14.6637 16.7493 14.7615C16.8516 14.8594 16.9091 14.9921 16.9091 15.1304C16.9091 15.2688 16.8516 15.4015 16.7493 15.4994C16.647 15.5972 16.5083 15.6522 16.3636 15.6522H11.4545C11.3099 15.6522 11.1711 15.5972 11.0689 15.4994C10.9666 15.4015 10.9091 15.2688 10.9091 15.1304C10.9091 14.9921 10.9666 14.8594 11.0689 14.7615C11.1711 14.6637 11.3099 14.6087 11.4545 14.6087ZM11.4545 17.2174H16.3636C16.5083 17.2174 16.647 17.2724 16.7493 17.3702C16.8516 17.4681 16.9091 17.6008 16.9091 17.7391C16.9091 17.8775 16.8516 18.0102 16.7493 18.1081C16.647 18.2059 16.5083 18.2609 16.3636 18.2609H11.4545C11.3099 18.2609 11.1711 18.2059 11.0689 18.1081C10.9666 18.0102 10.9091 17.8775 10.9091 17.7391C10.9091 17.6008 10.9666 17.4681 11.0689 17.3702C11.1711 17.2724 11.3099 17.2174 11.4545 17.2174ZM11.4545 19.8261H16.3636C16.5083 19.8261 16.647 19.8811 16.7493 19.9789C16.8516 20.0767 16.9091 20.2095 16.9091 20.3478C16.9091 20.4862 16.8516 20.6189 16.7493 20.7168C16.647 20.8146 16.5083 20.8696 16.3636 20.8696H11.4545C11.3099 20.8696 11.1711 20.8146 11.0689 20.7168C10.9666 20.6189 10.9091 20.4862 10.9091 20.3478C10.9091 20.2095 10.9666 20.0767 11.0689 19.9789C11.1711 19.8811 11.3099 19.8261 11.4545 19.8261ZM12 7.56522C12 7.72 11.952 7.87131 11.8621 8.00001C11.7722 8.12871 11.6444 8.22902 11.4949 8.28825C11.3454 8.34749 11.1809 8.36299 11.0222 8.33279C10.8635 8.30259 10.7177 8.22806 10.6033 8.1186C10.4889 8.00916 10.4109 7.86971 10.3794 7.7179C10.3478 7.56609 10.364 7.40873 10.4259 7.26573C10.4878 7.12272 10.5927 7.0005 10.7273 6.9145C10.8618 6.82851 11.02 6.78261 11.1818 6.78261C11.3988 6.78261 11.6069 6.86506 11.7604 7.01183C11.9138 7.1586 12 7.35766 12 7.56522ZM13.6364 4.69565H6C5.85534 4.69565 5.7166 4.64068 5.61431 4.54284C5.51201 4.44499 5.45455 4.31229 5.45455 4.17391C5.45455 4.03554 5.51201 3.90283 5.61431 3.80499C5.7166 3.70714 5.85534 3.65217 6 3.65217H13.6364C13.781 3.65217 13.9198 3.70714 14.0221 3.80499C14.1244 3.90283 14.1818 4.03554 14.1818 4.17391C14.1818 4.31229 14.1244 4.44499 14.0221 4.54284C13.9198 4.64068 13.781 4.69565 13.6364 4.69565ZM3.27273 17.2174H8.18182C8.32648 17.2174 8.46522 17.2724 8.56751 17.3702C8.66981 17.4681 8.72727 17.6008 8.72727 17.7391C8.72727 17.8775 8.66981 18.0102 8.56751 18.1081C8.46522 18.2059 8.32648 18.2609 8.18182 18.2609H3.27273C3.12806 18.2609 2.98933 18.2059 2.88703 18.1081C2.78474 18.0102 2.72727 17.8775 2.72727 17.7391C2.72727 17.6008 2.78474 17.4681 2.88703 17.3702C2.98933 17.2724 3.12806 17.2174 3.27273 17.2174ZM8.72727 15.1304C8.72727 15.2688 8.66981 15.4015 8.56751 15.4994C8.46522 15.5972 8.32648 15.6522 8.18182 15.6522H3.27273C3.12806 15.6522 2.98933 15.5972 2.88703 15.4994C2.78474 15.4015 2.72727 15.2688 2.72727 15.1304C2.72727 14.9921 2.78474 14.8594 2.88703 14.7615C2.98933 14.6637 3.12806 14.6087 3.27273 14.6087H8.18182C8.32648 14.6087 8.46522 14.6637 8.56751 14.7615C8.66981 14.8594 8.72727 14.9921 8.72727 15.1304Z" fill="white"/>
</svg>
`,
    traits: [
      {
        id: 'title',
        name: 'title',
        label: 'Title',
        type: 'text',
        changeProp: true,
        value: 'Breaking News'
      },
      {
        id: 'content',
        name: 'content',
        label: 'Content',
        type: 'text',
        changeProp: true,
        value: 'This is a sample news article.'
      },
      {
        id: 'image',
        name: 'image',
        label: 'Image URL',
        type: 'text',
        changeProp: true,
        value: 'https://via.placeholder.com/600x200'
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
    .news-wrapper {
      max-width: 600px;
      padding: 16px;
      background-color: #f7fafc;
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      text-align: left;
    }
    .news-title {
      margin: 0 0 12px;
      font-size: 1.5em;
      color: #2d3748;
    }
    .news-image {
      max-width: 100%;
      border-radius: 4px;
      margin-bottom: 12px;
      display: block;
    }
    .news-content {
      margin: 0;
      color: #4a5568;
    }
  `,
    script: `
    function updateNews(model) {
      console.log('updateNews called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const titleEl = wrapper.querySelector('.news-title');
        const imageEl = wrapper.querySelector('.news-image');
        const contentEl = wrapper.querySelector('.news-content');
        if (titleEl && imageEl && contentEl) {
          const title = traits.find(t => t.getName() === 'title')?.getValue() || 'Breaking News';
          const content = traits.find(t => t.getName() === 'content')?.getValue() || 'This is a sample news article.';
          const image = traits.find(t => t.getName() === 'image')?.getValue() || 'https://via.placeholder.com/600x200';
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          titleEl.textContent = title;
          imageEl.src = image;
          contentEl.textContent = content;
          wrapper.style.setProperty('--border-color', borderColor);
          console.log('News updated:', { title, content, image, borderColor });
        } else {
          console.error('Missing news elements');
        }
      } catch (e) {
        console.error('Error updating news:', e);
      }
    }
    if (model && model.getEl()) {
      updateNews(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateNews(model);
    });
  `,
    styleConfig: { sectors: [] }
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
          tagName: 'form',
          attributes: { class: 'form-content' },
          components: [
            {
              tagName: 'input',
              attributes: {
                type: 'text',
                class: 'form-input',
                placeholder: 'Name'
              }
            },
            {
              tagName: 'input',
              attributes: {
                type: 'email',
                class: 'form-input',
                placeholder: 'Email'
              }
            },
            {
              tagName: 'button',
              attributes: { type: 'submit', class: 'form-button' },
              content: 'Submit'
            }
          ]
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
        id: 'action',
        name: 'action',
        label: 'Form Action URL',
        type: 'text',
        changeProp: true,
        value: ''
      },
      {
        id: 'buttonText',
        name: 'buttonText',
        label: 'Button Text',
        type: 'text',
        changeProp: true,
        value: 'Submit'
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
    .form-wrapper {
      max-width: 400px;
      padding: 16px;
      background-color: #f7fafc;
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      text-align: left;
    }
    .form-content {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .form-input {
      padding: 8px;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      font-size: 1em;
    }
    .form-button {
      padding: 8px 16px;
      background-color: #3182ce;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .form-button:hover {
      background-color: #2b6cb0;
    }
  `,
    script: `
    function updateForm(model) {
      console.log('updateForm called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const formEl = wrapper.querySelector('.form-content');
        const buttonEl = wrapper.querySelector('.form-button');
        if (formEl && buttonEl) {
          const action = traits.find(t => t.getName() === 'action')?.getValue() || '';
          const buttonText = traits.find(t => t.getName() === 'buttonText')?.getValue() || 'Submit';
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          formEl.action = action;
          buttonEl.textContent = buttonText;
          wrapper.style.setProperty('--border-color', borderColor);
          buttonEl.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Form submit clicked:', { action, buttonText });
          });
          console.log('Form updated:', { action, buttonText, borderColor });
        } else {
          console.error('Missing form elements');
        }
      } catch (e) {
        console.error('Error updating form:', e);
      }
    }
    if (model && model.getEl()) {
      updateForm(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateForm(model);
    });
  `,
    styleConfig: { sectors: [] }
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
  // {
  //   id: 'list',
  //   type: 'list',
  //   label: 'List',
  //   category: 'Content',
  //   content: {
  //     tagName: 'div',
  //     attributes: { class: 'list-wrapper' },
  //     components: [
  //       {
  //         tagName: 'ul',
  //         attributes: { class: 'list-content' },
  //         components: [
  //           { tagName: 'li', content: 'Item 1', droppable: false },
  //           { tagName: 'li', content: 'Item 2', droppable: false }
  //         ]
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //   <g clip-path="url(#clip0_47_4612)">
  //     <path d="M3.47396 7.4467C4.21034 7.4467 4.80729 6.84974 4.80729 6.11336C4.80729 5.37698 4.21034 4.78003 3.47396 4.78003C2.73758 4.78003 2.14062 5.37698 2.14062 6.11336C2.14062 6.84974 2.73758 7.4467 3.47396 7.4467Z" fill="white"/>
  //     <path d="M3.47396 12.7799C4.21034 12.7799 4.80729 12.183 4.80729 11.4466C4.80729 10.7102 4.21034 10.1133 3.47396 10.1133C2.73758 10.1133 2.14062 10.7102 2.14062 11.4466C2.14062 12.183 2.73758 12.7799 3.47396 12.7799Z" fill="white"/>
  //     <path d="M3.47396 18.1134C4.21034 18.1134 4.80729 17.5165 4.80729 16.7801C4.80729 16.0437 4.21034 15.4468 3.47396 15.4468C2.73758 15.4468 2.14062 16.0437 2.14062 16.7801C2.14062 17.5165 2.73758 18.1134 3.47396 18.1134Z" fill="white"/>
  //     <path d="M21.6127 5.99992C21.6127 5.82311 21.5424 5.65354 21.4174 5.52851C21.2924 5.40349 21.1228 5.33325 20.946 5.33325H6.66602V6.66659H20.946C21.1228 6.66659 21.2924 6.59635 21.4174 6.47132C21.5424 6.3463 21.6127 6.17673 21.6127 5.99992Z" fill="white"/>
  //     <path d="M20.946 10.6667H6.66602V12.0001H20.946C21.1228 12.0001 21.2924 11.9298 21.4174 11.8048C21.5424 11.6798 21.6127 11.5102 21.6127 11.3334C21.6127 11.1566 21.5424 10.987 21.4174 10.862C21.2924 10.737 21.1228 10.6667 20.946 10.6667Z" fill="white"/>
  //     <path d="M20.946 16H6.66602V17.3333H20.946C21.1228 17.3333 21.2924 17.2631 21.4174 17.1381C21.5424 17.013 21.6127 16.8435 21.6127 16.6667C21.6127 16.4899 21.5424 16.3203 21.4174 16.1953C21.2924 16.0702 21.1221 16 20.946 16Z" fill="white"/>
  //   </g>
  //   <defs>
  //     <clipPath id="clip0_47_4612">
  //       <rect width="24" height="24" fill="white"/>
  //     </clipPath>
  //   </defs>
  // </svg>`,
  //   traits: [
  //     {
  //       id: 'items',
  //       name: 'items',
  //       label: 'Items',
  //       type: 'list',
  //       changeProp: true,
  //       value: JSON.stringify([
  //         { value: 'item1', label: 'Item 1' },
  //         { value: 'item2', label: 'Item 2' }
  //       ])
  //     },
  //     {
  //       id: 'type',
  //       name: 'type',
  //       label: 'List Type',
  //       type: 'select',
  //       options: [
  //         {
  //           value: 'ul',
  //           name: 'Unordered',
  //           id: 'Unordered'
  //         },
  //         {
  //           value: 'ol',
  //           name: 'Ordered',
  //           id: 'Ordered'
  //         }
  //       ],
  //       changeProp: true,
  //       value: 'ul'
  //     }
  //   ],
  //   styles: `
  //   .list-wrapper {
  //     max-width: 400px;
  //     padding: 16px;
  //     border-radius: 4px;
  //     text-align: left;
  //   }
  //   .list-content {
  //     padding-left: 20px;
  //     margin: 0;
  //     color: var(--color, #4170FF);
  //     font-size: var(--font-size, 16px);
  //   }
  //   .list-content li {
  //     margin-bottom: 8px;
  //   }
  //   .list-content ul {
  //     list-style-type: disc;
  //   }
  //   .list-content ul li::marker {
  //     color: #4170FF;
  //   }
  //   .list-content ol {
  //     list-style-type: decimal;
  //   }
  //   .list-content ol li::marker {
  //     color: #4170FF;
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'Dimension',
  //         name: 'Dimension',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'width',
  //             name: 'Width',
  //             property: 'number',
  //             type: 'number',
  //             default: 400,
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'Height',
  //             name: 'Height',
  //             property: 'number',
  //             type: 'number',
  //             default: 'auto',
  //             units: ['px']
  //           },
  //           {
  //             id: 'min-width',
  //             name: 'Min Width',
  //             property: 'min-width',
  //             type: 'number',
  //             default: 300,
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'min-height',
  //             name: 'Min Height',
  //             property: 'min-height',
  //             type: 'number',
  //             default: 100,
  //             units: ['px']
  //           },
  //           {
  //             id: 'max-width',
  //             name: 'Max Width',
  //             property: 'max-width',
  //             type: 'number',
  //             default: 'none',
  //             units: ['px', '%']
  //           },
  //           {
  //             id: 'max-height',
  //             name: 'Max Height',
  //             property: 'max-height',
  //             type: 'number',
  //             default: 'none',
  //             units: ['px']
  //           }
  //         ]
  //       },
  //       {
  //         id: 'header-text',
  //         name: 'Header Text',
  //         open: true,
  //         properties: [
  //           {
  //             id: 'font-size',
  //             name: 'Font Size',
  //             property: 'font-size',
  //             type: 'number',
  //             default: 16,
  //             units: ['px']
  //           },
  //           {
  //             id: 'color',
  //             name: 'Color',
  //             property: 'color',
  //             type: 'color',
  //             default: '#4a5568'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   function updateList(model) {
  //     console.log('updateList called:', model.changed);
  //     if (!model || !model.getEl()) {
  //       console.error('No model or wrapper element');
  //       return;
  //     }
  //     const wrapper = model.getEl();
  //     const traits = model.getTraits();
  //     try {
  //       const listEl = wrapper.querySelector('.list-content');
  //       if (!listEl) {
  //         console.error('No .list-content found');
  //         return;
  //       }
  //       // Get traits values
  //       const type = traits.find(t => t.getName() === 'type')?.getValue() || 'ul';
  //       const itemsTrait = traits.find(t => t.getName() === 'items');
  //       let items = [];
  //       try {
  //         items = itemsTrait?.getValue() ? JSON.parse(itemsTrait.getValue()) : [];
  //       } catch (e) {
  //         console.error('Invalid JSON in items trait:', e);
  //         items = [{ value: 'item1', label: 'Item 1' }, { value: 'item2', label: 'Item 2' }];
  //       }
  //       // Compare current items with new items
  //       const currentItems = Array.from(listEl.children).map(li => ({
  //         value: li.getAttribute('data-value') || li.textContent,
  //         label: li.textContent
  //       }));
  //       const allItems = items;
  //       if (JSON.stringify(allItems) !== JSON.stringify(currentItems)) {
  //         while (listEl.firstChild) {
  //           listEl.removeChild(listEl.firstChild);
  //         }
  //         allItems.forEach(item => {
  //           const li = document.createElement('li');
  //           li.textContent = item.label;
  //           li.setAttribute('data-value', item.value);
  //           listEl.appendChild(li);
  //         });
  //         console.log('List items updated:', allItems);
  //       }
  //       // Update list type
  //       if (listEl.tagName.toLowerCase() !== type) {
  //         const newListEl = document.createElement(type);
  //         newListEl.className = 'list-content';
  //         Array.from(listEl.children).forEach(child => newListEl.appendChild(child));
  //         listEl.parentNode.replaceChild(newListEl, listEl);
  //       }
  //       // Update styles from styleConfig
  //       const styles = model.getStyle() || {};
  //       wrapper.style.setProperty('--font-size', styles['font-size'] || '16px');
  //       wrapper.style.setProperty('--color', styles['color'] || '#4170FF');
  //       wrapper.style.setProperty('width', styles['width'] || '400px');
  //       wrapper.style.setProperty('min-width', styles['min-width'] || '300px');
  //       wrapper.style.setProperty('max-width', styles['max-width'] || 'none');
  //       wrapper.style.setProperty('height', styles['height'] || 'auto');
  //       wrapper.style.setProperty('min-height', styles['min-height'] || '100px');
  //       wrapper.style.setProperty('max-height', styles['max-height'] || 'none');
  //       console.log('List updated:', { items, type });
  //     } catch (e) {
  //       console.error('Error updating list:', e);
  //     }
  //   }
  //   if (model && model.getEl()) {
  //     console.log('Initializing list');
  //     updateList(model);
  //   } else {
  //     console.error('Model or element not available');
  //   }
  //   model.on('change', () => {
  //     console.log('Model changed:', model.changed);
  //     updateList(model);
  //   });
  //   model.on('change:style', () => {
  //     console.log('Style changed');
  //     updateList(model);
  //   });
  //   model.on('load', () => {
  //     console.log('Model loaded');
  //     updateList(model);
  //   });
  // `
  // },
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
    id: 'tabs',
    type: 'tabs',
    label: 'Tabs',
    category: 'Interactive',
    content: {
      tagName: 'div',
      attributes: { class: 'tabs-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'tabs-nav' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'tabs-nav' },
              components: [
                {
                  tagName: 'button',
                  attributes: { class: 'tab-button active' },
                  content: 'Tab 1',
                  droppable: false,
                  draggable: false
                },
                {
                  tagName: 'button',
                  attributes: { class: 'tab-button' },
                  content: 'Tab 2',
                  droppable: false,
                  draggable: false
                },
                {
                  tagName: 'button',
                  attributes: { class: 'menu-button' },
                  content: `<svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 1H5.01M1 1H1.01M9 1H9.01" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`,
                  droppable: false,
                  draggable: false
                },
                {
                  tagName: 'div',
                  attributes: {
                    class: 'dropdown-menu',
                    style: 'display: none;'
                  },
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
                        'data-action': 'remove-last-tab'
                      },
                      content: 'Remove Last Tab',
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
              selectable: true
            },
            {
              tagName: 'div',
              attributes: { class: 'tabs-content' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'tab-pane active' },
                  content: '',
                  droppable: true,
                  draggable: false,
                  selectable: true
                },
                {
                  tagName: 'div',
                  attributes: { class: 'tab-pane' },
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
        },
        {
          tagName: 'div',
          attributes: { class: 'tabs-content' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'tab-pane active' },
              content: '',
              droppable: true,
              draggable: false,
              selectable: true
            },
            {
              tagName: 'div',
              attributes: { class: 'tab-pane' },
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
      ]
    },
    block: true,
    icon: `<svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.75 3.5C5.02065 3.5 4.32118 3.78973 3.80546 4.30546C3.28973 4.82118 3 5.52065 3 6.25V18.75C3 19.4793 3.28973 20.1788 3.80546 20.6945C4.32118 21.2103 5.02065 21.5 5.75 21.5H18.25C18.9793 21.5 19.6788 21.2103 20.1945 20.6945C20.7103 20.1788 21 19.4793 21 18.75V6.25C21 5.52065 20.7103 4.82118 20.1945 4.30546C19.6788 3.78973 18.9793 3.5 18.25 3.5H5.75ZM11 5V6.25C11 6.84674 11.2371 7.41903 11.659 7.84099C12.081 8.26295 12.6533 8.5 13.25 8.5H19.5V18.75C19.5 19.44 18.94 20 18.25 20H5.75C5.06 20 4.5 19.44 4.5 18.75V6.25C4.5 5.56 5.06 5 5.75 5H11ZM19.5 7H13.25C13.0511 7 12.8603 6.92098 12.7197 6.78033C12.579 6.63968 12.5 6.44891 12.5 6.25V5H18.25C18.94 5 19.5 5.56 19.5 6.25V7Z" fill="white"/>
  </svg>`,
    traits: [
      {
        id: 'tabs',
        name: 'tabs',
        type: 'list',
        label: 'Tabs',
        changeProp: true,
        value: JSON.stringify([
          { value: 'tab1', label: 'Tab 1', components: [] },
          { value: 'tab2', label: 'Tab 2', components: [] }
        ])
      },
      {
        id: 'orientation',
        name: 'orientation',
        type: 'select',
        label: 'Type',
        options: [
          { id: 'horizontal', value: 'horizontal', label: 'Horizontal' },
          { id: 'vertical', value: 'vertical', label: 'Vertical' }
        ],
        value: 'horizontal',
        changeProp: true
      }
    ],
    styleConfig: {
      sectors: [
        {
          id: 'Tab Dimension',
          name: 'Tab Dimension',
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
            }
          ]
        },
        {
          id: 'Tab Text',
          name: 'Tab Text',
          open: true,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              default: '16',
              units: ['px']
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#FFFFFF26'
            }
          ]
        }
      ]
    },
    styles: `
    .tabs-wrapper {
      min-width: 50%;
      width: auto;
      max-width: 752px;
      height: var(--height, auto);
      padding: 16px;
      background-color: var(--bg-color, #10161C80);
      border: 2px solid var(--border-color, #3D3AB8);
      border-radius: 12px;
      text-align: left;
      display: flex;
      flex-direction: var(--orientation, column);
      gap: 12px;
    }
    .tabs-nav {
      display: flex;
      flex-direction: var(--nav-orientation, row);
      gap: 8px;
      margin-bottom: var(--nav-margin-bottom, 12px);
      margin-right: var(--nav-margin-right, 0);
      flex-wrap: nowrap;
      background-color: transparent;
      position: relative; /* Для позиционирования выпадающего меню */
    }
    .tabs-nav.horizontal {
      max-width: 720px;
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none; /* Firefox */
    }
    .tabs-nav.horizontal::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Edge */
    }
    .tabs-nav.vertical {
      flex-direction: column;
      margin-bottom: 0;
      margin-right: 12px;
      min-width: 120px;
      max-height: 400px;
      overflow-y: auto;
      scrollbar-width: none; /* Firefox */
    }
    .tabs-nav.vertical::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Edge */
    }
    .tab-button {
      padding: 8px 16px;
      border: none;
      cursor: pointer;
      transition: color 0.2s;
      white-space: nowrap;
      width: auto;
      max-width: 100px;
      text-align: left;
      color: var(--tab-color, #FFFFFF26);
      background: transparent;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: var(--tab-font-size, 16px);
    }
    .tab-button.horizontal:not(:last-child) {
      border-right: 1px solid #ffffff26;
    }
    .tab-button.vertical:not(:last-child) {
      border-bottom: 1px solid #ffffff26;
    }
    .tab-button.active {
      color: #ffffff;
      background: transparent;
    }
      .menu-button {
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
.menu-button svg {
  width: 10px;
  height: 2px;
}
.dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background-color: #10161C;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  min-width: 150px;
  display: none;
}
.dropdown-menu.active {
  display: block;
}
.dropdown-item {
  display: block;
  width: 100%;
  padding: 8px 16px;
  border: none;
  background: none;
  color: #ffffff;
  text-align: left;
  cursor: pointer;
}
.dropdown-item:hover {
  background-color: #3D3AB8;
}
    // .menu-button {
    //   width: 24px;
    //   height: 24px;
    //   padding: 0;
    //   border: none;
    //   border-radius: 4px;
    //   cursor: pointer;
    //   background-color: #3D3AB8;
    //   display: flex;
    //   align-items: center;
    //   justify-content: center;
    //   flex-shrink: 0;
    // }
    // .menu-button svg {
    //   width: 10px;
    //   height: 2px;
    // }
    // .dropdown-menu {
    //   position: absolute;
    //   top: 100%;
    //   right: 0;
    //   background-color: #10161C;
    //   border-radius: 4px;
    //   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    //   z-index: 1000;
    //   min-width: 150px;
    //   display: none;
    // }
    // .dropdown-menu.active {
    //   display: block;
    // }
    // .dropdown-item {
    //   display: block;
    //   width: 100%;
    //   padding: 8px 16px;
    //   border: none;
    //   background: none;
    //   color: #ffffff;
    //   text-align: left;
    //   cursor: pointer;
    // }
    // .dropdown-item:hover {
    //   background-color: #3D3AB8;
    // }
    .tabs-content {
      background-color: var(--bg-color, #10161C80);
      padding: 12px;
      border-radius: 4px;
      flex: 1;
      min-height: 400px;
    }
    .tab-pane {
      display: none;
    }
    .tab-pane.active {
      DISPLAY: block;
    }
    @media (max-width: 600px) {
      .tabs-wrapper {
        flex-direction: column;
        min-width: 100%;
        width: 100%;
        max-width: none;
      }
      .tabs-nav {
        flex-direction: row;
        margin-right: 0;
        margin-bottom: 12px;
      }
      .tabs-nav.vertical {
        flex-direction: row;
        min-width: 0;
        max-height: none;
        overflow-y: none;
      }
      .tab-button {
        width: auto;
        text-align: center;
        max-width: 80px;
      }
      .tab-button.vertical:not(:last-child) {
        border-bottom: none;
        border-right: 1px solid #ffffff26;
      }
      .menu-button {
        width: 24px;
        height: 24px;
      }
      .dropdown-menu {
        right: 0;
        min-width: 120px;
      }
    }
  `,
    script: `
    function updateTabs(model, editor) {
      console.log('updateTabs called:', model.changed);
      if (!model || !model.getEl() || !editor) {
        console.error('No model, editor, or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const navEl = wrapper.querySelector('.tabs-nav');
        const contentEl = wrapper.querySelector('.tabs-content');
        if (navEl && contentEl) {
          const tabsTrait = traits.find(t => t.getName() === 'tabs');
          let tabs = [];
          try {
            tabs = tabsTrait?.getValue() ? JSON.parse(tabsTrait.getValue()) : [
              { value: 'tab1', label: 'Tab 1', components: [] },
              { value: 'tab2', label: 'Tab 2', components: [] }
            ];
          } catch (e) {
            console.error('Invalid JSON in tabs trait:', e);
          }
          const orientation = traits.find(t => t.getName() === 'orientation')?.getValue() || 'horizontal';

          // Устанавливаем ориентацию
          wrapper.style.setProperty('--orientation', orientation === 'vertical' ? 'row' : 'column');
          wrapper.style.setProperty('--nav-orientation', orientation === 'vertical' ? 'column' : 'row');
          wrapper.style.setProperty('--nav-margin-bottom', orientation === 'vertical' ? '0' : '12px');
          wrapper.style.setProperty('--nav-margin-right', orientation === 'vertical' ? '12px' : '0');
          if (orientation === 'vertical') {
            navEl.classList.add('vertical');
            navEl.classList.remove('horizontal');
          } else {
            navEl.classList.add('horizontal');
            navEl.classList.remove('vertical');
          }

          // Устанавливаем стили из styleConfig
          const styles = model.getStyle() || {};
          wrapper.style.setProperty('--height', styles.height || 'auto');
          wrapper.style.setProperty('--bg-color', '#10161C80');
          wrapper.style.setProperty('--border-color', '#3D3AB8');
          wrapper.style.setProperty('--tab-font-size', styles['font-size'] ? \`\${styles['font-size']}px\` : '16px');
          wrapper.style.setProperty('--tab-color', styles.color || '#FFFFFF26');

          // Динамическая ширина/высота .tabs-nav и .tabs-wrapper
          const tabCount = tabs.length;
          if (orientation === 'horizontal') {
            const navWidth = Math.min(tabCount * 100 + 32, 600); // 100px на вкладку + 32px для menu-button
            navEl.style.width = \`\${navWidth}px\`;
            wrapper.style.width = tabCount <= 6 ? '600px' : \`\${navWidth + 32}px\`; // +32px для padding
            navEl.style.overflowX = tabCount > 6 ? 'auto' : 'visible';
          } else {
            const navHeight = Math.min(tabCount * 40 + 32, 400); // +32px для menu-button
            navEl.style.height = \`\${navHeight}px\`;
            wrapper.style.width = 'auto';
            if (tabCount > 10) {
              navEl.style.height = '400px';
              navEl.style.overflowY = 'auto';
            } else {
              navEl.style.overflowY = 'visible';
            }
          }

          // Обновляем кнопки и добавляем menu-button с dropdown-menu
          navEl.innerHTML = tabs.map((tab, i) => \`<button class="tab-button \${i === 0 ? 'active' : ''} \${orientation}" data-index="\${i}" data-value="\${tab.value}">\${tab.label}</button>\`).join('') +
            \`<button class="menu-button"><svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 1H5.01M1 1H1.01M9 1H9.01" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>\` +
            \`<div class="dropdown-menu"><button class="dropdown-item" data-action="add-tab">Add Tab</button><button class="dropdown-item" data-action="remove-last-tab">Remove Last Tab</button></div>\`;

          // Обновляем содержимое вкладок
          contentEl.innerHTML = '';
          tabs.forEach((tab, i) => {
            const pane = document.createElement('div');
            pane.className = \`tab-pane\${i === 0 ? ' active' : ''}\`;
            pane.setAttribute('data-value', tab.value);
            pane.setAttribute('data-droppable', 'true');
            contentEl.appendChild(pane);
          });

          // Рендерим компоненты в tab-pane
          const panes = contentEl.querySelectorAll('.tab-pane');
          tabs.forEach((tab, i) => {
            const paneModel = editor.getWrapper().find(\`.tab-pane[data-value="\${tab.value}"]\`)[0];
            if (paneModel && tab.components && tab.components.length > 0) {
              paneModel.components(tab.components);
            }
          });

          // Добавляем обработчики событий для tab-button
          const buttons = navEl.querySelectorAll('.tab-button');
          buttons.forEach(button => {
            button.removeEventListener('click', handleTabClick); // Удаляем старые обработчики
            button.addEventListener('click', handleTabClick);
            function handleTabClick() {
              buttons.forEach(b => b.classList.remove('active'));
              panes.forEach(p => p.classList.remove('active'));
              button.classList.add('active');
              const pane = contentEl.querySelector(\`.tab-pane[data-value="\${button.dataset.value}"]\`);
              if (pane) pane.classList.add('active');
              console.log('Tab switched:', button.dataset.value);
            }
          });

          // Обработчики для menu-button и dropdown-menu
          const menuButton = navEl.querySelector('.menu-button');
          const dropdownMenu = navEl.querySelector('.dropdown-menu');
          if (menuButton && dropdownMenu) {
            menuButton.removeEventListener('click', toggleMenu);
            menuButton.addEventListener('click', toggleMenu);
            function toggleMenu() {
              dropdownMenu.classList.toggle('active');
            }

            document.removeEventListener('click', closeMenuOutside);
            document.addEventListener('click', closeMenuOutside);
            function closeMenuOutside(e) {
              if (!menuButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('active');
              }
            }

            const dropdownItems = dropdownMenu.querySelectorAll('.dropdown-item');
            dropdownItems.forEach(item => {
              item.removeEventListener('click', handleDropdownItem);
              item.addEventListener('click', handleDropdownItem);
              function handleDropdownItem() {
                const action = item.dataset.action;
                if (action === 'add-tab') {
                  editor.runCommand('add-tab', { component: model });
                } else if (action === 'remove-last-tab') {
                  editor.runCommand('remove-last-tab', { component: model });
                }
                dropdownMenu.classList.remove('active');
              }
            });
          } else {
            console.error('Menu button or dropdown menu not found');
          }

          // Сохраняем компоненты в трейт при изменении содержимого tab-pane
          editor.on('component:add component:remove component:update', (component) => {
            if (component.closest('.tab-pane')) {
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
              if (!tab.value || !tab.label || tab.label.startsWith('option')) {
                return {
                  value: tab.value && !tab.value.startsWith('option') ? tab.value : \`tab\${i + 1}\`,
                  label: tab.label && !tab.label.startsWith('option') ? tab.label : \`Tab \${i + 1}\`,
                  components: tab.components || []
                };
              }
              return tab;
            });
            tabsTrait.setValue(JSON.stringify(tabs));
            updateTabs(model, editor);
            console.log('Tabs trait updated:', tabs);
          });

          console.log('Tabs updated:', { tabs, orientation });
        } else {
          console.error('Missing tabs elements');
        }
      } catch (e) {
        console.error('Error updating tabs:', e);
      }
    }

    // Команда для добавления вкладки
    editor.Commands.add('add-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'tabs') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Tabs component.' });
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
        const newTab = { value: \`tab\${tabs.length + 1}\`, label: \`Tab \${tabs.length + 1}\`, components: [] };
        tabs.push(newTab);
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Tab added:', tabs);
        updateTabs(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Tab added successfully!' });
      }
    });

    // Команда для удаления последней вкладки
    editor.Commands.add('remove-last-tab', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        if (!component || component.get('type') !== 'tabs') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Tabs component.' });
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
        tabs.pop();
        tabsTrait.setValue(JSON.stringify(tabs));
        console.log('Last tab removed:', tabs);
        updateTabs(component, editor);
        editor.Modal.open({ title: 'Success', content: 'Last tab removed successfully!' });
      }
    });

    if (model && model.getEl()) {
      console.log('Initial updateTabs call');
      updateTabs(model, editor);
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateTabs(model, editor);
    });
  `
  },
  {
    id: 'tree',
    type: 'tree',
    label: 'Tree',
    category: 'Navigation',
    content: {
      tagName: 'div',
      attributes: { class: 'tree-wrapper' },
      components: [
        {
          type: 'tree-node',
          attributes: {
            class: 'tree-node',
            'data-collapsed': 'false',
            'data-node-id': 'root-1'
          },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'tree-node-content' },
              components: [
                {
                  tagName: 'svg',
                  attributes: {
                    class: 'tree-node-icon',
                    width: '24',
                    height: '24',
                    viewBox: '0 0 24 24',
                    fill: 'none',
                    xmlns: 'http://www.w3.org/2000/svg'
                  },
                  content:
                    '<path d="M6 9l6 6 6-6" stroke="#bdbdbd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                },
                {
                  tagName: 'span',
                  attributes: { class: 'tree-node-label' },
                  content: 'Root Node'
                }
              ]
            },
            {
              tagName: 'ul',
              attributes: { class: 'tree-node-children' },
              components: [
                {
                  type: 'tree-node',
                  attributes: {
                    class: 'tree-node',
                    'data-collapsed': 'false',
                    'data-node-id': 'child-1'
                  },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'tree-node-content' },
                      components: [
                        {
                          tagName: 'svg',
                          attributes: {
                            class: 'tree-node-icon',
                            width: '24',
                            height: '24',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg'
                          },
                          content:
                            '<path d="M6 9l6 6 6-6" stroke="#bdbdbd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                        },
                        {
                          tagName: 'span',
                          attributes: { class: 'tree-node-label' },
                          content: 'Child Node 1'
                        }
                      ]
                    }
                  ]
                },
                {
                  type: 'tree-node',
                  attributes: {
                    class: 'tree-node',
                    'data-collapsed': 'false',
                    'data-node-id': 'child-2'
                  },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'tree-node-content' },
                      components: [
                        {
                          tagName: 'svg',
                          attributes: {
                            class: 'tree-node-icon',
                            width: '24',
                            height: '24',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg'
                          },
                          content:
                            '<path d="M6 9l6 6 6-6" stroke="#bdbdbd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                        },
                        {
                          tagName: 'span',
                          attributes: { class: 'tree-node-label' },
                          content: 'Child Node 2'
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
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
        id: 'nodes',
        name: 'nodes',
        label: 'Nodes (JSON)',
        type: 'text',
        changeProp: true,
        value: JSON.stringify([
          {
            id: 'root-1',
            title: 'Root Node',
            children: [
              { id: 'child-1', title: 'Child Node 1', children: [] },
              { id: 'child-2', title: 'Child Node 2', children: [] }
            ]
          }
        ])
      },
      {
        id: 'addSibling',
        name: 'addSibling',
        label: 'Add Sibling Node',
        type: 'button',
        command: 'add-tree-sibling'
      },
      {
        id: 'addChild',
        name: 'addChild',
        label: 'Add Child Node',
        type: 'button',
        command: 'add-tree-child'
      }
    ],
    styles: `
    .tree-wrapper {
      padding: 16px;
      background-color: #121212;
      border: 1px solid #424242;
      border-radius: 4px;
      font-family: 'Roboto', sans-serif;
      min-width: 200px;
    }
    .tree-node {
      margin: 4px 0;
    }
    .tree-node-content {
      display: flex;
      align-items: center;
      padding: 4px 8px;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .tree-node-content:hover {
      background-color: #424242;
    }
    .tree-node-content.selected {
      background-color: #616161;
    }
    .tree-node-icon {
      margin-right: 8px;
      transition: transform 0.2s;
    }
    .tree-node[data-collapsed="true"] .tree-node-icon {
      transform: rotate(-90deg);
    }
    .tree-node-label {
      font-size: 14px;
      color: #e0e0e0;
      flex-grow: 1;
    }
    .tree-node-children {
      margin-left: 24px;
      list-style: none;
      padding: 0;
      transition: all 0.2s;
    }
    .tree-node[data-collapsed="true"] > .tree-node-children {
      display: none;
    }
  `,
    script: `
    let selectedNodeId = null;
    function updateTree(model) {
      console.log('updateTree called:', model.changed);
      const wrapper = model.getEl();
      if (!wrapper) {
        console.error('Wrapper element not found');
        return;
      }
      let nodes = [];
      try {
        nodes = JSON.parse(model.getTrait('nodes')?.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing nodes JSON:', e);
        return;
      }
      console.log('Nodes JSON:', nodes);
      // Очистить существующие компоненты
      model.components().reset();
      // Рекурсивно построить дерево
      function buildNode(node) {
        const nodeId = node.id || 'node-' + Math.random().toString(36).substr(2, 9);
        return {
          type: 'tree-node',
          attributes: { 
            class: 'tree-node', 
            'data-collapsed': 'false',
            'data-node-id': nodeId
          },
          components: [
            {
              tagName: 'div',
              attributes: { 
                class: 'tree-node-content' + (nodeId === selectedNodeId ? ' selected' : '')
              },
              components: [
                {
                  tagName: 'svg',
                  attributes: {
                    class: 'tree-node-icon',
                    width: '24',
                    height: '24',
                    viewBox: '0 0 24 24',
                    fill: 'none',
                    xmlns: 'http://www.w3.org/2000/svg'
                  },
                  content: '<path d="M6 9l6 6 6-6" stroke="#bdbdbd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                },
                { tagName: 'span', attributes: { class: 'tree-node-label' }, content: node.title || 'Node' }
              ]
            },
            node.children && node.children.length ? {
              tagName: 'ul',
              attributes: { class: 'tree-node-children' },
              components: node.children.map(buildNode)
            } : null
          ].filter(Boolean)
        };
      }
      nodes.forEach(node => model.append(buildNode(node)));
      // Добавить обработчик кликов с делегированием
      console.log('Attaching click handler to wrapper');
      wrapper.removeEventListener('click', handleNodeClick); // Удалить старый обработчик
      wrapper.addEventListener('click', handleNodeClick);
      function handleNodeClick(e) {
        const content = e.target.closest('.tree-node-content');
        if (!content) {
          console.log('Click outside tree-node-content');
          return;
        }
        e.stopPropagation();
        e.preventDefault();
        console.log('Node content clicked:', content);
        const node = content.closest('.tree-node');
        const nodeId = node.getAttribute('data-node-id');
        console.log('Selected node ID:', nodeId);
        const isCollapsed = node.getAttribute('data-collapsed') === 'true';
        // Переключить сворачивание
        node.setAttribute('data-collapsed', isCollapsed ? 'false' : 'true');
        // Обновить выбор
        selectedNodeId = nodeId;
        // Убрать класс selected у всех и добавить к текущему
        wrapper.querySelectorAll('.tree-node-content').forEach(c => c.classList.remove('selected'));
        content.classList.add('selected');
        console.log('Updated selectedNodeId:', selectedNodeId);
      }
    }
    function addSibling({ component, editor }) {
      console.log('add-tree-sibling command triggered');
      if (!component || component.get('type') !== 'tree') {
        editor.Modal.open({ title: 'Error', content: 'Please select a tree component.' });
        return;
      }
      try {
        let nodes = JSON.parse(component.getTrait('nodes').getValue() || '[]');
        nodes.push({ 
          id: 'node-' + Math.random().toString(36).substr(2, 9),
          title: 'New Node', 
          children: [] 
        });
        component.getTrait('nodes').setValue(JSON.stringify(nodes));
        updateTree(component);
        editor.Modal.open({ title: 'Success', content: 'Sibling node added!' });
      } catch (e) {
        console.error('Error adding sibling:', e);
        editor.Modal.open({ title: 'Error', content: 'Failed to add sibling node.' });
      }
    }
    function addChild({ component, editor }) {
      console.log('add-tree-child command triggered from script');
      if (!component || component.get('type') !== 'tree') {
        editor.Modal.open({ title: 'Error', content: 'Please select a tree component.' });
        return;
      }
      if (!selectedNodeId) {
        console.warn('No node selected, selectedNodeId is null');
        editor.Modal.open({ title: 'Error', content: 'Please select a node first.' });
        return;
      }
      try {
        let nodes = JSON.parse(component.getTrait('nodes').getValue() || '[]');
        console.log('Parsed nodes for addChild:', nodes);
        function findNodeAndAddChild(nodeArray) {
          for (let node of nodeArray) {
            if (node.id === selectedNodeId) {
              if (!node.children) node.children = [];
              node.children.push({
                id: 'node-' + Math.random().toString(36).substr(2, 9),
                title: 'New Child Node',
                children: []
              });
              console.log('Added child to node:', node);
              return true;
            }
            if (node.children && findNodeAndAddChild(node.children)) {
              return true;
            }
          }
          return false;
        }
        if (!findNodeAndAddChild(nodes)) {
          console.error('Selected node not found:', selectedNodeId);
          editor.Modal.open({ title: 'Error', content: 'Selected node not found.' });
          return;
        }
        component.getTrait('nodes').setValue(JSON.stringify(nodes));
        console.log('Updated nodes:', nodes);
        updateTree(component);
        editor.Modal.open({ title: 'Success', content: 'Child node added!' });
      } catch (e) {
        console.error('Error adding child:', e);
        editor.Modal.open({ title: 'Error', content: 'Failed to add child node.' });
      }
    }
    // Регистрация типа tree-node
    editor.Components.addType('tree-node', {
      model: {
        defaults: {
          type: 'tree-node',
          tagName: 'li',
          attributes: { class: 'tree-node', 'data-collapsed': 'false', 'data-node-id': '' },
          draggable: true,
          droppable: true,
          styles: \`
            .tree-node {
              margin: 4px 0;
            }
          \`
        }
      }
    });
    editor.Commands.add('add-tree-sibling', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        addSibling({ component, editor });
      }
    });
    editor.Commands.add('add-tree-child', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        addChild({ component, editor });
      }
    });
    if (model && model.getEl()) {
      console.log('Initial updateTree call');
      updateTree(model);
    }
    model.on('change:nodes', () => {
      console.log('Nodes trait changed, updating tree');
      updateTree(model);
    });
  `,
    styleConfig: {
      sectors: []
    }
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
</svg>
`,
    traits: [
      {
        id: 'slides',
        name: 'slides',
        label: 'Slides (JSON)',
        type: 'text',
        changeProp: true,
        value: '[{"content": "Slide 1"}, {"content": "Slide 2"}]',
        attributes: { readonly: true }
      },
      {
        id: 'newSlide',
        name: 'newSlide',
        label: 'New Slide Content',
        type: 'text',
        changeProp: true,
        value: ''
      },
      {
        id: 'addSlide',
        name: 'addSlide',
        label: 'Add Slide',
        type: 'button',
        command: 'add-slide',
        changeProp: true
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
      .carousel-wrapper {
        max-width: 600px;
        padding: 16px;
        background-color: var(--bg-color, #f7fafc);
        border: 2px solid var(--border-color, #e2e8f0);
        border-radius: 4px;
        position: relative;
        box-sizing: border-box;
        overflow: visible;
      }
      .carousel-slides {
        position: relative;
        overflow: hidden;
        height: 200px;
        width: 100%;
      }
      .carousel-slide {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: #e2e8f0;
        border-radius: 4px;
        text-align: center;
        line-height: 200px;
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
        left: 16px !important;
        top: 50%;
        transform: translateY(-50%);
        width: 32px;
        height: 32px;
        background-color: rgba(49, 130, 206, 0.7);
        border: none;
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
        right: 16px ;
        top: 50%;
        transform: translateY(-50%);
        width: 32px;
        height: 32px;
        background-color: rgba(49, 130, 206, 0.7);
        border: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background-color 0.2s;
        z-index: 10;
      }
      .carousel-prev:hover, .carousel-next:hover {
        background-color: rgba(49, 130, 206, 1);
      }
      // .carousel-prev {
      //   position: absolute;
      //   left: 16px !important;
      // }
      // .carousel-next {
      //   position: absolute;
      //   right: 16px ;
      // }
    `,
    script: `
      function updateCarousel(model) {
        console.log('updateCarousel called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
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
            let slides = JSON.parse(traits.find(t => t.getName() === 'slides')?.getValue() || '[{"content": "Slide 1"}, {"content": "Slide 2"}]');
            const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
            const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
            slidesEl.innerHTML = slides.map((slide, i) => \`<div class="carousel-slide\${i === 0 ? ' active' : ''}">\${slide.content}</div>\`).join('');
            wrapper.style.setProperty('--bg-color', bgColor);
            wrapper.style.setProperty('--border-color', borderColor);
            let currentIndex = 0;
            const slideEls = slidesEl.querySelectorAll('.carousel-slide');
            function showSlide(newIndex, direction) {
              if (slides.length <= 1) return; // Не пролистываем, если 1 слайд или меньше
              if (newIndex < 0) newIndex = slides.length - 1;
              if (newIndex >= slides.length) newIndex = 0;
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
            console.log('Carousel updated:', { slides, bgColor, borderColor });
          } else {
            console.error('Missing carousel elements:', { slidesEl, prevButton, nextButton });
          }
        } catch (e) {
          console.error('Error updating carousel:', e);
        }
      }
      if (model && model.getEl()) {
        updateCarousel(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updateCarousel(model);
      });
    `,
    styleConfig: { sectors: [] }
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
          tagName: 'button',
          attributes: { class: 'drawer-toggle' },
          content: 'Open Drawer'
        },
        {
          tagName: 'div',
          attributes: { class: 'drawer-content' },
          components: [
            {
              tagName: 'ul',
              attributes: { class: 'drawer-items' },
              components: [
                { tagName: 'li', content: 'Item 1' },
                { tagName: 'li', content: 'Item 2' }
              ]
            },
            {
              tagName: 'button',
              attributes: { class: 'drawer-add-button' },
              content:
                '<svg width="16" height="16" viewBox="0 0 16 16" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M8 2v12M2 8h12"/></svg>'
            }
          ]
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
        id: 'items',
        name: 'items',
        label: 'Items (JSON)',
        type: 'text',
        changeProp: true,
        value: '["Item 1", "Item 2"]',
        attributes: { readonly: true }
      },
      {
        id: 'newItem',
        name: 'newItem',
        label: 'New Item',
        type: 'text',
        changeProp: true,
        value: ''
      },
      {
        id: 'position',
        name: 'position',
        label: 'Position',
        type: 'select',
        options: [
          { value: 'left', label: 'Left' },
          { value: 'right', label: 'Right' }
        ],
        changeProp: true,
        value: 'left'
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
    .drawer-wrapper {
      max-width: 400px;
      padding: 16px;
      background-color: #f7fafc;
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      position: relative;
    }
    .drawer-toggle {
      padding: 8px 16px;
      background-color: #3182ce;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .drawer-toggle:hover {
      background-color: #2b6cb0;
    }
    .drawer-content {
      position: fixed;
      top: 0;
      width: 250px;
      height: 100%;
      background-color: var(--bg-color, #f7fafc);
      border: 2px solid var(--border-color, #e2e8f0);
      padding: 16px;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      z-index: 1000;
    }
    .drawer-content.right {
      right: 0;
      transform: translateX(100%);
    }
    .drawer-content.open {
      transform: translateX(0);
    }
    .drawer-items {
      list-style: none;
      padding: 0;
      margin: 0 0 12px 0;
      color: #4a5568;
    }
    .drawer-items li {
      padding: 8px 0;
    }
    .drawer-add-button {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 32px;
      height: 32px;
      background-color: #3182ce;
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .drawer-add-button:hover {
      background-color: #2b6cb0;
    }
  `,
    script: `
    function updateDrawer(model) {
      console.log('updateDrawer called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const toggleButton = wrapper.querySelector('.drawer-toggle');
        const contentEl = wrapper.querySelector('.drawer-content');
        const itemsEl = contentEl.querySelector('.drawer-items');
        const addButton = contentEl.querySelector('.drawer-add-button');
        if (toggleButton && contentEl && itemsEl && addButton) {
          let items = JSON.parse(traits.find(t => t.getName() === 'items')?.getValue() || '["Item 1", "Item 2"]');
          const position = traits.find(t => t.getName() === 'position')?.getValue() || 'left';
          const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          itemsEl.innerHTML = items.map(item => \`<li>\${item}</li>\`).join('');
          contentEl.classList.toggle('right', position === 'right');
          contentEl.style.setProperty('--bg-color', bgColor);
          wrapper.style.setProperty('--border-color', borderColor);
          toggleButton.addEventListener('click', () => {
            contentEl.classList.toggle('open');
            toggleButton.textContent = contentEl.classList.contains('open') ? 'Close Drawer' : 'Open Drawer';
            console.log('Drawer toggled:', contentEl.classList.contains('open') ? 'open' : 'closed');
          });
          addButton.addEventListener('click', () => {
            const newItem = traits.find(t => t.getName() === 'newItem')?.getValue()?.trim();
            if (newItem) {
              items = [...items, newItem];
              model.setTrait('items', JSON.stringify(items));
              model.setTrait('newItem', '');
              console.log('New item added:', newItem);
            } else {
              console.warn('No new item provided');
            }
          });
          console.log('Drawer updated:', { items, position, bgColor, borderColor });
        } else {
          console.error('Missing drawer elements');
        }
      } catch (e) {
        console.error('Error updating drawer:', e);
      }
    }
    if (model && model.getEl()) {
      updateDrawer(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateDrawer(model);
    });
  `,
    styleConfig: { sectors: [] }
  },
  // Panel
  {
    id: 'panel',
    type: 'panel',
    label: 'Panel',
    category: 'Data Visualization',
    content: {
      tagName: 'div',
      attributes: { class: 'panel-wrapper' },
      components: [
        {
          type: 'panel-card',
          attributes: { class: 'panel-card' },
          components: [
            {
              tagName: 'img',
              attributes: {
                src: 'https://via.placeholder.com/150',
                alt: 'Product'
              }
            },
            { tagName: 'h3', content: 'Product 1' },
            { tagName: 'p', content: 'Description' }
          ]
        },
        {
          type: 'panel-card',
          attributes: { class: 'panel-card' },
          components: [
            {
              tagName: 'img',
              attributes: {
                src: 'https://via.placeholder.com/150',
                alt: 'Product'
              }
            },
            { tagName: 'h3', content: 'Product 2' },
            { tagName: 'p', content: 'Description' }
          ]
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
</svg>
`,
    traits: [
      {
        id: 'columns',
        name: 'columns',
        label: 'Columns',
        type: 'number',
        changeProp: true,
        min: 1,
        max: 6,
        value: 2
      },
      {
        id: 'cards',
        name: 'cards',
        label: 'Cards (JSON)',
        type: 'text',
        changeProp: true,
        value:
          '[{"title": "Product 1", "description": "Description", "image": "https://via.placeholder.com/150"}, {"title": "Product 2", "description": "Description", "image": "https://via.placeholder.com/150"}]'
      },
      {
        id: 'addCard',
        name: 'addCard',
        label: 'Add Card',
        type: 'button',
        command: 'add-panel-card'
      }
    ],
    styles: `
    .panel-wrapper {
      display: grid;
      grid-template-columns: repeat(var(--columns, 2), 1fr);
      gap: 16px;
      padding: 16px;
      background-color: #f7fafc;
      border-radius: 4px;
    }
    .panel-card {
      background-color: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .panel-card img {
      max-width: 100%;
      height: auto;
      border-radius: 4px;
    }
    .panel-card h3 {
      margin: 12px 0 8px;
      font-size: 1.25rem;
      color: #2d3748;
    }
    .panel-card p {
      color: #4a5568;
      font-size: 0.875rem;
    }
  `,
    script: `
    function updatePanel(model) {
      console.log('updatePanel called:', model.changed);
      const wrapper = model.getEl();
      if (!wrapper) return;
      const columns = model.getTrait('columns')?.getValue() || 2;
      let cards = [];
      try {
        cards = JSON.parse(model.getTrait('cards')?.getValue() || '[]');
      } catch (e) {
        console.error('Error parsing cards JSON:', e);
        return;
      }
      wrapper.style.setProperty('--columns', columns);
      // Очистить существующие компоненты
      model.components().reset();
      // Добавить карточки как компоненты
      cards.forEach((card, index) => {
        model.append({
          type: 'panel-card',
          attributes: { class: 'panel-card' },
          components: [
            {
              tagName: 'img',
              attributes: {
                src: card.image || 'https://via.placeholder.com/150',
                alt: 'Product'
              }
            },
            {
              tagName: 'h3',
              content: card.title || 'Product ' + (index + 1)
            },
            {
              tagName: 'p',
              content: card.description || 'Description'
            }
          ]
        });
      });
    }
    function addCard({ component, editor }) {
      console.log('add-panel-card command triggered');
      if (!component) {
        editor.Modal.open({ title: 'Error', content: 'No panel selected.' });
        return;
      }
      const cardsTrait = component.getTrait('cards');
      if (!cardsTrait) {
        editor.Modal.open({ title: 'Error', content: 'Cards trait not found.' });
        return;
      }
      try {
        let cards = JSON.parse(cardsTrait.getValue() || '[]');
        cards.push({
          title: \`Product \${cards.length + 1}\`,
          description: 'Description',
          image: 'https://via.placeholder.com/150'
        });
        cardsTrait.setValue(JSON.stringify(cards));
        updatePanel(component);
        editor.Modal.open({ title: 'Success', content: \`Card \${cards.length} added!\` });
      } catch (e) {
        console.error('Error adding card:', e);
        editor.Modal.open({ title: 'Error', content: 'Failed to add card.' });
      }
    }
    editor.Commands.add('add-panel-card', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        addCard({ component, editor });
      }
    });
    if (model && model.getEl()) updatePanel(model);
    model.on('change:columns change:cards', () => updatePanel(model));
  `,
    styleConfig: {
      sectors: []
    }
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
          tagName: 'span',
          attributes: { class: 'button-link-icon' },
          content: ''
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
        id: 'icon',
        name: 'icon',
        type: 'select',
        label: 'Select Icon',
        changeProp: true,
        options: [
          { id: 'none', name: 'None', value: '' },
          {
            id: 'bell',
            name: 'Bell',
            value: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1C6.89543 1 6 1.89543 6 3V4H5C4.44772 4 4 4.44772 4 5V11C4 11.5523 4.44772 12 5 12H11C11.5523 12 12 11.5523 12 11V5C12 4.44772 11.5523 4 11 4H10V3C10 1.89543 9.10457 1 8 1ZM8 2C8.55228 2 9 2.44772 9 3V4H7V3C7 2.44772 7.44772 2 8 2ZM5 13H11C12.1046 13 13 12.1046 13 11V5C13 3.89543 12.1046 3 11 3H10V3C10 1.34315 8.65685 0 7 0C5.34315 0 4 1.34315 4 3V3H5C3.89543 3 3 3.89543 3 5V11C3 12.1046 3.89543 13 5 13Z" fill="white"/></svg>`
          },
          {
            id: 'star',
            name: 'Star',
            value: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.5L10.09 5.69L14.5 6.27L11.25 9.44L12.18 13.5L8 11.77L3.82 13.5L4.75 9.44L1.5 6.27L5.91 5.69L8 1.5Z" fill="white"/></svg>`
          }
        ],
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
}
.button-link:hover {
  filter: brightness(1.1);
}
.button-link-icon {
  min-width: 16px;
  min-height: 16px;
}
.button-link-icon svg {
  width: 16px;
  height: 16px;
  display: block;
}
.button-link-text {
  font-size: var(--text-font-size, 16px);
  color: var(--text-color, #ffffff);
}
.notification-count {
  display: inline-flex; /* Flex для центрирования */
  align-items: center; /* Вертикальное центрирование */
  justify-content: center; /* Горизонтальное центрирование */
  width: var(--badge-width, 24px); /* Синхронизировано с styleConfig */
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
  const icon = model.getTrait('icon')?.getValue() || '';
  const badgeValue = parseInt(model.getTrait('badge-value')?.getValue() || '14');
  const text = model.getTrait('text')?.getValue() || 'Add class';
  const axis = model.getTrait('axis')?.getValue() || 'right';
  
  // Обновление иконки
  const iconSpan = model.find('.button-link-icon')[0];
  if (iconSpan) {
    iconSpan.set('content', icon);
    console.log('Icon updated:', icon);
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
model.on('change:icon change:badge-value change:text change:axis', () => {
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
  // Label Text
  {
    id: 'label-text',
    type: 'label-text',
    label: 'Label Text',
    category: 'Content',
    content: {
      tagName: 'span',
      attributes: { class: 'label-text' },
      content: 'Label'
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
  align-items: center;
  justify-content: center;
  width: var(--width, 58px);
  height: var(--height, 34px);
  font-size: var(--font-size, 16px);
  color: var(--color, #4a5568);
  padding: 4px;
  border: none;
  border-radius: 4px;
  background-color: var(--background-color, transparent);
  box-sizing: border-box;
  text-align: center;
  overflow: hidden; /* Скрываем переполнение */
  text-overflow: ellipsis; /* Добавляем многоточие */
  white-space: nowrap; /* Запрещаем перенос текста */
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
      const fontSize = model.getTrait('fontSize')?.getValue() || 16;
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
              default: 16,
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
    category: 'Form',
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
          }
        },
        {
          tagName: 'img',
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
  height: auto;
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
    container.style.height = 'auto';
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
    category: 'Data Visualization',
    content: {
      tagName: 'div',
      attributes: { class: 'grouper-wrapper' },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'grouper-content' },
          components: [
            {
              tagName: 'p',
              content: 'Sample Text',
              attributes: { class: 'grouper-sample' },
              draggable: true,
              droppable: false
            },
            {
              tagName: 'button',
              content: 'Sample Button',
              attributes: { class: 'grouper-sample-button' },
              draggable: true,
              droppable: false
            }
          ],
          draggable: true,
          droppable: true
        }
      ]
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
        id: 'groupName',
        name: 'groupName',
        label: 'Group Name',
        type: 'text',
        changeProp: true,
        value: 'My Group'
      },
      {
        id: 'layout',
        name: 'layout',
        label: 'Layout',
        type: 'select',
        changeProp: true,
        options: [
          {
            id: 'flex',
            name: 'Flex',
            value: ''
          },
          {
            id: 'grid',
            name: 'Grid',
            value: ''
          }
        ],
        value: 'flex'
      },
      {
        id: 'ungroup',
        name: 'ungroup',
        label: 'Ungroup',
        type: 'button',
        command: 'ungroup-components'
      }
    ],
    styles: `
    .grouper-wrapper {
      padding: 16px;
      border: 2px dashed #616161;
      border-radius: 4px;
      background-color: #121212;
      min-height: 100px;
      width: 100%;
      box-sizing: border-box;
    }
    .grouper-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .grouper-content.grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      gap: 8px;
    }
    .grouper-sample {
      color: #e0e0e0;
      font-family: 'Roboto', sans-serif;
      margin: 0;
    }
    .grouper-sample-button {
      padding: 8px 16px;
      background-color: #424242;
      color: #e0e0e0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-family: 'Roboto', sans-serif;
    }
    .grouper-sample-button:hover {
      background-color: #616161;
    }
  `,
    script: `
    function updateGrouper(model) {
      console.log('updateGrouper called:', model.changed);
      const wrapper = model.getEl();
      const content = wrapper.querySelector('.grouper-content');
      if (!wrapper || !content) {
        console.error('Wrapper or content element not found');
        return;
      }
      const layout = model.getTrait('layout')?.getValue() || 'flex';
      console.log('Applying layout:', layout);
      content.classList.remove('flex', 'grid');
      content.classList.add(layout);
      const groupName = model.getTrait('groupName')?.getValue() || 'Unnamed Group';
      wrapper.setAttribute('data-group-name', groupName);
      console.log('Updated group name:', groupName);
    }
    function ungroupComponents({ component, editor }) {
      console.log('ungroup-components command triggered');
      if (!component || component.get('type') !== 'grouper') {
        editor.Modal.open({ title: 'Error', content: 'Please select a Grouper component.' });
        return;
      }
      const content = component.find('.grouper-content')[0];
      if (!content) {
        console.error('Content element not found');
        editor.Modal.open({ title: 'Error', content: 'Content element not found.' });
        return;
      }
      const parent = component.parent();
      const components = content.components().models.slice();
      console.log('Components to ungroup:', components.length);
      components.forEach(comp => {
        parent.append(comp.clone());
      });
      component.remove();
      editor.Modal.open({ title: 'Success', content: 'Group ungrouped successfully!' });
    }
    editor.Commands.add('ungroup-components', {
      run: (editor, sender, options = {}) => {
        const component = options.component || editor.getSelected();
        ungroupComponents({ component, editor });
      }
    });
    if (model && model.getEl()) {
      console.log('Initial updateGrouper call');
      updateGrouper(model);
    }
    model.on('change:layout change:groupName', () => {
      console.log('Trait changed, updating grouper');
      updateGrouper(model);
    });
  `,
    styleConfig: {
      sectors: []
    }
  }
];

const registeredTypes = new Set<string>();

const addTraitIfNotExists = (traits, newTrait) => {
  if (!traits.some((t) => t.name === newTrait.name)) traits.push(newTrait);
  return traits;
};

// Конфигурация трейтов для типов компонентов
const traitConfigs = {
  panel: [
    {
      id: 'columns',
      name: 'columns',
      type: 'number',
      label: 'Columns',
      changeProp: true,
      min: 1,
      max: 6,
      value: 2
    },
    {
      id: 'cards',
      name: 'cards',
      label: 'Cards (JSON)',
      type: 'text',
      changeProp: true,
      value:
        '[{"title": "Product 1", "description": "Description", "image": "https://via.placeholder.com/150"}]'
    },
    {
      id: 'addCard',
      name: 'addCard',
      label: 'Add Card',
      type: 'button',
      command: 'add-panel-card'
    }
  ]
};

// Конфигурация команд
const commandConfigs = {
  // Фрагмент для commandConfigs
  'custom-select': {
    'edit-options': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component || component.get('type') !== 'custom-select') {
        return editor.Modal.open({
          title: 'Error',
          content: 'Please select a Custom Select component.'
        });
      }
      const optionsTrait = component.getTrait('options');
      if (!optionsTrait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Options trait not found.'
        });
      let options;
      try {
        options = JSON.parse(optionsTrait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid options data.'
        });
      }
      const modalContent = document.createElement('div');
      modalContent.innerHTML = `
      <style>
        .option-row { display: flex; gap: 10px; margin-bottom: 10px; align-items: center; }
        .option-row input { flex: 1; padding: 5px; }
        .option-row button { padding: 5px 10px; cursor: pointer; }
        #add-option { margin-top: 10px; padding: 5px 10px; cursor: pointer; }
        #options-list { max-height: 300px; overflow-y: auto; }
      </style>
      <div id="options-list"></div>
      <button id="add-option">Add Option</button>
    `;
      const optionsList = modalContent.querySelector('#options-list');
      const renderOptions = () => {
        optionsList.innerHTML = '';
        options.forEach((opt, index) => {
          const row = document.createElement('div');
          row.className = 'option-row';
          row.innerHTML = `
          <input type="text" class="option-value" value="${opt.value}" placeholder="Value" />
          <input type="text" class="option-label" value="${opt.label}" placeholder="Label" />
          <button class="remove-option">Remove</button>
        `;
          row.querySelector('.option-value').addEventListener('input', (e) => {
            options[index].value = e.target.value;
          });
          row.querySelector('.option-label').addEventListener('input', (e) => {
            options[index].label = e.target.value;
          });
          row.querySelector('.remove-option').addEventListener('click', () => {
            options.splice(index, 1);
            renderOptions();
          });
          optionsList.appendChild(row);
        });
      };
      modalContent
        .querySelector('#add-option')
        .addEventListener('click', () => {
          options.push({
            value: `option${options.length + 1}`,
            label: `Option ${options.length + 1}`
          });
          renderOptions();
        });
      renderOptions();
      editor.Modal.open({
        title: 'Edit Select Options',
        content: modalContent
      }).once('ok', () => {
        try {
          optionsTrait.setValue(JSON.stringify(options));
          component.view.render();
          editor.Modal.open({
            title: 'Success',
            content: 'Options updated successfully!'
          });
        } catch (e) {
          editor.Modal.open({
            title: 'Error',
            content: 'Failed to save options.'
          });
        }
      });
    }
  },
  'mui-upload': {
    'trigger-upload': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component || component.get('type') !== 'mui-upload') {
        return editor.Modal.open({
          title: 'Error',
          content: 'Please select an Upload component.'
        });
      }
      const input = component.getEl().querySelector('.mui-upload-input');
      if (!input)
        return editor.Modal.open({
          title: 'Error',
          content: 'Input element not found.'
        });
      const testInput = Object.assign(document.createElement('input'), {
        type: 'file',
        accept: '*/*',
        multiple: false
      });
      document.body.appendChild(testInput);
      testInput.addEventListener('change', (event) => {
        input.files = event.target.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        testInput.remove();
      });
      testInput.click();
    }
  },
  'mui-download': {
    'trigger-upload-file': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component || component.get('type') !== 'mui-download') {
        return editor.Modal.open({
          title: 'Error',
          content: 'Please select a Download component.'
        });
      }
      const input = component.getEl().querySelector('.mui-download-input');
      if (!input)
        return editor.Modal.open({
          title: 'Error',
          content: 'Input element not found in Download component.'
        });
      const testInput = Object.assign(document.createElement('input'), {
        type: 'file',
        accept: input.accept || '*/*',
        multiple: component.getTrait('multiple')?.getValue() || false
      });
      document.body.appendChild(testInput);
      testInput.addEventListener('change', (event) => {
        input.files = event.target.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        testInput.remove();
      });
      testInput.click();
    }
  },
  'view-document': {
    'trigger-upload': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component)
        return editor.Modal.open({
          title: 'Error',
          content: 'Please select a view-document component.'
        });
      const input = component.getEl().querySelector('.view-document-input');
      if (!input)
        return editor.Modal.open({
          title: 'Error',
          content: 'Input element not found in view-document.'
        });
      const testInput = Object.assign(document.createElement('input'), {
        type: 'file',
        accept:
          input.accept || 'application/pdf,.pdf,image/png,image/jpeg,image/gif',
        multiple: input.multiple
      });
      document.body.appendChild(testInput);
      testInput.addEventListener('change', (event) => {
        input.files = event.target.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        testInput.remove();
      });
      testInput.click();
    }
  },
  carousel: {
    'add-slide': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component)
        return editor.Modal.open({
          title: 'Error',
          content: 'No carousel component selected.'
        });
      const slidesTrait = component.getTrait('slides');
      const newSlideTrait = component.getTrait('newSlide');
      if (!slidesTrait || !newSlideTrait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Required traits not found.'
        });
      let slides;
      try {
        slides = JSON.parse(slidesTrait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid slides data.'
        });
      }
      const newSlideContent = newSlideTrait.getValue()?.trim();
      if (!newSlideContent)
        return editor.Modal.open({
          title: 'Warning',
          content: 'Please provide content for the new slide.'
        });
      slides.push({ content: newSlideContent });
      slidesTrait.setValue(JSON.stringify(slides));
      newSlideTrait.setValue('');
      component.view.render();
      executeScript(component, config.script);
      editor.Modal.open({
        title: 'Success',
        content: `Slide ${slides.length} added successfully!`
      });
    }
  },
  list: {
    'add-list-item': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component)
        return editor.Modal.open({
          title: 'Error',
          content: 'No list component selected.'
        });
      const trait = component.getTrait('items');
      if (!trait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Items trait not found.'
        });
      let items;
      try {
        items = JSON.parse(trait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid items data.'
        });
      }
      items.push(`Item ${items.length + 1}`);
      trait.setValue(JSON.stringify(items));
      component.view.render();
      executeScript(component, config.script);
      editor.Modal.open({
        title: 'Success',
        content: `Item ${items.length} added successfully!`
      });
    }
  },
  tabs: {
    'add-tab': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component)
        return editor.Modal.open({
          title: 'Error',
          content: 'No tabs component selected.'
        });
      const trait = component.getTrait('tabs');
      if (!trait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Tabs trait not found.'
        });
      let tabs;
      try {
        tabs = JSON.parse(trait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid tabs data.'
        });
      }
      tabs.push({
        name: `Tab ${tabs.length + 1}`,
        content: `Content for Tab ${tabs.length + 1}`
      });
      trait.setValue(JSON.stringify(tabs));
      component.view.render();
      executeScript(component, config.script);
      editor.Modal.open({
        title: 'Success',
        content: `Tab ${tabs.length} added successfully!`
      });
    }
  },
  tree: {
    'add-tree-sibling': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component || component.get('type') !== 'tree') {
        return editor.Modal.open({
          title: 'Error',
          content: 'No tree component selected.'
        });
      }
      const trait = component.getTrait('nodes');
      if (!trait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Nodes trait not found.'
        });
      let nodes;
      try {
        nodes = JSON.parse(trait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid nodes data.'
        });
      }
      nodes.push({
        id: 'node-' + Math.random().toString(36).substr(2, 9),
        title: `Node ${nodes.length + 1}`,
        children: []
      });
      trait.setValue(JSON.stringify(nodes));
      component.view.render();
      executeScript(component, config.script);
      editor.Modal.open({
        title: 'Success',
        content: `Node ${nodes.length} added successfully!`
      });
    },
    'add-tree-child': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component || component.get('type') !== 'tree') {
        return editor.Modal.open({
          title: 'Error',
          content: 'No tree component selected.'
        });
      }
      const trait = component.getTrait('nodes');
      if (!trait)
        return editor.Modal.open({
          title: 'Error',
          content: 'Nodes trait not found.'
        });
      let nodes;
      try {
        nodes = JSON.parse(trait.getValue() || '[]');
      } catch (e) {
        return editor.Modal.open({
          title: 'Error',
          content: 'Invalid nodes data.'
        });
      }
      const selectedNode = component
        .getEl()
        .querySelector('.tree-node-content.selected');
      if (!selectedNode)
        return editor.Modal.open({
          title: 'Error',
          content: 'Please select a node first.'
        });
      const nodeId = selectedNode
        .closest('.tree-node')
        .getAttribute('data-node-id');
      const findNodeAndAddChild = (nodeArray) => {
        for (let node of nodeArray) {
          if (node.id === nodeId) {
            node.children = node.children || [];
            node.children.push({
              id: 'node-' + Math.random().toString(36).substr(2, 9),
              title: `Child ${node.children.length + 1}`,
              children: []
            });
            return true;
          }
          if (node.children && findNodeAndAddChild(node.children)) return true;
        }
        return false;
      };
      if (!findNodeAndAddChild(nodes))
        return editor.Modal.open({
          title: 'Error',
          content: 'Selected node not found.'
        });
      trait.setValue(JSON.stringify(nodes));
      component.view.render();
      executeScript(component, config.script);
      editor.Modal.open({
        title: 'Success',
        content: 'Child node added successfully!'
      });
    }
  },
  'road-map': {
    'add-milestone': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component)
        return editor.Modal.open({
          title: 'Error',
          content: 'No road-map component selected.'
        });
      const traits = component.getTraits();
      const milestoneNumbers = traits
        .filter((t) => t.getName().match(/milestone(\d+)/))
        .map((t) => parseInt(t.getName().match(/milestone(\d+)/)?.[1] || '0'))
        .filter((n) => !isNaN(n));
      const nextMilestoneNum = Math.max(...milestoneNumbers, 0) + 1;
      const newTraits = [
        {
          id: `milestone${nextMilestoneNum}-title`,
          name: `milestone${nextMilestoneNum}-title`,
          label: `Milestone ${nextMilestoneNum} Title`,
          type: 'text',
          changeProp: true,
          value: `Milestone ${nextMilestoneNum}`
        },
        {
          id: `milestone${nextMilestoneNum}-description`,
          name: `milestone${nextMilestoneNum}-description`,
          label: `Milestone ${nextMilestoneNum} Description`,
          type: 'text',
          changeProp: true,
          value: 'Description'
        },
        {
          id: `milestone${nextMilestoneNum}-date`,
          name: `milestone${nextMilestoneNum}-date`,
          label: `Milestone ${nextMilestoneNum} Date`,
          type: 'text',
          changeProp: true,
          value: '2025-01-01'
        },
        {
          id: `milestone${nextMilestoneNum}-completed`,
          name: `milestone${nextMilestoneNum}-completed`,
          label: `Milestone ${nextMilestoneNum} Completed`,
          type: 'checkbox',
          changeProp: true,
          value: false
        },
        {
          id: `remove-milestone-${nextMilestoneNum}`,
          name: `remove-milestone-${nextMilestoneNum}`,
          label: `Remove Milestone ${nextMilestoneNum}`,
          type: 'button',
          command: `remove-milestone-${nextMilestoneNum}`
        }
      ];
      if (
        newTraits.some((t) =>
          traits.some((existing) => existing.getName() === t.name)
        )
      ) {
        return editor.Modal.open({
          title: 'Error',
          content: `Duplicate trait names detected.`
        });
      }
      newTraits.forEach((t) => component.addTrait(t));
      const timeline = component.find('.timeline')[0];
      if (!timeline)
        return editor.Modal.open({
          title: 'Error',
          content: 'Timeline element not found.'
        });
      timeline.append({
        tagName: 'div',
        attributes: {
          class: 'timeline-item',
          'data-milestone-num': nextMilestoneNum
        },
        components: [
          {
            tagName: 'div',
            attributes: { class: 'timeline-opposite' },
            content: '2025-01-01'
          },
          {
            tagName: 'div',
            attributes: { class: 'timeline-separator' },
            components: [
              { tagName: 'div', attributes: { class: 'timeline-connector' } },
              { tagName: 'div', attributes: { class: 'timeline-dot' } },
              { tagName: 'div', attributes: { class: 'timeline-connector' } }
            ]
          },
          {
            tagName: 'div',
            attributes: { class: 'timeline-content' },
            components: [
              {
                tagName: 'h3',
                attributes: { class: 'timeline-title' },
                content: `Milestone ${nextMilestoneNum}`
              },
              {
                tagName: 'p',
                attributes: { class: 'timeline-description' },
                content: 'Description'
              }
            ]
          }
        ]
      });
      editor.Commands.add(`remove-milestone-${nextMilestoneNum}`, {
        run: (editor, sender, { component } = {}) => {
          component = component || editor.getSelected();
          if (!component)
            return editor.Modal.open({
              title: 'Error',
              content: 'No component selected.'
            });
          const traits = component.getTraits();
          const milestoneTraits = traits.filter(
            (t) =>
              t.getName().startsWith(`milestone${nextMilestoneNum}`) ||
              t.getName() === `remove-milestone-${nextMilestoneNum}`
          );
          if (!milestoneTraits.length)
            return editor.Modal.open({
              title: 'Warning',
              content: `No traits found for milestone ${nextMilestoneNum}.`
            });
          milestoneTraits.forEach((t) => component.removeTrait(t.getName()));
          const timeline = component.find('.timeline')[0];
          if (timeline) {
            const milestone = timeline.find(
              `.timeline-item[data-milestone-num="${nextMilestoneNum}"]`
            )[0];
            if (milestone) milestone.remove();
            else
              return editor.Modal.open({
                title: 'Warning',
                content: `Milestone ${nextMilestoneNum} not found in the timeline.`
              });
          } else {
            return editor.Modal.open({
              title: 'Error',
              content: 'Timeline element not found.'
            });
          }
          const remainingMilestoneNumbers = Object.keys(
            traits
              .filter((t) => t.getName().startsWith('milestone'))
              .reduce((acc, t) => {
                const num = parseInt(
                  t.getName().match(/milestone(\d+)/)?.[1] || '0'
                );
                if (!isNaN(num)) acc[num] = true;
                return acc;
              }, {})
          )
            .map(Number)
            .filter((n) => !isNaN(n));
          remainingMilestoneNumbers.forEach((num, index) => {
            const milestone = timeline.find(
              `.timeline-item[data-milestone-num="${num}"]`
            )[0];
            if (milestone)
              milestone.setAttributes({ 'data-milestone-num': index + 1 });
          });
          component.view.render();
        }
      });
      component.view.render();
      editor.Modal.open({
        title: 'Success',
        content: `Milestone ${nextMilestoneNum} added successfully!`
      });
    }
  },
  chart: {
    'add-point': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component) return;
      try {
        const addPointMatch = config.script?.match(
          /function addPoint\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
        );
        if (!addPointMatch) return;
        const scriptFn = new Function(
          'editor',
          'component',
          `${addPointMatch[0]} return addPoint({ component });`
        );
        scriptFn.call(this, editor, component);
      } catch (error) {
        console.error(`Error executing add-point for ${config.type}:`, error);
      }
    },
    'remove-point': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component) return;
      try {
        const removePointMatch = config.script?.match(
          /function removePoint\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
        );
        if (!removePointMatch) return;
        const scriptFn = new Function(
          'editor',
          'component',
          `${removePointMatch[0]} return removePoint({ component });`
        );
        scriptFn.call(this, editor, component);
      } catch (error) {
        console.error(
          `Error executing remove-point for ${config.type}:`,
          error
        );
      }
    }
  },
  table: {
    'add-row': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component) return;
      try {
        const addRowMatch = config.script?.match(
          /function addRow\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
        );
        if (!addRowMatch) return;
        const scriptFn = new Function(
          'editor',
          'component',
          `${addRowMatch[0]} return addRow({ component, editor });`
        );
        scriptFn.call(this, editor, component);
      } catch (error) {
        console.error(`Error executing add-row for ${config.type}:`, error);
      }
    },
    'add-column': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component) return;
      try {
        const addColumnMatch = config.script?.match(
          /function addColumn\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
        );
        if (!addColumnMatch) return;
        const scriptFn = new Function(
          'editor',
          'component',
          `${addColumnMatch[0]} return addColumn({ component });`
        );
        scriptFn.call(this, editor, component);
      } catch (error) {
        console.error(`Error executing add-column for ${config.type}:`, error);
      }
    },
    'remove-column': (editor, sender, { component } = {}) => {
      component = component || editor.getSelected();
      if (!component) return;
      try {
        const removeColumnMatch = config.script?.match(
          /function removeColumn\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
        );
        if (!removeColumnMatch) return;
        const scriptFn = new Function(
          'editor',
          'component',
          `${removeColumnMatch[0]} return removeColumn({ component });`
        );
        scriptFn.call(this, editor, component);
      } catch (error) {
        console.error(
          `Error executing remove-column for ${config.type}:`,
          error
        );
      }
    }
  }
};

const applyInitialStyles = (model, styleConfig) => {
  if (!styleConfig?.sectors) {
    console.warn('No styleConfig sectors found for model:', model.get('type'));
    return;
  }

  if (model.get('type') === 'counter') {
    console.log('Processing styles for Counter component');
    const stylesBySelector = {};

    // Группируем стили по селекторам
    styleConfig.sectors.forEach((sector) => {
      sector.properties.forEach((prop) => {
        if (prop.default !== undefined) {
          let value = prop.default;
          if (prop.type === 'number' && prop.units) {
            const match = String(prop.default).match(/^(-?\d*\.?\d*)(\D+)?$/);
            if (match && match[1] && !match[2]) {
              value = `${match[1]}${prop.units[0] || ''}`;
            }
          }
          const selector = prop.selector || '.counter-wrapper';
          if (!stylesBySelector[selector]) {
            stylesBySelector[selector] = {};
          }
          stylesBySelector[selector][prop.property] = value;
        }
      });
    });

    console.log('Styles by selector:', stylesBySelector);

    // Применяем стили
    Object.entries(stylesBySelector).forEach(([selector, styles]) => {
      console.log(`Applying styles to "${selector}":`, styles);
      if (selector === '.counter-wrapper') {
        model.addStyle(styles);
        console.log('Applied styles to .counter-wrapper');
      } else {
        const selectors = selector.split(',').map((s) => s.trim());
        selectors.forEach((sel) => {
          const components = model.find(sel);
          if (components.length > 0) {
            components.forEach((comp) => {
              comp.setStyle({ ...comp.getStyle(), ...styles });
              console.log(`Applied styles to component "${sel}"`);
            });
          } else {
            console.warn(`No components found for selector "${sel}"`);
            const elements = model.getEl()?.querySelectorAll(sel);
            if (elements?.length) {
              elements.forEach((el) => {
                Object.entries(styles).forEach(([prop, value]) => {
                  el.style.setProperty(
                    prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`),
                    value
                  );
                });
              });
              console.log(`Applied styles to DOM elements "${sel}"`);
            } else {
              let cssRule = `${sel} { `;
              Object.entries(styles).forEach(([prop, value]) => {
                cssRule += `${prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${value}; `;
              });
              cssRule += '}';
              model.addStyle(cssRule);
              console.log(`Added CSS rule for "${sel}"`);
            }
          }
        });
      }
    });
  } else {
    console.log(
      `Processing styles for non-Counter component: ${model.get('type')}`
    );
    const styles = {};
    styleConfig.sectors.forEach((sector) => {
      sector.properties.forEach((prop) => {
        if (prop.default) {
          let value = prop.default;
          if (prop.type === 'number' && prop.units) {
            const match = String(prop.default).match(/^(-?\d*\.?\d*)(\D+)?$/);
            if (match && match[1] && !match[2]) {
              value = `${match[1]}${prop.units[0] || ''}`;
            }
          }
          styles[prop.property] = value;
        }
      });
    });
    model.addStyle(styles);
    console.log('Applied styles to root element for non-Counter:', styles);
  }
};

const executeScript = (model, script, context = model.view.el) => {
  if (!script) return;
  try {
    new Function('model', script).call(context, model);
  } catch (error) {
    console.error(`Script error in ${model.get('type')}:`, error);
    alert(`Failed to execute script for ${model.get('type')}. Check console.`);
  }
};

export function registerComponents(editor) {
  const registeredTypes = new Set();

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

    // Подготовка трейтов
    let traits = config.traits || [];
    if (traitConfigs[config.type]) {
      traitConfigs[config.type].forEach((trait) => {
        traits = addTraitIfNotExists(traits, trait);
      });
    }

    // Регистрация компонента
    editor.Components.addType(config.type, {
      model: {
        defaults: {
          type: config.type,
          tagName: isComponentContent(config.content)
            ? config.content.tagName
            : 'div',
          draggable: config.type === 'grid-cell' ? '.grid' : true,
          droppable: ['grid', 'row', 'column', 'panel', 'grid-cell'].includes(
            config.type
          ),
          attributes: isComponentContent(config.content)
            ? config.content.attributes || { class: config.type }
            : { class: config.type },
          components: isComponentContent(config.content)
            ? config.content.components
            : undefined,
          content: isComponentContent(config.content)
            ? config.content.content
            : undefined,
          traits,
          styles: config.styles
        },
        init() {
          applyInitialStyles(this, config.styleConfig);

          // Регистрация команд
          if (commandConfigs[config.type]) {
            Object.entries(commandConfigs[config.type]).forEach(
              ([name, command]) => {
                editor.Commands.add(name, command);
              }
            );
          }

          if (config.type === 'button-link') {
            const updateButtonLink = (model) => {
              console.log('updateButtonLink called:', model.changed);
              const button = model.getEl();
              if (!button) {
                console.error('No button element');
                return;
              }
              const icon = model.getTrait('icon')?.getValue() || '';
              const badgeValue = parseInt(
                model.getTrait('badge-value')?.getValue() || '0'
              );
              const text = model.getTrait('text')?.getValue() || 'Add class';
              const axis = model.getTrait('axis')?.getValue() || 'right';

              // Обновление иконки
              const iconSpan = model.find('.button-link-icon')[0];
              if (iconSpan) {
                iconSpan.set('content', icon);
                console.log('Icon updated:', icon);
              }

              // Обновление текста
              const textSpan = model.find('.button-link-text')[0];
              if (textSpan && textSpan.getEl()) {
                textSpan.set('content', text);
                console.log('Text updated:', text);
              }

              // Обновление счетчика
              const countSpan = model.find('.notification-count')[0];
              if (countSpan && countSpan.getEl()) {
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
              button.classList.remove(
                'axis-left',
                'axis-right',
                'axis-top',
                'axis-bottom'
              );
              button.classList.add('axis-' + axis);
              console.log('Axis updated:', axis);

              // Обновление стилей для .button-link
              const styles = model.getStyle() || {};
              if (styles['background-color']) {
                button.style.backgroundColor = styles['background-color'];
              }
              if (styles['border-color']) {
                button.style.borderColor = styles['border-color'];
              }
              if (styles['border-style']) {
                button.style.borderStyle = styles['border-style'];
              }
              if (styles['border-width']) {
                button.style.borderWidth = styles['border-width'];
              }
              if (styles['width']) {
                button.style.width = styles['width'];
              }
              if (styles['height']) {
                button.style.height = styles['height'];
              }
              if (styles['min-width']) {
                button.style.minWidth = styles['min-width'];
              }
              if (styles['min-height']) {
                button.style.minHeight = styles['min-height'];
              }
              if (styles['max-width']) {
                button.style.maxWidth = styles['max-width'];
              }
              if (styles['max-height']) {
                button.style.maxHeight = styles['max-height'];
              }

              // Обновление стилей для .button-link-text
              const textStyles = model.getStyle('.button-link-text') || {};
              if (textSpan && textSpan.getEl()) {
                if (textStyles['font-size']) {
                  textSpan.getEl().style.fontSize = textStyles['font-size'];
                }
                if (textStyles['color']) {
                  textSpan.getEl().style.color = textStyles['color'];
                }
              }

              // Обновление стилей для .notification-count
              const badgeStyles = model.getStyle('.notification-count') || {};
              if (countSpan && countSpan.getEl()) {
                if (badgeStyles['background-color']) {
                  countSpan.getEl().style.backgroundColor =
                    badgeStyles['background-color'];
                }
                if (badgeStyles['font-size']) {
                  countSpan.getEl().style.fontSize = badgeStyles['font-size'];
                }
                if (badgeStyles['color']) {
                  countSpan.getEl().style.color = badgeStyles['color'];
                }
                if (badgeStyles['width']) {
                  countSpan.getEl().style.width = badgeStyles['width'];
                }
                if (badgeStyles['height']) {
                  countSpan.getEl().style.height = badgeStyles['height'];
                }
              }
              console.log('Styles updated:', {
                styles,
                textStyles,
                badgeStyles
              });
            };

            // Первоначальный вызов
            updateButtonLink(this);

            // Слушатели изменений
            this.on(
              'change:icon change:badge-value change:text change:axis',
              () => {
                console.log('Trait changed:', this.changed);
                updateButtonLink(this);
              }
            );
            this.on('style:property:change', () => {
              console.log('Style property changed');
              updateButtonLink(this);
            });
          }

          // Фрагмент для model.init в addType('custom-select')
          if (config.type === 'custom-select') {
            this.on(
              'change:options change:placeholder change:disabled change:multiple',
              (model, value, opts) => {
                const selectEl = model.getEl();
                if (!selectEl) return;
                if (opts.property === 'options') {
                  let options = [];
                  try {
                    options = JSON.parse(value || '[]');
                  } catch (e) {
                    console.error('Invalid options JSON:', e);
                    return;
                  }
                  const multiple = model.get('multiple') || false;
                  const placeholder =
                    model.get('placeholder') || 'Select an option';
                  const displayPlaceholder =
                    placeholder.length > 5
                      ? placeholder.slice(0, 5) + '...'
                      : placeholder;
                  const allOptions = multiple
                    ? options
                    : [
                        {
                          value: '',
                          label: displayPlaceholder,
                          disabled: true,
                          selected: true
                        },
                        ...options
                      ];
                  while (selectEl.firstChild)
                    selectEl.removeChild(selectEl.firstChild);
                  allOptions.forEach((opt) => {
                    const optionEl = document.createElement('option');
                    optionEl.value = opt.value;
                    optionEl.text = opt.label;
                    if (opt.disabled) optionEl.disabled = true;
                    if (opt.selected) optionEl.selected = true;
                    selectEl.appendChild(optionEl);
                  });
                } else if (opts.property === 'placeholder') {
                  const multiple = model.get('multiple') || false;
                  if (!multiple) {
                    const firstOption =
                      selectEl.querySelector('option:first-child');
                    if (firstOption) {
                      const displayPlaceholder =
                        value.length > 5 ? value.slice(0, 5) + '...' : value;
                      firstOption.text = displayPlaceholder;
                    }
                  }
                } else if (opts.property === 'disabled') {
                  selectEl.disabled = value;
                } else if (opts.property === 'multiple') {
                  selectEl.multiple = value;
                  if (value) {
                    selectEl.setAttribute('size', selectEl.options.length || 3);
                    const firstOption =
                      selectEl.querySelector('option:first-child');
                    if (firstOption && firstOption.disabled)
                      firstOption.remove();
                  } else {
                    selectEl.removeAttribute('size');
                    let options = [];
                    try {
                      options = JSON.parse(model.get('options') || '[]');
                    } catch (e) {
                      console.error('Invalid options JSON:', e);
                      return;
                    }
                    const placeholder =
                      model.get('placeholder') || 'Select an option';
                    const displayPlaceholder =
                      placeholder.length > 5
                        ? placeholder.slice(0, 5) + '...'
                        : placeholder;
                    const allOptions = [
                      {
                        value: '',
                        label: displayPlaceholder,
                        disabled: true,
                        selected: true
                      },
                      ...options
                    ];
                    while (selectEl.firstChild)
                      selectEl.removeChild(selectEl.firstChild);
                    allOptions.forEach((opt) => {
                      const optionEl = document.createElement('option');
                      optionEl.value = opt.value;
                      optionEl.text = opt.label;
                      if (opt.disabled) optionEl.disabled = true;
                      if (opt.selected) optionEl.selected = true;
                      selectEl.appendChild(optionEl);
                    });
                  }
                }
                model.view.render();
              }
            );
          }

          // Специфичная инициализация
          if (config.type === 'mui-download') {
            this.set('files', []);
            this.updateFileDisplay = (component) => {
              const elements = {
                fileName: component
                  .getEl()
                  .querySelector('.mui-download-file-name'),
                fileSize: component
                  .getEl()
                  .querySelector('.mui-download-file-size'),
                removeBtn: component
                  .getEl()
                  .querySelector('.mui-download-remove-btn'),
                addBtn: component.getEl().querySelector('.mui-download-add-btn')
              };
              if (Object.values(elements).some((el) => !el)) return;
              const files = component.get('files') || [];
              elements.fileName.textContent = files.length
                ? files[0].name
                : 'File name';
              elements.fileSize.textContent = files.length
                ? `${(files[0].size / (1024 * 1024)).toFixed(2)} MB`
                : '';
              elements.removeBtn.style.display = files.length
                ? 'inline-block'
                : 'none';
              elements.addBtn.disabled = !component
                .getTrait('multiple')
                ?.getValue();
            };
            this.on('change:multiple', (model, value) => {
              const input = model.getEl().querySelector('.mui-download-input');
              if (input) input.multiple = value;
              this.updateFileDisplay(model);
              model.view.render();
            });
          }
          if (config.type === 'tree') {
            editor.Components.addType('tree-node', {
              model: {
                defaults: {
                  type: 'tree-node',
                  tagName: 'li',
                  attributes: {
                    class: 'tree-node',
                    'data-collapsed': 'false',
                    'data-node-id': ''
                  },
                  draggable: true,
                  droppable: true
                }
              }
            });
          }

          if (config.type === 'panel') {
            editor.Components.addType('panel-card', {
              model: {
                defaults: {
                  type: 'panel-card',
                  tagName: 'div',
                  attributes: { class: 'panel-card' },
                  components: [
                    {
                      tagName: 'img',
                      attributes: {
                        src: 'https://via.placeholder.com/150',
                        alt: 'Product'
                      }
                    },
                    { tagName: 'h3', content: 'Product' },
                    { tagName: 'p', content: 'Description' }
                  ],
                  draggable: '.panel-wrapper',
                  droppable: false,
                  selectable: true,
                  editable: true
                }
              }
            });
          }

          // Обработка изменений трейтов
          traits.forEach((trait) => {
            if (trait.changeProp) {
              this.on(`change:${trait.name}`, (model, value) => {
                const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
                model.addAttributes({ [attrName]: value });

                if (config.type === 'range') {
                  if (trait.name === 'type') {
                    const wrapper = model.getEl();
                    wrapper.classList.toggle(
                      'filled-text',
                      value === 'filled-text'
                    );
                    if (
                      value !== 'filled-text' &&
                      model.find('.range-input')[0]
                    ) {
                      const input = model.find('.range-input')[0];
                      input.setStyle({
                        display: 'block',
                        width: '100%',
                        padding: '0',
                        background: 'transparent',
                        webkitAppearance: 'none',
                        mozAppearance: 'none',
                        appearance: 'none'
                      });
                      input.setAttributes({ type: 'range' });
                      input.dispatchEvent(
                        new Event('input', { bubbles: true })
                      );
                    }
                  } else if (trait.name === 'text') {
                    const label = model.find('.range-label')[0];
                    if (label) label.set('content', value);
                  } else if (
                    ['min', 'max', 'step', 'value'].includes(trait.name)
                  ) {
                    const input = model.find('.range-input')[0];
                    if (input) {
                      const min = parseFloat(model.get('min') || 0);
                      const max = parseFloat(model.get('max') || 100);
                      const step = parseFloat(model.get('step') || 1);
                      const val = Math.max(
                        min,
                        Math.min(max, parseFloat(model.get('value') || 50))
                      );
                      input.setAttributes({
                        type: 'range',
                        min,
                        max,
                        step,
                        value: val
                      });
                      input.setStyle({
                        width: '100%',
                        padding: '0',
                        background: 'transparent',
                        webkitAppearance: 'none',
                        mozAppearance: 'none',
                        appearance: 'none'
                      });
                      if (model.get('type') === 'filled-text') {
                        const percentage =
                          ((parseFloat(input.getAttributes().value) - min) /
                            (max - min)) *
                          100;
                        const progressBar = model.find(
                          '.range-progress-bar'
                        )[0];
                        const progressText = model.find(
                          '.range-progress-text'
                        )[0];
                        if (progressBar)
                          progressBar.setStyle({ width: `${percentage}%` });
                        if (progressText)
                          progressText.set(
                            'content',
                            `${Math.round(percentage)}%`
                          );
                      }
                      input.dispatchEvent(
                        new Event('input', { bubbles: true })
                      );
                    }
                  } else if (trait.name === 'color') {
                    model.addStyle({ '--thumb-color': value });
                    const progressBar = model.find('.range-progress-bar')[0];
                    if (progressBar)
                      progressBar.setStyle({ background: value });
                    const input = model.find('.range-input')[0];
                    if (input) {
                      input.setStyle({
                        display: 'none',
                        webkitAppearance: 'none',
                        mozAppearance: 'none',
                        appearance: 'none'
                      });
                      setTimeout(() => {
                        input.setStyle({
                          display: 'block',
                          width: '100%',
                          padding: '0',
                          background: 'transparent',
                          webkitAppearance: 'none',
                          mozAppearance: 'none',
                          appearance: 'none'
                        });
                        input.setAttributes({ type: 'range' });
                        input.dispatchEvent(
                          new Event('input', { bubbles: true })
                        );
                      }, 0);
                    }
                  }
                } else if (config.type === 'custom-button') {
                  if (trait.name === 'axis') {
                    model.addStyle({ 'flex-direction': value });
                    const parent = model.parent();
                    if (parent) parent.addStyle({ display: 'flex' });
                  } else if (trait.name === 'button-position') {
                    model.addStyle({ 'align-self': value });
                    const parent = model.parent();
                    if (parent) parent.addStyle({ display: 'flex' });
                  } else if (trait.name === 'text') {
                    model.set('content', value);
                  }
                } else if (
                  config.type === 'road-map' &&
                  trait.name.startsWith('milestone')
                ) {
                  const match = trait.name.match(/milestone(\d+)-(.+)/);
                  if (match) {
                    const milestoneNum = parseInt(match[1]);
                    const property = match[2];
                    const timeline = model.find('.timeline')[0];
                    if (timeline) {
                      const milestone = timeline.find(
                        `.timeline-item[data-milestone-num="${milestoneNum}"]`
                      )[0];
                      if (milestone) {
                        if (property === 'title') {
                          const title = milestone.find('.timeline-title')[0];
                          if (title) title.set('content', value);
                        } else if (property === 'description') {
                          const desc = milestone.find(
                            '.timeline-description'
                          )[0];
                          if (desc) desc.set('content', value);
                        } else if (property === 'date') {
                          const date = milestone.find('.timeline-opposite')[0];
                          if (date) date.set('content', value);
                        } else if (property === 'completed') {
                          const dot = milestone.find('.timeline-dot')[0];
                          if (dot)
                            dot[value ? 'addClass' : 'removeClass'](
                              'completed'
                            );
                        }
                      }
                    }
                  }
                } else if (
                  config.type === 'carousel' &&
                  trait.name === 'newSlide' &&
                  value?.trim()
                ) {
                  editor.runCommand('add-slide', { component: model });
                } else if (config.type === 'icon' && trait.name === 'label') {
                  const label = model.find('.icon-label')[0];
                  if (label) label.set('content', value);
                } else if (
                  config.type === 'panel' &&
                  trait.name === 'columns'
                ) {
                  model
                    .getEl()
                    .style.setProperty(
                      '--columns',
                      Math.max(1, Math.min(6, parseInt(value) || 2))
                    );
                } else if (
                  ['custom-switch', 'custom-radio', 'custom-checkbox'].includes(
                    config.type
                  ) &&
                  trait.name === 'checked'
                ) {
                  const input = model.find('input')[0];
                  if (input) input.setAttributes({ checked: value });
                } else if (
                  ['custom-switch', 'custom-radio', 'custom-checkbox'].includes(
                    config.type
                  ) &&
                  trait.name === 'label'
                ) {
                  const span =
                    model.find(
                      'span:not(.switch-track):not(.switch-thumb)'
                    )[0] || model.find('span')[0];
                  if (span) span.set('content', value);
                } else if (
                  ['custom-switch', 'custom-radio'].includes(config.type) &&
                  trait.name === 'disabled'
                ) {
                  const input = model.find('input')[0];
                  if (input) input.setAttributes({ disabled: value });
                } else if (
                  config.type === 'custom-radio' &&
                  trait.name === 'name'
                ) {
                  const input = model.find('input')[0];
                  if (input) input.setAttributes({ name: value });
                } else if (config.type === 'progress') {
                  if (['value', 'max'].includes(trait.name)) {
                    model.setAttributes({ [trait.name]: value });
                    const percentage =
                      ((parseFloat(model.getAttributes()['value']) || 0) /
                        (parseFloat(model.getAttributes()['max']) || 100)) *
                      100;
                    const bar = model.find('.progress-bar')[0];
                    if (bar) bar.setStyle({ width: `${percentage}%` });
                  } else if (trait.name === 'show-label') {
                    model.setAttributes({ 'show-label': value });
                    let label = model.find('.progress-label')[0];
                    const percentage =
                      ((parseFloat(model.getAttributes()['value']) || 0) /
                        (parseFloat(model.getAttributes()['max']) || 100)) *
                      100;
                    if (value) {
                      if (!label) {
                        label = model.append({
                          tagName: 'div',
                          attributes: { class: 'progress-label' },
                          content: `${Math.round(percentage)}%`
                        })[0];
                      } else {
                        label.set({ content: `${Math.round(percentage)}%` });
                        label.addClass('visible');
                      }
                    } else if (label) {
                      label.removeClass('visible');
                    }
                  }
                } else if (
                  config.type === 'counter' &&
                  ['start', 'end'].includes(trait.name)
                ) {
                  const counter = model.find('.counter')[0];
                  if (counter && trait.name === 'end')
                    counter.set('content', value);
                } else if (
                  ['circle-image', 'image-icon'].includes(config.type) &&
                  trait.name === 'selectImage' &&
                  value
                ) {
                  const img = model.find('img')[0];
                  if (img) img.setAttributes({ src: value });
                } else if (
                  ['circle-image', 'image-icon'].includes(config.type) &&
                  trait.name === 'alt'
                ) {
                  const img = model.find('img')[0];
                  if (img) img.setAttributes({ alt: value });
                } else if (config.type === 'view-doc') {
                  model.setAttributes({ [trait.name]: value });
                  const fileNameSpan = model.find('.file-name')[0];
                  if (fileNameSpan && trait.name === 'file-name')
                    fileNameSpan.set('content', value);
                } else if (
                  config.type === 'button-icon' &&
                  trait.name === 'text'
                ) {
                  const textSpan = model.find('button > span:last-child')[0];
                  if (textSpan) textSpan.set('content', value);
                }
                executeScript(model, config.script);
                model.view.render();
              });
            }
            if (
              config.type === 'road-map' &&
              trait.type === 'button' &&
              trait.name.startsWith('remove-milestone-')
            ) {
              const milestoneNum = parseInt(
                trait.name.match(/remove-milestone-(\d+)/)?.[1] || '0'
              );
              if (milestoneNum) {
                editor.Commands.add(`remove-milestone-${milestoneNum}`, {
                  run: (editor, sender, { component } = {}) => {
                    component = component || editor.getSelected();
                    if (!component)
                      return editor.Modal.open({
                        title: 'Error',
                        content: `No component selected.`
                      });
                    const traits = component.getTraits();
                    const milestoneTraits = traits.filter(
                      (t) =>
                        t.getName().startsWith(`milestone${milestoneNum}`) ||
                        t.getName() === `remove-milestone-${milestoneNum}`
                    );
                    if (!milestoneTraits.length)
                      return editor.Modal.open({
                        title: 'Warning',
                        content: `No traits found for milestone ${milestoneNum}.`
                      });
                    milestoneTraits.forEach((t) =>
                      component.removeTrait(t.getName())
                    );
                    const timeline = component.find('.timeline')[0];
                    if (timeline) {
                      const milestone = timeline.find(
                        `.timeline-item[data-milestone-num="${milestoneNum}"]`
                      )[0];
                      if (milestone) milestone.remove();
                      else
                        return editor.Modal.open({
                          title: 'Warning',
                          content: `Milestone ${milestoneNum} not found in the timeline.`
                        });
                    } else {
                      return editor.Modal.open({
                        title: 'Error',
                        content: 'Timeline element not found.'
                      });
                    }
                    const remainingMilestoneNumbers = Object.keys(
                      traits
                        .filter((t) => t.getName().startsWith('milestone'))
                        .reduce((acc, t) => {
                          const num = parseInt(
                            t.getName().match(/milestone(\d+)/)?.[1] || '0'
                          );
                          if (!isNaN(num)) acc[num] = true;
                          return acc;
                        }, {})
                    )
                      .map(Number)
                      .filter((n) => !isNaN(n));
                    remainingMilestoneNumbers.forEach((num, index) => {
                      const milestone = timeline.find(
                        `.timeline-item[data-milestone-num="${num}"]`
                      )[0];
                      if (milestone)
                        milestone.setAttributes({
                          'data-milestone-num': index + 1
                        });
                    });
                    component.view.render();
                  }
                });
              }
            }
          });
        }
      },
      view: {
        onRender() {
          const { model, el } = this;
          console.log(`Render ${config.type}, DOM:`, el.outerHTML);
          console.log(
            `Inline styles for counter-increment:`,
            el.querySelector('.counter-increment')?.getAttribute('style')
          );
          console.log(
            `Inline styles for counter-decrement:`,
            el.querySelector('.counter-decrement')?.getAttribute('style')
          );
          console.log(
            `Inline styles for counter-value:`,
            el.querySelector('.counter-value')?.getAttribute('style')
          );
          console.log(
            `Inline styles for counter-controls:`,
            el.querySelector('.counter-controls')?.getAttribute('style')
          );
          console.log(
            `Inline styles for counter-wrapper:`,
            el.getAttribute('style')
          );
          applyInitialStyles(model, config);
          executeScript(model, config.script);

          if (config.type === 'mui-download') {
            const elements = {
              input: el.querySelector('.mui-download-input'),
              chooseBtn: el.querySelector('.mui-download-choose-btn'),
              removeBtn: el.querySelector('.mui-download-remove-btn'),
              addBtn: el.querySelector('.mui-download-add-btn')
            };
            if (Object.values(elements).some((e) => !e)) return;
            elements.input.multiple =
              model.getTrait('multiple')?.getValue() || false;
            ['chooseBtn', 'input', 'removeBtn', 'addBtn'].forEach((key) => {
              const newEl = elements[key].cloneNode(true);
              elements[key].parentNode.replaceChild(newEl, elements[key]);
              elements[key] = newEl;
            });
            elements.chooseBtn.addEventListener('click', () =>
              editor.runCommand('trigger-upload-file', { component: model })
            );
            elements.input.addEventListener('change', (event) => {
              model.set('files', Array.from(event.target.files));
              model.updateFileDisplay(model);
              model.view.render();
            });
            elements.removeBtn.addEventListener('click', () => {
              model.set('files', []);
              elements.input.value = '';
              model.updateFileDisplay(model);
              model.view.render();
            });
            elements.addBtn.addEventListener('click', () => {
              if (elements.input.multiple)
                editor.runCommand('trigger-upload-file', { component: model });
            });
            model.updateFileDisplay(model);
          }

          if (config.type === 'single-checkbox') {
            traits.forEach((trait) => {
              if (trait.changeProp) {
                this.on(`change:${trait.name}`, (model, value) => {
                  const wrapper = model.getEl();
                  const input = model.find('.checkbox-input')[0];
                  const label = model.find('.checkbox-label')[0];
                  if (trait.name === 'label' && label) {
                    label.set('content', value);
                  } else if (trait.name === 'checked' && input) {
                    input.setAttributes({ checked: value });
                  } else if (trait.name === 'color' && input) {
                    input.setStyle({ accentColor: value });
                    wrapper.style.setProperty('--checkbox-color', value);
                    input.style.display = 'none';
                    setTimeout(() => {
                      input.style.display = 'block';
                    }, 10);
                  }
                  model.view.render();
                });
              }
            });
          }

          if (config.type === 'custom-button') {
            const axis = model.get('axis') || 'row';
            const buttonPosition = model.get('button-position') || 'flex-start';
            Object.assign(el.style, {
              display: 'flex',
              flexDirection: axis,
              alignSelf: buttonPosition
            });
            const parent = model.parent();
            if (parent) parent.addStyle({ display: 'flex' });
          }

          if (config.type === 'range') {
            traits.forEach((trait) => {
              if (trait.changeProp) {
                this.on(`change:${trait.name}`, (model, value) => {
                  const wrapper = model.getEl();
                  const input = model.find('.range-input')[0];
                  const progressBar = model.find('.range-progress-bar')[0];
                  const progressText = model.find('.range-progress-text')[0];
                  const label = model.find('.range-label')[0];
                  if (trait.name === 'type') {
                    wrapper.classList.toggle(
                      'filled-text',
                      value === 'filled-text'
                    );
                    if (input && value !== 'filled-text') {
                      input.setStyle({
                        display: 'block',
                        width: '100%',
                        padding: '0',
                        background: 'transparent',
                        webkitAppearance: 'none',
                        mozAppearance: 'none',
                        appearance: 'none'
                      });
                      input.setAttributes({ type: 'range' });
                      input.dispatchEvent(
                        new Event('input', { bubbles: true })
                      );
                    }
                  } else if (trait.name === 'text' && label) {
                    label.set('content', value);
                  } else if (
                    ['min', 'max', 'step', 'value'].includes(trait.name) &&
                    input
                  ) {
                    const min = parseFloat(model.get('min') || 0);
                    const max = parseFloat(model.get('max') || 100);
                    const step = parseFloat(model.get('step') || 1);
                    const val = Math.max(
                      min,
                      Math.min(max, parseFloat(model.get('value') || 50))
                    );
                    input.setAttributes({
                      type: 'range',
                      min,
                      max,
                      step,
                      value: val
                    });
                    input.setStyle({
                      width: '100%',
                      padding: '0',
                      background: 'transparent',
                      webkitAppearance: 'none',
                      mozAppearance: 'none',
                      appearance: 'none'
                    });
                    if (
                      model.get('type') === 'filled-text' &&
                      progressBar &&
                      progressText
                    ) {
                      const percentage =
                        ((parseFloat(input.getAttributes().value) - min) /
                          (max - min)) *
                        100;
                      progressBar.setStyle({ width: `${percentage}%` });
                      progressText.set('content', `${Math.round(percentage)}%`);
                    }
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                  } else if (trait.name === 'color') {
                    wrapper.style.setProperty('--thumb-color', value);
                    if (progressBar)
                      progressBar.setStyle({ background: value });
                    if (input) {
                      input.setStyle({
                        display: 'none',
                        webkitAppearance: 'none',
                        mozAppearance: 'none',
                        appearance: 'none'
                      });
                      setTimeout(() => {
                        input.setStyle({
                          display: 'block',
                          width: '100%',
                          padding: '0',
                          background: 'transparent',
                          webkitAppearance: 'none',
                          mozAppearance: 'none',
                          appearance: 'none'
                        });
                        input.setAttributes({ type: 'range' });
                        input.dispatchEvent(
                          new Event('input', { bubbles: true })
                        );
                      }, 0);
                    }
                  }
                  wrapper.style.display = 'none';
                  setTimeout(() => (wrapper.style.display = 'block'), 0);
                  model.view.render();
                });
              }
            });
          }

          if (config.type === 'view-document') {
            const input = el.querySelector('.view-document-input');
            if (input) {
              input.multiple = model.get('multiple') || false;
              input.accept = model.get('fileType') || 'application/pdf,image/*';
            }
            const fileNameSpan = el.querySelector('.file-name');
            if (fileNameSpan)
              fileNameSpan.textContent =
                model.get('file-name') || 'No file selected';
            executeScript(model, config.script);
          }

          if (config.type === 'panel') {
            Object.assign(el.style, {
              '--columns': model.get('columns') || 2,
              gap: '16px',
              padding: '16px'
            });
          }

          if (
            ['chart', 'circle-chart', 'bar-chart', 'table'].includes(
              config.type
            )
          ) {
            [
              'add-point',
              'remove-point',
              'add-row',
              'add-column',
              'remove-column'
            ].forEach((cmd) => {
              if (commandConfigs[config.type]?.[cmd])
                editor.Commands.add(cmd, commandConfigs[config.type][cmd]);
            });
            if (config.type === 'table') {
              ['1', '2', '3'].forEach((rowNum) => {
                editor.Commands.add(`remove-row-${rowNum}`, {
                  run: (editor, sender, { component } = {}) => {
                    component = component || editor.getSelected();
                    if (!component) return;
                    try {
                      const removeRowMatch = config.script?.match(
                        /function removeRow\s*\(\s*rowNum,\s*options\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                      );
                      if (!removeRowMatch) return;
                      const scriptFn = new Function(
                        'editor',
                        'rowNum',
                        'component',
                        `${removeRowMatch[0]} return removeRow(${rowNum}, { component });`
                      );
                      scriptFn.call(this, editor, rowNum, component);
                    } catch (error) {
                      console.error(
                        `Error executing remove-row-${rowNum} for ${config.type}:`,
                        error
                      );
                    }
                  }
                });
              });
            }
          }

          executeScript(model, config.script);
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
