import { ComponentConfig } from '../elements';

export const Table: ComponentConfig = {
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
        content: 'Table Title',
        editable: true,
        selectable: true,
        droppable: true
      },
      {
        tagName: 'div',
        attributes: { class: 'table-content' },
        components: [
          {
            tagName: 'table',
            attributes: { class: 'table' },
            droppable: false,
            components: [
              {
                tagName: 'thead',
                components: [
                  {
                    tagName: 'tr',
                    components: [
                      {
                        tagName: 'th',
                        type: 'th',
                        components: [
                          {
                            tagName: 'div',
                            attributes: { class: 'th-content' },
                            components: [
                              { tagName: 'span', content: 'Language' },
                              {
                                tagName: 'button',
                                attributes: {
                                  type: 'button',
                                  class: 'sort-btn'
                                },
                                content:
                                  '<svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 2.25H15C15.2 2.25 15.4 2.33 15.5 2.47C15.7 2.61 15.75 2.8 15.75 3V4.2C15.75 4.4 15.67 4.6 15.53 4.72L10.7 9.53C10.6 9.67 10.5 9.86 10.5 10.1V14.8C10.5 14.9 10.47 15 10.42 15.1C10.37 15.2 10.3 15.3 10.2 15.4C10.1 15.45 10 15.5 9.9 15.52C9.8 15.55 9.7 15.54 9.6 15.5L8.1 15.14C7.9 15.1 7.8 15 7.7 14.88C7.6 14.74 7.5 14.6 7.5 14.4V10.1C7.5 9.9 7.4 9.7 7.3 9.5L2.5 4.7C2.3 4.6 2.25 4.4 2.25 4.2V3C2.25 2.8 2.3 2.6 2.5 2.5C2.6 2.3 2.8 2.25 3 2.25Z"/></svg>'
                              }
                            ]
                          }
                        ]
                      },
                      {
                        tagName: 'th',
                        type: 'th',
                        components: [
                          {
                            tagName: 'div',
                            attributes: { class: 'th-content' },
                            components: [
                              { tagName: 'span', content: 'Country' },
                              {
                                tagName: 'button',
                                attributes: {
                                  type: 'button',
                                  class: 'sort-btn'
                                },
                                content:
                                  '<svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 2.25H15C15.2 2.25 15.4 2.33 15.5 2.47C15.7 2.61 15.75 2.8 15.75 3V4.2C15.75 4.4 15.67 4.6 15.53 4.72L10.7 9.53C10.6 9.67 10.5 9.86 10.5 10.1V14.8C10.5 14.9 10.47 15 10.42 15.1C10.37 15.2 10.3 15.3 10.2 15.4C10.1 15.45 10 15.5 9.9 15.52C9.8 15.55 9.7 15.54 9.6 15.5L8.1 15.14C7.9 15.1 7.8 15 7.7 14.88C7.6 14.74 7.5 14.6 7.5 14.4V10.1C7.5 9.9 7.4 9.7 7.3 9.5L2.5 4.7C2.3 4.6 2.25 4.4 2.25 4.2V3C2.25 2.8 2.3 2.6 2.5 2.5C2.6 2.3 2.8 2.25 3 2.25Z"/></svg>'
                              }
                            ]
                          }
                        ]
                      },

                      { tagName: 'th', content: 'Jan', droppable: true },
                      { tagName: 'th', content: 'Feb', droppable: true },
                      { tagName: 'th', content: 'Mar', droppable: true }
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
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
                    ]
                  },
                  {
                    tagName: 'tr',
                    components: [
                      { tagName: 'td', content: 'English', droppable: true },
                      { tagName: 'td', content: 'Ireland', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true },
                      { tagName: 'td', content: '$362.392', droppable: true }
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
  icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 18.385V5.615C4 5.171 4.15833 4.791 4.475 4.475C4.791 4.15833 5.171 4 5.615 4H18.385C18.829 4 19.209 4.15833 19.525 4.475C19.8417 4.791 20 5.171 20 5.615V18.385C20 18.829 19.8417 19.209 19.525 19.525C19.209 19.8417 18.829 20 18.385 20H5.615C5.171 20 4.791 19.8417 4.475 19.525C4.15833 19.209 4 18.829 4 18.385ZM5 9.154H19V5.615C19 5.43567 18.9423 5.28833 18.827 5.173C18.7117 5.05767 18.5643 5 18.385 5H5.615C5.43567 5 5.28833 5.05767 5.173 5.173C5.05767 5.28833 5 5.43567 5 5.615V9.154ZM9.998 14.077H14.002V10.154H9.998V14.077ZM9.998 19H14.002V15.077H9.998V19ZM5 14.077H8.998V10.154H5V14.077ZM15.002 14.077H19V10.154H15.002V14.077ZM5.615 19H8.998V15.077H5V18.385C5 18.5643 5.05767 18.7117 5.173 18.827C5.28833 18.9423 5.43567 19 5.615 19ZM15.002 19H18.385C18.5643 19 18.7117 18.9423 18.827 18.827C18.9423 18.7117 19 18.5643 19 18.385V15.077H15.002V19Z" fill="white"/></svg>`,

  traits: [
    {
      id: 'table-data',
      name: 'table-data',
      type: 'json',
      label: 'Data',
      changeProp: true,
      value: JSON.stringify([
        ['Language', 'Country', 'Jan', 'Feb', 'Mar'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392'],
        ['English', 'Ireland', '$362.392', '$362.392', '$362.392']
      ])
    },
    {
      id: 'header',
      name: 'header',
      type: 'text',
      label: 'Title',
      changeProp: true,
      value: 'Table Title'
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
      id: 'enableScroll',
      name: 'enableScroll',
      type: 'checkbox',
      label: 'Pagination/Scroll',
      changeProp: true,
      value: true
    },
    {
      id: 'stickyHeader',
      name: 'stickyHeader',
      type: 'checkbox',
      label: 'Sticky Header',
      changeProp: true,
      value: false
    }
  ],

  styleConfig: {
    target: '.table-wrapper',
    sectors: [
      {
        id: 'table-style',
        name: 'Table Style',
        open: true,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: '--table-width',
            type: 'number',
            default: '100',
            units: ['%', 'px', 'vw']
          },
          {
            id: 'height',
            name: 'Height',
            property: '--table-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto']
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: '--table-min-width',
            type: 'number',
            default: '100',
            units: ['px', '%', 'vw']
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: '--table-min-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto']
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: '--table-max-width',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vw', 'auto']
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: '--table-max-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'vh', 'auto']
          },
          {
            id: 'bg-color',
            name: 'Color',
            property: '--table-bg',
            type: 'color',
            default: '#10161C80'
          },
          {
            id: 'border-color',
            name: 'Border Color',
            property: '--table-bc',
            type: 'color',
            default: '#3D3AB8'
          },
          {
            id: 'border-width',
            name: 'Border Width',
            property: '--table-bw',
            type: 'number',
            default: 2,
            units: ['px']
          }
        ]
      },
      {
        id: 'header-style',
        name: 'Header Style',
        open: true,
        properties: [
          {
            id: 'header-bg',
            name: 'Color',
            property: '--header-bg',
            type: 'color',
            default: '#10161C'
          },
          {
            id: 'header-border-color',
            name: 'Border Color',
            property: '--header-bc',
            type: 'color',
            default: '#3D3AB8'
          },
          {
            id: 'header-border-width',
            name: 'Border Width',
            property: '--header-bw',
            type: 'number',
            default: 1,
            units: ['px']
          },
          {
            id: 'header-fs',
            name: 'Header Font Size',
            property: '--header-fs',
            type: 'number',
            default: 16,
            units: ['px']
          },
          {
            id: 'header-color',
            name: 'Header Font Color',
            property: '--header-color',
            type: 'color',
            default: '#FFFFFF'
          }
        ]
      },
      {
        id: 'cell-style',
        name: 'Cell',
        open: true,
        properties: [
          {
            id: 'cell-bg',
            name: 'Background',
            property: '--cell-bg',
            type: 'color',
            default: '#10161C80'
          },
          {
            id: 'cell-height',
            name: 'Height',
            property: '--cell-height',
            type: 'number',
            default: 44,
            units: ['px', '%', 'auto']
          },
          {
            id: 'cell-min-height',
            name: 'Min-Height',
            property: '--cell-min-height',
            type: 'number',
            default: 44,
            units: ['px', '%', 'auto']
          },
          {
            id: 'cell-max-height',
            name: 'Max-Height',
            property: '--cell-max-height',
            type: 'number',
            default: 'auto',
            units: ['px', '%', 'auto']
          }
        ]
      }
    ]
  },

  styles: `
    /* ЭТИ СТИЛИ ДОЛЖНЫ СОХРАНИТЬСЯ */
    .th-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 14px;
      width: 100%;
      height: 100%;
      box-sizing: border-box; 
    }

    .sort-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      transition: background 0.2s;
      color: #D3D6E7;
      min-width: 24px;
      min-height: 24px;
    }
    
    .sort-btn:hover { background-color: rgba(255, 255, 255, 0.1); }
    .sort-btn.active { color: #4170FF !important; }
    .sort-btn.desc svg { transform: rotate(180deg); }
    .sort-btn svg { stroke: currentColor; display: block; width: 14px; height: 14px; }


    .table-wrapper {
      display: flex;
      flex-direction: column;
      --table-width: 100%;
      --table-height: auto;
      --table-min-width: 100px;
      --table-min-height: auto;
      --table-max-width: none;
      --table-max-height: none;
      --table-bg: #10161C80;
      --table-bc: #3D3AB8;
      --table-bw: 2px;
      --header-bg: #10161C;
      --header-bc: #3D3AB8;
      --header-bw: 1px;
      --header-fs: 16px;
      --header-color: #FFFFFF;
      --cell-bg: #10161C80;
      --cell-height: auto;
      --cell-min-height: 44px;
      --cell-max-height: none;
      width: var(--table-width);
      height: var(--table-height);
      min-width: var(--table-min-width);
      min-height: var(--table-min-height);
      max-width: var(--table-max-width);
      max-height: var(--table-max-height);
      background-color: var(--table-bg);
      border-style: solid;
      border-width: var(--table-bw);
      border-color: var(--table-bc);
      border-radius: 12px;
      overflow: hidden;
      box-sizing: border-box;
      font-family: 'Roboto', sans-serif;
    }
    
    .table-header {
      background-color: var(--header-bg);
      color: var(--header-color);
      font-size: var(--header-fs);
      border-bottom-style: solid;
      border-bottom-width: var(--header-bw);
      border-bottom-color: var(--header-bc);
      padding: 10px;
      margin: 0;
      text-align: center;
      display: block;
      gap: 10px;
    }

    .table-content {
      width: 100%;
      overflow-x: auto;
      flex: 1;
    }
    .table-content.no-scroll { overflow-x: visible; }

    .table {
      width: 100%;
      border-collapse: collapse;
      table-layout: auto;
    }

    .table th {
      background-color: var(--header-bg);
      color: var(--header-color);
      font-size: var(--header-fs);
      border-bottom-style: solid;
      border-bottom-width: var(--header-bw);
      border-bottom-color: var(--header-bc);
      font-weight: bold;
      padding: 0;
      text-align: left;
      vertical-align: middle;
    }
    
    .table th.sticky-header {
        position: sticky;
        top: 0;
        z-index: 5;
        box-shadow: 0 1px 0 var(--header-bc);
    }

    .table td {
      background-color: var(--cell-bg);
      height: var(--cell-height);
      min-height: var(--cell-min-height);
      max-height: var(--cell-max-height);
      color: #E2E8F0;
      padding: 14px;
      border: 1px solid #FFFFFF26;
      text-align: left;
      vertical-align: top;
      gap: 10px;
    }
  `,

  script: `
function initTableAdvanced(model) {
  const wrapper = model.getEl();
  if (!wrapper) {
    setTimeout(() => initTableAdvanced(model), 100);
    return;
  }

  // --- Константы ---
  // SVG в одну строку, чтобы не ломать парсер
  const SORT_ICON = '<svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 2.25H15C15.2 2.25 15.4 2.33 15.5 2.47C15.7 2.61 15.75 2.8 15.75 3V4.2C15.75 4.4 15.67 4.6 15.53 4.72L10.7 9.53C10.6 9.67 10.5 9.86 10.5 10.1V14.8C10.5 14.9 10.47 15 10.42 15.1C10.37 15.2 10.3 15.3 10.2 15.4C10.1 15.45 10 15.5 9.9 15.52C9.8 15.55 9.7 15.54 9.6 15.5L8.1 15.14C7.9 15.1 7.8 15 7.7 14.88C7.6 14.74 7.5 14.6 7.5 14.4V10.1C7.5 9.9 7.4 9.7 7.3 9.5L2.5 4.7C2.3 4.6 2.25 4.4 2.25 4.2V3C2.25 2.8 2.3 2.6 2.5 2.5C2.6 2.3 2.8 2.25 3 2.25Z"/></svg>';

  // --- 1. DOM Логика (Сортировка по клику) ---
  // Работает с реальным DOM элементом
  function initSortListeners() {
      const table = wrapper.querySelector('table');
      if (!table) return;

      // Используем делегирование событий на таблицу, чтобы не вешать лишние листенеры
      // и чтобы работало после добавления новых строк
      if (table._sortListenerAttached) return; // Защита от дублей
      
      table.addEventListener('click', function(e) {
          const btn = e.target.closest('.sort-btn');
          if (!btn) return;

          e.preventDefault();
          e.stopPropagation();

          const th = btn.closest('th');
          const tr = th.parentElement;
          const thIndex = Array.from(tr.children).indexOf(th);
          const tbody = table.querySelector('tbody');
          
          // UI Updates
          const allBtns = table.querySelectorAll('.sort-btn');
          allBtns.forEach(b => {
             if(b !== btn) {
                 b.classList.remove('active', 'desc');
             }
          });

          const isAsc = !btn.classList.contains('active') || btn.classList.contains('desc');
          btn.classList.add('active');
          if (isAsc) btn.classList.remove('desc'); else btn.classList.add('desc');

          // Sorting Logic
          const rows = Array.from(tbody.querySelectorAll('tr'));
          
          const compare = (rowA, rowB) => {
             const cellA = rowA.children[thIndex]?.textContent.trim() || '';
             const cellB = rowB.children[thIndex]?.textContent.trim() || '';
             
             const numA = parseFloat(cellA.replace(/[^0-9.-]+/g,""));
             const numB = parseFloat(cellB.replace(/[^0-9.-]+/g,""));
             
             if (!isNaN(numA) && !isNaN(numB)) return isAsc ? numA - numB : numB - numA;
             return isAsc ? cellA.localeCompare(cellB) : cellB.localeCompare(cellA);
          };
          
          rows.sort(compare);
          rows.forEach(row => tbody.appendChild(row));
      });
      
      table._sortListenerAttached = true;
  }

  // --- 2. Model Логика (Обновление структуры из JSON) ---
  function updateTableFromTraits() {
      const traits = model.getTraits();
      
      // -- Header Title Logic --
      const headerComp = model.find('.table-header')[0]; // Используем .find() так как это быстрее для ID/Class
      if (headerComp) {
          const headerText = traits.find(t => t.getName() === 'header')?.getValue() || 'Table';
          const showHeader = traits.find(t => t.getName() === 'showHeader')?.getValue();
          
          if (headerComp.get('content') !== headerText) headerComp.set('content', headerText);
          
          // Управление стилем display
          const style = headerComp.getStyle();
          if (showHeader && style.display === 'none') headerComp.addStyle({ display: 'block' });
          else if (!showHeader && style.display !== 'none') headerComp.addStyle({ display: 'none' });
      }

      // -- JSON Data Sync --
      const dataTrait = traits.find(t => t.getName() === 'table-data');
      let data = [];
      try {
         data = JSON.parse(dataTrait.getValue());
      } catch(e) { return; }

      if (!Array.isArray(data) || data.length === 0) return;

      // Навигация по компонентам (безопаснее чем DOM)
      // Структура: Wrapper -> [Header, ContentDiv] -> [Table] -> [Thead, Tbody]
      const contentDiv = model.components().at(1); 
      if (!contentDiv) return;
      
      const table = contentDiv.components().at(0);
      if (!table) return;

      const thead = table.components().at(0);
      const tbody = table.components().at(1);
      
      // 1. Sync Headers
      const headRow = thead.components().at(0) || thead.components().add({ tagName: 'tr' });
      syncRowComponents(headRow, data[0], 'th');

      // 2. Sync Body
      const bodyData = data.slice(1);
      const rows = tbody.components();
      
      // Удаляем лишние строки
      while (rows.length > bodyData.length) {
          rows.remove(rows.at(rows.length - 1));
      }

      // Обновляем/Создаем строки
      bodyData.forEach((rowData, index) => {
          let row = rows.at(index);
          if (!row) {
             row = rows.add({ tagName: 'tr' });
          }
          syncRowComponents(row, rowData, 'td');
      });
      
      // -- Sticky Header Logic --
      const sticky = traits.find(t => t.getName() === 'stickyHeader')?.getValue();
      // Проходимся по всем TH в модели
      const allThs = headRow.components();
      allThs.forEach(th => {
          if (sticky) th.addClass('sticky-header');
          else th.removeClass('sticky-header');
      });
  }

  // Функция синхронизации ячеек внутри строки (Model API)
  function syncRowComponents(rowModel, rowData, type) {
      const cells = rowModel.components();
      
      // Удаляем лишние ячейки
      while (cells.length > rowData.length) {
          cells.remove(cells.at(cells.length - 1));
      }

      rowData.forEach((text, index) => {
          let cell = cells.at(index);
          const safeText = text || "";
          
          if (type === 'th') {
              // HTML для заголовка с кнопкой
              const htmlContent = '<div class="th-content"><span>' + safeText + '</span><button class="sort-btn" type="button">' + SORT_ICON + '</button></div>';
              
              if (!cell) {
                  // Создаем новую
                  cell = cells.add({ 
                      tagName: 'th', 
                      content: htmlContent,
                      droppable: true,
                      selectable: true
                  });
              } else {
                  // Обновляем только если текст реально поменялся (простая проверка)
                  const currContent = cell.get('content') || "";
                  if (!currContent.includes(safeText)) {
                      cell.set('content', htmlContent);
                  }
              }
          } else {
              // Обычная ячейка
              if (!cell) {
                  cell = cells.add({ 
                      tagName: 'td', 
                      content: safeText,
                      droppable: true,
                      selectable: true
                  });
              } else {
                  // Не перезаписываем, если пользователь редактирует (contenteditable)
                  // Но если данные пришли из JSON, мы должны обновить
                  if (cell.get('content') !== safeText) {
                      cell.set('content', safeText);
                  }
              }
          }
      });
  }

  // --- Init ---
  model.on('change:traits', updateTableFromTraits);
  
  // Initial setup
  setTimeout(() => {
     updateTableFromTraits(); // Синхронизируем данные при старте
     initSortListeners();     // Вешаем слушатели кликов
  }, 100);
}

if (typeof model !== 'undefined') {
  setTimeout(() => initTableAdvanced(model), 100);
}
`
};
