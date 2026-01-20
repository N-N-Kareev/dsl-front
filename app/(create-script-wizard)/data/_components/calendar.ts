import { ComponentConfig } from '../elements';

export const Calendar: ComponentConfig = {
  id: 'calendar',
  type: 'calendar',
  label: 'Calendar',
  category: 'Data Visualization',
  content: {
    tagName: 'div',
    attributes: {
      class: 'calendar-container w-full',
      'data-component-id': 'calendar'
    },
    components: [
      {
        tagName: 'input',
        attributes: {
          class: 'calendar-input',
          type: 'date'
        }
      },
      {
        tagName: 'div',
        attributes: {
          class: 'calendar-info'
        },
        content:
          'Selected: <span class="selected-date"></span><br>Today: <span class="current-date"></span>'
      }
    ],
    droppable: false,
    editable: true,
    selectable: true
  },
  block: true,
  icon: `<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="4" width="24" height="20" rx="2" stroke="white" stroke-width="1.5"/>
    <path d="M1 10H25" stroke="white" stroke-width="1.5"/>
    <path d="M7 2V6M19 2V6" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="5" y="12" width="3" height="3" fill="white"/>
    <rect x="10" y="12" width="3" height="3" fill="white"/>
    <rect x="15" y="12" width="3" height="3" fill="white"/>
  </svg>`,
  traits: [
    {
      id: 'calendar-type',
      name: 'calendar-type',
      label: 'Calendar Type',
      type: 'select',
      changeProp: true,
      options: [
        { id: 'normal', name: 'Normal', value: 'normal' },
        { id: 'with-time', name: 'With Time', value: 'with-time' },
        { id: 'time', name: 'Time', value: 'time' }
      ],
      value: 'normal'
    },
    {
      id: 'value',
      name: 'value',
      label: 'Value',
      type: 'text',
      changeProp: true,
      value: ''
    },
    {
      id: 'selected-day-bg',
      name: 'selected-day-bg',
      label: 'Selected Day Background',
      type: 'color',
      changeProp: true,
      value: '#4170FF80'
    },
    {
      id: 'current-day-bg',
      name: 'current-day-bg',
      label: 'Current Day Background',
      type: 'color',
      changeProp: true,
      value: '#2d374880'
    }
  ],
  styles: `
    .calendar-container {
      background-color: #2d3748;
      border: 1px solid #4a5568;
      border-radius: 4px;
      padding: 16px;
      box-sizing: border-box;
      max-width: 100vw;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .calendar-input {
      background-color: #2d3748;
      border: 1px solid #4a5568;
      border-radius: 4px;
      color: #ffffff;
      padding: 8px;
      font-size: 14px;
      width: 100%;
      max-width: 300px;
    }
    .calendar-input:focus {
      outline: none;
      border-color: #4170FF;
    }
    .calendar-info {
      font-size: 12px;
      color: #ffffff;
    }
    .selected-date {
      background-color: #4170FF80;
      padding: 2px 6px;
      border-radius: 4px;
    }
    .current-date {
      background-color: #2d374880;
      padding: 2px 6px;
      border-radius: 4px;
    }
  `,
  styleConfig: {
    sectors: [
      {
        id: 'styles',
        name: 'Styles',
        open: true,
        properties: [
          {
            id: 'background-color',
            name: 'Background Color',
            property: 'background-color',
            type: 'color',
            default: '#2d3748'
          },
          {
            id: 'selected-day-bg',
            name: 'Selected Day Background',
            property: 'selected-day-bg',
            type: 'color',
            default: '#4170FF80'
          },
          {
            id: 'current-day-bg',
            name: 'Current Day Background',
            property: 'current-day-bg',
            type: 'color',
            default: '#2d374880'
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
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', 'vw'],
            default: '100%'
          },
          {
            id: 'max-width',
            name: 'Max Width',
            property: 'max-width',
            type: 'number',
            units: ['px', 'vw'],
            default: 800
          },
          {
            id: 'min-width',
            name: 'Min Width',
            property: 'min-width',
            type: 'number',
            units: ['px', 'vw'],
            default: 300
          }
        ]
      }
    ]
  },
  script: `
    function validateDateTime(value, calendarType) {
      if (!value) return null;
      try {
        if (calendarType === 'normal') {
          // Expect YYYY-MM-DD
          if (/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {
            const date = new Date(value);
            return isNaN(date.getTime()) ? null : value;
          }
        } else if (calendarType === 'with-time') {
          // Expect YYYY-MM-DDTHH:mm
          if (/^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}$/.test(value)) {
            const date = new Date(value);
            return isNaN(date.getTime()) ? null : value;
          }
        } else if (calendarType === 'time') {
          // Expect HH:mm
          if (/^\\d{2}:\\d{2}$/.test(value)) {
            return value;
          }
        }
        return null;
      } catch (e) {
        return null;
      }
    }

    function updateCalendar(model) {
      const container = this;
      const input = container.querySelector('.calendar-input');
      const selectedDateSpan = container.querySelector('.selected-date');
      const currentDateSpan = container.querySelector('.current-date');
      const traits = model.getTraits();
      const calendarTypeTrait = traits.find(t => t.getName() === 'calendar-type');
      const valueTrait = traits.find(t => t.getName() === 'value');
      const selectedDayBgTrait = traits.find(t => t.getName() === 'selected-day-bg');
      const currentDayBgTrait = traits.find(t => t.getName() === 'current-day-bg');
      const calendarType = calendarTypeTrait ? calendarTypeTrait.getValue() : 'normal';
      let selectedValue = valueTrait ? valueTrait.getValue() : '';
      const selectedDayBg = selectedDayBgTrait ? selectedDayBgTrait.getValue() : '#4170FF80';
      const currentDayBg = currentDayBgTrait ? currentDayBgTrait.getValue() : '#2d374880';

      // Update input type based on calendarType
      input.type = calendarType === 'normal' ? 'date' :
                   calendarType === 'with-time' ? 'datetime-local' :
                   'time';

      // Update CSS variables for selected and current day background
      const styleId = 'calendar-styles-' + model.getId();
      const styleElement = document.getElementById(styleId) || document.createElement('style');
      styleElement.id = styleId;
      styleElement.innerHTML = \`
        .calendar-container[data-component-id="calendar"] .selected-date {
          background-color: \${selectedDayBg};
        }
        .calendar-container[data-component-id="calendar"] .current-date {
          background-color: \${currentDayBg};
        }
      \`;
      document.head.appendChild(styleElement);

      // Validate and set default value if invalid or empty
      selectedValue = validateDateTime(selectedValue, calendarType);
      if (!selectedValue) {
        const today = new Date();
        selectedValue = calendarType === 'time' ? '12:00' :
                        calendarType === 'with-time' ? today.toISOString().slice(0, 16) :
                        today.toISOString().slice(0, 10);
        if (valueTrait) {
          valueTrait.setValue(selectedValue);
        }
      }

      // Set input value
      input.value = calendarType === 'time' ? selectedValue :
                    calendarType === 'with-time' ? selectedValue :
                    selectedValue;

      // Update displayed values
      selectedDateSpan.textContent = selectedValue || 'None';
      currentDateSpan.textContent = calendarType === 'time' ? new Date().toTimeString().slice(0, 5) :
                                   calendarType === 'with-time' ? new Date().toISOString().slice(0, 16) :
                                   new Date().toISOString().slice(0, 10);

      // Handle input change
      input.onchange = function() {
        const newValue = input.value;
        if (validateDateTime(newValue, calendarType)) {
          if (valueTrait) {
            valueTrait.setValue(newValue);
          }
          selectedDateSpan.textContent = newValue;
          model.trigger('change');
        } else {
          editor.Modal.open({ title: 'Error', content: 'Invalid date/time format.' });
        }
      };
    }

    if (model && typeof editor !== 'undefined') {
      model.on('change', () => {
        updateCalendar.call(model.getEl(), model);
      });
      model.on('change:traits', () => {
        updateCalendar.call(model.getEl(), model);
      });
    }
  `
};
