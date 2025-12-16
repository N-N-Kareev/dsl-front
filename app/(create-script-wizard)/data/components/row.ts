import { ComponentConfig } from '../elements';

export const Row: ComponentConfig = {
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

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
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

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

                component.addAttributes({
                  'data-custom-width': clampedSize + 'px',
                  'data-custom-height': clampedSize + 'px'
                });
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

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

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

            el.style.width = clampedSize + 'px';
            el.style.height = clampedSize + 'px';
            el.style.minWidth = clampedSize + 'px';
            el.style.minHeight = clampedSize + 'px';
            el.style.aspectRatio = '1/1';

            const editor = (window as any).editor;
            if (editor) {
              const component = editor.getSelected();
              if (component && component.getEl() === el) {
                const styles = {
                  width: clampedSize + 'px',
                  height: clampedSize + 'px',
                  'min-width': clampedSize + 'px',
                  'min-height': clampedSize + 'px',
                  'aspect-ratio': '1/1'
                };

                component.setStyle(styles);
                component.trigger('change:style');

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
      changeProp: true,
      units: ['px', '%']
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
          value: 'flex-end',
          label: 'End',
          icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20V0H14V20H12ZM6 15V5H9V15H6ZM0 15V5H3V15H0Z" fill="white"/>
              </svg>`,
          id: '',
          name: ''
        },
        {
          value: 'center',
          label: 'Center',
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
  /* --- CSS VARIABLES --- */
  --order: 0;
  --flex-grow: 0;
  --flex-shrink: 1;
  --flex-basis: auto;
  --align-self: auto;
  
  --text-align: left;
  --position: relative; 
  --top: auto;
  --right: auto;
  --bottom: auto;
  --left: auto;
  --z-index: auto;
  
  /* --- ПРИМЕНЕНИЕ ПЕРЕМЕННЫХ --- */
  order: var(--order);
  flex-grow: var(--flex-grow);
  flex-shrink: var(--flex-shrink);
  flex-basis: var(--flex-basis);
  align-self: var(--align-self);
  
  text-align: var(--text-align);
  position: var(--position);
  top: var(--top);
  right: var(--right);
  bottom: var(--bottom);
  left: var(--left);
  z-index: var(--z-index);
  
  /* --- ОСНОВНЫЕ СТИЛИ --- */
  display: flex; /* Всегда Flex! */
  flex-direction: row;
  
  /* Default: non-scrollable (grid-like) behavior handled by script styles */
  flex-wrap: wrap; 
  
  padding: 16px;
  // background-color: #3D3AB84D;
  // border: 2px solid #3D3AB8;
  border-radius: 8px;
  height: auto;
  max-height: 100%;
  overflow-y: auto !important; 
  min-height: 120px;
  box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  font-family: 'Roboto', sans-serif;
  -webkit-overflow-scrolling: touch;
  width: 100%;
  overflow-x: hidden; 
}

/* Удален .grid-row с display: grid, так как теперь мы используем Flexbox для всего */

/* Scrollable режим: скрипт сам поставит flex-wrap: nowrap, но класс полезен для сброса скроллбара */
.scrollable-row { 
  overflow-x: auto !important; 
  /* flex-wrap: nowrap !important; <-- Скрипт это ставит инлайном, можно оставить как fallback */
  width: 100% !important; 
}

.non-scrollable-row { 
  overflow-x: hidden !important; 
  width: 100% !important; 
}

/* Скрываем скроллбары */
.scrollable-row::-webkit-scrollbar, 
.mui-row-wrapper::-webkit-scrollbar { 
  display: none !important; 
}

.scrollable-row, 
.mui-row-wrapper { 
  -ms-overflow-style: none !important; 
  scrollbar-width: none !important; 
}

.mui-column-subcolumn {
  // background-color: #3D3AB84D;
  // border: 2px solid #3D3AB8;
  color: #ffffff;
  padding: 16px;
  border-radius: 4px;
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
  
  /* Базовые стили для flex-элемента */
  /* flex: 1 1 0; <-- Убрали, так как script жестко задает flex-basis */
  flex: 1 1 0;
  /* Дефолтные размеры, если script не успел отработать */
  min-width: auto;
  min-height: auto;
  width: auto;
  height: auto;
  max-width: 100%; 
  
  /* Aspect ratio можно оставить, но script его может переопределять через width/height */
  /* aspect-ratio: 1/1; <-- Лучше убрать, если мы жестко задаем W/H в скрипте */
  
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

/* Убрали .grid-row .mui-column-subcolumn { flex: none; } - это ломало логику скрипта */

.mui-column-subcolumn > :not(.gjs-comp-selected):not(.gjs-resizer) {
  aspect-ratio: unset !important;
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
}

    `,

  script: `
  let subcolumnCounter = 4;
  let isResizing = false;
  const SIZE_OFFSET = 32;

  // Функция авто-подстройки под контент
  // РАБОТАЕТ ТОЛЬКО ЕСЛИ ЯЧЕЙКА НЕ БЫЛА РЕСАЙЗНУТА ВРУЧНУЮ
  function checkChildrenSize(model) {
    if (isResizing) return;
    const cells = model.find('.mui-column-subcolumn');
    const minBaseSize = 50; // Уменьшил минимум, чтобы не "прыгало"

    cells.forEach(cell => {
        const el = cell.getEl();
        if (!el) return;
        
        // Проверяем, задавал ли пользователь размер вручную
        const isManual = cell.getAttributes()['data-manual-resize'];
        if (isManual) return; // Если руками трогали - не лезем!

        let maxContentSize = 0;
        Array.from(el.children).forEach(child => {
            if (child.classList.contains('gjs-resizer') || child.classList.contains('gjs-comp-selected')) return;
            const rect = child.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            if (size > maxContentSize) maxContentSize = size;
        });

        const currentSizeAttr = cell.getAttributes()['data-custom-min-size'];
        const currentSize = currentSizeAttr ? parseInt(currentSizeAttr) : (minBaseSize + SIZE_OFFSET);
        
        const target = Math.max(maxContentSize + SIZE_OFFSET, currentSize);
        
        // Обновляем только если контент реально распирает
        if (target > currentSize + 5) {
             cell.addAttributes({ 'data-custom-min-size': target + 'px' });
             el.style.flexBasis = target + 'px';
             el.style.minWidth = target + 'px';
             el.style.minHeight = target + 'px';
        }
    });
  }

  model.on('component:add', (child) => {
    setTimeout(() => checkChildrenSize(model), 100);
    child.on('change:style', () => {
        if (child._debounce) clearTimeout(child._debounce);
        child._debounce = setTimeout(() => checkChildrenSize(model), 50);
    });
  });

  model.listenTo(model.components(), 'change:style', (comp) => {
      if (isResizing) return;
      setTimeout(() => checkChildrenSize(model), 50);
  });

  function updateRow(model) {
    if (isResizing) return;
    const wrapper = model.getEl();
    if (!wrapper) return;

    const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '4', 10);
    const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
    const scrollable = model.getTrait('scrollable')?.getValue() || false;
    const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
    const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
    const minMax = model.getTrait('minMax')?.getValue() || 'min';
    
    const rawBaseSize = minMax === 'min' ? 135 : 270;
    const effectiveBaseSize = rawBaseSize + SIZE_OFFSET;

    wrapper.classList.toggle('scrollable-row', scrollable);
    wrapper.classList.toggle('non-scrollable-row', !scrollable);
    
    // Считаем размер для АВТОМАТИЧЕСКИХ колонок
    const wrapperStyle = window.getComputedStyle(wrapper);
    const innerWidth = wrapper.clientWidth - (parseFloat(wrapperStyle.paddingLeft)||0) - (parseFloat(wrapperStyle.paddingRight)||0);

    let cellDefaultSize = effectiveBaseSize;
    if (innerWidth > 0 && subcolumns > 0) {
       const target = (innerWidth - spacing * (subcolumns - 1)) / subcolumns;
       cellDefaultSize = Math.max(effectiveBaseSize, Math.floor(target));
    }

    const wrapperStyles = {
      'gap': spacing + 'px',
      'max-height': '100%', 
      'overflow-y': 'auto',
      'align-items': crossAxisAlignment,
      'width': '100%',
      'height': 'auto',
      'min-height': (effectiveBaseSize) + 'px',
      'display': 'flex',
    };

    if (scrollable) {
      wrapperStyles['flex-wrap'] = 'nowrap';
      wrapperStyles['overflow-x'] = 'auto';
      wrapperStyles['justify-content'] = mainAxisAlignment;
    } else {
      wrapperStyles['flex-wrap'] = 'wrap';
      wrapperStyles['overflow-x'] = 'hidden';
      wrapperStyles['justify-content'] = mainAxisAlignment; 
    }

    Object.entries(wrapperStyles).forEach(([k, v]) => wrapper.style[k] = v);
    model.setStyle(wrapperStyles);

    updateSubcolumns(model, subcolumns, cellDefaultSize);
    setTimeout(() => checkChildrenSize(model), 50);
  }

  function updateSubcolumns(model, targetCount, defaultSize) {
      const current = model.find('.mui-column-subcolumn');
      const diff = targetCount - current.length;
      if (diff > 0) addSubcolumns(model, diff, defaultSize);
      else if (diff < 0) removeSubcolumns(model, -diff);
      
      const wrapperEl = model.getEl();
      let maxW = 2000;
      if (wrapperEl) {
          const style = window.getComputedStyle(wrapperEl);
          maxW = wrapperEl.clientWidth - (parseFloat(style.paddingLeft) + parseFloat(style.paddingRight));
      }

      const cells = model.find('.mui-column-subcolumn');
      cells.forEach(cell => {
        const custom = cell.getAttributes()['data-custom-min-size'];
        const isManual = cell.getAttributes()['data-manual-resize'];
        
        const el = cell.getEl();
        if(!el) return;

        // ЛОГИКА РАЗМЕРОВ:
        // 1. Если был ручной ресайз (isManual) -> используем жестко заданный custom размер
        // 2. Если не было -> используем defaultSize (рассчитанный flex)

        let size = isManual && custom ? parseInt(custom) : defaultSize;
        if (size > maxW) size = maxW;

        if (isManual) {
           // ЖЕСТКИЙ РЕЖИМ для ручных ячеек
           el.style.flexBasis = size + 'px';
           el.style.width = size + 'px'; // Прямо width, никаких auto!
           el.style.height = size + 'px';
           el.style.minWidth = size + 'px';
           el.style.minHeight = size + 'px';
           el.style.flexGrow = '0'; 
           el.style.flexShrink = '0';
        } else {
           // ГИБКИЙ РЕЖИМ для автоматических ячеек
           el.style.flexBasis = size + 'px';
           el.style.minWidth = size + 'px';
           el.style.minHeight = size + 'px';
           // Сброс жестких размеров
           el.style.width = 'auto'; 
           el.style.height = 'auto';
           el.style.flexGrow = '0';
           el.style.flexShrink = '0';
        }
        el.style.maxWidth = '100%';
      });
  }

  function addSubcolumns(model, count, defaultSize) {
      for (let i = 0; i < count; i++) {
        subcolumnCounter++;
        
        model.append({
          type: 'column-subcolumn',
          tagName: 'div',
          attributes: { class: 'mui-column-subcolumn', 'data-subcolumn-id': 'subcolumn-' + subcolumnCounter },
          draggable: false, droppable: true, editable: true, selectable: true,
          style: { 
            'flex-basis': defaultSize + 'px',
            'min-width': defaultSize + 'px', 
            'min-height': defaultSize + 'px',
            'flex-grow': '0',
            'flex-shrink': '0'
          },
          resizable: {
            cr: true, bc: true, 
            // Уменьшили minDim до 10px, чтобы не блокировать уменьшение
            minDim: 10, 
            maxDim: 2000, 
            updateTarget: (el, rect) => {
              const parent = el.parentElement;
              let maxWidth = 1200;
              if (parent) {
                 const pStyle = window.getComputedStyle(parent);
                 maxWidth = parent.clientWidth - (parseFloat(pStyle.paddingLeft) || 0) - (parseFloat(pStyle.paddingRight) || 0);
              }
              // Берем raw значения, без "умных" ограничений снизу (только > 10)
              const size = Math.max(rect.w || rect.width, rect.h || rect.height, 10);
              const clamped = Math.min(size, maxWidth); 
              
              // ПРИМЕНЯЕМ СРАЗУ
              el.style.flexBasis = clamped + 'px';
              el.style.width = clamped + 'px'; // Фиксируем width
              el.style.height = clamped + 'px';
              el.style.minWidth = clamped + 'px';
              el.style.minHeight = clamped + 'px';
              
              const editor = (window).editor;
              if (editor) {
                const component = editor.getSelected();
                if (component && component.getEl() === el) {
                   // Сохраняем флаг manual-resize!
                   component.addAttributes({ 
                      'data-custom-min-size': clamped + 'px',
                      'data-manual-resize': 'true' 
                   });
                   component.setStyle({
                     'flex-basis': clamped + 'px',
                     'width': clamped + 'px',
                     'height': clamped + 'px',
                     'min-width': clamped + 'px',
                     'min-height': clamped + 'px',
                     'flex-grow': '0'
                   });
                }
              }
            }
          }
        });
      }
  }

  function removeSubcolumns(model, count) {
      const cells = model.find('.mui-column-subcolumn');
      cells.slice(-count).forEach(c => c.remove());
  }

  if (model?.getEl()) updateRow(model);
  
  ['subcolumns','spacing','scrollable','main-axis-alignment','cross-axis-alignment','minMax'].forEach(trait => {
    const t = model.getTrait(trait);
    t?.on('change', () => setTimeout(() => updateRow(model), 10));
  });

  model.on('component:resize:start', () => isResizing = true);
  model.on('component:resize:end', () => { isResizing = false; updateRow(model); });
`,

  //     styles: `
  //     .mui-row-wrapper {
  //       /* --- CSS VARIABLES (ПРИВЯЗКА) --- */

  //       /* Flex Children Vars */
  //       --order: 0;
  //       --flex-grow: 0;
  //       --flex-shrink: 1;
  //       --flex-basis: auto;
  //       --align-self: auto;

  //       /* Grid Children Vars */
  //       --grid-column-start: auto;
  //       --grid-column-end: auto;
  //       --grid-row-start: auto;
  //       --grid-row-end: auto;
  //       --justify-self: start;

  //       /* Position Vars */
  //       --text-align: left;
  //       --position: relative;
  //       --top: auto;
  //       --right: auto;
  //       --bottom: auto;
  //       --left: auto;
  //       --z-index: auto;

  //       /* --- ПРИМЕНЕНИЕ ПЕРЕМЕННЫХ --- */
  //         --cell-min-size: 135px;
  //       /* Flex & Grid Item Props */
  //       order: var(--order);
  //       flex-grow: var(--flex-grow);
  //       flex-shrink: var(--flex-shrink);
  //       flex-basis: var(--flex-basis);
  //       align-self: var(--align-self);

  //       grid-column-start: var(--grid-column-start);
  //       grid-column-end: var(--grid-column-end);
  //       grid-row-start: var(--grid-row-start);
  //       grid-row-end: var(--grid-row-end);
  //       justify-self: var(--justify-self);

  //       /* Positioning */
  //       text-align: var(--text-align);
  //       position: var(--position);
  //       top: var(--top);
  //       right: var(--right);
  //       bottom: var(--bottom);
  //       left: var(--left);
  //       z-index: var(--z-index);

  //       /* --- ОРИГИНАЛЬНЫЕ СТИЛИ --- */
  //       display: flex;
  //       flex-direction: row;
  //       flex-wrap: nowrap;
  //       padding: 16px;
  //       background-color: #3D3AB84D;
  //       border: 2px solid #3D3AB8;
  //       border-radius: 8px;
  //       height: auto;
  //       max-height: 100%;
  //       overflow-y: auto !important;
  //       min-height: 120px;
  //       box-sizing: border-box;
  //       box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  //       font-family: 'Roboto', sans-serif;
  //       /* position: relative;  <-- Удалено, так как теперь управляется переменной --position */
  //       -webkit-overflow-scrolling: touch;
  //       width: 100%;
  //       overflow-x: hidden;
  //     }

  //     .mui-row-wrapper.grid-row {
  //   display: grid;
  //   /* Колонки считаются через CSS-переменную, которую установим из script */
  //   grid-template-columns: repeat(auto-fit, minmax(var(--cell-min-size), 1fr));
  //   /* flex-параметры у детей игнорируются в grid, но можно подстраховаться */
  // }

  //     .scrollable-row {
  //       overflow-x: auto !important;
  //       flex-wrap: nowrap !important;
  //       width: 100% !important;
  //     }
  //     .non-scrollable-row {
  //       overflow-x: hidden !important;
  //       flex-wrap: wrap !important;
  //       width: 100% !important;
  //     }

  //     .scrollable-row::-webkit-scrollbar, .mui-row-wrapper::-webkit-scrollbar { display: none !important; }
  //     .scrollable-row, .mui-row-wrapper { -ms-overflow-style: none !important; scrollbar-width: none !important; }

  //     .mui-column-subcolumn {
  //       background-color: #3D3AB84D;
  //       border: 2px solid #3D3AB8;
  //       color: #ffffff;
  //       padding: 16px;
  //       border-radius: 4px;
  //       box-sizing: border-box;
  //       box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  //       transition: transform 0.2s, box-shadow 0.2s;

  //       flex: 1 1 0;
  //       min-width: 135px;
  //       min-height: 135px;
  //       width: auto;
  //       height: auto;
  //       max-width: 100%;

  //       aspect-ratio: 1/1;
  //       display: flex;
  //       align-items: center;
  //       justify-content: center;
  //       z-index: 1;
  //     }

  //     .mui-column-subcolumn > :not(.gjs-comp-selected):not(.gjs-resizer) {
  //       aspect-ratio: unset !important;
  //     }

  //     .mui-column-subcolumn:hover {
  //       transform: translateY(-2px);
  //       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  //     }

  //     .gjs-resizer {
  //       background-color: red !important;
  //       border: 2px solid yellow !important;
  //       z-index: 10000 !important;
  //       width: 12px !important;
  //       height: 12px !important;
  //     }
  //     `,
  // script: `
  //   let subcolumnCounter = 4;
  //   let isResizing = false;

  //   // ... (Функции syncAllCellsToSize, checkChildrenSize без изменений) ...
  //   function syncAllCellsToSize(model, contentSize) {
  //     // ... (код из вашего примера)
  //     const allCells = model.find('.mui-column-subcolumn');
  //     const wrapperEl = model.getEl();
  //     let maxAllowedWidth = 2000;
  //     if (wrapperEl) {
  //         const style = window.getComputedStyle(wrapperEl);
  //         maxAllowedWidth = wrapperEl.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
  //     }
  //     let targetCellSize = contentSize + 32;
  //     if (targetCellSize > maxAllowedWidth) targetCellSize = maxAllowedWidth;

  //     allCells.forEach(cell => {
  //         const el = cell.getEl();
  //         if (!el) return;
  //         el.style.minWidth = targetCellSize + 'px';
  //         el.style.minHeight = targetCellSize + 'px';
  //         el.style.maxWidth = '100%';
  //         cell.addAttributes({ 'data-custom-min-size': targetCellSize + 'px' });
  //         cell.setStyle({ 'min-width': targetCellSize + 'px', 'min-height': targetCellSize + 'px', 'width': 'auto', 'height': 'auto', 'max-width': '100%' });
  //     });
  //     setTimeout(() => updateRow(model), 50);
  //   }

  //   function checkChildrenSize(model) {
  //     if (isResizing) return;
  //     const cells = model.find('.mui-column-subcolumn');
  //     let maxContentSize = 0;
  //     const minBaseSize = 135;
  //     cells.forEach(cell => {
  //         const el = cell.getEl();
  //         if (!el) return;
  //         Array.from(el.children).forEach(child => {
  //             if (child.classList.contains('gjs-resizer') || child.classList.contains('gjs-comp-selected')) return;
  //             const rect = child.getBoundingClientRect();
  //             const size = Math.max(rect.width, rect.height);
  //             if (size > maxContentSize) maxContentSize = size;
  //         });
  //     });
  //     const target = Math.max(maxContentSize, minBaseSize);
  //     const firstCell = cells[0];
  //     const currentSizeAttr = firstCell?.getAttributes()['data-custom-min-size'];
  //     const currentSize = currentSizeAttr ? parseInt(currentSizeAttr) - 32 : 0;
  //     if (Math.abs(target - currentSize) > 2) {
  //         syncAllCellsToSize(model, target);
  //     }
  //   }

  //   model.on('component:add', (child) => {
  //     setTimeout(() => checkChildrenSize(model), 100);
  //     child.on('change:style', () => {
  //         if (child._debounce) clearTimeout(child._debounce);
  //         child._debounce = setTimeout(() => checkChildrenSize(model), 50);
  //     });
  //   });

  //   model.listenTo(model.components(), 'change:style', (comp) => {
  //       if (isResizing) return;
  //       setTimeout(() => checkChildrenSize(model), 50);
  //   });

  //   function updateRow(model) {
  //     if (isResizing) return;
  //     const wrapper = model.getEl();
  //     if (!wrapper) return;

  //     const subcolumns = parseInt(model.getTrait('subcolumns')?.getValue() || '4', 10);
  //     const spacing = parseInt(model.getTrait('spacing')?.getValue() || '16', 10);
  //     const scrollable = model.getTrait('scrollable')?.getValue() || false;
  //     const mainAxisAlignment = model.getTrait('main-axis-alignment')?.getValue() || 'flex-start';
  //     const crossAxisAlignment = model.getTrait('cross-axis-alignment')?.getValue() || 'stretch';
  //     const minMax = model.getTrait('minMax')?.getValue() || 'min';
  //     const baseCellSize = minMax === 'min' ? 135 : 270;

  //     let overflowX = scrollable ? 'auto' : 'hidden';
  //     let widthStyle = '100%';

  //     wrapper.classList.toggle('scrollable-row', scrollable);
  //     wrapper.classList.toggle('non-scrollable-row', !scrollable);
  //      wrapper.classList.toggle('grid-row', !scrollable); // НОВОЕ: grid-режим, когда не scrollable

  //     const wrapperStyle = window.getComputedStyle(wrapper);
  //     const innerWidth =
  //       wrapper.clientWidth -
  //       (parseFloat(wrapperStyle.paddingLeft) || 0) -
  //       (parseFloat(wrapperStyle.paddingRight) || 0);

  //     // Минимальная ширина ячейки:
  //     // - не меньше базовой (135/270),
  //     // - примерно innerWidth / subcolumns, чтобы при достаточной ширине получилось нужное число колонок
  //     let cellMinSize = baseCellSize;
  //     if (innerWidth > 0 && subcolumns > 0) {
  //       const target = (innerWidth - spacing * (subcolumns - 1)) / subcolumns;
  //       cellMinSize = Math.max(baseCellSize, Math.floor(target));
  //     }

  //     // ВАЖНО: Мы сохраняем логику внутренних стилей, но не трогаем внешние (position, margin, flex-grow самого Row)
  //     const wrapperStyles = {
  //     gap: spacing + 'px',
  //     'overflow-x': overflowX,
  //     'max-height': '100%',
  //     'overflow-y': 'auto',
  //     'justify-content': mainAxisAlignment,
  //     'align-items': crossAxisAlignment,
  //     width: widthStyle,
  //     height: 'auto',
  //     'min-height': baseCellSize + 32 + 'px',
  //     'flex-wrap': scrollable ? 'nowrap' : 'wrap',
  //     '--cell-min-size': cellMinSize + 'px',
  //   };

  //   // В scrollable-режиме оставляем flex (как было),
  //   // в не scrollable — переходим в grid
  //   if (scrollable) {
  //     wrapperStyles.display = 'flex';
  //     // grid-template-columns не нужен
  //   } else {
  //     wrapperStyles.display = 'grid';
  //     wrapperStyles['grid-template-columns'] =
  //       'repeat(auto-fit, minmax(var(--cell-min-size), 1fr))';
  //   }

  //     Object.entries(wrapperStyles).forEach(([k, v]) => wrapper.style[k] = v);
  //     model.setStyle(wrapperStyles);

  //     updateSubcolumns(model, subcolumns, baseCellSize);
  //     setTimeout(() => checkChildrenSize(model), 50);
  //   }

  //   // ... (updateSubcolumns, addSubcolumns, removeSubcolumns без изменений) ...
  //   function updateSubcolumns(model, targetCount, baseSize) {
  //       const current = model.find('.mui-column-subcolumn');
  //       const diff = targetCount - current.length;
  //       if (diff > 0) addSubcolumns(model, diff, baseSize);
  //       else if (diff < 0) removeSubcolumns(model, -diff);

  //       const wrapperEl = model.getEl();
  //       let maxW = 2000;
  //       if (wrapperEl) {
  //           const style = window.getComputedStyle(wrapperEl);
  //           maxW = wrapperEl.clientWidth - (parseFloat(style.paddingLeft) + parseFloat(style.paddingRight));
  //       }

  //       const cells = model.find('.mui-column-subcolumn');
  //       cells.forEach(cell => {
  //         const custom = cell.getAttributes()['data-custom-min-size'];
  //         let size = custom ? parseInt(custom) - 32 : baseSize;
  //         if ((size + 32) > maxW) size = maxW - 32;
  //         const el = cell.getEl();
  //         el.style.minWidth = (size + 32) + 'px';
  //         el.style.minHeight = (size + 32) + 'px';
  //         el.style.maxWidth = '100%';
  //       });
  //   }

  //   function addSubcolumns(model, count, baseSize) {
  //       for (let i = 0; i < count; i++) {
  //         subcolumnCounter++;
  //         model.append({
  //           type: 'column-subcolumn',
  //           tagName: 'div',
  //           attributes: { class: 'mui-column-subcolumn', 'data-subcolumn-id': 'subcolumn-' + subcolumnCounter },
  //           draggable: false, droppable: true, editable: true, selectable: true,
  //           resizable: {
  //             cr: true, bc: true, minDim: 50, maxDim: 2000,
  //             updateTarget: (el, rect) => {
  //               const parent = el.parentElement;
  //               let maxWidth = 1200;
  //               if (parent) {
  //                  const pStyle = window.getComputedStyle(parent);
  //                  maxWidth = parent.clientWidth - (parseFloat(pStyle.paddingLeft) || 0) - (parseFloat(pStyle.paddingRight) || 0);
  //               }
  //               const size = Math.max(rect.w || rect.width, rect.h || rect.height, 50);
  //               const clamped = Math.min(size, maxWidth);
  //               let finalSize = clamped;
  //               const contentSize = Math.max(0, finalSize - 32);
  //               el.style.minWidth = finalSize + 'px';
  //               el.style.minHeight = finalSize + 'px';
  //               el.style.maxWidth = '100%';
  //               const editor = (window).editor;
  //               if (editor?.getSelected()?.getEl() === el) {
  //                 syncAllCellsToSize(model, contentSize);
  //               }
  //             }
  //           }
  //         });
  //       }
  //   }

  //   function removeSubcolumns(model, count) {
  //       const cells = model.find('.mui-column-subcolumn');
  //       cells.slice(-count).forEach(c => c.remove());
  //   }

  //   if (model?.getEl()) updateRow(model);
  //   ['subcolumns','spacing','scrollable','main-axis-alignment','cross-axis-alignment','minMax'].forEach(trait => {
  //     const t = model.getTrait(trait);
  //     t?.on('change', () => setTimeout(() => updateRow(model), 10));
  //   });

  //   model.on('component:resize:start', () => isResizing = true);
  //   model.on('component:resize:end', () => { isResizing = false; updateRow(model); });
  // `,
  styleConfig: {
    sectors: [
      {
        id: 'flex-children',
        name: 'Flex-Children',
        open: true,
        properties: [
          {
            id: 'flex-order-type',
            name: 'Flex Order Type',
            property: 'order-type', // UI Only
            type: 'radio',
            default: '0',
            options: [
              { id: 'type1', label: 'Type 1', name: '', value: '' },
              { id: 'type2', label: 'Type 2', name: '', value: '' }
            ]
          },
          {
            id: 'order',
            name: 'Order',
            property: '--order', // ПЕРЕМЕННАЯ
            type: 'number',
            default: '0'
          },
          {
            id: 'flex-grow-shrink-group',
            name: 'Flex Shrink/Grow',
            type: 'composite',
            property: 'flex-group',
            properties: [
              {
                id: 'flex-basis',
                name: 'Basis',
                property: '--flex-basis', // ПЕРЕМЕННАЯ
                type: 'number',
                default: 'auto'
              },
              {
                id: 'flex-shrink',
                name: 'Shrink',
                property: '--flex-shrink', // ПЕРЕМЕННАЯ
                type: 'number',
                default: '1'
              },
              {
                id: 'flex-grow',
                name: 'Grow',
                property: '--flex-grow', // ПЕРЕМЕННАЯ
                type: 'number',
                default: '0'
              }
            ]
          },
          {
            id: 'align-self',
            name: 'Align Self',
            property: '--align-self', // ПЕРЕМЕННАЯ
            type: 'radio',
            default: 'auto',
            options: [
              { id: 'auto', label: 'Auto', name: '', value: 'auto' },
              {
                id: 'flex-start',
                label: 'Start',
                name: '',
                value: 'flex-start'
              },
              { id: 'center', label: 'Center', name: '', value: 'center' },
              { id: 'stretch', label: 'Stretch', name: '', value: 'stretch' }
            ]
          }
        ]
      },
      {
        id: 'layout-grid',
        name: 'Grid-Children',
        open: false,
        properties: [
          {
            id: 'grid-column-start',
            name: 'Start Column',
            property: '--grid-column-start', // ПЕРЕМЕННАЯ
            type: 'number',
            default: 'auto'
          },
          {
            id: 'grid-column-end',
            name: 'End Column',
            property: '--grid-column-end', // ПЕРЕМЕННАЯ
            type: 'number',
            default: 'auto'
          },
          {
            id: 'grid-row-start',
            name: 'Start Row',
            property: '--grid-row-start', // ПЕРЕМЕННАЯ
            type: 'number',
            default: 'auto'
          },
          {
            id: 'grid-row-end',
            name: 'End Row',
            property: '--grid-row-end', // ПЕРЕМЕННАЯ
            type: 'number',
            default: 'auto'
          },
          {
            id: 'justify-self',
            name: 'Justify-Self',
            property: '--justify-self', // ПЕРЕМЕННАЯ
            type: 'radio',
            default: 'start',
            options: [
              {
                id: 'start',
                label: 'Start',
                value: 'start',
                name: ''
              },
              {
                id: 'end',
                label: 'End',
                value: 'end',
                name: ''
              },
              {
                id: 'stretch',
                label: 'Stretch',
                value: 'stretch',
                name: ''
              },
              {
                id: 'auto',
                label: 'Auto',
                value: 'auto',
                name: ''
              },
              {
                id: 'center',
                label: 'Center',
                value: 'center',
                name: ''
              }
            ]
          },
          {
            id: 'align-self',
            name: 'Align-Self',
            property: '--align-self', // ТА ЖЕ ПЕРЕМЕННАЯ
            type: 'radio',
            default: 'auto',
            options: [
              {
                id: 'auto',
                label: 'Auto',
                value: 'auto',
                name: ''
              },
              {
                id: 'flex-start',
                label: 'Start',
                value: 'flex-start',
                name: ''
              },
              {
                id: 'center',
                label: 'Center',
                value: 'center',
                name: ''
              },
              {
                id: 'stretch',
                label: 'Stretch',
                value: 'stretch',
                name: ''
              }
            ]
          }
        ]
      },
      {
        id: 'layout-position',
        name: 'Position Settings',
        open: true,
        properties: [
          {
            id: 'text-align',
            name: 'Align',
            property: '--text-align', // ПЕРЕМЕННАЯ
            type: 'radio',
            default: 'left',
            full: true,
            options: [
              {
                id: 'left',
                label: 'Left',
                value: 'left',
                name: ''
              },
              {
                id: 'center',
                label: 'Center',
                value: 'center',
                name: ''
              },
              {
                id: 'right',
                label: 'Right',
                value: 'right',
                name: ''
              }
            ]
          },
          {
            id: 'position',
            name: 'Position',
            property: '--position', // ПЕРЕМЕННАЯ
            type: 'select',
            default: 'relative', // Дефолт в CSS
            full: true,
            options: [
              {
                id: 'static',
                label: 'Static',
                value: 'static',
                name: ''
              },
              {
                id: 'relative',
                label: 'Relative',
                value: 'relative',
                name: ''
              },
              {
                id: 'absolute',
                label: 'Absolute',
                value: 'absolute',
                name: ''
              },
              {
                id: 'fixed',
                label: 'Fixed',
                value: 'fixed',
                name: ''
              },
              {
                id: 'sticky',
                label: 'Sticky',
                value: 'sticky',
                name: ''
              }
            ]
          },
          {
            id: 'top',
            name: 'Top',
            property: '--top', // ПЕРЕМЕННАЯ
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'right',
            name: 'Right',
            property: '--right', // ПЕРЕМЕННАЯ
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'left',
            name: 'Left',
            property: '--left', // ПЕРЕМЕННАЯ
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          },
          {
            id: 'bottom',
            name: 'Bottom',
            property: '--bottom', // ПЕРЕМЕННАЯ
            type: 'number',
            units: ['px', '%'],
            default: 'auto'
          }
        ]
      }
    ]
  }
};
