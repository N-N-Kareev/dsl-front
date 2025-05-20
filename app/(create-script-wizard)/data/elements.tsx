import { Editor } from 'grapesjs';

// Base interface for StyleProperty
interface BaseStyleProperty {
  id: string;
  name: string;
  property: string;
  selector?: string; // Добавлено для поддержки селектора
}

interface ColorProperty extends BaseStyleProperty {
  type: 'color';
  default?: string; // HEX, RGB, etc.
}

interface NumberProperty extends BaseStyleProperty {
  type: 'number';
  units?: string[];
  default?: number;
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
  | ButtonTrait;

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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="16" height="16" rx="1" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'maxWidth',
        name: 'maxWidth',
        label: 'Max Width (px)',
        type: 'number',
        changeProp: true,
        min: 100,
        value: 1200
      },
      {
        id: 'align',
        name: 'align',
        label: 'Content Alignment',
        type: 'select',
        options: [
          { value: 'flex-start', name: 'Left', id: 'Left' },
          { value: 'center', name: 'Center', id: 'Center' },
          { value: 'flex-end', name: 'Right', id: 'Right' }
        ],
        changeProp: true,
        value: 'center'
      }
    ],
    styles: `
      .container-wrapper {
        max-width: var(--max-width, 1200px);
        margin: 0 auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: var(--align, center);
        align-items: var(--align, center);
        box-sizing: border-box;
        min-height: 100px;
        background-color: #3D3AB899;
      }
    `,
    script: `
      function updateContainer(model) {
        console.log('updateContainer called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) return;
        const maxWidth = model.getTrait('maxWidth')?.getValue() || 1200;
        const align = model.getTrait('align')?.getValue() || 'center';
        wrapper.style.setProperty('--max-width', \`\${maxWidth}px\`);
        wrapper.style.setProperty('--align', align);
      }
      if (model && model.getEl()) updateContainer(model);
      model.on('change:maxWidth change:align', () => updateContainer(model));
    `,
    styleConfig: {
      sectors: [
        {
          id: 'container-styles',
          name: 'Container Styles',
          open: true,
          properties: [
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
              default: '#3D3AB899'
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
      tagName: 'section',
      attributes: { class: 'section-wrapper' },
      components: [],
      droppable: true,
      editable: true,
      selectable: true
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'bgColor',
        name: 'bgColor',
        label: 'Background Color',
        type: 'color',
        changeProp: true,
        value: '#3D3AB899'
      },
      {
        id: 'padding',
        name: 'padding',
        label: 'Padding (px)',
        type: 'number',
        changeProp: true,
        min: 0,
        value: 16
      }
    ],
    styles: `
      .section-wrapper {
        background-color: var(--bg-color, #3D3AB899);
        padding: var(--padding, 16px);
        margin: 10px 0;
        border-radius: 4px;
        min-height: 100px;
        box-sizing: border-box;
      }
    `,
    script: `
      function updateSection(model) {
        console.log('updateSection called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) return;
        const bgColor = model.getTrait('bgColor')?.getValue() || '#3D3AB899';
        const padding = model.getTrait('padding')?.getValue() || 16;
        wrapper.style.setProperty('--bg-color', bgColor);
        wrapper.style.setProperty('--padding', \`\${padding}px\`);
      }
      if (model && model.getEl()) updateSection(model);
      model.on('change:bgColor change:padding', () => updateSection(model));
    `,
    styleConfig: {
      sectors: [
        {
          id: 'section-styles',
          name: 'Section Styles',
          open: true,
          properties: [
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
              default: '#3D3AB899'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 4
            }
          ]
        }
      ]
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><path d="M12 2V22" stroke="#ffffff" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'subcolumns',
        name: 'subcolumns',
        type: 'number',
        label: 'Number of Sub-Columns',
        min: 1,
        max: 12,
        value: 1,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Spacing',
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
        id: 'addSubcolumn',
        name: 'addSubcolumn',
        label: 'Add Sub-Column',
        type: 'button',
        command: 'add-column-subcolumn'
      },
      {
        id: 'removeSubcolumn',
        name: 'removeSubcolumn',
        label: 'Remove Sub-Column',
        type: 'button',
        command: 'remove-column-subcolumn'
      }
    ],
    styles: `
      .mui-column-wrapper {
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        gap: var(--spacing, 16px);
        padding: 16px;
        background-color: #3D3AB899;
        border-radius: 8px;
        min-height: 120px;
        width: 100%;
        box-sizing: border-box;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        font-family: 'Roboto', sans-serif;
        overflow-x: var(--scrollable, hidden);
      }
      .mui-column-subcolumn {
        background-color: #3D3AB899;
        color: #ffffff;
        padding: 16px;
        border-radius: 4px;
        min-height: 80px;
        box-sizing: border-box;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s, box-shadow 0.2s;
        flex: 1;
      }
      .mui-column-subcolumn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
      }
      @media (max-width: 600px) {
        .mui-column-wrapper {
          flex-direction: column;
          gap: calc(var(--spacing, 16px) / 2);
        }
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'column-styles',
          name: 'Column Styles',
          open: true,
          properties: [
            {
              id: 'spacing',
              name: 'Spacing',
              property: 'gap',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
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
              default: '#3D3AB899'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 8
            }
          ]
        },
        {
          id: 'subcolumn-styles',
          name: 'Sub-Column Styles',
          open: false,
          properties: [
            {
              id: 'subcolumn-background-color',
              name: 'Sub-Column Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB899',
              selector: '.mui-column-subcolumn'
            },
            {
              id: 'subcolumn-padding',
              name: 'Sub-Column Padding',
              property: 'padding',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-column-subcolumn'
            },
            {
              id: 'subcolumn-border-radius',
              name: 'Sub-Column Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 4,
              selector: '.mui-column-subcolumn'
            }
          ]
        }
      ]
    },
    script: `
      let subcolumnCounter = 0;
      function updateColumn(model) {
        console.log('updateColumn called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) {
          console.error('Wrapper element not found');
          return;
        }
        const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '1');
        const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
        const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
        console.log('Column config:', { subcolumns, spacing, scrollable });
        wrapper.style.gap = \`\${spacing}px\`;
        wrapper.style.overflowX = scrollable;
        const currentSubcolumns = model.find('.mui-column-subcolumn').length;
        console.log('Current subcolumns:', currentSubcolumns);
        if (subcolumns > currentSubcolumns) {
          for (let i = currentSubcolumns; i < subcolumns; i++) {
            subcolumnCounter++;
            model.append({
              type: 'column-subcolumn',
              tagName: 'div',
              attributes: {
                class: 'mui-column-subcolumn',
                'data-subcolumn-id': \`subcolumn-\${subcolumnCounter}\`
              },
              draggable: true,
              droppable: true,
              editable: true,
              selectable: true
            });
            console.log('Added subcolumn:', subcolumnCounter);
          }
        } else if (subcolumns < currentSubcolumns) {
          const subcolumnsToRemove = model.find('.mui-column-subcolumn').slice(subcolumns);
          subcolumnsToRemove.forEach(subcol => subcol.remove());
          console.log('Removed subcolumns:', currentSubcolumns - subcolumns);
        }
      }
      function addColumnSubcolumn({ component, editor }) {
        console.log('add-column-subcolumn command triggered');
        if (!component || component.get('type') !== 'column') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
          return;
        }
        const subcolumnsTrait = component.getTrait('subcolumns');
        const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
        subcolumnsTrait.setValue(currentSubcolumns + 1);
        console.log('Incremented subcolumns to:', currentSubcolumns + 1);
        updateColumn(component);
        editor.Modal.open({ title: 'Success', content: 'Sub-Column added successfully!' });
      }
      function removeColumnSubcolumn({ component, editor }) {
        console.log('remove-column-subcolumn command triggered');
        if (!component || component.get('type') !== 'column') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
          return;
        }
        const subcolumnsTrait = component.getTrait('subcolumns');
        const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
        if (currentSubcolumns <= 1) {
          editor.Modal.open({ title: 'Warning', content: 'At least one sub-column is required.' });
          return;
        }
        subcolumnsTrait.setValue(currentSubcolumns - 1);
        console.log('Decremented subcolumns to:', currentSubcolumns - 1);
        updateColumn(component);
        editor.Modal.open({ title: 'Success', content: 'Sub-Column removed successfully!' });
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
      editor.Commands.add('add-column-subcolumn', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          addColumnSubcolumn({ component, editor });
        }
      });
      editor.Commands.add('remove-column-subcolumn', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          removeColumnSubcolumn({ component, editor });
        }
      });
      if (model && model.getEl()) {
        console.log('Initial updateColumn call');
        updateColumn(model);
      }
      model.on('change:subcolumns change:spacing change:scrollable', () => {
        console.log('Trait changed, updating column');
        updateColumn(model);
      });
    `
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
        'data-component-id': 'row'
      },
      components: [],
      droppable: true,
      editable: true,
      selectable: true
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><path d="M2 12H22" stroke="#ffffff" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'columns',
        name: 'columns',
        type: 'number',
        label: 'Number of Columns',
        min: 1,
        max: 12,
        value: 1,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Spacing',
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
        id: 'addColumn',
        name: 'addColumn',
        label: 'Add Column',
        type: 'button',
        command: 'add-row-column'
      },
      {
        id: 'removeColumn',
        name: 'removeColumn',
        label: 'Remove Column',
        type: 'button',
        command: 'remove-row-column'
      }
    ],
    styles: `
      .mui-row-wrapper {
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        gap: var(--spacing, 16px);
        padding: 16px;
        background-color: #3D3AB899;
        border-radius: 8px;
        min-height: 120px;
        width: 100%;
        box-sizing: border-box;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        font-family: 'Roboto', sans-serif;
        overflow-y: var(--scrollable, hidden);
      }
      .mui-row-column {
        background-color: #3D3AB899;
        color: #ffffff;
        padding: 16px;
        border-radius: 4px;
        min-height: 80px;
        box-sizing: border-box;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .mui-row-column:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
      }
      @media (max-width: 600px) {
        .mui-row-wrapper {
          gap: calc(var(--spacing, 16px) / 2);
        }
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'row-styles',
          name: 'Row Styles',
          open: true,
          properties: [
            {
              id: 'spacing',
              name: 'Spacing',
              property: 'gap',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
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
              default: '#3D3AB899'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 8
            }
          ]
        },
        {
          id: 'column-styles',
          name: 'Column Styles',
          open: false,
          properties: [
            {
              id: 'column-background-color',
              name: 'Column Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB899',
              selector: '.mui-row-column'
            },
            {
              id: 'column-padding',
              name: 'Column Padding',
              property: 'padding',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-row-column'
            },
            {
              id: 'column-border-radius',
              name: 'Column Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 4,
              selector: '.mui-row-column'
            }
          ]
        }
      ]
    },
    script: `
      let columnCounter = 0;
      function updateRow(model) {
        console.log('updateRow called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) {
          console.error('Wrapper element not found');
          return;
        }
        const columns = parseInt(model.getTrait('columns')?.getValue() || '1');
        const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
        const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
        console.log('Row config:', { columns, spacing, scrollable });
        wrapper.style.gap = \`\${spacing}px\`;
        wrapper.style.overflowY = scrollable;
        const currentColumns = model.find('.mui-row-column').length;
        console.log('Current columns:', currentColumns);
        if (columns > currentColumns) {
          for (let i = currentColumns; i < columns; i++) {
            columnCounter++;
            model.append({
              type: 'row-column',
              tagName: 'div',
              attributes: {
                class: 'mui-row-column',
                'data-column-id': \`column-\${columnCounter}\`
              },
              draggable: true,
              droppable: true,
              editable: true,
              selectable: true
            });
            console.log('Added column:', columnCounter);
          }
        } else if (columns < currentColumns) {
          const columnsToRemove = model.find('.mui-row-column').slice(columns);
          columnsToRemove.forEach(col => col.remove());
          console.log('Removed columns:', currentColumns - columns);
        }
      }
      function addRowColumn({ component, editor }) {
        console.log('add-row-column command triggered');
        if (!component || component.get('type') !== 'row') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
          return;
        }
        const columnsTrait = component.getTrait('columns');
        const currentColumns = parseInt(columnsTrait.getValue() || '0');
        columnsTrait.setValue(currentColumns + 1);
        console.log('Incremented columns to:', currentColumns + 1);
        updateRow(component);
        editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
      }
      function removeRowColumn({ component, editor }) {
        console.log('remove-row-column command triggered');
        if (!component || component.get('type') !== 'row') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
          return;
        }
        const columnsTrait = component.getTrait('columns');
        const currentColumns = parseInt(columnsTrait.getValue() || '0');
        if (currentColumns <= 1) {
          editor.Modal.open({ title: 'Warning', content: 'At least one column is required.' });
          return;
        }
        columnsTrait.setValue(currentColumns - 1);
        console.log('Decremented columns to:', currentColumns - 1);
        updateRow(component);
        editor.Modal.open({ title: 'Success', content: 'Column removed successfully!' });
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
        console.log('Initial updateRow call');
        updateRow(model);
      }
      model.on('change:columns change:spacing change:scrollable', () => {
        console.log('Trait changed, updating row');
        updateRow(model);
      });
    `
  },
  {
    id: 'grid',
    type: 'grid',
    label: 'Grid',
    category: 'Templates',
    content: {
      tagName: 'div',
      attributes: {
        class: 'mui-grid-wrapper',
        'data-component-id': 'grid'
      },
      components: [],
      droppable: true,
      editable: true,
      selectable: true
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><rect x="6" y="6" width="6" height="6" rx="1" stroke="#ffffff" stroke-width="2"/><rect x="12" y="12" width="6" height="6" rx="1" stroke="#ffffff" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'columns',
        name: 'columns',
        type: 'number',
        label: 'Columns',
        min: 1,
        max: 12,
        value: 2,
        changeProp: true
      },
      {
        id: 'rows',
        name: 'rows',
        type: 'number',
        label: 'Rows',
        min: 1,
        max: 12,
        value: 2,
        changeProp: true
      },
      {
        id: 'spacing',
        name: 'spacing',
        type: 'number',
        label: 'Spacing',
        min: 0,
        max: 32,
        value: 16,
        changeProp: true
      },
      {
        id: 'cells',
        name: 'cells',
        type: 'number',
        label: 'Number of Cells',
        min: 0,
        value: 0,
        changeProp: true
      },
      {
        id: 'addCell',
        name: 'addCell',
        label: 'Add Cell',
        type: 'button',
        command: 'add-grid-cell'
      },
      {
        id: 'removeCell',
        name: 'removeCell',
        label: 'Remove Cell',
        type: 'button',
        command: 'remove-grid-cell'
      }
    ],
    styles: `
      .mui-grid-wrapper {
        display: grid;
        grid-template-columns: var(--grid-template-columns, repeat(2, 1fr));
        grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
        gap: var(--spacing, 16px);
        padding: var(--padding, 16px);
        background-color: #3D3AB899 !important;
        border-radius: 8px;
        min-height: 120px;
        width: 100%;
        box-sizing: border-box;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        font-family: 'Roboto', sans-serif;
      }
      .mui-grid-cell {
        background-color: #3D3AB899;
        color: #ffffff;
        padding: 16px;
        border-radius: 4px;
        min-height: 80px;
        box-sizing: border-box;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .mui-grid-cell:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
      }
      @media (max-width: 600px) {
        .mui-grid-wrapper {
          grid-template-columns: repeat(1, 1fr);
        }
      }
    `,
    styleConfig: {
      sectors: [
        {
          id: 'grid-styles',
          name: 'Grid Styles',
          open: true,
          properties: [
            {
              id: 'spacing',
              name: 'Spacing',
              property: 'gap',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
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
              default: '#3D3AB899'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 8
            }
          ]
        },
        {
          id: 'grid-layout',
          name: 'Grid Layout',
          open: false,
          properties: [
            {
              id: 'justify-items',
              name: 'Justify Items',
              property: 'justify-items',
              type: 'select',
              options: [
                { id: 'start', name: 'Start', value: 'start' },
                { id: 'center', name: 'Center', value: 'center' },
                { id: 'end', name: 'End', value: 'end' },
                { id: 'stretch', name: 'Stretch', value: 'stretch' }
              ],
              default: 'stretch'
            },
            {
              id: 'align-items',
              name: 'Align Items',
              property: 'align-items',
              type: 'select',
              options: [
                { id: 'start', name: 'Start', value: 'start' },
                { id: 'center', name: 'Center', value: 'center' },
                { id: 'end', name: 'End', value: 'end' },
                { id: 'stretch', name: 'Stretch', value: 'stretch' }
              ],
              default: 'stretch'
            }
          ]
        },
        {
          id: 'cell-styles',
          name: 'Cell Styles',
          open: false,
          properties: [
            {
              id: 'cell-background-color',
              name: 'Cell Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB899',
              selector: '.mui-grid-cell'
            },
            {
              id: 'cell-padding',
              name: 'Cell Padding',
              property: 'padding',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-grid-cell'
            },
            {
              id: 'cell-border-radius',
              name: 'Cell Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 4,
              selector: '.mui-grid-cell'
            }
          ]
        }
      ]
    },
    script: `
      let cellCounter = 0;
      function updateGrid(model) {
        console.log('updateGrid called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) {
          console.error('Wrapper element not found');
          return;
        }
        const columns = parseInt(model.getTrait('columns')?.getValue() || '2');
        const rows = parseInt(model.getTrait('rows')?.getValue() || '2');
        const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
        const cells = parseInt(model.getTrait('cells')?.getValue() || '0');
        console.log('Grid config:', { columns, rows, spacing, cells });
        wrapper.style.gridTemplateColumns = \`repeat(\${columns}, 1fr)\`;
        wrapper.style.gridTemplateRows = \`repeat(\${rows}, 1fr)\`;
        wrapper.style.gap = \`\${spacing}px\`;
        const currentCells = model.find('.mui-grid-cell').length;
        console.log('Current cells:', currentCells);
        if (cells > currentCells) {
          for (let i = currentCells; i < cells; i++) {
            cellCounter++;
            model.append({
              type: 'grid-cell',
              tagName: 'div',
              attributes: {
                class: 'mui-grid-cell',
                'data-cell-id': \`cell-\${cellCounter}\`
              },
              draggable: true,
              droppable: true,
              editable: true,
              selectable: true
            });
            console.log('Added cell:', cellCounter);
          }
        } else if (cells < currentCells) {
          const cellsToRemove = model.find('.mui-grid-cell').slice(cells);
          cellsToRemove.forEach(cell => cell.remove());
          console.log('Removed cells:', currentCells - cells);
        }
      }
      function addGridCell({ component, editor }) {
        console.log('add-grid-cell command triggered');
        if (!component || component.get('type') !== 'grid') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
          return;
        }
        const cellsTrait = component.getTrait('cells');
        const currentCells = parseInt(cellsTrait.getValue() || '0');
        cellsTrait.setValue(currentCells + 1);
        console.log('Incremented cells to:', currentCells + 1);
        updateGrid(component);
        editor.Modal.open({ title: 'Success', content: 'Cell added successfully!' });
      }
      function removeGridCell({ component, editor }) {
        console.log('remove-grid-cell command triggered');
        if (!component || component.get('type') !== 'grid') {
          editor.Modal.open({ title: 'Error', content: 'Please select a Grid component.' });
          return;
        }
        const cellsTrait = component.getTrait('cells');
        const currentCells = parseInt(cellsTrait.getValue() || '0');
        if (currentCells === 0) {
          editor.Modal.open({ title: 'Warning', content: 'No cells to remove.' });
          return;
        }
        cellsTrait.setValue(currentCells - 1);
        console.log('Decremented cells to:', currentCells - 1);
        updateGrid(component);
        editor.Modal.open({ title: 'Success', content: 'Cell removed successfully!' });
      }
      editor.Components.addType('grid-cell', {
        model: {
          defaults: {
            type: 'grid-cell',
            tagName: 'div',
            attributes: { class: 'mui-grid-cell', 'data-cell-id': '' },
            draggable: true,
            droppable: true,
            editable: true,
            selectable: true
          }
        }
      });
      editor.Commands.add('add-grid-cell', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          addGridCell({ component, editor });
        }
      });
      editor.Commands.add('remove-grid-cell', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          removeGridCell({ component, editor });
        }
      });
      if (model && model.getEl()) {
        console.log('Initial updateGrid call');
        updateGrid(model);
      }
      model.on('change:columns change:rows change:spacing change:cells', () => {
        console.log('Trait changed, updating grid');
        updateGrid(model);
      });
    `
  },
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
        class: 'component-button bg-blue-600 text-white px-4 py-2 rounded',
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
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#2563eb'
            },
            {
              id: 'color',
              name: 'Text Color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px'],
              default: 4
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
        label: 'Text',
        changeProp: true,
        value: 'Enter text'
      }
    ],
    styles: `
      .component-button {
        padding: 8px 16px;
        border: none;
        border-radius: var(--border-radius, 4px);
        background-color: var(--background-color, #2563eb);
        color: var(--color, #ffffff);
        cursor: pointer;
        transition: background-color 0.2s;
      }
      .component-button:hover {
        background-color: #1d4ed8;
      }
    `,
    block: true,
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/></svg>`
  },
  // Select Component
  {
    id: '6',
    type: 'custom-select',
    label: 'Select',
    category: 'Components',
    content: {
      tagName: 'select',
      attributes: { class: 'component-select', 'data-component-id': '6' },
      components: [
        {
          tagName: 'option',
          attributes: { value: '' },
          content: 'Option 1',
          droppable: false
        },
        {
          tagName: 'option',
          attributes: { value: '2' },
          content: 'Option 2',
          droppable: false
        },
        {
          tagName: 'option',
          attributes: { value: '3' },
          content: 'Option 3',
          droppable: false
        }
      ],
      droppable: false
    },
    styleConfig: {
      sectors: [
        {
          id: 'Select Dimension',
          name: 'Select Dimension',
          open: true,
          properties: [
            {
              id: 'border-width',
              name: 'Border Width',
              property: 'border-width',
              type: 'text',
              default: '1px'
            },
            {
              id: 'width',
              name: 'Width',
              property: 'width',
              type: 'text',
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              default: '40px'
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
              type: 'text',
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              default: '40px'
            },
            {
              id: 'min-width',
              name: 'Min Width',
              property: 'min-width',
              type: 'text',
              default: '0px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              default: 'none'
            }
          ]
        },
        {
          id: 'Select Text',
          name: 'Select Text',
          open: false,
          properties: [
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'text',
              default: '16px'
            },
            {
              id: 'color',
              name: 'Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            }
          ]
        }
      ]
    },
    traits: [
      {
        id: 'options',
        name: 'options',
        type: 'text',
        label: 'Options (comma-separated)',
        changeProp: true,
        value: 'Option 1,Option 2,Option 3'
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
        label: 'Multiple Select',
        changeProp: true,
        value: false
      }
    ],
    styles: `
        .component-select {
          display: block;
          width: var(--width, 100%);
          height: var(--height, 40px);
          padding: 8px;
          border: var(--border-width, 1px) solid #d1d5db;
          border-radius: 4px;
          background-color: #ffffff;
          color: var(--color, #000000);
          font-size: var(--font-size, 16px);
          box-sizing: border-box;
          cursor: pointer;
          transition: border-color 0.2s ease-in-out;
        }
        .component-select:focus {
          border-color: #1976d2;
          box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.2);
          outline: none;
        }
        .component-select:disabled {
          background-color: #f5f5f5;
          border-color: #e0e0e0;
          color: #a0a0a0;
          cursor: not-allowed;
        }
      `,
    block: true,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_99_11489)"><path d="M4.605 0H19.395C21.9295 0 24 2.21695 24 4.9303V19.0697C24 21.7825 21.9291 24 19.395 24H4.605C2.07047 24 0 21.783 0 19.0697V4.9303C0 2.22247 2.07609 0 4.605 0ZM11.5228 15.0935L7.81125 10.8925C7.56234 10.6105 7.57359 10.1653 7.83703 9.89824C7.96406 9.76975 8.12672 9.7055 8.28844 9.7055V9.70199H15.7116C16.0763 9.70199 16.372 10.0187 16.372 10.4092C16.372 10.6235 16.2825 10.8157 16.1414 10.9457L12.4772 15.0935C12.2283 15.3761 11.812 15.3882 11.5486 15.1211L11.5228 15.0935ZM19.395 2.26313H4.605C3.23109 2.26313 2.11359 3.45969 2.11359 4.9303V19.0697C2.11359 20.5343 3.23719 21.7369 4.605 21.7369H19.395C20.7623 21.7369 21.8864 20.5333 21.8864 19.0697V4.9303C21.8864 3.46571 20.7628 2.26313 19.395 2.26313Z" fill="#ffffff"/></g><defs><clipPath id="clip0_99_11489"><rect width="24" height="24" fill="#ffffff"/></clipPath></defs></svg>`,
    attributes: { class: 'component-select', 'data-component-id': '6' }
  },
  // Number Input Component
  {
    id: '8',
    type: 'Number',
    label: 'Number Input',
    category: 'Basic',
    content: {
      tagName: 'input',
      attributes: {
        type: 'number',
        placeholder: 'Enter number',
        class: 'mui-number-input',
        'data-component-id': '8'
      },
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 9L12 5L16 9M16 15L12 19L8 15" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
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
        label: 'Placeholder',
        changeProp: true,
        value: 'Enter number'
      },
      {
        id: 'disabled',
        name: 'disabled',
        type: 'checkbox',
        label: 'Disabled',
        changeProp: true,
        value: false
      }
    ],
    styles: `
    .mui-number-input {
      display: inline-block;
      padding: 8px 12px;
      border: 1px solid var(--border-color, #d1d5db);
      border-radius: 4px;
      background-color: var(--background-color, #ffffff);
      color: var(--color, #000000);
      font-size: var(--font-size, 16px);
      font-family: 'Roboto', sans-serif;
      width: var(--width, 100%);
      height: var(--height, 40px);
      min-width: var(--min-width, 0px);
      min-height: var(--min-height, 0px);
      max-width: var(--max-width, none);
      max-height: var(--max-height, none);
      box-sizing: border-box;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .mui-number-input:focus {
      border-color: #3D3AB8;
      box-shadow: 0 0 0 3px rgba(61, 58, 184, 0.2);
    }
    .mui-number-input:disabled {
      background-color: #f5f5f5;
      border-color: #e0e0e0;
      color: #a0a0a0;
      cursor: not-allowed;
    }
    .mui-number-input::-webkit-inner-spin-button,
    .mui-number-input::-webkit-outer-spin-button {
      opacity: 1;
      margin-left: 8px;
    }
    @media (max-width: 600px) {
      .mui-number-input {
        padding: 6px 10px;
        font-size: 14px;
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
              default: '#d1d5db'
            },
            {
              id: 'color',
              name: 'Text Color',
              property: 'color',
              type: 'color',
              default: '#000000'
            },
            {
              id: 'background-color',
              name: 'Background Color',
              property: 'background-color',
              type: 'color',
              default: '#ffffff'
            },
            {
              id: 'font-size',
              name: 'Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 16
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
              type: 'text',
              default: '100%'
            },
            {
              id: 'height',
              name: 'Height',
              property: 'height',
              type: 'text',
              default: '40px'
            },
            {
              id: 'max-width',
              name: 'Max Width',
              property: 'max-width',
              type: 'text',
              default: 'none'
            }
          ]
        }
      ]
    },
    script: `
    function updateNumberInput(model) {
      console.log('updateNumberInput called:', model.changed);
      const input = model.getEl();
      if (!input) {
        console.error('Input element not found');
        return;
      }
      const value = model.getTrait('value')?.getValue();
      const min = model.getTrait('min')?.getValue();
      const max = model.getTrait('max')?.getValue();
      const step = model.getTrait('step')?.getValue() || 1;
      const placeholder = model.getTrait('placeholder')?.getValue() || '';
      const disabled = model.getTrait('disabled')?.getValue() || false;
      
      if (value !== undefined) input.value = value;
      if (min !== undefined) input.setAttribute('min', min);
      else input.removeAttribute('min');
      if (max !== undefined) input.setAttribute('max', max);
      else input.removeAttribute('max');
      input.setAttribute('step', step);
      input.setAttribute('placeholder', placeholder);
      input.toggleAttribute('disabled', disabled);
      
      console.log('Updated number input:', { value, min, max, step, placeholder, disabled });
    }
    
    function handleInputChange(event, model, editor) {
      const value = event.target.valueAsNumber;
      console.log('Input changed:', value);
      model.getTrait('value')?.setValue(value);
      editor.Modal.open({ title: 'Input Updated', content: \`New value: \${value || 'empty'}\` });
    }
    
    if (model && model.getEl()) {
      console.log('Initial updateNumberInput call');
      updateNumberInput(model);
      const input = model.getEl();
      input.addEventListener('input', (event) => handleInputChange(event, model, editor));
    }
    
    model.on('change:value change:min change:max change:step change:placeholder change:disabled', () => {
      console.log('Trait changed, updating number input');
      updateNumberInput(model);
    });
  `
  },
  // Link Component
  {
    id: '9',
    type: 'mui-link',
    label: 'MUI Link',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 18C5.17157 18 3.75736 18 2.87868 17.1213C2 16.2426 2 14.8284 2 12C2 9.17157 2 7.75736 2.87868 6.87868C3.75736 6 5.17157 6 8 6C10.8284 6 12.2426 6 13.1213 6.87868C14 7.75736 14 9.17157 14 12" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 12C10 14.8284 10 16.2426 10.8787 17.1213C11.7574 18 13.1716 18 16 18C18.8284 18 20.2426 18 21.1213 17.1213C22 16.2426 22 14.8284 22 12C22 9.17157 22 7.75736 21.1213 6.87868C20.2426 6 18.8284 6 16 6" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    traits: [
      {
        id: 'href',
        name: 'href',
        type: 'text',
        label: 'URL',
        changeProp: true,
        value: '#'
      },
      {
        id: 'text',
        name: 'text',
        type: 'text',
        label: 'Text',
        changeProp: true,
        value: 'Link'
      },
      {
        id: 'target',
        name: 'target',
        type: 'select',
        label: 'Target',
        options: [
          { id: 'self', name: 'Self', value: '_self' },
          { id: 'blank', name: 'New Tab', value: '_blank' }
        ],
        value: '_self',
        changeProp: true
      }
    ],
    styles: `
    .mui-link {
      display: inline-block;
      font-size: var(--font-size, 16px);
      font-weight: var(--font-weight, 400);
      color: var(--color, #3D3AB8);
      text-decoration: var(--text-decoration, none);
      font-family: 'Roboto', sans-serif;
      transition: color 0.2s, text-decoration 0.2s;
      padding: 4px 8px;
      border-radius: 4px;
    }
    .mui-link:hover {
      color: #2a2a8a;
      text-decoration: underline;
    }
    .mui-link:visited {
      color: #6b21a8;
    }
    .mui-link:active {
      color: #1a1a5e;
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
          name: 'Link Style',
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
              default: '#3D3AB8'
            },
            {
              id: 'font-weight',
              name: 'Font Weight',
              property: 'font-weight',
              type: 'select',
              options: [
                { id: '400', name: 'Normal', value: '400' },
                { id: '500', name: 'Medium', value: '500' },
                { id: '700', name: 'Bold', value: '700' }
              ],
              default: '400'
            },
            {
              id: 'text-decoration',
              name: 'Text Decoration',
              property: 'text-decoration',
              type: 'select',
              options: [
                { id: 'none', name: 'None', value: 'none' },
                { id: 'underline', name: 'Underline', value: 'underline' }
              ],
              default: 'none'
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
    label: 'MUI Download',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: { class: 'mui-download-wrapper', 'data-component-id': '10' },
      components: [
        {
          tagName: 'button',
          attributes: { class: 'mui-download-button', type: 'button' },
          content: 'Download File',
          draggable: false,
          droppable: false
        }
      ],
      draggable: true,
      editable: true,
      selectable: true,
      droppable: false
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9L3 5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3L19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5L21 9M7 16L12 21M12 21L17 16M12 21L12 9" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    traits: [
      {
        id: 'buttonText',
        name: 'buttonText',
        type: 'text',
        label: 'Button Text',
        changeProp: true,
        value: 'Download File'
      },
      {
        id: 'fileUrl',
        name: 'fileUrl',
        type: 'text',
        label: 'File URL',
        changeProp: true,
        value: 'https://example.com/sample.pdf'
      },
      {
        id: 'fileName',
        name: 'fileName',
        type: 'text',
        label: 'File Name',
        changeProp: true,
        value: 'sample.pdf'
      },
      {
        id: 'download',
        name: 'download',
        type: 'button',
        label: 'Trigger Download',
        command: 'trigger-download'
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
      min-height: 80px;
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      font-family: 'Roboto', sans-serif;
    }
    .mui-download-button {
      background-color: #3D3AB8;
      color: #ffffff;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-family: 'Roboto', sans-serif;
      transition: background-color 0.2s, transform 0.2s;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .mui-download-button:hover {
      background-color: #2a2a8a;
      transform: translateY(-2px);
    }
    .mui-download-button:disabled {
      background-color: #4a4a4a;
      cursor: not-allowed;
    }
    .mui-download-button::before {
      content: '⬇';
      font-size: 16px;
    }
    @media (max-width: 600px) {
      .mui-download-wrapper {
        padding: 12px;
      }
    }
  `,
    styleConfig: {
      sectors: [
        {
          id: 'download-styles',
          name: 'Download Styles',
          open: true,
          properties: [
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
              default: '#121212'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 8
            },
            {
              id: 'button-background-color',
              name: 'Button Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB8',
              selector: '.mui-download-button'
            },
            {
              id: 'button-font-size',
              name: 'Button Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-download-button'
            }
          ]
        }
      ]
    },
    script: `
    function updateDownload(model, editor) {
      if (!model || !model.getEl || !model.getTrait) {
        console.error('Invalid model in updateDownload');
        return;
      }
      const wrapper = model.getEl();
      if (!wrapper) {
        console.error('Wrapper element not found');
        return;
      }
      const button = wrapper.querySelector('.mui-download-button');
      if (!button) {
        console.error('Button element not found');
        return;
      }
      const buttonText = model.getTrait('buttonText')?.getValue() || 'Download File';
      const fileUrl = model.getTrait('fileUrl')?.getValue() || 'https://example.com/sample.pdf';
      const fileName = model.getTrait('fileName')?.getValue() || 'sample.pdf';
      button.textContent = buttonText;
      button.setAttribute('data-file-url', fileUrl);
      button.setAttribute('data-file-name', fileName);
      console.log('Updated download:', { buttonText, fileUrl, fileName });

      // Очистка и добавление обработчика
      const newButton = button.cloneNode(true);
      button.parentNode.replaceChild(newButton, button);
      newButton.addEventListener('click', () => {
        console.log('Download button clicked');
        editor.runCommand('trigger-download', { component: model });
      });
    }

    if (model && model.getEl && model.getTrait) {
      console.log('Initial updateDownload call');
      updateDownload(model, editor);
    }

    model.on(['change:buttonText', 'change:fileUrl', 'change:fileName'], () => {
      console.log('Trait changed, updating download');
      updateDownload(model, editor);
    });
  `
  },
  // Upload Component
  {
    id: '11',
    type: 'mui-upload',
    label: 'MUI Upload',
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
          tagName: 'button',
          attributes: { class: 'mui-upload-button', type: 'button' },
          content: 'Upload File',
          draggable: false,
          droppable: false,
          editable: false,
          selectable: false
        },
        {
          tagName: 'div',
          attributes: { class: 'mui-upload-preview' },
          content: '',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 15L3 19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21L19 21C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19L21 15M7 8L12 3M12 3L17 8M12 3L12 15" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    traits: [
      {
        id: 'buttonText',
        name: 'buttonText',
        type: 'text',
        label: 'Button Text',
        changeProp: true,
        value: 'Upload File'
      },
      {
        id: 'accept',
        name: 'accept',
        type: 'select',
        label: 'File Type',
        options: [
          { id: 'any', name: 'Any', value: '' },
          { id: 'image', name: 'Image', value: 'image/*' },
          { id: 'pdf', name: 'PDF', value: 'application/pdf' },
          { id: 'video', name: 'Video', value: 'video/*' }
        ],
        value: '',
        changeProp: true
      },
      {
        id: 'multiple',
        name: 'multiple',
        type: 'checkbox',
        label: 'Multiple Files',
        changeProp: true,
        value: false
      },
      {
        id: 'upload',
        name: 'upload',
        type: 'button',
        label: 'Trigger Upload',
        command: 'trigger-upload'
      }
    ],
    styles: `
    .mui-upload-wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 16px;
      background-color: #121212;
      border-radius: 8px;
      min-height: 100px;
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      font-family: 'Roboto', sans-serif;
    }
    .mui-upload-button {
      background-color: #3D3AB8;
      color: #ffffff;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-family: 'Roboto', sans-serif;
      transition: background-color 0.2s, transform 0.2s;
    }
    .mui-upload-button:hover {
      background-color: #2a2a8a;
      transform: translateY(-2px);
    }
    .mui-upload-button:disabled {
      background-color: #4a4a4a;
      cursor: not-allowed;
    }
    .mui-upload-preview {
      color: #b0b0ff;
      font-size: 14px;
      min-height: 20px;
      word-break: break-all;
    }
    .mui-upload-preview img {
      max-width: 100%;
      max-height: 120px;
      border-radius: 4px;
      margin-top: 8px;
    }
    @media (max-width: 600px) {
      .mui-upload-wrapper {
        padding: 12px;
      }
    }
  `,
    styleConfig: {
      sectors: [
        {
          id: 'upload-styles',
          name: 'Upload Styles',
          open: true,
          properties: [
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
              default: '#121212'
            },
            {
              id: 'border-radius',
              name: 'Border Radius',
              property: 'border-radius',
              type: 'number',
              units: ['px', 'rem'],
              default: 8
            },
            {
              id: 'button-background-color',
              name: 'Button Background Color',
              property: 'background-color',
              type: 'color',
              default: '#3D3AB8',
              selector: '.mui-upload-button'
            },
            {
              id: 'button-font-size',
              name: 'Button Font Size',
              property: 'font-size',
              type: 'number',
              units: ['px', 'rem'],
              default: 16,
              selector: '.mui-upload-button'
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
      var button = wrapper.querySelector('.mui-upload-button');
      if (!input || !button) {
        console.error('Required elements not found');
        return;
      }
      var buttonText = model.getTrait('buttonText') ? model.getTrait('buttonText').getValue() : 'Upload File';
      var accept = model.getTrait('accept') ? model.getTrait('accept').getValue() : '';
      var multiple = model.getTrait('multiple') ? model.getTrait('multiple').getValue() : false;
      button.textContent = buttonText;
      input.setAttribute('accept', accept);
      input.toggleAttribute('multiple', multiple);
      console.log('Updated upload:', { buttonText: buttonText, accept: accept, multiple: multiple });

      // Очистка и добавление обработчиков
      var newInput = input.cloneNode(true);
      var newButton = button.cloneNode(true);
      input.parentNode.replaceChild(newInput, input);
      button.parentNode.replaceChild(newButton, button);
      newButton.addEventListener('click', function() {
        console.log('Upload button clicked');
        editor.runCommand('trigger-upload', { component: model });
      });
      newInput.addEventListener('change', function(event) {
        var files = event.target.files;
        if (!files || files.length === 0) return;
        console.log('Files selected:', files.length);
        var preview = wrapper.querySelector('.mui-upload-preview');
        if (!preview) {
          console.error('Preview element not found');
          return;
        }
        var fileNames = Array.from(files).map(function(file) { return file.name; }).join(', ');
        preview.textContent = 'Selected: ' + fileNames;
        if (files[0].type.startsWith('image/') && files.length === 1) {
          var reader = new FileReader();
          reader.onload = function(e) {
            preview.innerHTML = '<img src="' + e.target.result + '" alt="' + files[0].name + '" />';
          };
          reader.readAsDataURL(files[0]);
        }
        editor.Modal.open({ title: 'Success', content: files.length + ' file(s) selected: ' + fileNames });
      });
    }

    if (model && model.getEl && model.getTrait) {
      console.log('Initial updateUpload call');
      updateUpload(model, editor);
    }

    model.on('change:buttonText change:accept change:multiple', function() {
      console.log('Trait changed, updating upload');
      updateUpload(model, editor);
    });
  `
  },
  {
    id: 'view-document',
    type: 'view-document',
    label: 'View Document',
    category: 'Basic',
    icon: '<svg viewBox="0 0 24 24"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H14V8H18V20Z"/></svg>',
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
          editable: false,
          selectable: false
        },
        {
          tagName: 'button',
          attributes: { class: 'upload-button' },
          content: 'Upload File'
        },
        {
          tagName: 'span',
          attributes: { class: 'file-name' },
          content: 'No file selected'
        },
        {
          tagName: 'iframe',
          attributes: {
            class: 'view-document-iframe',
            style: 'width: 100%; height: 500px; border: none;'
          }
        }
      ]
    },
    traits: [
      {
        id: 'file-name',
        name: 'file-name',
        label: 'File Name',
        type: 'text',
        changeProp: true,
        value: 'No file selected'
      },
      {
        id: 'multiple',
        name: 'multiple',
        label: 'Allow Multiple Files',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'fileType',
        name: 'fileType',
        label: 'File Type',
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
        id: 'trigger-upload',
        name: 'trigger-upload',
        label: 'Upload File',
        type: 'button',
        command: 'trigger-upload'
      },
      {
        id: 'selectedFile',
        name: 'selectedFile',
        label: 'Selected File',
        type: 'text',
        changeProp: true,
        value: null
      },
      {
        id: 'script-initialized',
        name: 'script-initialized',
        label: 'Script Initialized',
        type: 'text',
        changeProp: true,
        value: false
      }
    ],
    styles: `
    .view-document { padding: 16px; background-color: #f3f4f6; }
    .upload-button {
      padding: 8px 16px;
      background-color: #3b82f6;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .upload-button:hover { background-color: #2563eb; }
    .file-name { display: block; margin: 8px 0; }
    .view-document-iframe { margin-top: 8px; }
    .preview-container { width: 100%; max-height: 500px; overflow: auto; border: 1px solid #ccc; }
  `,
    script: `
    // Предполагается, что mammoth.js и xlsx доступны глобально (через CDN или бандлер)
    // Подключите их, например:
    // <script src="https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"></script>
    // <script src="https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js"></script>

    function initializeViewDocument(model) {
      if (model.get('script-initialized')) {
        console.log('view-document script already initialized, skipping');
        return;
      }
      model.set('script-initialized', true);
      console.log('Initializing view-document script');

      let input, button, iframe, fileNameSpan;
      const updateElements = () => {
        const el = model.getEl();
        if (!el) {
          console.warn('Model element not found for view-document');
          return false;
        }
        input = el.querySelector('.view-document-input');
        button = el.querySelector('.upload-button');
        iframe = el.querySelector('.view-document-iframe');
        fileNameSpan = el.querySelector('.file-name');

        if (!input || !button || !iframe || !fileNameSpan) {
          console.error('Required elements not found in view-document:', {
            input: !!input,
            button: !!button,
            iframe: !!iframe,
            fileNameSpan: !!fileNameSpan
          });
          return false;
        }
        return true;
      };

      if (!updateElements()) return;

      input.multiple = model.get('multiple') || false;
      input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';

      const setupButtonHandler = () => {
        if (!updateElements()) return;
        const newButton = button.cloneNode(true);
        if (button.parentNode) {
          button.parentNode.replaceChild(newButton, button);
          button = newButton;
        } else {
          console.warn('Button parentNode not found, skipping replacement');
          return;
        }

        button.addEventListener('click', (event) => {
          console.log('Upload button clicked');
          console.log('Input element:', input);
          console.log('Input attributes:', {
            type: input.type,
            accept: input.accept,
            disabled: input.disabled,
            inDOM: document.body.contains(input)
          });
          event.stopPropagation();
          event.preventDefault();

          const testInput = document.createElement('input');
          testInput.type = 'file';
          testInput.accept = input.accept || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
          testInput.multiple = input.multiple;
          document.body.appendChild(testInput);

          let inputWasAdded = false;
          if (!document.body.contains(input)) {
            document.body.appendChild(input);
            inputWasAdded = true;
            console.log('Input temporarily added to DOM');
          }

          testInput.addEventListener('change', (event) => {
            console.log('Test input changed', event.target.files);
            const files = event.target.files;
            if (files.length > 0) {
              input.files = files;
              const changeEvent = new Event('change', { bubbles: true });
              input.dispatchEvent(changeEvent);
            } else {
              console.log('No files selected in test input');
            }
            testInput.remove();
            if (inputWasAdded) {
              input.remove();
              console.log('Input removed from DOM');
            }
          });

          testInput.click();
          console.log('testInput.click() called');
        });
      };

      setupButtonHandler();

      let lastUrl = null;
      const setupInputHandler = () => {
        if (!updateElements()) return;
        input.removeEventListener('change', input.changeHandler);
        input.changeHandler = (event) => {
          console.log('File input changed', event.target.files, 'Event target:', event.target);
          console.log('Input state:', { files: input.files, value: input.value });
          const file = event.target.files[0];
          if (file) {
            if (lastUrl) {
              URL.revokeObjectURL(lastUrl);
              console.log('Revoked last URL:', lastUrl);
            }
            const url = URL.createObjectURL(file);
            lastUrl = url;
            model.set('selectedFile', { name: file.name, url: url, type: file.type });
            fileNameSpan.textContent = file.name;
            model.set('file-name', file.name);

            if (file.type.startsWith('image/')) {
              if (iframe.parentNode) {
                const img = document.createElement('img');
                img.src = url;
                img.style.maxWidth = '100%';
                img.style.height = 'auto';
                iframe.parentNode.replaceChild(img, iframe);
                iframe = img;
              }
            } else if (file.type === 'application/pdf') {
              if (iframe.tagName === 'IMG' && iframe.parentNode) {
                const newIframe = document.createElement('iframe');
                newIframe.className = 'view-document-iframe';
                newIframe.style.width = '100%';
                newIframe.style.height = '500px';
                newIframe.style.border = 'none';
                iframe.parentNode.replaceChild(newIframe, iframe);
                iframe = newIframe;
              }
              iframe.src = url;
            } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
              if (iframe.parentNode) {
                const reader = new FileReader();
                reader.onload = async (e) => {
                  try {
                    const result = await mammoth.convertToHtml({ arrayBuffer: e.target.result });
                    const container = document.createElement('div');
                    container.className = 'preview-container';
                    container.innerHTML = result.value;
                    iframe.parentNode.replaceChild(container, iframe);
                    iframe = container;
                  } catch (err) {
                    console.error('Error rendering DOCX:', err);
                    fileNameSpan.textContent = file.name + ' (Preview failed)';
                  }
                };
                reader.readAsArrayBuffer(file);
              }
            } else if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
              if (iframe.parentNode) {
                const reader = new FileReader();
                reader.onload = (e) => {
                  try {
                    const workbook = XLSX.read(e.target.result, { type: 'array' });
                    const sheet = workbook.Sheets[workbook.SheetNames[0]];
                    const html = XLSX.utils.sheet_to_html(sheet);
                    const container = document.createElement('div');
                    container.className = 'preview-container';
                    container.innerHTML = html;
                    iframe.parentNode.replaceChild(container, iframe);
                    iframe = container;
                  } catch (err) {
                    console.error('Error rendering XLSX:', err);
                    fileNameSpan.textContent = file.name + ' (Preview failed)';
                  }
                };
                reader.readAsArrayBuffer(file);
              }
            } else {
              console.warn('File type not supported:', file.type);
              iframe.src = '';
              fileNameSpan.textContent = file.name + ' (Preview not available)';
            }
            console.log('File selected:', file.name, 'URL:', url);
          } else {
            console.log('No file selected in original input');
            console.log('Current model state:', {
              selectedFile: model.get('selectedFile'),
              fileName: model.get('file-name')
            });
            if (lastUrl) {
              URL.revokeObjectURL(lastUrl);
              lastUrl = null;
              console.log('Revoked last URL:', lastUrl);
            }
            model.set('selectedFile', null);
            iframe.src = '';
            fileNameSpan.textContent = 'No file selected';
            model.set('file-name', 'No file selected');
          }
        };
        input.addEventListener('change', input.changeHandler);
      };

      setupInputHandler();

      model.on('change:multiple', () => {
        if (!updateElements()) return;
        input.multiple = model.get('multiple') || false;
        console.log('Multiple changed to:', input.multiple);
        setupButtonHandler();
      });

      model.on('change:fileType', () => {
        if (!updateElements()) return;
        const fileType = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
        input.accept = fileType;
        console.log('FileType changed to:', fileType);
        setupButtonHandler();
      });

      model.on('change:file-name', () => {
        if (!updateElements()) return;
        fileNameSpan.textContent = model.get('file-name') || 'No file selected';
        console.log('File name changed to:', fileNameSpan.textContent);
        const selectedFile = model.get('selectedFile');
        if (selectedFile) {
          if (selectedFile.type.startsWith('image/')) {
            if (iframe.tagName !== 'IMG' && iframe.parentNode) {
              const img = document.createElement('img');
              img.src = selectedFile.url;
              img.style.maxWidth = '100%';
              img.style.height = 'auto';
              iframe.parentNode.replaceChild(img, iframe);
              iframe = img;
            }
          } else if (selectedFile.type === 'application/pdf') {
            if (iframe.tagName === 'IMG' && iframe.parentNode) {
              const newIframe = document.createElement('iframe');
              newIframe.className = 'view-document-iframe';
              newIframe.style.width = '100%';
              newIframe.style.height = '500px';
              newIframe.style.border = 'none';
              iframe.parentNode.replaceChild(newIframe, iframe);
              iframe = newIframe;
            }
            iframe.src = selectedFile.url;
          } else if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            if (iframe.parentNode) {
              const reader = new FileReader();
              reader.onload = async (e) => {
                try {
                  const result = await mammoth.convertToHtml({ arrayBuffer: e.target.result });
                  const container = document.createElement('div');
                  container.className = 'preview-container';
                  container.innerHTML = result.value;
                  iframe.parentNode.replaceChild(container, iframe);
                  iframe = container;
                } catch (err) {
                  console.error('Error rendering DOCX:', err);
                  fileNameSpan.textContent = selectedFile.name + ' (Preview failed)';
                }
              };
              reader.readAsArrayBuffer(new Blob([selectedFile.url]));
            }
          } else if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
            if (iframe.parentNode) {
              const reader = new FileReader();
              reader.onload = (e) => {
                try {
                  const workbook = XLSX.read(e.target.result, { type: 'array' });
                  const sheet = workbook.Sheets[workbook.SheetNames[0]];
                  const html = XLSX.utils.sheet_to_html(sheet);
                  const container = document.createElement('div');
                  container.className = 'preview-container';
                  container.innerHTML = html;
                  iframe.parentNode.replaceChild(container, iframe);
                  iframe = container;
                } catch (err) {
                  console.error('Error rendering XLSX:', err);
                  fileNameSpan.textContent = selectedFile.name + ' (Preview failed)';
                }
              };
              reader.readAsArrayBuffer(new Blob([selectedFile.url]));
            }
          }
        }
      });

      const initializePreview = () => {
        if (!updateElements()) return;
        const selectedFile = model.get('selectedFile');
        if (selectedFile) {
          fileNameSpan.textContent = selectedFile.name;
          if (selectedFile.type.startsWith('image/')) {
            if (iframe.parentNode) {
              const img = document.createElement('img');
              img.src = selectedFile.url;
              img.style.maxWidth = '100%';
              img.style.height = 'auto';
              iframe.parentNode.replaceChild(img, iframe);
              iframe = img;
            }
          } else if (selectedFile.type === 'application/pdf') {
            if (iframe.tagName === 'IMG' && iframe.parentNode) {
              const newIframe = document.createElement('iframe');
              newIframe.className = 'view-document-iframe';
              newIframe.style.width = '100%';
              newIframe.style.height = '500px';
              newIframe.style.border = 'none';
              iframe.parentNode.replaceChild(newIframe, iframe);
              iframe = newIframe;
            }
            iframe.src = selectedFile.url;
          } else if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            if (iframe.parentNode) {
              const reader = new FileReader();
              reader.onload = async (e) => {
                try {
                  const result = await mammoth.convertToHtml({ arrayBuffer: e.target.result });
                  const container = document.createElement('div');
                  container.className = 'preview-container';
                  container.innerHTML = result.value;
                  iframe.parentNode.replaceChild(container, iframe);
                  iframe = container;
                } catch (err) {
                  console.error('Error rendering DOCX:', err);
                  fileNameSpan.textContent = selectedFile.name + ' (Preview failed)';
                }
              };
              reader.readAsArrayBuffer(new Blob([selectedFile.url]));
            }
          } else if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
            if (iframe.parentNode) {
              const reader = new FileReader();
              reader.onload = (e) => {
                try {
                  const workbook = XLSX.read(e.target.result, { type: 'array' });
                  const sheet = workbook.Sheets[workbook.SheetNames[0]];
                  const html = XLSX.utils.sheet_to_html(sheet);
                  const container = document.createElement('div');
                  container.className = 'preview-container';
                  container.innerHTML = html;
                  iframe.parentNode.replaceChild(container, iframe);
                  iframe = container;
                } catch (err) {
                  console.error('Error rendering XLSX:', err);
                  fileNameSpan.textContent = selectedFile.name + ' (Preview failed)';
                }
              };
              reader.readAsArrayBuffer(new Blob([selectedFile.url]));
            }
          }
        }
      };

      initializePreview();

      model.on('update', () => {
        console.log('view-document component updated, re-binding handlers');
        if (updateElements()) {
          input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
          setupButtonHandler();
          setupInputHandler();
          initializePreview();
        }
      });
    }

    initializeViewDocument(model);
  `,
    styleConfig: {
      sectors: []
    }
  },
  // {
  //   id: 'grid',
  //   type: 'grid',
  //   label: 'Grid',
  //   category: 'Layout',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-grid-wrapper',
  //       'data-component-id': 'grid'
  //     },
  //     components: [
  //       {
  //         type: 'grid-cell',
  //         tagName: 'div',
  //         attributes: {
  //           class: 'mui-grid-cell',
  //           'data-cell-id': 'cell-1'
  //         },
  //         content: 'Cell 1',
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     ],
  //     droppable: true,
  //     editable: true,
  //     selectable: true
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><rect x="6" y="6" width="6" height="6" rx="1" stroke="#ffffff" stroke-width="2"/><rect x="12" y="12" width="6" height="6" rx="1" stroke="#ffffff" stroke-width="2"/></svg>',
  //   traits: [
  //     {
  //       id: 'columns',
  //       name: 'columns',
  //       type: 'number',
  //       label: 'Columns',
  //       min: 1,
  //       max: 12,
  //       value: 2,
  //       changeProp: true
  //     },
  //     {
  //       id: 'rows',
  //       name: 'rows',
  //       type: 'number',
  //       label: 'Rows',
  //       min: 1,
  //       max: 12,
  //       value: 2,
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
  //       value: 1,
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
  //     }
  //   ],
  //   styles: `
  //   .mui-grid-wrapper {
  //     display: grid;
  //     grid-template-columns: var(--grid-template-columns, repeat(2, 1fr));
  //     grid-template-rows: var(--grid-template-rows, repeat(2, 1fr));
  //     gap: var(--spacing, 16px);
  //     padding: var(--padding, 16px);
  //     background-color: #121212;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     width: 100%;
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //   }
  //   .mui-grid-cell {
  //     background-color: #3D3AB8;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 80px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //   }
  //   .mui-grid-cell:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .mui-grid-cell:empty::before {
  //     content: 'Drag components here';
  //     color: #b0b0ff;
  //     font-size: 14px;
  //     display: flex;
  //     align-items: center;
  //     justify-content: center;
  //     height: 100%;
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
  //             default: '#121212'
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
  //             default: '#3D3AB8',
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
  //   let cellCounter = 1;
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
  //           content: \`Cell \${cellCounter}\`,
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
  //         selectable: true,
  //         styles: \`
  //           .mui-grid-cell {
  //             background-color: #3D3AB8;
  //             color: #ffffff;
  //             padding: 16px;
  //             border-radius: 4px;
  //             min-height: 80px;
  //             box-sizing: border-box;
  //             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //           }
  //         \`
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
  // },
  // {
  //   id: 'row',
  //   type: 'row',
  //   label: 'MUI Row',
  //   category: 'Layout',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-row-wrapper',
  //       'data-component-id': 'row'
  //     },
  //     components: [
  //       {
  //         type: 'row-column',
  //         tagName: 'div',
  //         attributes: {
  //           class: 'mui-row-column',
  //           'data-column-id': 'column-1'
  //         },
  //         content: 'Column 1',
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     ],
  //     droppable: true,
  //     editable: true,
  //     selectable: true
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><path d="M2 12H22" stroke="#ffffff" stroke-width="2"/></svg>',
  //   traits: [
  //     {
  //       id: 'columns',
  //       name: 'columns',
  //       type: 'number',
  //       label: 'Number of Columns',
  //       min: 1,
  //       max: 12,
  //       value: 1,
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
  //       id: 'scrollable',
  //       name: 'scrollable',
  //       type: 'checkbox',
  //       label: 'Scrollable',
  //       value: false,
  //       changeProp: true
  //     },
  //     {
  //       id: 'addColumn',
  //       name: 'addColumn',
  //       label: 'Add Column',
  //       type: 'button',
  //       command: 'add-row-column'
  //     },
  //     {
  //       id: 'removeColumn',
  //       name: 'removeColumn',
  //       label: 'Remove Column',
  //       type: 'button',
  //       command: 'remove-row-column'
  //     }
  //   ],
  //   styles: `
  //   .mui-row-wrapper {
  //     display: flex;
  //     flex-direction: column;
  //     flex-wrap: nowrap;
  //     gap: var(--spacing, 16px);
  //     padding: 16px;
  //     background-color: #121212;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     width: 100%;
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     overflow-y: var(--scrollable, hidden);
  //   }
  //   .mui-row-column {
  //     background-color: #3D3AB8;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 80px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //   }
  //   .mui-row-column:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .mui-row-column:empty::before {
  //     content: 'Drag components here';
  //     color: #b0b0ff;
  //     font-size: 14px;
  //     display: flex;
  //     align-items: center;
  //     justify-content: center;
  //     height: 100%;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-row-wrapper {
  //       gap: calc(var(--spacing, 16px) / 2);
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'row-styles',
  //         name: 'Row Styles',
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
  //             default: '#121212'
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
  //         id: 'column-styles',
  //         name: 'Column Styles',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'column-background-color',
  //             name: 'Column Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB8',
  //             selector: '.mui-row-column'
  //           },
  //           {
  //             id: 'column-padding',
  //             name: 'Column Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16,
  //             selector: '.mui-row-column'
  //           },
  //           {
  //             id: 'column-border-radius',
  //             name: 'Column Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 4,
  //             selector: '.mui-row-column'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   let columnCounter = 1;
  //   function updateRow(model) {
  //     console.log('updateRow called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const columns = parseInt(model.getTrait('columns')?.getValue() || '1');
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //     const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
  //     console.log('Row config:', { columns, spacing, scrollable });
  //     wrapper.style.gap = \`\${spacing}px\`;
  //     wrapper.style.overflowY = scrollable;
  //     const currentColumns = model.find('.mui-row-column').length;
  //     console.log('Current columns:', currentColumns);
  //     if (columns > currentColumns) {
  //       for (let i = currentColumns; i < columns; i++) {
  //         columnCounter++;
  //         model.append({
  //           type: 'row-column',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-row-column',
  //             'data-column-id': \`column-\${columnCounter}\`
  //           },
  //           content: \`Column \${columnCounter}\`,
  //           draggable: true,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added column:', columnCounter);
  //       }
  //     } else if (columns < currentColumns) {
  //       const columnsToRemove = model.find('.mui-row-column').slice(columns);
  //       columnsToRemove.forEach(col => col.remove());
  //       console.log('Removed columns:', currentColumns - columns);
  //     }
  //   }
  //   function addRowColumn({ component, editor }) {
  //     console.log('add-row-column command triggered');
  //     if (!component || component.get('type') !== 'row') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
  //       return;
  //     }
  //     const columnsTrait = component.getTrait('columns');
  //     const currentColumns = parseInt(columnsTrait.getValue() || '0');
  //     columnsTrait.setValue(currentColumns + 1);
  //     console.log('Incremented columns to:', currentColumns + 1);
  //     updateRow(component);
  //     editor.Modal.open({ title: 'Success', content: 'Column added successfully!' });
  //   }
  //   function removeRowColumn({ component, editor }) {
  //     console.log('remove-row-column command triggered');
  //     if (!component || component.get('type') !== 'row') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Row component.' });
  //       return;
  //     }
  //     const columnsTrait = component.getTrait('columns');
  //     const currentColumns = parseInt(columnsTrait.getValue() || '0');
  //     if (currentColumns === 0) {
  //       editor.Modal.open({ title: 'Warning', content: 'No columns to remove.' });
  //       return;
  //     }
  //     columnsTrait.setValue(currentColumns - 1);
  //     console.log('Decremented columns to:', currentColumns - 1);
  //     updateRow(component);
  //     editor.Modal.open({ title: 'Success', content: 'Column removed successfully!' });
  //   }
  //   editor.Components.addType('row-column', {
  //     model: {
  //       defaults: {
  //         type: 'row-column',
  //         tagName: 'div',
  //         attributes: { class: 'mui-row-column', 'data-column-id': '' },
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true,
  //         styles: \`
  //           .mui-row-column {
  //             background-color: #3D3AB8;
  //             color: #ffffff;
  //             padding: 16px;
  //             border-radius: 4px;
  //             min-height: 80px;
  //             box-sizing: border-box;
  //             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //           }
  //         \`
  //       }
  //     }
  //   });
  //   editor.Commands.add('add-row-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       addRowColumn({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-row-column', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeRowColumn({ component, editor });
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Initial updateRow call');
  //     updateRow(model);
  //   }
  //   model.on('change:columns change:spacing change:scrollable', () => {
  //     console.log('Trait changed, updating row');
  //     updateRow(model);
  //   });
  // `
  // },
  // {
  //   id: 'column',
  //   type: 'column',
  //   label: 'MUI Column',
  //   category: 'Layout',
  //   content: {
  //     tagName: 'div',
  //     attributes: {
  //       class: 'mui-column-wrapper',
  //       'data-component-id': 'column'
  //     },
  //     components: [
  //       {
  //         type: 'column-subcolumn',
  //         tagName: 'div',
  //         attributes: {
  //           class: 'mui-column-subcolumn',
  //           'data-subcolumn-id': 'subcolumn-1'
  //         },
  //         content: 'Sub-Column 1',
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true
  //       }
  //     ],
  //     droppable: true,
  //     editable: true,
  //     selectable: true
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="2" stroke="#ffffff" stroke-width="2"/><path d="M12 2V22" stroke="#ffffff" stroke-width="2"/></svg>',
  //   traits: [
  //     {
  //       id: 'subcolumns',
  //       name: 'subcolumns',
  //       type: 'number',
  //       label: 'Number of Sub-Columns',
  //       min: 1,
  //       max: 12,
  //       value: 1,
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
  //       id: 'scrollable',
  //       name: 'scrollable',
  //       type: 'checkbox',
  //       label: 'Scrollable',
  //       value: false,
  //       changeProp: true
  //     },
  //     {
  //       id: 'addSubcolumn',
  //       name: 'addSubcolumn',
  //       label: 'Add Sub-Column',
  //       type: 'button',
  //       command: 'add-column-subcolumn'
  //     },
  //     {
  //       id: 'removeSubcolumn',
  //       name: 'removeSubcolumn',
  //       label: 'Remove Sub-Column',
  //       type: 'button',
  //       command: 'remove-column-subcolumn'
  //     }
  //   ],
  //   styles: `
  //   .mui-column-wrapper {
  //     display: flex;
  //     flex-direction: row;
  //     flex-wrap: nowrap;
  //     gap: var(--spacing, 16px);
  //     padding: 16px;
  //     background-color: #121212;
  //     border-radius: 8px;
  //     min-height: 120px;
  //     width: 100%;
  //     box-sizing: border-box;
  //     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //     font-family: 'Roboto', sans-serif;
  //     overflow-x: var(--scrollable, hidden);
  //   }
  //   .mui-column-subcolumn {
  //     background-color: #3D3AB8;
  //     color: #ffffff;
  //     padding: 16px;
  //     border-radius: 4px;
  //     min-height: 80px;
  //     box-sizing: border-box;
  //     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //     transition: transform 0.2s, box-shadow 0.2s;
  //     flex: 1;
  //   }
  //   .mui-column-subcolumn:hover {
  //     transform: translateY(-2px);
  //     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //   }
  //   .mui-column-subcolumn:empty::before {
  //     content: 'Drag components here';
  //     color: #b0b0ff;
  //     font-size: 14px;
  //     display: flex;
  //     align-items: center;
  //     justify-content: center;
  //     height: 100%;
  //   }
  //   @media (max-width: 600px) {
  //     .mui-column-wrapper {
  //       flex-direction: column;
  //       gap: calc(var(--spacing, 16px) / 2);
  //     }
  //   }
  // `,
  //   styleConfig: {
  //     sectors: [
  //       {
  //         id: 'column-styles',
  //         name: 'Column Styles',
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
  //             default: '#121212'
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
  //         id: 'subcolumn-styles',
  //         name: 'Sub-Column Styles',
  //         open: false,
  //         properties: [
  //           {
  //             id: 'subcolumn-background-color',
  //             name: 'Sub-Column Background Color',
  //             property: 'background-color',
  //             type: 'color',
  //             default: '#3D3AB8',
  //             selector: '.mui-column-subcolumn'
  //           },
  //           {
  //             id: 'subcolumn-padding',
  //             name: 'Sub-Column Padding',
  //             property: 'padding',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 16,
  //             selector: '.mui-column-subcolumn'
  //           },
  //           {
  //             id: 'subcolumn-border-radius',
  //             name: 'Sub-Column Border Radius',
  //             property: 'border-radius',
  //             type: 'number',
  //             units: ['px', 'rem'],
  //             default: 4,
  //             selector: '.mui-column-subcolumn'
  //           }
  //         ]
  //       }
  //     ]
  //   },
  //   script: `
  //   let subcolumnCounter = 1;
  //   function updateColumn(model) {
  //     console.log('updateColumn called:', model.changed);
  //     const wrapper = model.getEl();
  //     if (!wrapper) {
  //       console.error('Wrapper element not found');
  //       return;
  //     }
  //     const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '1');
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16');
  //     const scrollable = model.getTrait('scrollable')?.getValue() ? 'auto' : 'hidden';
  //     console.log('Column config:', { subcolumns, spacing, scrollable });
  //     wrapper.style.gap = \`\${spacing}px\`;
  //     wrapper.style.overflowX = scrollable;
  //     const currentSubcolumns = model.find('.mui-column-subcolumn').length;
  //     console.log('Current subcolumns:', currentSubcolumns);
  //     if (subcolumns > currentSubcolumns) {
  //       for (let i = currentSubcolumns; i < subcolumns; i++) {
  //         subcolumnCounter++;
  //         model.append({
  //           type: 'column-subcolumn',
  //           tagName: 'div',
  //           attributes: {
  //             class: 'mui-column-subcolumn',
  //             'data-subcolumn-id': \`subcolumn-\${subcolumnCounter}\`
  //           },
  //           content: \`Sub-Column \${subcolumnCounter}\`,
  //           draggable: true,
  //           droppable: true,
  //           editable: true,
  //           selectable: true
  //         });
  //         console.log('Added subcolumn:', subcolumnCounter);
  //       }
  //     } else if (subcolumns < currentSubcolumns) {
  //       const subcolumnsToRemove = model.find('.mui-column-subcolumn').slice(subcolumns);
  //       subcolumnsToRemove.forEach(subcol => subcol.remove());
  //       console.log('Removed subcolumns:', currentSubcolumns - subcolumns);
  //     }
  //   }
  //   function addColumnSubcolumn({ component, editor }) {
  //     console.log('add-column-subcolumn command triggered');
  //     if (!component || component.get('type') !== 'column') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
  //       return;
  //     }
  //     const subcolumnsTrait = component.getTrait('subcolumns');
  //     const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
  //     subcolumnsTrait.setValue(currentSubcolumns + 1);
  //     console.log('Incremented subcolumns to:', currentSubcolumns + 1);
  //     updateColumn(component);
  //     editor.Modal.open({ title: 'Success', content: 'Sub-Column added successfully!' });
  //   }
  //   function removeColumnSubcolumn({ component, editor }) {
  //     console.log('remove-column-subcolumn command triggered');
  //     if (!component || component.get('type') !== 'column') {
  //       editor.Modal.open({ title: 'Error', content: 'Please select a Column component.' });
  //       return;
  //     }
  //     const subcolumnsTrait = component.getTrait('subcolumns');
  //     const currentSubcolumns = parseInt(subcolumnsTrait.getValue() || '0');
  //     if (currentSubcolumns === 0) {
  //       editor.Modal.open({ title: 'Warning', content: 'No sub-columns to remove.' });
  //       return;
  //     }
  //     subcolumnsTrait.setValue(currentSubcolumns - 1);
  //     console.log('Decremented subcolumns to:', currentSubcolumns - 1);
  //     updateColumn(component);
  //     editor.Modal.open({ title: 'Success', content: 'Sub-Column removed successfully!' });
  //   }
  //   editor.Components.addType('column-subcolumn', {
  //     model: {
  //       defaults: {
  //         type: 'column-subcolumn',
  //         tagName: 'div',
  //         attributes: { class: 'mui-column-subcolumn', 'data-subcolumn-id': '' },
  //         draggable: true,
  //         droppable: true,
  //         editable: true,
  //         selectable: true,
  //         styles: \`
  //           .mui-column-subcolumn {
  //             background-color: #3D3AB8;
  //             color: #ffffff;
  //             padding: 16px;
  //             border-radius: 4px;
  //             min-height: 80px;
  //             box-sizing: border-box;
  //             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //             flex: 1;
  //           }
  //         \`
  //       }
  //     }
  //   });
  //   editor.Commands.add('add-column-subcolumn', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       addColumnSubcolumn({ component, editor });
  //     }
  //   });
  //   editor.Commands.add('remove-column-subcolumn', {
  //     run: (editor, sender, options = {}) => {
  //       const component = options.component || editor.getSelected();
  //       removeColumnSubcolumn({ component, editor });
  //     }
  //   });
  //   if (model && model.getEl()) {
  //     console.log('Initial updateColumn call');
  //     updateColumn(model);
  //   }
  //   model.on('change:subcolumns change:spacing change:scrollable', () => {
  //     console.log('Trait changed, updating column');
  //     updateColumn(model);
  //   });
  // `
  // },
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 21H21V3H3V21Z" stroke="white" stroke-width="2"/><path d="M7 15V9" stroke="white" stroke-width="2"/><path d="M12 15V6" stroke="white" stroke-width="2"/><path d="M17 15V12" stroke="white" stroke-width="2"/></svg>',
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
  {
    id: 'table',
    type: 'table',
    label: 'Table',
    category: 'Data',
    content: {
      tagName: 'div',
      attributes: { class: 'table-wrapper' },
      components: [
        {
          tagName: 'table',
          attributes: { class: 'table-content' },
          components: [
            {
              tagName: 'thead',
              components: [
                {
                  tagName: 'tr',
                  components: [
                    { tagName: 'th', content: 'Column 1' },
                    { tagName: 'th', content: 'Column 2' }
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
                    { tagName: 'td', content: 'Cell 1' },
                    { tagName: 'td', content: 'Cell 2' }
                  ]
                },
                {
                  tagName: 'tr',
                  components: [
                    { tagName: 'td', content: 'Cell 3' },
                    { tagName: 'td', content: 'Cell 4' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h10v2H7v-2z" fill="white"/></svg>',
    traits: [
      {
        id: 'columns',
        name: 'columns',
        label: 'Columns (JSON)',
        type: 'text',
        changeProp: true,
        value: '["Column 1", "Column 2"]'
      },
      {
        id: 'data',
        name: 'data',
        label: 'Data (JSON)',
        type: 'text',
        changeProp: true,
        value: '[["Cell 1", "Cell 2"], ["Cell 3", "Cell 4"]]'
      },
      {
        id: 'addColumn',
        name: 'addColumn',
        label: 'Add Column',
        type: 'button',
        command: 'add-table-column'
      },
      {
        id: 'addRow',
        name: 'addRow',
        label: 'Add Row',
        type: 'button',
        command: 'add-table-row'
      }
    ],
    styles: `
    .table-wrapper {
      max-width: 800px;
      padding: 16px;
      background-color: #f7fafc;
      border: 2px solid #e2e8f0;
      border-radius: 4px;
      overflow-x: auto;
    }
    .table-content {
      width: 100%;
      border-collapse: collapse;
      background-color: #fff;
    }
    .table-content th,
    .table-content td {
      padding: 12px;
      text-align: left;
      border: 1px solid #e2e8f0;
      color: #4a5568;
    }
    .table-content th {
      background-color: #edf2f7;
      font-weight: 600;
    }
    .table-content tr:nth-child(even) {
      background-color: #f7fafc;
    }
    .table-content tr:hover {
      background-color: #edf2f7;
    }
  `,
    script: `
    (function(model, editor) {
      function updateTable(model) {
        console.log('updateTable called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const table = wrapper.querySelector('.table-content');
        if (!table) {
          console.error('Table element not found');
          return;
        }
        const traits = model.getTraits();
        try {
          const columns = JSON.parse(traits.find(t => t.getName() === 'columns')?.getValue() || '["Column 1", "Column 2"]');
          const data = JSON.parse(traits.find(t => t.getName() === 'data')?.getValue() || '[["Cell 1", "Cell 2"], ["Cell 3", "Cell 4"]]');
          
          // Обновление заголовков
          const thead = table.querySelector('thead');
          if (thead) {
            thead.innerHTML = \`<tr>\${columns.map(col => \`<th>\${col}</th>\`).join('')}</tr>\`;
          }
          
          // Обновление данных
          const tbody = table.querySelector('tbody');
          if (tbody) {
            tbody.innerHTML = data.map(row => {
              // Убедимся, что строка имеет столько же ячеек, сколько столбцов
              const cells = Array(columns.length).fill('');
              row.forEach((cell, i) => {
                if (i < columns.length) cells[i] = cell;
              });
              return \`<tr>\${cells.map(cell => \`<td>\${cell}</td>\`).join('')}</tr>\`;
            }).join('');
          }
          console.log('Table updated:', { columns, data });
        } catch (e) {
          console.error('Error updating table:', e);
          alert('Failed to update table. Check JSON format in traits.');
        }
      }

      // Функция для добавления столбца
      function addColumn({ component, editor }) {
        console.log('add-table-column command triggered');
        if (!component) {
          console.error('No component provided');
          editor.Modal.open({
            title: 'Error',
            content: 'No table component selected.'
          });
          return;
        }
        const columnsTrait = component.getTrait('columns');
        const dataTrait = component.getTrait('data');
        if (!columnsTrait || !dataTrait) {
          console.error('Traits not found');
          editor.Modal.open({
            title: 'Error',
            content: 'Table traits not found.'
          });
          return;
        }
        try {
          let columns = JSON.parse(columnsTrait.getValue() || '[]');
          let data = JSON.parse(dataTrait.getValue() || '[]');
          columns.push(\`Column \${columns.length + 1}\`);
          // Добавляем пустую ячейку в каждую строку
          data = data.map(row => [...row, '']);
          columnsTrait.setValue(JSON.stringify(columns));
          dataTrait.setValue(JSON.stringify(data));
          updateTable(component);
          editor.Modal.open({
            title: 'Success',
            content: \`Column \${columns.length} added successfully!\`
          });
        } catch (e) {
          console.error('Error adding column:', e);
          editor.Modal.open({
            title: 'Error',
            content: 'Failed to add column. Check JSON format.'
          });
        }
      }

      // Функция для добавления строки
      function addRow({ component, editor }) {
        console.log('add-table-row command triggered');
        if (!component) {
          console.error('No component provided');
          editor.Modal.open({
            title: 'Error',
            content: 'No table component selected.'
          });
          return;
        }
        const columnsTrait = component.getTrait('columns');
        const dataTrait = component.getTrait('data');
        if (!columnsTrait || !dataTrait) {
          console.error('Traits not found');
          editor.Modal.open({
            title: 'Error',
            content: 'Table traits not found.'
          });
          return;
        }
        try {
          let columns = JSON.parse(columnsTrait.getValue() || '[]');
          let data = JSON.parse(dataTrait.getValue() || '[]');
          // Создаем новую строку с пустыми ячейками
          const newRow = Array(columns.length).fill('');
          data.push(newRow);
          dataTrait.setValue(JSON.stringify(data));
          updateTable(component);
          editor.Modal.open({
            title: 'Success',
            content: \`Row \${data.length} added successfully!\`
          });
        } catch (e) {
          console.error('Error adding row:', e);
          editor.Modal.open({
            title: 'Error',
            content: 'Failed to add row. Check JSON format.'
          });
        }
      }

      // Регистрация команд
      editor.Commands.add('add-table-column', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          addColumn({ component, editor });
        }
      });

      editor.Commands.add('add-table-row', {
        run: (editor, sender, options = {}) => {
          const component = options.component || editor.getSelected();
          addRow({ component, editor });
        }
      });

      // Инициализация и обновление при изменении
      if (model && model.getEl()) {
        updateTable(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change:columns change:data', () => {
        console.log('Model traits changed:', model.changed);
        updateTable(model);
      });
    })(model, editor);
  `,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'circle-chart',
    type: 'circle-chart',
    label: 'Circle Chart',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="2"/><path d="M12 2V12L19.07 15.5" stroke="white" stroke-width="2"/></svg>',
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
    label: 'Bar Chart',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="12" width="4" height="9" stroke="white" stroke-width="2"/><rect x="10" y="6" width="4" height="15" stroke="white" stroke-width="2"/><rect x="17" y="9" width="4" height="12" stroke="white" stroke-width="2"/><path d="M3 21H21" stroke="white" stroke-width="2"/></svg>',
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
    label: 'Progress Bar',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: {
        class: 'progress-bar-container w-full',
        'data-component-id': 'progress-bar',
        'data-value': '50',
        'data-min': '0',
        'data-max': '100',
        'data-show-label': 'true'
      },
      components: [
        {
          tagName: 'div',
          attributes: { class: 'progress-bar' }
        },
        {
          tagName: 'div',
          attributes: { class: 'progress-label visible' },
          content: '50%'
        }
      ],
      droppable: false,
      editable: true,
      selectable: true
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="8" width="20" height="8" fill="#e0e0e0"/><rect x="2" y="8" width="12" height="8" fill="#4caf50"/></svg>',
    traits: [
      {
        id: 'value',
        name: 'value',
        label: 'Progress Value',
        type: 'number',
        changeProp: true,
        value: 50,
        min: 0
      },
      {
        id: 'min',
        name: 'min',
        label: 'Min Value',
        type: 'number',
        changeProp: true,
        value: 0
      },
      {
        id: 'max',
        name: 'max',
        label: 'Max Value',
        type: 'number',
        changeProp: true,
        value: 100,
        min: 1
      },
      {
        id: 'show-label',
        name: 'show-label',
        label: 'Show Percentage',
        type: 'checkbox',
        changeProp: true,
        value: true
      }
    ],
    styles: `
      .progress-bar-container {
        background-color: #2d3748;
        border: 1px solid #4a5568;
        border-radius: 4px;
        padding: 4px;
        box-sizing: border-box;
        width: 100%;
        height: 24px;
        position: relative;
        overflow: hidden;
      }
      .progress-bar {
        width: 50%;
        height: 100%;
        background-color: #4caf50;
        transition: width 0.3s ease;
      }
      .progress-label {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #ffffff;
        font-size: 12px;
        font-weight: 500;
        display: none;
      }
      .progress-label.visible {
        display: block;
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
              id: 'background-color-container',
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
              id: 'progress-color',
              name: 'progress-color',
              property: 'background-color',
              type: 'color',
              default: '#4caf50'
              // selector: '.progress-bar'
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
              id: 'height',
              name: 'height',
              property: 'height',
              type: 'number',
              units: ['px'],
              default: 24
            }
          ]
        },
        {
          id: 'label',
          name: 'Label',
          open: false,
          properties: [
            {
              id: 'label-color',
              name: 'label-color',
              property: 'color',
              type: 'color',
              default: '#ffffff'
              // selector: '.progress-label'
            },
            {
              id: 'label-font-size',
              name: 'font-size',
              property: 'font-size',
              type: 'number',
              units: ['px'],
              default: 12
              // selector: '.progress-label'
            }
          ]
        }
      ]
    },
    script: `
      function updateProgressBar(model) {
        const value = parseFloat(model.getAttributes()['data-value']) || 0;
        const min = parseFloat(model.getAttributes()['data-min']) || 0;
        const max = parseFloat(model.getAttributes()['data-max']) || 100;
        const showLabel = model.getAttributes()['data-show-label'] === 'true';
  
        const percentage = Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);
  
        const bar = model.find('.progress-bar')[0];
        if (bar) {
          bar.setStyle({ width: \`\${percentage}%\` });
        }
  
        let label = model.find('.progress-label')[0];
        if (showLabel) {
          if (!label) {
            label = model.append({
              tagName: 'div',
              attributes: { class: 'progress-label visible' },
              content: \`\${Math.round(percentage)}%\`
            })[0];
          } else {
            label.set({ content: \`\${Math.round(percentage)}%\` });
            label.addClass('visible');
          }
        } else if (label) {
          label.removeClass('visible');
        }
      }
  
      updateProgressBar(model);
    `
  },
  {
    id: 'road-map',
    type: 'road-map',
    label: 'Road Map',
    category: 'Data Visualization',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 4h16v2H4zm0 4h16v2H4zm0 4h16v2H4z"/></svg>`,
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
          tagName: 'label',
          attributes: {
            class: 'counter-label'
          },
          content: 'Counter'
        },
        {
          tagName: 'div',
          attributes: {
            class: 'counter-controls flex items-center space-x-2'
          },
          components: [
            {
              tagName: 'button',
              attributes: {
                class:
                  'counter-decrement bg-gray-200 text-gray-800 px-2 py-1 rounded',
                'data-action': 'decrement'
              },
              content: '−'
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
                class:
                  'counter-increment bg-gray-200 text-gray-800 px-2 py-1 rounded',
                'data-action': 'increment'
              },
              content: '+'
            }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16 13H13V16H11V13H8V11H11V8H13V11H16V13Z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Counter'
      },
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
        label: 'Step',
        type: 'number',
        changeProp: true,
        min: 1,
        value: 1
      },
      {
        id: 'min',
        name: 'min',
        label: 'Min Value',
        type: 'number',
        changeProp: true,
        value: -100
      },
      {
        id: 'max',
        name: 'max',
        label: 'Max Value',
        type: 'number',
        changeProp: true,
        value: 100
      }
    ],
    styles: `
      .counter-wrapper {
        max-width: 300px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: center;
      }
      .counter-label {
        display: block;
        font-size: 16px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 8px;
      }
      .counter-controls {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
      }
      .counter-value {
        font-size: 18px;
        color: #1a202c;
        min-width: 50px;
        text-align: center;
      }
      .counter-increment, .counter-decrement {
        cursor: pointer;
        font-weight: bold;
        transition: background-color 0.2s;
      }
      .counter-increment:hover, .counter-decrement:hover {
        background-color: #cbd5e0;
      }
    `,
    script: `
      function increment({ component }) {
        if (!component) {
          console.error('No component provided for increment');
          return;
        }
        const traits = component.getTraits();
        const currentValue = parseFloat(traits.find(t => t.getName() === 'start')?.getValue() || '0');
        const step = parseFloat(traits.find(t => t.getName() === 'step')?.getValue() || '1');
        const max = parseFloat(traits.find(t => t.getName() === 'max')?.getValue() || '100');
        const newValue = Math.min(currentValue + step, max);
        const startTrait = traits.find(t => t.getName() === 'start');
        if (startTrait) {
          startTrait.setValue(newValue);
        }
        updateCounter(component);
      }
  
      function decrement({ component }) {
        if (!component) {
          console.error('No component provided for decrement');
          return;
        }
        const traits = component.getTraits();
        const currentValue = parseFloat(traits.find(t => t.getName() === 'start')?.getValue() || '0');
        const step = parseFloat(traits.find(t => t.getName() === 'step')?.getValue() || '1');
        const min = parseFloat(traits.find(t => t.getName() === 'min')?.getValue() || '-100');
        const newValue = Math.max(currentValue - step, min);
        const startTrait = traits.find(t => t.getName() === 'start');
        if (startTrait) {
          startTrait.setValue(newValue);
        }
        updateCounter(component);
      }
  
      function updateCounter(model) {
        if (!model) {
          console.error('No model provided to updateCounter');
          return;
        }
  
        const wrapper = model.getEl();
        if (!wrapper) {
          console.error('No wrapper element found for model');
          return;
        }
  
        const traits = model.getTraits();
  
        try {
          const labelEl = wrapper.querySelector('.counter-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Counter';
            labelEl.textContent = label;
          }
        } catch (e) {
          console.error('Error updating counter label:', e);
        }
  
        try {
          const valueEl = wrapper.querySelector('.counter-value');
          if (valueEl) {
            const value = traits.find(t => t.getName() === 'start')?.getValue() || '0';
            valueEl.textContent = value;
          }
        } catch (e) {
          console.error('Error updating counter value:', e);
        }
      }
  
      try {
        if (model && model.getEl()) {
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
        } else {
          console.error('Model or model element is not available for initial render');
        }
      } catch (e) {
        console.error('Error during initial counter render:', e);
      }
  
      model.on('change', () => {
        updateCounter(model);
      });
    `,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'image-icon',
    type: 'image-icon',
    label: 'Image Icon',
    category: 'Decorative',
    content: {
      tagName: 'div',
      attributes: {
        class: 'icon-wrapper'
      },
      components: [
        {
          tagName: 'label',
          attributes: {
            class: 'icon-label'
          },
          content: 'Icon'
        },
        {
          tagName: 'img',
          attributes: {
            class: 'icon-element',
            src: 'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/star-fill.svg',
            alt: 'Star Icon'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Icon'
      },
      {
        id: 'icon',
        name: 'icon',
        label: 'Icon Type',
        type: 'select',
        changeProp: true,
        options: [
          {
            id: 'star',
            name: 'Star',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/star-fill.svg'
          },
          {
            id: 'heart',
            name: 'Heart',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/heart-fill.svg'
          },
          {
            id: 'circle',
            name: 'Circle',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/circle.svg'
          },
          {
            id: 'square',
            name: 'Square',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/square-fill.svg'
          },
          {
            id: 'check',
            name: 'Check',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/check.svg'
          },
          {
            id: 'x',
            name: 'X',
            value:
              'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/x.svg'
          }
        ],
        value:
          'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/star-fill.svg'
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 10,
        value: 24
      },
      {
        id: 'color',
        name: 'color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#1a202c'
      },
      {
        id: 'rotate',
        name: 'rotate',
        label: 'Rotate (deg)',
        type: 'number',
        changeProp: true,
        min: 0,
        max: 360,
        value: 0
      }
    ],
    styles: `
      .icon-wrapper {
        max-width: 200px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: center;
      }
      .icon-label {
        display: block;
        font-size: 14px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 8px;
      }
      .icon-element {
        display: inline-block;
        transition: transform 0.2s, filter 0.2s;
      }
    `,
    script: `
      function hexToRgb(hex) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return { r, g, b };
      }

      function rgbToFilter({ r, g, b }) {
        const rNorm = r / 255;
        const gNorm = g / 255;
        const bNorm = b / 255;
        return \`hue-rotate(0deg) sepia(100%) saturate(100%) brightness(100%) drop-shadow(0 0 0 rgb(\${r}, \${g}, \${b}))\`;
      }

      function updateIcon(model) {
        console.log('updateIcon called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }

        const wrapper = model.getEl();
        const traits = model.getTraits();

        try {
          const labelEl = wrapper.querySelector('.icon-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Icon';
            labelEl.textContent = label;
          }

          const iconEl = wrapper.querySelector('.icon-element');
          if (iconEl) {
            const iconSrc = traits.find(t => t.getName() === 'icon')?.getValue() || 'https://cdnjs.cloudflare.com/ajax/libs/octicons/17.0.0/svg/star-fill.svg';
            const size = traits.find(t => t.getName() === 'size')?.getValue() || '24';
            const color = traits.find(t => t.getName() === 'color')?.getValue() || '#1a202c';
            const rotate = traits.find(t => t.getName() === 'rotate')?.getValue() || '0';

            console.log('Updating icon:', { iconSrc, size, color, rotate });
            iconEl.src = iconSrc;
            iconEl.width = size;
            iconEl.height = size;
            iconEl.style.transform = \`rotate(\${rotate}deg)\`;
            if (iconSrc.endsWith('.svg')) {
              const rgb = hexToRgb(color);
              iconEl.style.filter = rgbToFilter(rgb);
            } else {
              iconEl.style.filter = ''; // Не применяем фильтр для PNG
            }
          }
        } catch (e) {
          console.error('Error updating icon:', e);
        }
      }

      if (model && model.getEl()) {
        updateIcon(model);
      } else {
        console.error('Model or element not available');
      }

      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updateIcon(model);
      });
    `,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'password',
    type: 'password',
    label: 'Password Field',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: {
        class: 'password-wrapper'
      },
      components: [
        {
          tagName: 'label',
          attributes: {
            class: 'password-label',
            for: 'password-input'
          },
          content: 'Password'
        },
        {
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
              content: 'Show'
            }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Password'
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter password'
      },
      {
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'showToggle',
        name: 'showToggle',
        label: 'Show Toggle Button',
        type: 'checkbox',
        changeProp: true,
        value: true
      }
    ],
    styles: `
      .password-wrapper {
        max-width: 300px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: left;
      }
      .password-label {
        display: block;
        font-size: 14px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 8px;
      }
      .password-input-container {
        position: relative;
        display: flex;
        align-items: center;
      }
      .password-input {
        width: 100%;
        padding: 8px;
        font-size: 14px;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        outline: none;
        transition: border-color 0.2s;
      }
      .password-input:focus {
        border-color: #3182ce;
      }
      .password-toggle {
        position: absolute;
        right: 8px;
        background: none;
        border: none;
        font-size: 12px;
        color: #3182ce;
        cursor: pointer;
        padding: 4px;
      }
      .password-toggle:hover {
        color: #2b6cb0;
      }
    `,
    script: `
      function updatePasswordField(model) {
        console.log('updatePasswordField called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }

        const wrapper = model.getEl();
        const traits = model.getTraits();

        try {
          const labelEl = wrapper.querySelector('.password-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Password';
            labelEl.textContent = label;
          }

          const inputEl = wrapper.querySelector('.password-input');
          if (inputEl) {
            const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter password';
            const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
            inputEl.placeholder = placeholder;
            inputEl.required = required;
          }

          const toggleEl = wrapper.querySelector('.password-toggle');
          if (toggleEl) {
            const showToggle = traits.find(t => t.getName() === 'showToggle')?.getValue() || true;
            toggleEl.style.display = showToggle ? 'block' : 'none';

            // Remove existing listeners to prevent duplicates
            toggleEl.onclick = null;
            toggleEl.onclick = () => {
              if (inputEl.type === 'password') {
                inputEl.type = 'text';
                toggleEl.textContent = 'Hide';
              } else {
                inputEl.type = 'password';
                toggleEl.textContent = 'Show';
              }
            };
          }
        } catch (e) {
          console.error('Error updating password field:', e);
        }
      }

      if (model && model.getEl()) {
        updatePasswordField(model);
      } else {
        console.error('Model or element not available');
      }

      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updatePasswordField(model);
      });
    `,
    styleConfig: {
      sectors: []
    }
  },
  {
    id: 'email',
    type: 'email',
    label: 'Email Field',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'email-wrapper' },
      components: [
        {
          tagName: 'label',
          attributes: { class: 'email-label', for: 'email-input' },
          content: 'Email'
        },
        {
          tagName: 'input',
          attributes: {
            type: 'email',
            class: 'email-input',
            id: 'email-input',
            placeholder: 'Enter email'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Email'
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
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .email-wrapper {
        max-width: 300px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: left;
      }
      .email-label {
        display: block;
        font-size: 14px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 8px;
      }
      .email-input {
        width: 100%;
        padding: 8px;
        font-size: 14px;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        outline: none;
        transition: border-color 0.2s;
      }
      .email-input:focus {
        border-color: #3182ce;
      }
    `,
    script: `
      function updateEmailField(model) {
        console.log('updateEmailField called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const traits = model.getTraits();
        try {
          const labelEl = wrapper.querySelector('.email-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Email';
            labelEl.textContent = label;
          }
          const inputEl = wrapper.querySelector('.email-input');
          if (inputEl) {
            const placeholder = traits.find(t => t.getName() === 'placeholder')?.getValue() || 'Enter email';
            const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
            inputEl.placeholder = placeholder;
            inputEl.required = required;
          }
        } catch (e) {
          console.error('Error updating email field:', e);
        }
      }
      if (model && model.getEl()) {
        updateEmailField(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updateEmailField(model);
      });
    `,
    styleConfig: { sectors: [] }
  },
  // Phone Component
  {
    id: 'phone',
    type: 'phone',
    label: 'Phone Field',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'phone-wrapper' },
      components: [
        {
          tagName: 'label',
          attributes: { class: 'phone-label', for: 'phone-input' },
          content: 'Phone'
        },
        {
          tagName: 'input',
          attributes: {
            type: 'tel',
            class: 'phone-input',
            id: 'phone-input',
            placeholder: 'Enter phone number'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.02l-2.2 2.2z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Phone'
      },
      {
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter phone number'
      },
      {
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .phone-wrapper {
        max-width: 300px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: left;
      }
      .phone-label {
        display: block;
        font-size: 14px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 8px;
      }
      .phone-input {
        width: 100%;
        padding: 8px;
        font-size: 14px;
        border: 1px solid #e2e8f0;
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
    styleConfig: { sectors: [] }
  },
  // Range Component
  {
    id: 'range',
    type: 'range',
    label: 'Range Slider',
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
            value: '50'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 13H3v-2h18v2zm-6-8H9v6h6V5zm-2 4h-2V7h2v2zm-4 8h6v6H9v-6zm2 4h2v-2h-2v2z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Range'
      },
      {
        id: 'min',
        name: 'min',
        label: 'Min',
        type: 'number',
        changeProp: true,
        value: 0
      },
      {
        id: 'max',
        name: 'max',
        label: 'Max',
        type: 'number',
        changeProp: true,
        value: 100
      },
      {
        id: 'value',
        name: 'value',
        label: 'Default Value',
        type: 'number',
        changeProp: true,
        value: 50
      },
      {
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      }
    ],
    styles: `
      .range-wrapper {
        max-width: 300px;
        padding: 16px;
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        text-align: left;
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
      }
      .range-input::-webkit-slider-thumb {
        background: #3182ce;
        cursor: pointer;
      }
      .range-input::-moz-range-thumb {
        background: #3182ce;
        cursor: pointer;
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
          const labelEl = wrapper.querySelector('.range-label');
          if (labelEl) {
            const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Range';
            labelEl.textContent = label;
          }
          const inputEl = wrapper.querySelector('.range-input');
          if (inputEl) {
            const min = traits.find(t => t.getName() === 'min')?.getValue() || 0;
            const max = traits.find(t => t.getName() === 'max')?.getValue() || 100;
            const value = traits.find(t => t.getName() === 'value')?.getValue() || 50;
            const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
            inputEl.min = min;
            inputEl.max = max;
            inputEl.value = value;
            inputEl.required = required;
          }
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
    styleConfig: { sectors: [] }
  },
  // Radio Component
  {
    id: 'single-radio',
    type: 'single-radio',
    label: 'Single Radio',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'radio-wrapper' },
      components: [
        {
          tagName: 'label',
          attributes: { class: 'radio-label', for: 'radio-input' },
          content: 'Radio'
        },
        {
          tagName: 'input',
          attributes: {
            type: 'radio',
            class: 'radio-input',
            id: 'radio-input'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="white"/></svg>',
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
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 10,
        value: 20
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
    .radio-wrapper {
      max-width: 300px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: left;
    }
    .radio-label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      color: #1a202c;
      margin-bottom: 8px;
    }
    .radio-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
    }
    .radio-input:focus {
      outline: 2px solid #3182ce;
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
        const labelEl = wrapper.querySelector('.radio-label');
        if (labelEl) {
          const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Radio';
          labelEl.textContent = label;
          console.log('Label updated:', label);
        }
        const inputEl = wrapper.querySelector('.radio-input');
        if (inputEl) {
          const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
          const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
          const size = traits.find(t => t.getName() === 'size')?.getValue() || 20;
          const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
          inputEl.checked = checked;
          inputEl.required = required;
          inputEl.style.width = \`\${size}px\`;
          inputEl.style.height = \`\${size}px\`;
          inputEl.style.accentColor = color;
          console.log('Radio updated:', { checked, required, size, color });
        } else {
          console.error('No .radio-input element found');
        }
      } catch (e) {
        console.error('Error updating radio field:', e);
      }
    }
    if (model && model.getEl()) {
      updateRadioField(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateRadioField(model);
    });
  `,
    styleConfig: { sectors: [] }
  },
  // Checkbox Component
  {
    id: 'single-checkbox',
    type: 'single-checkbox',
    label: 'Single Checkbox',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'checkbox-wrapper' },
      components: [
        {
          tagName: 'label',
          attributes: { class: 'checkbox-label', for: 'checkbox-input' },
          content: 'Checkbox'
        },
        {
          tagName: 'input',
          attributes: {
            type: 'checkbox',
            class: 'checkbox-input',
            id: 'checkbox-input'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5c-1.11 0-2 .89-2 2v14c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Checkbox'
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
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 10,
        value: 20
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
    .checkbox-wrapper {
      max-width: 300px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: left;
    }
    .checkbox-label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      color: #1a202c;
      margin-bottom: 8px;
    }
    .checkbox-input {
      margin: 0;
      cursor: pointer;
      transition: all 0.2s;
    }
    .checkbox-input:focus {
      outline: 2px solid #3182ce;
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
        const labelEl = wrapper.querySelector('.checkbox-label');
        if (labelEl) {
          const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Checkbox';
          labelEl.textContent = label;
          console.log('Label updated:', label);
        }
        const inputEl = wrapper.querySelector('.checkbox-input');
        if (inputEl) {
          const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
          const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
          const size = traits.find(t => t.getName() === 'size')?.getValue() || 20;
          const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
          inputEl.checked = checked;
          inputEl.required = required;
          inputEl.style.width = \`\${size}px\`;
          inputEl.style.height = \`\${size}px\`;
          inputEl.style.accentColor = color;
          console.log('Checkbox updated:', { checked, required, size, color });
        } else {
          console.error('No .checkbox-input element found');
        }
      } catch (e) {
        console.error('Error updating checkbox field:', e);
      }
    }
    if (model && model.getEl()) {
      updateCheckboxField(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateCheckboxField(model);
    });
  `,
    styleConfig: { sectors: [] }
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
          attributes: { class: 'switch-label' },
          content: 'Switch'
        },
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h10c2.76 0 5-2.24 5-5s-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Switch'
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
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 20,
        value: 30
      },
      {
        id: 'color',
        name: 'color',
        label: 'Active Color',
        type: 'color',
        changeProp: true,
        value: '#3182ce'
      }
    ],
    styles: `
    .switch-wrapper {
      max-width: 300px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: left;
    }
    .switch-label {
      display: block;
      font-size: 14px;
      font-weight: bold;
      color: #1a202c;
      margin-bottom: 8px;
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
    }
    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: all 1s;
      border-radius:50px;
    }
    .slider:before {
      position: absolute;
      content: "";
      height: calc(var(--switch-height, 30px) - 4px);
      width: calc(var(--switch-height, 30px) - 4px);
      left: 2px;
      bottom: 2px;
      background-color: white;
      transition: all 0.4s;
      border-radius: 50%;
    }
    .switch-input:checked + .slider {
      background-color: var(--switch-color, #3182ce);
    }
    .switch-input:checked + .slider:before {
      transform: translateX(calc(var(--switch-width, 50px) - var(--switch-height, 30px)));
    }
    .switch-input:focus + .slider {
      outline: 2px solid #3182ce;
      outline-offset: 2px;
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
        const labelEl = wrapper.querySelector('.switch-label');
        if (labelEl) {
          const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Switch';
          labelEl.textContent = label;
          console.log('Label updated:', label);
        }
        const inputEl = wrapper.querySelector('.switch-input');
        const switchEl = wrapper.querySelector('.switch');
        if (inputEl && switchEl) {
          const checked = traits.find(t => t.getName() === 'checked')?.getValue() || false;
          const required = traits.find(t => t.getName() === 'required')?.getValue() || false;
          const size = traits.find(t => t.getName() === 'size')?.getValue() || 30;
          const color = traits.find(t => t.getName() === 'color')?.getValue() || '#3182ce';
          inputEl.checked = checked;
          inputEl.required = required;
          switchEl.style.setProperty('--switch-height', \`\${size}px\`);
          switchEl.style.setProperty('--switch-width', \`\${size * 1.7}px\`);
          switchEl.style.setProperty('--switch-color', color);
          console.log('Switch updated:', { checked, required, size, color });
        } else {
          console.error('No .switch-input or .switch element found');
        }
      } catch (e) {
        console.error('Error updating switch field:', e);
      }
    }
    if (model && model.getEl()) {
      updateSwitchField(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateSwitchField(model);
    });
  `,
    styleConfig: { sectors: [] }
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
            src: 'https://via.placeholder.com/150',
            alt: 'Circle Image'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="2"/><path d="M3 12h18M12 3v18" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'selectImage',
        name: 'selectImage',
        label: 'Select Image',
        type: 'file',
        changeProp: true,
        accept: 'image/*'
      },
      {
        id: 'alt',
        name: 'alt',
        label: 'Alt Text',
        type: 'text',
        changeProp: true,
        value: 'Circle Image'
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
      width: 150px;
      height: 150px;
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
  `
  },
  {
    id: 'button-icon',
    type: 'button-icon',
    label: 'Button Icon',
    category: 'Basic',
    content: {
      tagName: 'div',
      attributes: { class: 'button-icon-wrapper' },
      components: [
        {
          tagName: 'button',
          attributes: { class: 'button-icon' },
          components: [
            {
              tagName: 'span',
              attributes: { class: 'icon' },
              content:
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>'
            },
            {
              tagName: 'span',
              attributes: { class: 'label' },
              content: 'Button'
            }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13h14v-2H5v2zm-2 8h18v-2H3v2zM3 5v2h18V5H3z" fill="white"/></svg>',
    traits: [
      {
        id: 'label',
        name: 'label',
        label: 'Label',
        type: 'text',
        changeProp: true,
        value: 'Button'
      },
      {
        id: 'icon',
        name: 'icon',
        label: 'Icon (SVG)',
        type: 'text',
        changeProp: true,
        value:
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>'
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
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 30,
        value: 40
      }
    ],
    styles: `
    .button-icon-wrapper {
      max-width: 300px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: center;
    }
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
    .icon {
      display: inline-flex;
      align-items: center;
    }
    .icon svg {
      width: calc(var(--button-height, 40px) * 0.5);
      height: calc(var(--button-height, 40px) * 0.5);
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
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const buttonEl = wrapper.querySelector('.button-icon');
        if (buttonEl) {
          const labelEl = buttonEl.querySelector('.label');
          const iconEl = buttonEl.querySelector('.icon');
          const label = traits.find(t => t.getName() === 'label')?.getValue() || 'Button';
          const icon = traits.find(t => t.getName() === 'icon')?.getValue() || '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>';
          const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#3182ce';
          const textColor = traits.find(t => t.getName() === 'textColor')?.getValue() || '#ffffff';
          const size = traits.find(t => t.getName() === 'size')?.getValue() || 40;
          labelEl.textContent = label;
          iconEl.innerHTML = icon;
          buttonEl.style.setProperty('--bg-color', bgColor);
          buttonEl.style.setProperty('--text-color', textColor);
          buttonEl.style.setProperty('--button-height', \`\${size}px\`);
          console.log('Button Icon updated:', { label, icon, bgColor, textColor, size });
        } else {
          console.error('No .button-icon element found');
        }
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
    styleConfig: { sectors: [] }
  },
  {
    id: 'iframe',
    type: 'iframe',
    label: 'Iframe',
    category: 'Media',
    content: {
      tagName: 'div',
      attributes: { class: 'iframe-wrapper' },
      components: [
        {
          tagName: 'iframe',
          attributes: {
            class: 'iframe-content',
            src: 'https://www.example.com',
            frameborder: '0'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" fill="white"/></svg>',
    traits: [
      {
        id: 'src',
        name: 'src',
        label: 'URL',
        type: 'text',
        changeProp: true,
        value: 'https://www.example.com'
      },
      {
        id: 'width',
        name: 'width',
        label: 'Width (px)',
        type: 'number',
        changeProp: true,
        min: 100,
        value: 500
      },
      {
        id: 'height',
        name: 'height',
        label: 'Height (px)',
        type: 'number',
        changeProp: true,
        min: 100,
        value: 300
      },
      {
        id: 'borderColor',
        name: 'borderColor',
        label: 'Border Color',
        type: 'color',
        changeProp: true,
        value: '#e2e8f0'
      },
      {
        id: 'allow',
        name: 'allow',
        label: 'Allow Permissions',
        type: 'text',
        changeProp: true,
        value: 'fullscreen'
      }
    ],
    styles: `
    .iframe-wrapper {
      max-width: 600px;
      padding: 16px;
      background-color: #f7fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      text-align: center;
    }
    .iframe-content {
      width: var(--iframe-width, 500px);
      height: var(--iframe-height, 300px);
      border: 2px solid var(--border-color, #e2e8f0);
      border-radius: 4px;
      transition: all 0.2s;
    }
  `,
    script: `
    function updateIframe(model) {
      console.log('updateIframe called:', model.changed);
      if (!model || !model.getEl()) {
        console.error('No model or wrapper element');
        return;
      }
      const wrapper = model.getEl();
      const traits = model.getTraits();
      try {
        const iframeEl = wrapper.querySelector('.iframe-content');
        if (iframeEl) {
          const src = traits.find(t => t.getName() === 'src')?.getValue() || 'https://www.example.com';
          const width = traits.find(t => t.getName() === 'width')?.getValue() || 500;
          const height = traits.find(t => t.getName() === 'height')?.getValue() || 300;
          const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
          const allow = traits.find(t => t.getName() === 'allow')?.getValue() || 'fullscreen';
          iframeEl.src = src;
          iframeEl.style.setProperty('--iframe-width', \`\${width}px\`);
          iframeEl.style.setProperty('--iframe-height', \`\${height}px\`);
          iframeEl.style.setProperty('--border-color', borderColor);
          iframeEl.setAttribute('allow', allow);
          console.log('Iframe updated:', { src, width, height, borderColor, allow });
        } else {
          console.error('No .iframe-content element found');
        }
      } catch (e) {
        console.error('Error updating iframe:', e);
      }
    }
    if (model && model.getEl()) {
      updateIframe(model);
    } else {
      console.error('Model or element not available');
    }
    model.on('change', () => {
      console.log('Model changed:', model.changed);
      updateIframe(model);
    });
  `,
    styleConfig: { sectors: [] }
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 5h4v14h-4V5zm-6 6h4v6H4v-6zm12 0h4v6h-4v-6z" fill="white"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h18v18H3V3zm16 16V5H5v14h14z" fill="white"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3v18h18V3H3zm16 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v6H7v-6z" fill="white"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h18v18H3V3zm16 16V5H5v14h14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" fill="white"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="white"/></svg>',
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
            { tagName: 'li', content: 'Item 1' },
            { tagName: 'li', content: 'Item 2' }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4h2v2H3V4zm0 6h2v2H3v-2zm0 6h2v2H3v-2zm4 0h14v2H7v-2zm0-6h14v2H7v-2zm0-6h14v2H7V4z" fill="white"/></svg>',
    traits: [
      {
        id: 'items',
        name: 'items',
        label: 'Items (JSON)',
        type: 'text',
        changeProp: true,
        value: '["Item 1", "Item 2"]'
      },
      {
        id: 'type',
        name: 'type',
        label: 'List Type',
        type: 'select',
        options: [
          { value: 'ul', label: 'Unordered' },
          { value: 'ol', label: 'Ordered' }
        ],
        changeProp: true,
        value: 'ul'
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
      },
      {
        id: 'addItem',
        name: 'add-item',
        label: 'Add Item',
        type: 'button',
        command: 'add-list-item'
      }
    ],
    styles: `
      .list-wrapper {
        max-width: 400px;
        padding: 16px;
        background-color: var(--bg-color, #f7fafc);
        border: 2px solid var(--border-color, #e2e8f0);
        border-radius: 4px;
        text-align: left;
      }
      .list-content {
        padding-left: 20px;
        margin: 0;
        color: #4a5568;
      }
      .list-content li {
        margin-bottom: 8px;
      }
    `,
    script: `
      function updateList(model) {
        console.log('updateList called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const traits = model.getTraits();
        try {
          const listEl = wrapper.querySelector('.list-content');
          if (listEl) {
            const items = JSON.parse(traits.find(t => t.getName() === 'items')?.getValue() || '["Item 1", "Item 2"]');
            const type = traits.find(t => t.getName() === 'type')?.getValue() || 'ul';
            const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
            const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
            listEl.outerHTML = \`<\${type} class="list-content">\${items.map(item => \`<li>\${item}</li>\`).join('')}</\${type}>\`;
            wrapper.style.setProperty('--bg-color', bgColor);
            wrapper.style.setProperty('--border-color', borderColor);
            console.log('List updated:', { items, type, bgColor, borderColor });
          } else {
            console.error('No .list-content found');
          }
        } catch (e) {
          console.error('Error updating list:', e);
        }
      }
      if (model && model.getEl()) {
        updateList(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updateList(model);
      });
    `,
    styleConfig: { sectors: [] }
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
              tagName: 'button',
              attributes: { class: 'tab-button active' },
              content: 'Tab 1'
            },
            {
              tagName: 'button',
              attributes: { class: 'tab-button' },
              content: 'Tab 2'
            }
          ]
        },
        {
          tagName: 'div',
          attributes: { class: 'tabs-content' },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'tab-pane active' },
              content: 'Content for Tab 1'
            },
            {
              tagName: 'div',
              attributes: { class: 'tab-pane' },
              content: 'Content for Tab 2'
            }
          ]
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h18v18H3V3zm16 16V7H5v12h14zm-12-8h10V9H7v2z" fill="white"/></svg>',
    traits: [
      {
        id: 'tabs',
        name: 'tabs',
        label: 'Tabs (JSON)',
        type: 'text',
        changeProp: true,
        value:
          '[{"name": "Tab 1", "content": "Content for Tab 1"}, {"name": "Tab 2", "content": "Content for Tab 2"}]'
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
      },
      {
        id: 'addTab',
        name: 'add-tab',
        label: 'Add Tab',
        type: 'button',
        command: 'add-tab'
      }
    ],
    styles: `
      .tabs-wrapper {
        max-width: 600px;
        padding: 16px;
        background-color: #f7fafc;
        border: 2px solid var(--border-color, #e2e8f0);
        border-radius: 4px;
        text-align: left;
      }
      .tabs-nav {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
      }
      .tab-button {
        padding: 8px 16px;
        background-color: #e2e8f0;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: background-color 0.2s;
      }
      .tab-button.active {
        background-color: #3182ce;
        color: white;
      }
      .tab-button:hover {
        background-color: #cbd5e0;
      }
      .tabs-content {
        background-color: var(--bg-color, #f7fafc);
        padding: 12px;
        border-radius: 4px;
      }
      .tab-pane {
        display: none;
      }
      .tab-pane.active {
        display: block;
      }
    `,
    script: `
      function updateTabs(model) {
        console.log('updateTabs called:', model.changed);
        if (!model || !model.getEl()) {
          console.error('No model or wrapper element');
          return;
        }
        const wrapper = model.getEl();
        const traits = model.getTraits();
        try {
          const navEl = wrapper.querySelector('.tabs-nav');
          const contentEl = wrapper.querySelector('.tabs-content');
          if (navEl && contentEl) {
            const tabs = JSON.parse(traits.find(t => t.getName() === 'tabs')?.getValue() || '[{"name": "Tab 1", "content": "Content for Tab 1"}, {"name": "Tab 2", "content": "Content for Tab 2"}]');
            const bgColor = traits.find(t => t.getName() === 'bgColor')?.getValue() || '#f7fafc';
            const borderColor = traits.find(t => t.getName() === 'borderColor')?.getValue() || '#e2e8f0';
            navEl.innerHTML = tabs.map((tab, i) => \`<button class="tab-button\${i === 0 ? ' active' : ''}" data-index="\${i}">\${tab.name}</button>\`).join('');
            contentEl.innerHTML = tabs.map((tab, i) => \`<div class="tab-pane\${i === 0 ? ' active' : ''}">\${tab.content}</div>\`).join('');
            wrapper.style.setProperty('--bg-color', bgColor);
            wrapper.style.setProperty('--border-color', borderColor);
            const buttons = navEl.querySelectorAll('.tab-button');
            const panes = contentEl.querySelectorAll('.tab-pane');
            buttons.forEach(button => {
              button.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));
                button.classList.add('active');
                panes[button.dataset.index].classList.add('active');
                console.log('Tab switched:', button.dataset.index);
              });
            });
            console.log('Tabs updated:', { tabs, bgColor, borderColor });
          } else {
            console.error('Missing tabs elements');
          }
        } catch (e) {
          console.error('Error updating tabs:', e);
        }
      }
      if (model && model.getEl()) {
        updateTabs(model);
      } else {
        console.error('Model or element not available');
      }
      model.on('change', () => {
        console.log('Model changed:', model.changed);
        updateTabs(model);
      });
    `,
    styleConfig: { sectors: [] }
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-6 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="#ffffff"/></svg>',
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
    label: 'Carousel',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 5h18v14H3V5zm2 2v10h14V7H5zm14-2l4 4-4 4V5zm-14 0v8l-4-4 4-4z" fill="white"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h6v18H3V3zm8 0h10v2H11V3zm0 4h10v2H11V7zm0 4h10v2H11v-2zm0 4h10v2H11v-2zm0 4h10v2H11v-2z" fill="white"/></svg>',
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
  // Section
  // {
  //   id: 'section',
  //   type: 'section',
  //   label: 'Section',
  //   category: 'Layout',
  //   content: {
  //     tagName: 'section',
  //     attributes: { class: 'section-wrapper' },
  //     components: [
  //       {
  //         tagName: 'div',
  //         content: 'Section Content'
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="white" stroke-width="2"/></svg>',
  //   traits: [
  //     {
  //       id: 'bgColor',
  //       name: 'bgColor',
  //       label: 'Background Color',
  //       type: 'color',
  //       changeProp: true,
  //       value: '#ffffff'
  //     },
  //     {
  //       id: 'padding',
  //       name: 'padding',
  //       label: 'Padding (px)',
  //       type: 'number',
  //       changeProp: true,
  //       min: 0,
  //       value: 16
  //     }
  //   ],
  //   styles: `
  //     .section-wrapper {
  //       background-color: var(--bg-color, #ffffff);
  //       padding: var(--padding, 16px);
  //       margin: 10px 0;
  //       border-radius: 4px;
  //     }
  //   `,
  //   script: `
  //     function updateSection(model) {
  //       console.log('updateSection called:', model.changed);
  //       const wrapper = model.getEl();
  //       if (!wrapper) return;
  //       const bgColor = model.getTrait('bgColor')?.getValue() || '#ffffff';
  //       const padding = model.getTrait('padding')?.getValue() || 16;
  //       wrapper.style.setProperty('--bg-color', bgColor);
  //       wrapper.style.setProperty('--padding', \`\${padding}px\`);
  //     }
  //     if (model && model.getEl()) updateSection(model);
  //     model.on('change:bgColor change:padding', () => updateSection(model));
  //   `,
  //   styleConfig: {
  //     sectors: []
  //   }
  // },
  // Container
  // {
  //   id: 'container',
  //   type: 'container',
  //   label: 'Container',
  //   category: 'Layout',
  //   content: {
  //     tagName: 'div',
  //     attributes: { class: 'container-wrapper' },
  //     components: [
  //       {
  //         tagName: 'div',
  //         content: 'Container Content'
  //       }
  //     ]
  //   },
  //   block: true,
  //   icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="16" height="16" rx="1" stroke="white" stroke-width="2"/></svg>',
  //   traits: [
  //     {
  //       id: 'maxWidth',
  //       name: 'maxWidth',
  //       label: 'Max Width (px)',
  //       type: 'number',
  //       changeProp: true,
  //       min: 100,
  //       value: 1200
  //     },
  //     {
  //       id: 'align',
  //       name: 'align',
  //       label: 'Content Alignment',
  //       type: 'select',
  //       options: [
  //         { value: 'flex-start', label: 'Left' },
  //         { value: 'center', label: 'Center' },
  //         { value: 'flex-end', label: 'Right' }
  //       ],
  //       changeProp: true,
  //       value: 'center'
  //     }
  //   ],
  //   styles: `
  //     .container-wrapper {
  //       max-width: var(--max-width, 1200px);
  //       margin: 0 auto;
  //       padding: 16px;
  //       display: flex;
  //       justify-content: var(--align, center);
  //       box-sizing: border-box;
  //     }
  //   `,
  //   script: `
  //     function updateContainer(model) {
  //       console.log('updateContainer called:', model.changed);
  //       const wrapper = model.getEl();
  //       if (!wrapper) return;
  //       const maxWidth = model.getTrait('maxWidth')?.getValue() || 1200;
  //       const align = model.getTrait('align')?.getValue() || 'center';
  //       wrapper.style.setProperty('--max-width', \`\${maxWidth}px\`);
  //       wrapper.style.setProperty('--align', align);
  //     }
  //     if (model && model.getEl()) updateContainer(model);
  //     model.on('change:maxWidth change:align', () => updateContainer(model));
  //   `
  // },
  // Icon
  {
    id: 'icon',
    type: 'icon',
    label: 'Icon',
    category: 'Media',
    content: {
      tagName: 'div',
      attributes: { class: 'icon-wrapper' },
      components: [
        {
          tagName: 'i',
          attributes: { class: 'fas fa-star' }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'icon',
        name: 'icon',
        label: 'Select Icon',
        type: 'select',
        options: [
          { value: 'fas fa-star', label: 'Star' },
          { value: 'fas fa-heart', label: 'Heart' },
          { value: 'fas fa-user', label: 'User' },
          { value: 'fas fa-home', label: 'Home' },
          { value: 'fas fa-bell', label: 'Bell' }
        ],
        changeProp: true,
        value: 'fas fa-star'
      },
      {
        id: 'size',
        name: 'size',
        label: 'Size (px)',
        type: 'number',
        changeProp: true,
        min: 10,
        value: 24
      },
      {
        id: 'color',
        name: 'color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#4a5568'
      }
    ],
    styles: `
      .icon-wrapper {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 8px;
      }
      .icon-wrapper i {
        font-size: var(--size, 24px);
        color: var(--color, #4a5568);
      }
    `,
    script: `
      function updateIcon(model) {
        console.log('updateIcon called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) return;
        const iconEl = wrapper.querySelector('i');
        if (!iconEl) return;
        const icon = model.getTrait('icon')?.getValue() || 'fas fa-star';
        const size = model.getTrait('size')?.getValue() || 24;
        const color = model.getTrait('color')?.getValue() || '#4a5568';
        iconEl.className = icon;
        wrapper.style.setProperty('--size', \`\${size}px\`);
        wrapper.style.setProperty('--color', color);
      }
      if (model && model.getEl()) updateIcon(model);
      model.on('change:icon change:size change:color', () => updateIcon(model));
    `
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="8" height="8" stroke="white" stroke-width="2"/><rect x="13" y="3" width="8" height="8" stroke="white" stroke-width="2"/><rect x="3" y="13" width="8" height="8" stroke="white" stroke-width="2"/><rect x="13" y="13" width="8" height="8" stroke="white" stroke-width="2"/></svg>',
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
          content: 'Notifications'
        },
        {
          tagName: 'span',
          attributes: { class: 'notification-count' },
          content: '0'
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="16" height="8" rx="4" stroke="white" stroke-width="2"/><circle cx="18" cy="8" r="4" fill="white"/></svg>',
    traits: [
      {
        id: 'text',
        name: 'text',
        label: 'Text',
        type: 'text',
        changeProp: true,
        value: 'Notifications'
      },
      {
        id: 'href',
        name: 'href',
        label: 'Link URL',
        type: 'text',
        changeProp: true,
        value: '#'
      },
      {
        id: 'count',
        name: 'count',
        label: 'Notification Count',
        type: 'number',
        changeProp: true,
        min: 0,
        value: 0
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
        label: 'Text Color',
        type: 'color',
        changeProp: true,
        value: '#ffffff'
      },
      {
        id: 'target',
        name: 'target',
        label: 'Open in New Tab',
        type: 'checkbox',
        changeProp: true,
        value: false
      }
    ],
    styles: `
    .button-link {
      display: inline-flex;
      align-items: center;
      padding: 8px 16px;
      background-color: var(--bg-color, #3182ce);
      color: var(--text-color, #ffffff);
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .button-link:hover {
      filter: brightness(1.1);
    }
    .notification-count {
      display: inline-block;
      min-width: 16px;
      height: 16px;
      margin-left: 8px;
      padding: 0 6px;
      background-color: #e53e3e;
      color: #ffffff;
      border-radius: 8px;
      font-size: 0.75rem;
      line-height: 16px;
      text-align: center;
      visibility: hidden;
    }
    .notification-count.visible {
      visibility: visible;
    }
  `,
    script: `
    function updateButtonLink(model) {
      console.log('updateButtonLink called:', model.changed);
      const button = model.getEl();
      if (!button) return;
      const text = model.getTrait('text')?.getValue() || 'Notifications';
      const href = model.getTrait('href')?.getValue() || '#';
      const count = parseInt(model.getTrait('count')?.getValue() || '0');
      const bgColor = model.getTrait('bgColor')?.getValue() || '#3182ce';
      const textColor = model.getTrait('textColor')?.getValue() || '#ffffff';
      const target = model.getTrait('target')?.getValue() ? '_blank' : '_self';

      // Обновление атрибутов кнопки
      button.setAttribute('href', href);
      button.setAttribute('target', target);
      button.style.setProperty('--bg-color', bgColor);
      button.style.setProperty('--text-color', textColor);

      // Обновление текста
      const textSpan = model.find('span:not(.notification-count)')[0];
      if (textSpan) {
        textSpan.set('content', text);
      }

      // Обновление счетчика уведомлений
      const countSpan = model.find('.notification-count')[0];
      if (countSpan) {
        countSpan.set('content', count.toString());
        if (count > 0) {
          countSpan.addClass('visible');
        } else {
          countSpan.removeClass('visible');
        }
      }
    }
    if (model && model.getEl()) updateButtonLink(model);
    model.on('change:text change:href change:count change:bgColor change:textColor change:target', () => updateButtonLink(model));
  `,
    styleConfig: {
      sectors: []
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 18h18M3 6h18M3 12h18" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'text',
        name: 'text',
        label: 'Text',
        type: 'text',
        changeProp: true,
        value: 'Label'
      },
      {
        id: 'fontSize',
        name: 'fontSize',
        label: 'Font Size (px)',
        type: 'number',
        changeProp: true,
        min: 10,
        value: 16
      },
      {
        id: 'color',
        name: 'color',
        label: 'Color',
        type: 'color',
        changeProp: true,
        value: '#4a5568'
      }
    ],
    styles: `
      .label-text {
        display: inline-block;
        font-size: var(--font-size, 16px);
        color: var(--color, #4a5568);
        padding: 4px;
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
      sectors: []
    }
  },
  // Text Input
  {
    id: 'text-input',
    type: 'text-input',
    label: 'Text Input',
    category: 'Form',
    content: {
      tagName: 'div',
      attributes: { class: 'text-input-wrapper' },
      components: [
        {
          tagName: 'input',
          attributes: {
            type: 'text',
            class: 'text-input',
            placeholder: 'Enter text'
          }
        }
      ]
    },
    block: true,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="9" width="18" height="6" rx="1" stroke="white" stroke-width="2"/><path d="M6 12h12" stroke="white" stroke-width="2"/></svg>',
    traits: [
      {
        id: 'placeholder',
        name: 'placeholder',
        label: 'Placeholder',
        type: 'text',
        changeProp: true,
        value: 'Enter text'
      },
      {
        id: 'required',
        name: 'required',
        label: 'Required',
        type: 'checkbox',
        changeProp: true,
        value: false
      },
      {
        id: 'value',
        name: 'value',
        label: 'Default Value',
        type: 'text',
        changeProp: true,
        value: ''
      }
    ],
    styles: `
      .text-input-wrapper {
        padding: 8px;
      }
      .text-input {
        width: 100%;
        padding: 8px;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        font-size: 16px;
        color: #4a5568;
        box-sizing: border-box;
      }
      .text-input:focus {
        outline: none;
        border-color: #3182ce;
        box-shadow: 0 0 0 2px rgba(49, 130, 206, 0.2);
      }
    `,
    script: `
      function updateTextInput(model) {
        console.log('updateTextInput called:', model.changed);
        const wrapper = model.getEl();
        if (!wrapper) return;
        const input = wrapper.querySelector('.text-input');
        if (!input) return;
        const placeholder = model.getTrait('placeholder')?.getValue() || 'Enter text';
        const required = model.getTrait('required')?.getValue() || false;
        const value = model.getTrait('value')?.getValue() || '';
        input.placeholder = placeholder;
        input.required = required;
        input.value = value;
      }
      if (model && model.getEl()) updateTextInput(model);
      model.on('change:placeholder change:required change:value', () => updateTextInput(model));
    `,
    styleConfig: {
      sectors: []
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z" stroke="white" stroke-width="2"/></svg>',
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
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="#ffffff" stroke-width="2"/><rect x="6" y="6" width="12" height="12" rx="1" stroke="#ffffff" stroke-width="2"/></svg>',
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

export function registerComponents(editor: Editor) {
  // Функция для проверки, является ли content объектом компонента
  function isComponentContent(content: any) {
    return (
      content &&
      typeof content === 'object' &&
      (content.tagName || content.components || content.attributes)
    );
  }

  components.forEach((config) => {
    if (registeredTypes.has(config.type)) {
      console.warn(
        `Component type ${config.type} already registered, skipping.`
      );
      return;
    }

    console.log(`Registering component: ${config.type} (ID: ${config.id})`);

    // Подготовка трейтов
    let traits = config.traits || [];
    if (config.type === 'grid') {
      const hasCellsTrait = traits.some((trait) => trait.name === 'cells');
      if (!hasCellsTrait) {
        traits = [
          ...traits,
          {
            id: 'cells',
            name: 'cells',
            type: 'number',
            label: 'Number of Cells',
            changeProp: true,
            min: 0,
            value: 5
          }
        ];
      }
      const hasColumnsTrait = traits.some((trait) => trait.name === 'columns');
      const hasRowsTrait = traits.some((trait) => trait.name === 'rows');
      if (!hasColumnsTrait) {
        traits.push({
          id: 'columns',
          name: 'columns',
          type: 'number',
          label: 'Columns',
          changeProp: true,
          min: 1,
          max: 12,
          value: 3
        });
      }
      if (!hasRowsTrait) {
        traits.push({
          id: 'rows',
          name: 'rows',
          type: 'number',
          label: 'Rows',
          changeProp: true,
          min: 1,
          max: 12,
          value: 3
        });
      }
    } else if (config.type === 'panel') {
      const hasColumnsTrait = traits.some((trait) => trait.name === 'columns');
      if (!hasColumnsTrait) {
        traits.push({
          id: 'columns',
          name: 'columns',
          type: 'number',
          label: 'Columns',
          changeProp: true,
          min: 1,
          max: 6,
          value: 2
        });
      }
      const hasCardsTrait = traits.some((trait) => trait.name === 'cards');
      if (!hasCardsTrait) {
        traits.push({
          id: 'cards',
          name: 'cards',
          label: 'Cards (JSON)',
          type: 'text',
          changeProp: true,
          value:
            '[{"title": "Product 1", "description": "Description", "image": "https://via.placeholder.com/150"}]'
        });
      }
      const hasAddCardTrait = traits.some((trait) => trait.name === 'addCard');
      if (!hasAddCardTrait) {
        traits.push({
          id: 'addCard',
          name: 'addCard',
          label: 'Add Card',
          type: 'button',
          command: 'add-panel-card'
        });
      }
    }

    // Регистрация типа компонента
    editor.Components.addType(config.type, {
      model: {
        defaults: {
          type: config.type,
          tagName: isComponentContent(config.content)
            ? config.content.tagName
            : 'div',
          draggable: config.type === 'grid-cell' ? '.grid' : true,
          droppable:
            ['grid', 'row', 'column', 'panel'].includes(config.type) ||
            config.type === 'grid-cell',
          attributes: isComponentContent(config.content)
            ? config.content.attributes || { class: config.type }
            : { class: config.type },
          components: isComponentContent(config.content)
            ? config.content.components
            : undefined,
          content: isComponentContent(config.content)
            ? config.content.content
            : undefined,
          traits: traits,
          styles: config.styles
        },
        init() {
          console.log(`Initializing model for ${config.type}`);
          if (config.type === 'view-document') {
            editor.Commands.add('trigger-upload', {
              run: (editor, sender, options = {}) => {
                console.log('trigger-upload command triggered', options);
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error('No view-document component selected');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Please select a view-document component.'
                  });
                  return;
                }
                const input = component
                  .getEl()
                  .querySelector('.view-document-input');
                if (input) {
                  console.log(
                    'Triggering click on .view-document-input',
                    input
                  );
                  console.log('Input attributes:', {
                    type: input.type,
                    accept: input.accept,
                    disabled: input.disabled
                  });
                  const testInput = document.createElement('input');
                  testInput.type = 'file';
                  testInput.accept =
                    input.accept ||
                    'application/pdf,.pdf,image/png,image/jpeg,image/gif';
                  testInput.multiple = input.multiple;
                  document.body.appendChild(testInput);

                  testInput.addEventListener('change', (event) => {
                    console.log('Test input changed', event.target.files);
                    const files = event.target.files;
                    if (files.length > 0) {
                      input.files = files;
                      const changeEvent = new Event('change', {
                        bubbles: true
                      });
                      input.dispatchEvent(changeEvent);
                    }
                    testInput.remove();
                  });

                  testInput.click();
                  console.log('testInput.click() called');
                } else {
                  console.error('Input element not found in view-document');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Input element not found in view-document.'
                  });
                }
              }
            });
          }

          if (config.type === 'grid') {
            const currentCells = this.components().length;
            this.set('cells', currentCells);
            console.log(`Initialized grid with ${currentCells} cells`);
          }

          // Регистрация типа tree-node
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

          // Регистрация команд для carousel
          if (config.type === 'carousel') {
            editor.Commands.add('add-slide', {
              run: (editor, sender, options = {}) => {
                console.log('add-slide command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error('No component selected for add-slide');
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No carousel component selected. Please select the component and try again.'
                  });
                  return;
                }
                const slidesTrait = component.getTrait('slides');
                const newSlideTrait = component.getTrait('newSlide');
                if (!slidesTrait || !newSlideTrait) {
                  console.error('Trait "slides" or "newSlide" not found');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Required traits not found.'
                  });
                  return;
                }
                let slides;
                try {
                  slides = JSON.parse(slidesTrait.getValue() || '[]');
                } catch (e) {
                  console.error('Error parsing slides JSON:', e);
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Invalid slides data. Check console for details.'
                  });
                  return;
                }
                const newSlideContent = newSlideTrait.getValue()?.trim();
                if (!newSlideContent) {
                  console.warn('No new slide content provided');
                  editor.Modal.open({
                    title: 'Warning',
                    content:
                      'Please provide content for the new slide in the "New Slide Content" trait.'
                  });
                  return;
                }
                slides.push({ content: newSlideContent });
                slidesTrait.setValue(JSON.stringify(slides));
                newSlideTrait.setValue('');
                console.log('Added new slide:', slides);
                component.view.render();
                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(component.view.el, component);
                  } catch (error) {
                    console.error('Script error in carousel:', error);
                  }
                }
                editor.Modal.open({
                  title: 'Success',
                  content: `Slide ${slides.length} added successfully!`
                });
              }
            });
          }

          // Регистрация команд для list
          if (config.type === 'list') {
            editor.Commands.add('add-list-item', {
              run: (editor, sender, options = {}) => {
                console.log('add-list-item command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error('No component selected for add-list-item');
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No list component selected. Please select the component and try again.'
                  });
                  return;
                }
                const trait = component.getTrait('items');
                if (!trait) {
                  console.error('Trait "items" not found');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Items trait not found.'
                  });
                  return;
                }
                let items;
                try {
                  items = JSON.parse(trait.getValue() || '[]');
                } catch (e) {
                  console.error('Error parsing items JSON:', e);
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Invalid items data. Check console for details.'
                  });
                  return;
                }
                items.push(`Item ${items.length + 1}`);
                trait.setValue(JSON.stringify(items));
                console.log('Added new item:', items);
                component.view.render();
                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(component.view.el, component);
                  } catch (error) {
                    console.error('Script error in list:', error);
                  }
                }
                editor.Modal.open({
                  title: 'Success',
                  content: `Item ${items.length} added successfully!`
                });
              }
            });
          }

          // Регистрация команд для tabs
          if (config.type === 'tabs') {
            editor.Commands.add('add-tab', {
              run: (editor, sender, options = {}) => {
                console.log('add-tab command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error('No component selected for add-tab');
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No tabs component selected. Please select the component and try again.'
                  });
                  return;
                }
                const trait = component.getTrait('tabs');
                if (!trait) {
                  console.error('Trait "tabs" not found');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Tabs trait not found.'
                  });
                  return;
                }
                let tabs;
                try {
                  tabs = JSON.parse(trait.getValue() || '[]');
                } catch (e) {
                  console.error('Error parsing tabs JSON:', e);
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Invalid tabs data. Check console for details.'
                  });
                  return;
                }
                tabs.push({
                  name: `Tab ${tabs.length + 1}`,
                  content: `Content for Tab ${tabs.length + 1}`
                });
                trait.setValue(JSON.stringify(tabs));
                console.log('Added new tab:', tabs);
                component.view.render();
                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(component.view.el, component);
                  } catch (error) {
                    console.error('Script error in tabs:', error);
                  }
                }
                editor.Modal.open({
                  title: 'Success',
                  content: `Tab ${tabs.length} added successfully!`
                });
              }
            });
          }

          // Регистрация команд для tree
          if (config.type === 'tree') {
            editor.Commands.add('add-tree-sibling', {
              run: (editor, sender, options = {}) => {
                console.log('add-tree-sibling command triggered');
                const component = options.component || editor.getSelected();
                if (!component || component.get('type') !== 'tree') {
                  console.error(
                    'No tree component selected for add-tree-sibling'
                  );
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No tree component selected. Please select the component and try again.'
                  });
                  return;
                }
                const trait = component.getTrait('nodes');
                if (!trait) {
                  console.error('Trait "nodes" not found');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Nodes trait not found.'
                  });
                  return;
                }
                let nodes;
                try {
                  nodes = JSON.parse(trait.getValue() || '[]');
                } catch (e) {
                  console.error('Error parsing nodes JSON:', e);
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Invalid nodes data. Check console for details.'
                  });
                  return;
                }
                nodes.push({
                  id: 'node-' + Math.random().toString(36).substr(2, 9),
                  title: `Node ${nodes.length + 1}`,
                  children: []
                });
                trait.setValue(JSON.stringify(nodes));
                console.log('Added new root node:', nodes);
                component.view.render();
                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(component.view.el, component);
                  } catch (error) {
                    console.error('Script error in tree:', error);
                  }
                }
                editor.Modal.open({
                  title: 'Success',
                  content: `Node ${nodes.length} added successfully!`
                });
              }
            });

            editor.Commands.add('add-tree-child', {
              run: (editor, sender, options = {}) => {
                console.log(
                  'add-tree-child command triggered from registerComponents'
                );
                const component = options.component || editor.getSelected();
                console.log('Selected component:', component);
                if (!component || component.get('type') !== 'tree') {
                  console.error(
                    'No tree component selected for add-tree-child'
                  );
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No tree component selected. Please select the component and try again.'
                  });
                  return;
                }
                const trait = component.getTrait('nodes');
                if (!trait) {
                  console.error('Trait "nodes" not found');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Nodes trait not found.'
                  });
                  return;
                }
                let nodes;
                try {
                  nodes = JSON.parse(trait.getValue() || '[]');
                  console.log('Parsed nodes:', nodes);
                } catch (e) {
                  console.error('Error parsing nodes JSON:', e);
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Invalid nodes data. Check console for details.'
                  });
                  return;
                }
                const selectedNode = component
                  .getEl()
                  .querySelector('.tree-node-content.selected');
                console.log('Selected node element:', selectedNode);
                if (!selectedNode) {
                  console.warn('No node selected');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Please select a node first.'
                  });
                  return;
                }
                const nodeId = selectedNode
                  .closest('.tree-node')
                  .getAttribute('data-node-id');
                console.log('Node ID from DOM:', nodeId);
                function findNodeAndAddChild(nodeArray) {
                  for (let node of nodeArray) {
                    if (node.id === nodeId) {
                      if (!node.children) node.children = [];
                      node.children.push({
                        id: 'node-' + Math.random().toString(36).substr(2, 9),
                        title: `Child ${node.children.length + 1}`,
                        children: []
                      });
                      return true;
                    }
                    if (node.children && findNodeAndAddChild(node.children)) {
                      return true;
                    }
                  }
                  return false;
                }
                if (!findNodeAndAddChild(nodes)) {
                  console.error('Selected node not found in JSON');
                  editor.Modal.open({
                    title: 'Error',
                    content: 'Selected node not found.'
                  });
                  return;
                }
                trait.setValue(JSON.stringify(nodes));
                console.log('Updated nodes with new child:', nodes);
                component.view.render();
                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(component.view.el, component);
                  } catch (error) {
                    console.error('Script error in tree:', error);
                  }
                }
                editor.Modal.open({
                  title: 'Success',
                  content: `Child node added successfully!`
                });
              }
            });
          }

          // Регистрация команд для road-map
          if (config.type === 'road-map') {
            const addMilestone = ({ component, editor }) => {
              console.log('Executing addMilestone for component:', component);
              if (!component) {
                console.error('No component provided to addMilestone');
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'No road-map component found. Please select the component and try again.'
                });
                return;
              }

              const traits = component.getTraits();
              console.log(
                'Current traits:',
                traits.map((t) => ({ id: t.getId(), name: t.getName() }))
              );
              const milestoneTraits = traits.filter((t) =>
                t.getName().startsWith('milestone')
              );
              const milestoneNumbers = milestoneTraits
                .map((t) =>
                  parseInt(t.getName().match(/milestone(\d+)/)?.[1] || '0')
                )
                .filter((n) => !isNaN(n));
              const nextMilestoneNum = Math.max(...milestoneNumbers, 0) + 1;
              console.log(
                'Calculated next milestone number:',
                nextMilestoneNum
              );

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

              console.log('Prepared new traits:', newTraits);

              const existingTraitNames = traits.map((t) => t.getName());
              const duplicateTraits = newTraits.filter((trait) =>
                existingTraitNames.includes(trait.name)
              );
              if (duplicateTraits.length > 0) {
                console.error(
                  'Duplicate trait names detected:',
                  duplicateTraits
                );
                editor.Modal.open({
                  title: 'Error',
                  content: `Cannot add milestone: duplicate trait names detected (${duplicateTraits.map((t) => t.name).join(', ')}).`
                });
                return;
              }

              console.log('Adding traits one by one...');
              try {
                newTraits.forEach((trait) => {
                  console.log(`Adding trait: ${trait.name}`);
                  component.addTrait(trait);
                });
                console.log('All traits added successfully');
              } catch (error) {
                console.error('Error adding traits:', error);
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'Failed to add milestone traits. Check console for details.'
                });
                return;
              }

              const timeline = component.find('.timeline')[0];
              if (!timeline) {
                console.error('Timeline not found in component');
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'Timeline element not found in road-map. Cannot add milestone.'
                });
                return;
              }

              console.log('Appending new milestone to timeline');
              try {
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
                        {
                          tagName: 'div',
                          attributes: { class: 'timeline-connector' }
                        },
                        {
                          tagName: 'div',
                          attributes: { class: 'timeline-dot' }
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
                console.log('Milestone DOM element appended');
              } catch (error) {
                console.error('Error appending milestone to timeline:', error);
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'Failed to append milestone to timeline. Check console for details.'
                });
                return;
              }

              console.log(
                'Registering remove-milestone command for milestone',
                nextMilestoneNum
              );
              try {
                editor.Commands.add(`remove-milestone-${nextMilestoneNum}`, {
                  run: (editor, sender, options = {}) => {
                    console.log(
                      `remove-milestone-${nextMilestoneNum} command triggered`
                    );
                    const component = options.component || editor.getSelected();
                    if (!component) {
                      console.error(
                        `No component selected for remove-milestone-${nextMilestoneNum}`
                      );
                      editor.Modal.open({
                        title: 'Error',
                        content:
                          'No component selected. Cannot remove milestone.'
                      });
                      return;
                    }
                    removeMilestone(nextMilestoneNum, { component, editor });
                  }
                });
                console.log('Remove command registered');
              } catch (error) {
                console.error(
                  'Error registering remove-milestone command:',
                  error
                );
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'Failed to register remove milestone command. Check console for details.'
                });
                return;
              }

              component.view.render();
              console.log('Component view rendered');

              editor.Modal.open({
                title: 'Success',
                content: `Milestone ${nextMilestoneNum} added successfully!`
              });
              console.log('Milestone added successfully');
            };

            const removeMilestone = (milestoneNum, { component, editor }) => {
              console.log('Removing milestone:', milestoneNum);
              const traits = component.getTraits();
              const milestoneTraits = traits.filter(
                (t) =>
                  t.getName().startsWith(`milestone${milestoneNum}`) ||
                  t.getName() === `remove-milestone-${milestoneNum}`
              );
              if (milestoneTraits.length === 0) {
                console.warn(`No milestone${milestoneNum} traits found`);
                editor.Modal.open({
                  title: 'Warning',
                  content: `No traits found for milestone ${milestoneNum}.`
                });
                return;
              }

              milestoneTraits.forEach((t) =>
                component.removeTrait(t.getName())
              );

              const timeline = component.find('.timeline')[0];
              if (timeline) {
                const milestone = timeline.find(
                  `.timeline-item[data-milestone-num="${milestoneNum}"]`
                )[0];
                if (milestone) {
                  milestone.remove();
                  console.log('Milestone removed from DOM');
                } else {
                  console.warn(`Milestone ${milestoneNum} not found in DOM`);
                  editor.Modal.open({
                    title: 'Warning',
                    content: `Milestone ${milestoneNum} not found in the timeline.`
                  });
                }
              } else {
                console.error('Timeline not found');
                editor.Modal.open({
                  title: 'Error',
                  content:
                    'Timeline element not found. Cannot remove milestone.'
                });
              }

              const remainingTraits = component.getTraits();
              const milestoneNumbersObj = {};
              remainingTraits
                .filter((t) => t.getName().startsWith('milestone'))
                .forEach((t) => {
                  const num = parseInt(
                    t.getName().match(/milestone(\d+)/)?.[1] || '0'
                  );
                  if (!isNaN(num)) {
                    milestoneNumbersObj[num] = true;
                  }
                });
              const milestoneNumbers = Object.keys(milestoneNumbersObj)
                .map((num) => parseInt(num))
                .filter((n) => !isNaN(n));

              milestoneNumbers.forEach((num, index) => {
                const milestone = timeline.find(
                  `.timeline-item[data-milestone-num="${num}"]`
                )[0];
                if (milestone) {
                  milestone.setAttributes({ 'data-milestone-num': index + 1 });
                }
              });

              component.view.render();
              console.log('Component view rendered after milestone removal');
            };

            editor.Commands.add('add-milestone', {
              run: (editor, sender, options = {}) => {
                console.log(
                  'add-milestone command triggered with options:',
                  options
                );
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error('No component selected for add-milestone');
                  editor.Modal.open({
                    title: 'Error',
                    content:
                      'No road-map component selected. Please select the component and try again.'
                  });
                  return;
                }
                console.log('Selected component for add-milestone:', component);
                addMilestone({ component, editor });
              }
            });

            traits.forEach((trait) => {
              if (
                trait.type === 'button' &&
                trait.name.startsWith('remove-milestone-')
              ) {
                const milestoneNum = parseInt(
                  trait.name.match(/remove-milestone-(\d+)/)?.[1] || '0'
                );
                if (!milestoneNum) {
                  console.warn(
                    `Invalid milestone number for trait ${trait.name}`
                  );
                  return;
                }
                editor.Commands.add(`remove-milestone-${milestoneNum}`, {
                  run: (editor, sender, options = {}) => {
                    console.log(
                      `remove-milestone-${milestoneNum} command triggered`
                    );
                    const component = options.component || editor.getSelected();
                    if (!component) {
                      console.error(
                        `No component selected for remove-milestone-${milestoneNum}`
                      );
                      editor.Modal.open({
                        title: 'Error',
                        content: `No component selected. Cannot remove milestone ${milestoneNum}.`
                      });
                      return;
                    }
                    removeMilestone(milestoneNum, { component, editor });
                  }
                });
              }
            });
          }

          // Регистрация команд для chart, circle-chart, bar-chart
          if (
            config.script &&
            ['chart', 'circle-chart', 'bar-chart'].includes(config.type)
          ) {
            editor.Commands.add('add-point', {
              run: (editor, sender, options = {}) => {
                console.log('add-point command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error(
                    'No component selected or provided for add-point'
                  );
                  return;
                }
                try {
                  const addPointMatch = config.script?.match(
                    /function addPoint\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                  );
                  if (!addPointMatch) {
                    console.warn(
                      `addPoint function not found in script for ${config.type}`
                    );
                    return;
                  }
                  console.log('addPoint function extracted:', addPointMatch[0]);
                  const scriptFn = new Function(
                    'editor',
                    'component',
                    `${addPointMatch[0]} return addPoint({ component });`
                  );
                  scriptFn.call(this, editor, component);
                } catch (error) {
                  console.error(
                    `Error executing add-point for ${config.type}:`,
                    error
                  );
                }
              }
            });

            editor.Commands.add('remove-point', {
              run: (editor, sender, options = {}) => {
                console.log('remove-point command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error(
                    'No component selected or provided for remove-point'
                  );
                  return;
                }
                try {
                  const removePointMatch = config.script?.match(
                    /function removePoint\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                  );
                  if (!removePointMatch) {
                    console.warn(
                      `removePoint function not found in script for ${config.type}`
                    );
                    return;
                  }
                  console.log(
                    'removePoint function extracted:',
                    removePointMatch[0]
                  );
                  const scriptFn = new Function(
                    'editor',
                    'component',
                    `${addPointMatch[0]} return removePoint({ component });`
                  );
                  scriptFn.call(this, editor, component);
                } catch (error) {
                  console.error(
                    `Error executing remove-point for ${config.type}:`,
                    error
                  );
                }
              }
            });
          }

          // Регистрация команд для table
          if (config.type === 'table') {
            editor.Commands.add('add-row', {
              run: (editor, sender, options = {}) => {
                console.log('add-row command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error(
                    'No component selected or provided for add-row'
                  );
                  return;
                }
                try {
                  const addRowMatch = config.script?.match(
                    /function addRow\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                  );
                  if (!addRowMatch) {
                    console.warn(
                      `addRow function not found in script for ${config.type}`
                    );
                    return;
                  }
                  console.log('addRow function extracted:', addRowMatch[0]);
                  const scriptFn = new Function(
                    'editor',
                    'component',
                    `${addRowMatch[0]} return addRow({ component, editor });`
                  );
                  scriptFn.call(this, editor, component);
                } catch (error) {
                  console.error(
                    `Error executing add-row for ${config.type}:`,
                    error
                  );
                }
              }
            });

            editor.Commands.add('add-column', {
              run: (editor, sender, options = {}) => {
                console.log('add-column command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error(
                    'No component selected or provided for add-column'
                  );
                  return;
                }
                try {
                  const addColumnMatch = config.script?.match(
                    /function addColumn\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                  );
                  if (!addColumnMatch) {
                    console.warn(
                      `addColumn function not found in script for ${config.type}`
                    );
                    return;
                  }
                  console.log(
                    'addColumn function extracted:',
                    addColumnMatch[0]
                  );
                  const scriptFn = new Function(
                    'editor',
                    'component',
                    `${addColumnMatch[0]} return addColumn({ component });`
                  );
                  scriptFn.call(this, editor, component);
                } catch (error) {
                  console.error(
                    `Error executing add-column for ${config.type}:`,
                    error
                  );
                }
              }
            });

            editor.Commands.add('remove-column', {
              run: (editor, sender, options = {}) => {
                console.log('remove-column command triggered');
                const component = options.component || editor.getSelected();
                if (!component) {
                  console.error(
                    'No component selected or provided for remove-column'
                  );
                  return;
                }
                try {
                  const removeColumnMatch = config.script?.match(
                    /function removeColumn\s*\(\s*{[^}]*}\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                  );
                  if (!removeColumnMatch) {
                    console.warn(
                      `removeColumn function not found in script for ${config.type}`
                    );
                    return;
                  }
                  console.log(
                    'removeColumn function extracted:',
                    removeColumnMatch[0]
                  );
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
            });

            ['1', '2', '3'].forEach((rowNum) => {
              editor.Commands.add(`remove-row-${rowNum}`, {
                run: (editor, sender, options = {}) => {
                  console.log(`remove-row-${rowNum} command triggered`);
                  const component = options.component || editor.getSelected();
                  if (!component) {
                    console.error(
                      `No component selected or provided for remove-row-${rowNum}`
                    );
                    return;
                  }
                  try {
                    const removeRowMatch = config.script?.match(
                      /function removeRow\s*\(\s*rowNum,\s*options\s*\)\s*{[\s\S]*?}(?=\s*(?:function|\}))/
                    );
                    if (!removeRowMatch) {
                      console.warn(
                        `removeRow function not found in script for ${config.type}`
                      );
                      return;
                    }
                    console.log(
                      'removeRow function extracted:',
                      removeRowMatch[0]
                    );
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

          // Регистрация типа panel-card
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

          traits.forEach((trait) => {
            if (trait.changeProp) {
              this.on(`change:${trait.name}`, (model, value) => {
                console.log(
                  `Trait ${trait.name} changed to ${value} for ${config.type}`
                );

                const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
                model.addAttributes({ [attrName]: value });

                if (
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
                          const titleEl = milestone.find('.timeline-title')[0];
                          if (titleEl) {
                            titleEl.set('content', value);
                            console.log(
                              `Updated title for milestone ${milestoneNum} to: ${value}`
                            );
                          } else {
                            console.warn(
                              `Title element not found for milestone ${milestoneNum}`
                            );
                          }
                        } else if (property === 'description') {
                          const descEl = milestone.find(
                            '.timeline-description'
                          )[0];
                          if (descEl) {
                            descEl.set('content', value);
                            console.log(
                              `Updated description for milestone ${milestoneNum} to: ${value}`
                            );
                          } else {
                            console.warn(
                              `Description element not found for milestone ${milestoneNum}`
                            );
                          }
                        } else if (property === 'date') {
                          const dateEl =
                            milestone.find('.timeline-opposite')[0];
                          if (dateEl) {
                            dateEl.set('content', value);
                            console.log(
                              `Updated date for milestone ${milestoneNum} to: ${value}`
                            );
                          } else {
                            console.warn(
                              `Date element not found for milestone ${milestoneNum}`
                            );
                          }
                        } else if (property === 'completed') {
                          const dot = milestone.find('.timeline-dot')[0];
                          if (dot) {
                            if (value) {
                              dot.addClass('completed');
                              console.log(
                                `Set completed for milestone ${milestoneNum}`
                              );
                            } else {
                              dot.removeClass('completed');
                              console.log(
                                `Unset completed for milestone ${milestoneNum}`
                              );
                            }
                          } else {
                            console.warn(
                              `Dot element not found for milestone ${milestoneNum}`
                            );
                          }
                        }
                      } else {
                        console.warn(
                          `Milestone ${milestoneNum} not found in DOM`
                        );
                      }
                    } else {
                      console.error('Timeline not found in road-map');
                    }
                  }
                }

                if (config.type === 'carousel' && trait.name === 'newSlide') {
                  if (value && value.trim()) {
                    console.log(`New slide content changed to: ${value}`);
                    editor.runCommand('add-slide', { component: model });
                  }
                }

                if (config.script) {
                  try {
                    const scriptFn = new Function('model', config.script);
                    scriptFn.call(model.view.el, model);
                  } catch (error) {
                    console.error(`Script error in ${config.type}:`, error);
                    alert(
                      `Failed to execute script for ${config.type}. Check console for details.`
                    );
                  }
                }

                if (config.type === 'icon' && trait.name === 'label') {
                  const labelEl = model.find('.icon-label')[0];
                  if (labelEl) {
                    labelEl.set('content', value);
                  }
                }

                if (config.type === 'panel' && trait.name === 'columns') {
                  const columns = Math.max(
                    1,
                    Math.min(6, parseInt(value) || 2)
                  );
                  model.getEl().style.setProperty('--columns', columns);
                  console.log(`Updated panel columns to: ${columns}`);
                }

                if (config.type === 'grid') {
                  if (trait.name === 'columns' || trait.name === 'rows') {
                    const cols = Math.max(
                      1,
                      Math.min(12, parseInt(model.get('columns')) || 1)
                    );
                    const rows = Math.max(
                      1,
                      Math.min(12, parseInt(model.get('rows')) || 1)
                    );
                    model.addAttributes({
                      class: `grid grid-cols-${cols} grid-rows-${rows} gap-4 p-4 bg-gray-800`,
                      style: `display: grid; grid-template-columns: repeat(${cols}, minmax(0, 1fr)); grid-template-rows: repeat(${rows}, minmax(0, 1fr));`
                    });
                  } else if (trait.name === 'cells') {
                    const currentCells = model.components().length;
                    const newCells = Math.max(0, parseInt(value) || 0);
                    if (newCells > currentCells) {
                      for (let i = currentCells; i < newCells; i++) {
                        model.append({
                          type: 'grid-cell',
                          tagName: 'div',
                          attributes: {
                            class: 'grid-cell',
                            style:
                              'min-height: 80px; box-sizing: border-box; background-color: #4a5568;'
                          },
                          content: `Cell ${i + 1}`
                        });
                      }
                    } else if (newCells < currentCells) {
                      const components = model.components().models.slice();
                      for (let i = currentCells - 1; i >= newCells; i--) {
                        components[i].remove();
                      }
                    }
                  }
                } else if (
                  ['custom-switch', 'custom-radio', 'custom-checkbox'].includes(
                    config.type
                  ) &&
                  trait.name === 'checked'
                ) {
                  const input = model.find('input')[0];
                  if (input) {
                    input.setAttributes({ checked: value });
                    console.log(
                      `Updated checked state to ${value} for ${config.type}`
                    );
                  } else {
                    console.warn(`Input element not found for ${config.type}`);
                  }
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
                  if (span) {
                    span.set('content', value);
                    console.log(`Updated label to ${value} for ${config.type}`);
                  } else {
                    console.warn(`Span element not found for ${config.type}`);
                  }
                } else if (
                  ['custom-switch', 'custom-radio'].includes(config.type) &&
                  trait.name === 'disabled'
                ) {
                  const input = model.find('input')[0];
                  if (input) {
                    input.setAttributes({ disabled: value });
                    console.log(
                      `Updated disabled state to ${value} for ${config.type}`
                    );
                  } else {
                    console.warn(`Input element not found for ${config.type}`);
                  }
                } else if (
                  config.type === 'custom-radio' &&
                  trait.name === 'name'
                ) {
                  const input = model.find('input')[0];
                  if (input) {
                    input.setAttributes({ name: value });
                    console.log(`Updated name to ${value} for ${config.type}`);
                  } else {
                    console.warn(`Input element not found for ${config.type}`);
                  }
                } else if (config.type === 'progress') {
                  if (trait.name === 'value' || trait.name === 'max') {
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
                } else if (config.type === 'counter') {
                  if (['start', 'end'].includes(trait.name)) {
                    const counter = model.find('.counter')[0];
                    if (counter && trait.name === 'end') {
                      counter.set('content', value);
                    }
                  }
                } else if (
                  config.type === 'custom-button' &&
                  trait.name === 'text'
                ) {
                  model.set('content', value);
                } else if (config.type === 'custom-input') {
                  model.setAttributes({ [trait.name]: value });
                } else if (config.type === 'circle-image') {
                  if (trait.name === 'selectImage' && value) {
                    const img = model.find('img')[0];
                    if (img) {
                      img.setAttributes({ src: value });
                      console.log(`Updated image src to: ${value}`);
                    } else {
                      console.warn('Image element not found for circle-image');
                    }
                  } else if (trait.name === 'alt') {
                    const img = model.find('img')[0];
                    if (img) {
                      img.setAttributes({ alt: value });
                      console.log(`Updated image alt to: ${value}`);
                    } else {
                      console.warn('Image element not found for circle-image');
                    }
                  }
                } else if (config.type === 'view-doc') {
                  model.setAttributes({ [trait.name]: value });
                  const fileNameSpan = model.find('.file-name')[0];
                  if (fileNameSpan && trait.name === 'file-name') {
                    fileNameSpan.set('content', value);
                  }
                } else if (
                  config.type === 'button-icon' &&
                  trait.name === 'text'
                ) {
                  const textSpan = model.find('button > span:last-child')[0];
                  if (textSpan) textSpan.set('content', value);
                }
                model.view.render();
              });
            }
          });
        }
      },
      view: {
        onRender() {
          console.log(`Rendering view for ${config.type}`);
          const el = this.el;
          const model = this.model;

          console.log(`Rendering view for ${config.type}`);

          if (config.type === 'view-document') {
            el.style.padding = '16px';
            el.style.backgroundColor = '#f3f4f6';
            el.style.boxSizing = 'border-box';

            const input = el.querySelector('.view-document-input');
            if (input) {
              input.multiple = model.get('multiple') || false;
              input.accept = model.get('fileType') || 'application/pdf,image/*';
              console.log('Input initialized:', {
                multiple: input.multiple,
                accept: input.accept
              });
            } else {
              console.error('Input element not found in view-document');
            }

            const fileNameSpan = el.querySelector('.file-name');
            if (fileNameSpan) {
              fileNameSpan.textContent =
                model.get('file-name') || 'No file selected';
              console.log(
                'File name span initialized:',
                fileNameSpan.textContent
              );
            } else {
              console.error('File name span not found in view-document');
            }

            const iframe = el.querySelector('.view-document-iframe');
            if (!iframe) {
              console.error('Iframe not found in view-document');
            }

            if (config.script) {
              try {
                console.log(
                  'Executing script for view-document:',
                  config.script
                );
                const scriptFn = new Function('model', config.script);
                scriptFn.call(el, model);
              } catch (error) {
                console.error(`Script error in ${config.type}:`, error);
                alert(
                  `Failed to execute script for ${config.type}. Check console for details.`
                );
              }
            }
          }

          if (config.type === 'grid') {
            const cols = model.get('columns') || 1;
            const rows = model.get('rows') || 1;
            console.log(`Applying grid styles: cols=${cols}, rows=${rows}`);
            el.style.display = 'grid';
            el.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
            el.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
            el.style.gap = '16px';
            el.style.padding = '16px';
            el.style.minHeight = '100px';
            el.style.width = '100%';
            el.style.boxSizing = 'border-box';
            el.style.backgroundColor = '#1f2937';
            console.log(`Grid element styles:`, el.style.cssText);
          }

          if (config.type === 'panel') {
            const columns = model.get('columns') || 2;
            el.style.setProperty('--columns', columns);
            el.style.gap = '16px';
            el.style.padding = '16px';
            console.log(`Applied panel styles: columns=${columns}`);
          }

          if (config.script) {
            try {
              const scriptFn = new Function('model', config.script);
              scriptFn.call(el, model);
            } catch (error) {
              console.error(`Script error in ${config.type}:`, error);
              alert(
                `Failed to execute script for ${config.type}. Check console for details.`
              );
            }
          }
        }
      }
    });

    if (config.block !== false) {
      console.log(`Registering block: ${config.label} (ID: ${config.id})`);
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
