export interface Template {
  id: string;
  name: string;
  category?: string;
  html: string;
  attributes?: Record<string, string>;
  icon?: string; // URL изображения или SVG
}

export interface Component {
  id: string;
  name: string;
  category?: string;
  html: string;
  attributes?: Record<string, string>;
  icon?: string; // URL изображения или SVG
  traits?: Array<{
    name: string;
    type: string;
    label: string;
    value?: string | boolean;
    options?: Array<{ id: string; value: string; name: string }>;
  }>;
  styleConfig: {
    sectors: Array<{
      name: string;
      properties: Array<{
        name: string;
        type: string;
        options?: Array<{ value: string; name: string }>;
      }>;
    }>;
  };
}

export const templates: Template[] = [
  {
    id: 'grid-2col',
    name: '2 Column Grid',
    category: 'Grid Templates',
    html: `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
      </div>
    `,
    attributes: { class: 'template-grid-2col' },
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="3" y="3" width="9" height="18" rx="1"/%3E%3Crect x="12" y="3" width="9" height="18" rx="1"/%3E%3C/svg%3E' // SVG для двух колонок
  },
  {
    id: 'grid-3col',
    name: '3 Column Grid',
    category: 'Grid Templates',
    html: `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
        <div class="grid-cell" style="min-height: 100px;"></div>
      </div>
    `,
    attributes: { class: 'template-grid-3col' },
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="2" y="3" width="6" height="18" rx="1"/%3E%3Crect x="9" y="3" width="6" height="18" rx="1"/%3E%3Crect x="16" y="3" width="6" height="18" rx="1"/%3E%3C/svg%3E' // SVG для трёх колонок
  },
  {
    id: 'flex-row',
    name: 'Flex Row',
    category: 'Grid Templates',
    html: `
      <div style="display: flex; gap: 20px; padding: 20px;">
        <div class="grid-cell" style="flex: 1; min-height: 100px;"></div>
        <div class="grid-cell" style="flex: 1; min-height: 100px;"></div>
      </div>
    `,
    attributes: { class: 'template-flex-row' }
    // icon не указан, будет использоваться заглушка
  }
];

export const components: Component[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Components',
    html: `<button data-component-id="button">Click me</button>`,
    attributes: { class: 'component-button' },
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="4" y="6" width="16" height="12" rx="2"/%3E%3Ctext x="8" y="14" fill="%23ffffff" font-size="8" font-family="Arial" text-anchor="middle"%3EClick%3C/text%3E%3C/svg%3E', // SVG для кнопки
    traits: [
      {
        name: 'type',
        type: 'select',
        label: 'Type',
        options: [
          { id: 'button', value: 'button', name: 'Button' },
          { id: 'submit', value: 'submit', name: 'Submit' },
          { id: 'reset', value: 'reset', name: 'Reset' }
        ]
      },
      { name: 'text', type: 'text', label: 'Text', value: 'Click me' },
      { name: 'disabled', type: 'checkbox', label: 'Disabled' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'General',
          properties: [
            { name: 'margin', type: 'stack' },
            { name: 'padding', type: 'stack' },
            { name: 'width', type: 'number' }
          ]
        },
        {
          name: 'Appearance',
          properties: [
            { name: 'background-color', type: 'color' },
            { name: 'color', type: 'color' },
            { name: 'border-radius', type: 'number' }
          ]
        }
      ]
    }
  },
  {
    id: 'label',
    name: 'Label',
    category: 'Components',
    html: `<label data-component-id="label">Label</label>`,
    attributes: { class: 'component-label' },
    traits: [
      { name: 'text', type: 'text', label: 'Text', value: 'Label' },
      { name: 'for', type: 'text', label: 'For' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'Text',
          properties: [
            { name: 'font-size', type: 'number' },
            { name: 'color', type: 'color' },
            {
              name: 'font-family',
              type: 'select',
              options: [
                { value: 'Arial', name: 'Arial' },
                { value: 'Helvetica', name: 'Helvetica' },
                { value: 'Times New Roman', name: 'Times New Roman' },
                { value: 'Courier New', name: 'Courier New' }
              ]
            }
          ]
        },
        {
          name: 'Layout',
          properties: [
            { name: 'margin', type: 'stack' },
            { name: 'padding', type: 'stack' }
          ]
        }
      ]
    }
  },
  {
    id: 'input',
    name: 'Text Input',
    category: 'Components',
    html: `<input type="text" data-component-id="input" placeholder="Enter text">`,
    attributes: { class: 'component-input' },
    icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="4" y="8" width="16" height="8" rx="2"/%3E%3Cline x1="8" y1="12" x2="16" y2="12"/%3E%3C/svg%3E', // SVG для input
    traits: [
      {
        name: 'placeholder',
        type: 'text',
        label: 'Placeholder',
        value: 'Enter text'
      },
      { name: 'required', type: 'checkbox', label: 'Required' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'General',
          properties: [
            { name: 'width', type: 'number' },
            { name: 'padding', type: 'stack' }
          ]
        },
        {
          name: 'Appearance',
          properties: [
            { name: 'border', type: 'stack' },
            { name: 'border-radius', type: 'number' },
            { name: 'background-color', type: 'color' }
          ]
        }
      ]
    }
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Components',
    html: `<input type="checkbox" data-component-id="checkbox">`,
    attributes: { class: 'component-checkbox' },
    traits: [
      { name: 'checked', type: 'checkbox', label: 'Checked' },
      { name: 'name', type: 'text', label: 'Name' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'General',
          properties: [{ name: 'margin', type: 'stack' }]
        }
      ]
    }
  },
  {
    id: 'radio',
    name: 'Radio Button',
    category: 'Components',
    html: `<input type="radio" data-component-id="radio">`,
    attributes: { class: 'component-radio' },
    traits: [
      { name: 'checked', type: 'checkbox', label: 'Checked' },
      { name: 'name', type: 'text', label: 'Name' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'General',
          properties: [{ name: 'margin', type: 'stack' }]
        }
      ]
    }
  },
  {
    id: 'select',
    name: 'Select Dropdown',
    category: 'Components',
    html: `
      <select data-component-id="select">
        <option value="">Select an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </select>
    `,
    attributes: { class: 'component-select' },
    traits: [
      { name: 'name', type: 'text', label: 'Name' },
      { name: 'required', type: 'checkbox', label: 'Required' }
    ],
    styleConfig: {
      sectors: [
        {
          name: 'General',
          properties: [
            { name: 'width', type: 'number' },
            { name: 'padding', type: 'stack' }
          ]
        },
        {
          name: 'Appearance',
          properties: [
            { name: 'border', type: 'stack' },
            { name: 'background-color', type: 'color' }
          ]
        }
      ]
    }
  }
];
