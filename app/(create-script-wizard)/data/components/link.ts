import { ComponentConfig } from '../elements';

export const Link: ComponentConfig = {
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
    {
      id: 'page-link',
      name: 'page-link',
      type: 'select',
      label: 'Select Page',
      changeProp: true,
      options: []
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
  if (!link) return;

  try {
    // 1. Получаем атрибуты
    const href = model.getTrait('href')?.getValue() || '#';
    const target = model.getTrait('target')?.getValue() || '_self';
    
    // Получаем ID страницы, если он был установлен через editor.on
    const attributes = model.getAttributes() || {};
    const pageId = attributes['data-page-id'];

    // 2. Устанавливаем базовые атрибуты
    link.setAttribute('href', href);
    link.setAttribute('target', target);

    // 3. ЛОГИКА ТЕКСТА (НОВАЯ)
    // Пытаемся найти редактор, чтобы получить имя страницы
    let linkText = 'Link'; // Текст по умолчанию для внешних ссылок
    
    if (pageId) {
       const parentWin = window.parent;
       const editor = parentWin ? parentWin.editor : null;
       if (editor && editor.Pages) {
          const page = editor.Pages.get(pageId);
          if (page) {
             // Если страница найдена, используем её имя
             linkText = page.getName() || 'Page';
          }
       }
    } else {
       // Если страница не выбрана, берем текст из трейта (если есть) или оставляем 'Link'
       // Можно также читать текущий текст элемента, чтобы не сбрасывать ручной ввод:
       // linkText = link.textContent.trim() || 'Link';
       
       // Но вы просили "Если внешняя ссылка -> должен быть просто текст LINK":
       linkText = 'Link';
    }

    // Обновляем текст, только если он отличается, чтобы не моргало
    if (link.textContent !== linkText) {
        link.textContent = linkText;
    }

    // 4. Стили
    const styles = model.getStyle() || {};
    const defaultStyles = { 'font-size': '16px', 'color': '#4170FF' };
    link.style.setProperty('--font-size', styles['font-size'] || defaultStyles['font-size']);
    link.style.setProperty('--color', styles['color'] || defaultStyles['color']);


    // 5. ЛОГИКА КЛИКА (НАВИГАЦИЯ)
    // Удаляем старый обработчик
    if (link._handleClick) link.removeEventListener('click', link._handleClick);

    // Создаем новый
    link._handleClick = (e) => {
      if (pageId) {
        const parentWin = window.parent;
        const editor = parentWin ? parentWin.editor : null;
        if (editor && editor.Pages) {
          e.preventDefault();
          console.log('Switching to page:', pageId);
          editor.Pages.select(pageId);
        }
      }
    };
    
    link.addEventListener('click', link._handleClick);

  } catch (error) {
    console.error('Error updating link:', error);
  }
}

// Хуки событий (сохраняем вашу структуру)
model.on('loaded', () => updateLink(model));

// Слушаем изменение data-page-id, чтобы обновить текст сразу при выборе страницы
model.on('change:attributes:href change:attributes:target change:attributes:data-page-id change:style', () => {
  updateLink(model);
});

model.on('render', () => setTimeout(() => updateLink(model), 10));

setTimeout(() => updateLink(model), 0);
`
};
