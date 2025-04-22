'use client';

import { useRef } from 'react';
import { components, templates } from '../data/elements';

import styles from './editor.module.css';
import 'grapesjs/dist/css/grapes.min.css';
import '/public/styles/custom-grapes.css';

import GjsEditor from '@grapesjs/react';
import { Editor, Component as GrapesComponent } from 'grapesjs';

import { Template, Component } from '../data/elements';

const EditorPage = () => {
  const editorRef = useRef<Editor | null>(null);

  const onEditor = (editor: Editor) => {
    editorRef.current = editor;

    editor.on('load', () => {
      const canvas = editor.Canvas.getElement() as HTMLElement;
      canvas.style.background = '#363a42';
      canvas.style.border = '1px solid #8996A2';

      const frames = canvas.querySelector(
        '.gjs-cv-canvas__frames'
      ) as HTMLElement | null;
      if (frames) {
        frames.style.background = 'transparent';
        console.log('Frames styles:', window.getComputedStyle(frames));
      }

      const iframe = canvas.querySelector('iframe') as HTMLIFrameElement | null;
      if (iframe && iframe.contentDocument) {
        const iframeBody = iframe.contentDocument.body as HTMLElement;
        iframeBody.style.background = 'transparent';
        console.log('Iframe body styles:', window.getComputedStyle(iframeBody));
      }

      console.log(
        'Custom CSS loaded:',
        document.querySelector('link[href="/styles/custom-grapes.css"]')
      );
    });

    // Существующие CSS-правила
    editor.Css.setRule('.gjs-cv-canvas', {
      background: '#363a42',
      border: '1px solid #8996A2'
    });
    editor.Css.setRule('.gjs-cv-canvas__frames', { background: 'transparent' });
    editor.Css.setRule('.gjs-block.template-block', {
      background: '#1E1E1E',
      border: '1px solid #636b74'
    });
    editor.Css.setRule(
      '.gjs-block.template-block:hover, .gjs-block.template-block.gjs-selected',
      {
        background: '#2A2A2A',
        border: '1px solid #3a3a92'
      }
    );
    editor.Css.setRule('.gjs-block.component-block', {
      background: '#1E1E1E',
      border: '1px solid #636b74'
    });
    editor.Css.setRule(
      '.gjs-block.component-block:hover, .gjs-block.component-block.gjs-selected',
      {
        background: '#2A2A2A',
        border: '1px solid #3a3a92'
      }
    );
    editor.Css.setRule('.gjs-selected', {
      background: '#2A2A2A',
      border: '1px solid #3a3a92'
    });
    editor.Css.setRule('.canvas-component', {
      border: '2px dashed #007bff',
      padding: '10px',
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '3px',
      display: 'inline-block',
      minWidth: '100px'
    });
    editor.Css.setRule('.grid-cell', {
      background: 'transparent',
      minHeight: '100px',
      border: '1px solid #636b74'
    });
    editor.Css.setRule('.gjs-sm-sector', { background: '#1E1E1E' });
    editor.Css.setRule('.gjs-sm-sector__title', { background: '#1E1E1E' });
    editor.Css.setRule('.gjs-sm-properties', {
      background: '#1E1E1E !important'
    });
    editor.Css.setRule('.gjs-sm-elements', {
      background: '#1E1E1E',
      padding: '10px',
      color: '#ffffff',
      minHeight: '50px',
      border: '2px solid red'
    });
    editor.Css.setRule('.gjs-sm-elements button', {
      background: '#2A2A2A',
      color: '#ffffff',
      border: '1px solid #636b74',
      padding: '5px 10px',
      borderRadius: '3px',
      cursor: 'pointer',
      marginLeft: '5px'
    });
    editor.Css.setRule('.gjs-sm-elements button:hover', {
      background: '#3a3a92',
      borderColor: '#3a3a92'
    });
    editor.Css.setRule('.gjs-sm-elements ul', {
      listStyle: 'none',
      padding: '0',
      margin: '10px 0 0 0'
    });
    editor.Css.setRule('.gjs-sm-elements li', {
      padding: '5px',
      color: '#ffffff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center'
    });
    editor.Css.setRule('.gjs-sm-elements li:hover', { background: '#2A2A2A' });

    editor.BlockManager.getAll().reset();

    const placeholderIcon =
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Cpath d="M12 8v8M8 12h8"/%3E%3C/svg%3E';

    templates.forEach((template: Template) => {
      console.log('Adding template:', template.id);
      editor.BlockManager.add(template.id, {
        label: template.name,
        category: template.category || 'Grid Templates',
        content: template.html,
        media: `<img src="${template.icon || placeholderIcon}" class="gjs-block-img" alt="${template.name} icon" />`,
        attributes: {
          ...template.attributes,
          class: `gjs-block ${template.attributes?.class || ''} template-block`
        },
        select: true
      });
    });

    components.forEach((component: Component) => {
      console.log('Adding component:', component.id);
      // Регистрация типа компонента
      editor.Components.addType(component.id, {
        model: {
          defaults: {
            tagName: component.html.match(/<([a-zA-Z]+)/)?.[1] || 'div',
            content: component.html,
            traits: component.traits || [],
            attributes: {
              'data-component-id': component.id,
              class: `canvas-component component-${component.id}`
            },
            // Добавляем инлайн-стили для CSS-переменных из styleConfig
            styles: `
              .component-${component.id} {
                ${component.styleConfig.sectors
                  .flatMap((sector) => sector.properties)
                  .filter((prop) => prop.default)
                  .map(
                    (prop) =>
                      `--${prop.property || prop.name}: ${prop.default};`
                  )
                  .join(' ')}
              }
            `
          }
        }
      });

      // Применение defaultStyles, если они есть
      if (component.defaultStyles) {
        Object.entries(component.defaultStyles).forEach(
          ([selector, styles]) => {
            // Парсим стили из строки в объект
            const styleObject = styles
              .split(';')
              .filter((style) => style.trim())
              .reduce(
                (acc, style) => {
                  const [property, value] = style
                    .split(':')
                    .map((s) => s.trim());
                  acc[property] = value;
                  return acc;
                },
                {} as Record<string, string>
              );
            editor.Css.setRule(selector, styleObject);
          }
        );
      }

      // Регистрация блока
      editor.BlockManager.add(component.id, {
        label: component.name,
        category: component.category || 'Components',
        content: component.html,
        media: `<img src="${component.icon || placeholderIcon}" class="gjs-block-img" alt="${component.name} icon" />`,
        attributes: {
          ...component.attributes,
          class: `gjs-block ${component.attributes?.class || ''} component-block component-${component.id}`
        },
        select: true
      });
    });

    const updateStyleManager = (selectedComponent: GrapesComponent | null) => {
      const styleManagerContainer = document.querySelector(
        '#style-manager'
      ) as HTMLElement;
      const blocksContainers = document.querySelectorAll(
        `.${styles.blocksContainer}`
      );

      console.log(
        'StyleManager container:',
        styleManagerContainer,
        'Classes:',
        styleManagerContainer.className,
        'Active class:',
        styleManagerContainer.classList.contains(styles.active)
      );

      editor.StyleManager.getSectors().reset();

      if (!selectedComponent) {
        console.log('No component selected');
        styleManagerContainer.classList.remove(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'block')
        );
        return;
      }

      const componentId =
        selectedComponent.getAttributes()['data-component-id'];
      console.log('Selected component ID:', componentId);

      if (!componentId) {
        console.warn('No data-component-id found for selected component');
        styleManagerContainer.classList.remove(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'block')
        );
        return;
      }

      const component = components.find((c) => c.id === componentId);
      console.log('Found component:', component);

      if (component) {
        console.log('Adding Elements sector for component:', componentId);
        editor.StyleManager.addSector('elements', {
          name: 'Elements',
          open: true,
          buildProps: [],
          properties: []
        });

        const renderElementsSector = () => {
          console.log('Rendering Elements sector');
          let elementsContainer =
            styleManagerContainer.querySelector('.gjs-sm-elements');
          if (!elementsContainer) {
            elementsContainer = document.createElement('div');
            elementsContainer.className = 'gjs-sm-elements';
            styleManagerContainer.appendChild(elementsContainer);
          }
          elementsContainer.innerHTML = '';

          const list = document.createElement('ul');
          const original = selectedComponent;
          const siblings =
            selectedComponent
              .parent()
              ?.components()
              .filter((comp) =>
                comp.attributes['data-component-id']?.startsWith(componentId)
              ) || [];

          const originalLi = document.createElement('li');
          const originalEl = original.getEl();
          originalLi.textContent = `Original (${originalEl?.textContent || component.name})`;
          originalLi.onclick = () => {
            editor.select(original);
          };

          const addButton = document.createElement('button');
          addButton.textContent = '+';
          addButton.onclick = () => {
            const parent = selectedComponent.parent();
            if (parent) {
              const clone = selectedComponent.clone();
              clone.attributes['data-component-id'] =
                `${componentId}-clone-${Date.now()}`;
              const selectedEl = selectedComponent.getEl();
              const index = selectedEl
                ? selectedEl.index + 1
                : parent.components().length;
              parent.append(clone, { at: index });
              console.log('Cloned component:', clone);
              updateStyleManager(selectedComponent);
            } else {
              console.error('No parent found for cloning');
            }
          };
          originalLi.appendChild(addButton);
          list.appendChild(originalLi);

          siblings.forEach((comp, index) => {
            if (comp.attributes['data-component-id'] !== componentId) {
              const li = document.createElement('li');
              const compEl = comp.getEl();
              li.textContent = `Clone ${index + 1} (${compEl?.textContent || component.name})`;
              li.onclick = () => {
                editor.select(comp);
              };
              list.appendChild(li);
            }
          });

          elementsContainer.appendChild(list);
          console.log('Elements sector element:', elementsContainer);
        };

        renderElementsSector();
        editor.on('styleManager:render', renderElementsSector);

        component.styleConfig.sectors.forEach((sector) => {
          editor.StyleManager.addSector(`${component.id}-${sector.name}`, {
            name: sector.name,
            open: false,
            properties: sector.properties.map((prop) => {
              const enhancedProp = {
                name: prop.name,
                property: prop.property || prop.name,
                type: prop.type,
                ...(prop.options && {
                  options: prop.options.map((opt) => ({
                    id: opt.value,
                    value: opt.value,
                    name: opt.name
                  }))
                }),
                ...(prop.units && { unit: prop.units }),
                ...(prop.default && { default: prop.default })
              };
              console.log(
                'Property:',
                prop.name,
                'Type:',
                prop.type,
                'Units:',
                prop.units,
                'Default:',
                prop.default
              );
              return enhancedProp;
            })
          });
        });

        styleManagerContainer.classList.add(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'none')
        );
      } else {
        console.warn(
          'Component not found in elements.tsx for ID:',
          componentId
        );
        styleManagerContainer.classList.remove(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'block')
        );
      }
    };

    editor.on('component:selected', (comp) => {
      console.log('Component selected:', comp);
      updateStyleManager(comp);
    });
    editor.on('component:add', (comp) => {
      console.log('Component added:', comp);
      updateStyleManager(comp);
    });
    editor.on('component:deselected', () => {
      console.log('Component deselected');
      updateStyleManager(null);
    });

    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Blocks';
    backButton.className = styles.backButton;
    backButton.onclick = () => {
      editor.select();
      updateStyleManager(null);
    };

    const styleManagerContainer = document.querySelector('#style-manager');
    styleManagerContainer?.prepend(backButton);

    editor.Commands.add('show-json', {
      run: (editor) => {
        alert(JSON.stringify(editor.getConfig()));
      }
    });
  };

  return (
    <div className={styles.editorContainer}>
      <div className={styles.leftPanel}>
        <h3>Layers</h3>
        <div
          id='layers'
          className={styles.layers}
        ></div>
      </div>
      <div className={styles.mainContent}>
        <GjsEditor
          className='gjs-custom-editor text-white bg-slate-900'
          grapesjs='https://unpkg.com/grapesjs'
          plugins={[
            {
              id: 'gjs-blocks-basic',
              src: 'https://unpkg.com/grapesjs-blocks-basic'
            }
          ]}
          options={{
            height: '100vh',
            width: '100%',
            container: '#gjs-editor',
            storageManager: false,
            showToolbar: false,
            panels: { defaults: [] },
            canvas: { styles: ['/styles/custom-grapes.css'] },
            blockManager: { appendTo: '#template-blocks' },
            styleManager: { appendTo: '#style-manager' },
            layerManager: { appendTo: '#layers', sortable: true }
          }}
          onEditor={onEditor}
        />
      </div>
      <div className={styles.rightPanel}>
        <div className={styles.blocksContainer}>
          <div
            id='template-blocks'
            className={styles.blocks}
          ></div>
        </div>
        <div
          id='style-manager'
          className={styles.styleManager}
        ></div>
        <div
          id='traits'
          className={styles.traits}
        ></div>
        <div
          id='selectors'
          className={styles.selectors}
        ></div>
      </div>
    </div>
  );
};

export default EditorPage;
