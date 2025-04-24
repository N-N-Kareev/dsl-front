'use client';

import { useRef, useCallback } from 'react';
import GjsEditor from '@grapesjs/react';
import { components, templates } from '../data/elements';
import styles from './editor.module.css';
import colorStyles from './color.module.css';
import 'grapesjs/dist/css/grapes.min.css';
import '/public/styles/custom-grapes.css';
import ColorElement from '../components/ColorPicker';
import ReactDOM from 'react-dom/client';
import type {
  Editor,
  Component,
  Property,
  PropertyProps,
  StyleProps
} from 'grapesjs';

const EditorPage = () => {
  const editorRef = useRef<Editor | null>(null);

  const onEditor = useCallback((editor: Editor) => {
    editorRef.current = editor;

    // Регистрация кастомного типа свойства custom-color
    editor.StyleManager.addType('custom-color', {
      create({ props, change }) {
        const el = document.createElement('div');
        const root = ReactDOM.createRoot(el);
        (el as any).__reactRoot = root;
        root.render(
          <ColorElement
            value={props.value || '#000000'}
            onChange={(value: string) => {
              console.log('Color changed:', value);
              change(value); // Передаем строку напрямую
            }}
          />
        );
        return el;
      },
      destroy(data) {
        const { el } = data;
        const root = (el as any).__reactRoot as ReactDOM.Root;
        if (root) {
          root.unmount();
          delete (el as any).__reactRoot;
        }
      }
    });

    editor.on('load', () => {
      console.log('Editor loaded');
      editor.Css.clear();
      const canvas = editor.Canvas.getElement();
      canvas.style.background = '#363a42';
      canvas.style.border = '1px solid #8996A2';

      const frames = canvas.querySelector(
        '.gjs-cv-canvas__frames'
      ) as HTMLElement;
      if (frames) frames.style.background = 'transparent';

      const iframe = canvas.querySelector('iframe') as HTMLIFrameElement;
      if (iframe?.contentDocument) {
        iframe.contentDocument.body.style.background = 'transparent';
      }

      console.log(
        'Studio SDK components:',
        editor.Components.getTypes().filter(
          (t) =>
            t.id.includes('radio') ||
            t.id.includes('download') ||
            t.id.includes('link') ||
            t.id.includes('button')
        )
      );
    });

    editor.on('canvas:frame:load', () => {
      const iframe = editor.Canvas.getElement().querySelector(
        'iframe'
      ) as HTMLIFrameElement;
      if (iframe?.contentDocument) {
        iframe.contentDocument.addEventListener(
          'click',
          (e) => {
            const target = e.target as HTMLElement;
            if (target.closest('.file-button')) {
              e.stopPropagation();
              console.log('Click on .file-button allowed');
            }
          },
          true
        );
      }
    });

    const cssRules = {
      '.gjs-cv-canvas': { background: '#363a42', border: '1px solid #8996A2' },
      '.gjs-block.template-block': {
        background: '#1E1E1E',
        border: '1px solid #636b74'
      },
      '.gjs-block.template-block:hover': {
        background: '#2A2A2A',
        border: '1px solid #3a3a92'
      },
      '.gjs-block.component-block': {
        background: '#1E1E1E',
        border: '1px solid #636b74'
      },
      '.gjs-block.component-block:hover': {
        background: '#2A2A2A',
        border: '1px solid #3a3a92'
      },
      '.gjs-selected': { background: '#2A2A2A', border: '1px solid #3a3a92' },
      '.canvas-component': {
        border: '2px dashed #007bff',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '3px',
        display: 'inline-block',
        minWidth: '100px'
      },
      '.grid-cell': {
        background: 'transparent',
        minHeight: '100px',
        border: '1px solid #636b74'
      },
      '.gjs-sm-sector': {
        background: '#1E1E1E',
        color: '#ffffff',
        padding: '10px'
      },
      '.gjs-sm-sector__title': {
        background: '#1E1E1E',
        color: '#ffffff',
        padding: '5px'
      },
      '.gjs-sm-properties': {
        background: '#1E1E1E',
        color: '#ffffff',
        padding: '10px'
      },
      '.gjs-sm-elements': {
        background: '#1E1E1E',
        padding: '10px',
        color: '#ffffff',
        minHeight: '50px'
      },
      '.gjs-sm-elements button': {
        background: '#2A2A2A',
        color: '#ffffff',
        border: '1px solid #636b74',
        padding: '5px 10px',
        borderRadius: '3px',
        cursor: 'pointer',
        marginLeft: '5px'
      },
      '.gjs-sm-elements button:hover': {
        background: '#3a3a92',
        borderColor: '#3a3a92'
      },
      '.gjs-sm-elements ul': {
        listStyle: 'none',
        padding: '0',
        margin: '10px 0 0 0'
      },
      '.gjs-sm-elements li': {
        padding: '5px',
        color: '#ffffff',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center'
      },
      '.gjs-sm-elements li:hover': { background: '#2A2A2A' },
      '.gjs-trt-traits': {
        background: '#1E1E1E',
        padding: '10px',
        color: '#ffffff',
        minHeight: '50px',
        display: 'block'
      },
      '.gjs-trt-trait': {
        marginBottom: '10px',
        display: 'block'
      },
      '.gjs-trt-trait__label': {
        color: '#ffffff',
        marginBottom: '5px',
        display: 'block',
        fontSize: '14px'
      },
      '.gjs-trt-trait__input': {
        background: '#2A2A2A',
        color: '#ffffff',
        border: '1px solid #636b74',
        padding: '5px',
        borderRadius: '3px',
        width: '100%',
        boxSizing: 'border-box'
      },
      '.gjs-trt-trait__select': {
        background: '#2A2A2A',
        color: '#ffffff',
        border: '1px solid #636b74',
        padding: '5px',
        borderRadius: '3px',
        width: '100%',
        boxSizing: 'border-box'
      },
      '.gjs-block.component-choice-chips': {
        background: '#1E1E1E',
        border: '1px solid #636b74',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      '.gjs-block.component-choice-chips .gjs-block-img': {
        width: '28px',
        height: '16px',
        display: 'block'
      }
    };

    Object.entries(cssRules).forEach(([selector, styles]) => {
      console.log(`Applying editor CSS rule: ${selector}`);
      editor.Css.setRule(selector, styles);
    });

    editor.BlockManager.getAll().reset();

    const placeholderIcon =
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23ffffff" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Cpath d="M12 8v8M8 12h8"/%3E%3C/svg%3E';

    templates.forEach((template) => {
      console.log(`Adding template: ${template.id}`);
      editor.BlockManager.add(template.id, {
        label: template.name,
        category: template.category || 'Grid Templates',
        content: template.html,
        media: `<img src="${template.icon || placeholderIcon}" class="gjs-block-img" alt="${template.name} icon" />`,
        attributes: {
          class: `gjs-block template-block ${template.attributes?.class || ''}`
        },
        select: true
      });
    });

    components.forEach((component) => {
      console.log(
        `Registering component: ${component.id}, tagName: ${component.tagName || 'auto'}, html: ${!!component.html}`
      );
      editor.Components.addType(component.id, {
        model: {
          defaults: {
            tagName: component.tagName || 'div',
            content: component.html,
            script: component.script,
            traits:
              component.traits?.map((trait) => ({
                type: trait.type,
                name: trait.name,
                label: trait.label,
                value: trait.value,
                options: trait.options?.map((opt) => ({
                  id: opt.id,
                  value: opt.value,
                  name: opt.name
                }))
              })) || [],
            attributes: {
              'data-component-id': component.id,
              class: `canvas-component component-${component.id} ${component.attributes?.class || ''}`,
              ...component.traits?.reduce(
                (acc, trait) => {
                  if (trait.value !== undefined) {
                    acc[trait.name] = trait.value.toString();
                  }
                  return acc;
                },
                {} as Record<string, string>
              )
            },
            styles: `.component-${component.id} { ${component.styleConfig.sectors
              .flatMap((sector) => sector.properties)
              .filter((prop) => prop.default)
              .map(
                (prop) => `--${prop.property || prop.name}: ${prop.default};`
              )
              .join(' ')} }`,
            stylable: component.styleConfig.sectors
              .flatMap((sector) => sector.properties)
              .filter((prop) => prop.property || prop.name)
              .map((prop) => prop.property || prop.name)
          },
          init(this: Component) {
            console.log(
              `Component initialized: ${component.id}, attributes:`,
              this.getAttributes()
            );
            console.log(
              `Component traits: ${component.id}`,
              this.get('traits')
            );
            this.on('change:traits', () => {
              console.log(`Traits changed for ${component.id}`);
            });
          }
        }
      });

      if (component.defaultStyles) {
        Object.entries(component.defaultStyles).forEach(
          ([selector, styles]) => {
            const styleObject = styles.split(';').reduce(
              (acc, style) => {
                const [prop, value] = style.split(':').map((s) => s.trim());
                if (prop && value) acc[prop] = value;
                return acc;
              },
              {} as Record<string, string>
            );
            console.log(`Applying styles to ${selector}:`, styleObject);
            editor.Css.setRule(selector, styleObject);
          }
        );
      }

      console.log(
        `Adding block: ${component.id}, content: ${component.html || `{ type: ${component.id} }`}`
      );
      editor.BlockManager.add(component.id, {
        label: component.name,
        category: component.category || 'Components',
        content: component.html
          ? {
              type: component.id,
              attributes: { 'data-component-id': component.id }
            }
          : {
              type: component.id,
              attributes: { 'data-component-id': component.id }
            },
        media: `<img src="${component.icon || placeholderIcon}" class="gjs-block-img" alt="${component.name} icon" style="width: 24px; height: 24px; display: block;" />`, // Добавляем inline-стили
        attributes: {
          class: `gjs-block component-block component-${component.id} ${component.attributes?.class || ''}`,
          title: component.name
        },
        select: true
      });
    });

    editor.on('component:trait:update', (model: any) => {
      const component = model.component;
      const trait = model.trait;
      const value = trait.get('value');
      const name = trait.get('name');
      console.log(
        `Trait updated: ${name} = ${value} for component ${component.getAttributes()['data-component-id']}`
      );

      if (!component) {
        console.warn('No component found for trait update');
        return;
      }

      if (name === 'text' || name === 'label' || name === 'value') {
        if (component.getAttributes()['data-component-id'] === 'download') {
          const button = component.getEl()?.querySelector('.file-button');
          if (button) {
            button.textContent = value;
            console.log(`Updated button text to: ${value}`);
          }
        } else if (component.getAttributes()['data-component-id'] === 'radio') {
          const label = component.getEl()?.querySelector('.radio-label');
          if (label) {
            label.textContent = value;
            console.log(`Updated radio label to: ${value}`);
          }
        } else if (component.getAttributes()['data-component-id'] === 'link') {
          const link = component.getEl();
          if (link) {
            link.textContent = value;
            console.log(`Updated link text to: ${value}`);
          }
        } else if (
          component.getAttributes()['data-component-id'] === 'button'
        ) {
          const button = component.getEl();
          if (button) {
            button.textContent = value;
            console.log(`Updated button text to: ${value}`);
          }
        } else {
          component.set('content', value);
          const el = component.getEl();
          if (el) el.textContent = value;
        }
      } else if (
        name === 'multiple' &&
        component.getAttributes()['data-component-id'] === 'download'
      ) {
        const fileInput = component.getEl()?.querySelector('.file-input');
        if (fileInput) {
          if (value === 'true') {
            fileInput.setAttribute('multiple', '');
            console.log('Added multiple attribute to file-input');
          } else {
            fileInput.removeAttribute('multiple');
            console.log('Removed multiple attribute from file-input');
          }
        }
      } else if (
        name === 'checked' &&
        component.getAttributes()['data-component-id'] === 'radio'
      ) {
        const input = component.getEl()?.querySelector('input[type="radio"]');
        if (input) {
          input.checked = value === 'true';
          console.log(`Updated radio checked to: ${value}`);
        }
      } else if (
        name === 'disabled' &&
        component.getAttributes()['data-component-id'] === 'radio'
      ) {
        const input = component.getEl()?.querySelector('input[type="radio"]');
        if (input) {
          input.disabled = value === 'true';
          console.log(`Updated radio disabled to: ${value}`);
        }
      } else if (
        name === 'href' &&
        component.getAttributes()['data-component-id'] === 'link'
      ) {
        const link = component.getEl();
        if (link) {
          link.setAttribute('href', value);
          console.log(`Updated link href to: ${value}`);
        }
      } else if (
        name === 'type' &&
        component.getAttributes()['data-component-id'] === 'button'
      ) {
        const button = component.getEl();
        if (button) {
          button.setAttribute('type', value);
          console.log(`Updated button type to: ${value}`);
        }
      } else if (
        name === 'disabled' &&
        component.getAttributes()['data-component-id'] === 'button'
      ) {
        const button = component.getEl();
        if (button) {
          button.disabled = value === 'true';
          console.log(`Updated button disabled to: ${value}`);
        }
      } else if (
        component.getAttributes()['data-component-id'] === 'choice-chips'
      ) {
        if (name === 'text-active') {
          const activeChip = component.getEl()?.querySelector('.chip-active');
          if (activeChip) {
            activeChip.textContent = value;
            console.log(`Updated active chip text to: ${value}`);
          }
        } else if (name === 'text-inactive') {
          const inactiveChip = component
            .getEl()
            ?.querySelector('.chip-inactive');
          if (inactiveChip) {
            inactiveChip.textContent = value;
            console.log(`Updated inactive chip text to: ${value}`);
          }
        }
      } else {
        component.setAttributes({
          ...component.getAttributes(),
          [name]: value
        });
      }
    });

    const updatePanels = (selected: any) => {
      const styleManagerContainer = document.querySelector(
        '#style-manager'
      ) as HTMLElement;
      const traitsContainer = document.querySelector('#traits') as HTMLElement;
      const blocksContainers = document.querySelectorAll(
        `.${styles.blocksContainer}`
      );

      editor.StyleManager.getSectors().reset();
      traitsContainer.innerHTML = '<h3>Elements</h3>';

      if (!selected) {
        console.log('No component selected, resetting panels');
        styleManagerContainer.classList.remove(styles.active);
        traitsContainer.classList.remove(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'block')
        );
        editor.StyleManager.render();
        editor.TraitManager.render();
        return;
      }

      const componentId = selected.getAttributes()['data-component-id'];
      console.log(
        `Selected component: ${componentId}, attributes:`,
        selected.getAttributes()
      );
      const component = components.find((c) => c.id === componentId);

      if (!component || !componentId) {
        console.warn(
          `Component not found for ID: ${componentId}, selected:`,
          selected
        );
        styleManagerContainer.classList.remove(styles.active);
        traitsContainer.classList.remove(styles.active);
        blocksContainers.forEach(
          (c) => ((c as HTMLElement).style.display = 'block')
        );
        editor.StyleManager.render();
        editor.TraitManager.render();
        return;
      }

      component.styleConfig.sectors.forEach((sector, index) => {
        console.log(`Adding style sector: ${sector.name}`);
        editor.StyleManager.addSector(
          `${component.id}-${sector.name}-${index}`,
          {
            name: sector.name,
            open: index === 0,
            properties: sector.properties.map((prop) => {
              console.log(
                `Adding property: ${prop.name} (${prop.property || prop.name})`
              );
              return {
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
                ...(prop.units && { unit: prop.units[0], units: prop.units }),
                ...(prop.default && { default: prop.default })
              };
            })
          }
        );
      });

      editor.on('style:property:update', (prop: any) => {
        console.log('style:property:update triggered:', prop);
        // Извлекаем property и value из объекта prop
        const property = prop?.get('property') || prop?.property;
        const value = prop?.get('value') || prop?.value;

        if (!property || typeof property !== 'string' || !value) {
          console.warn('Invalid prop in style:property:update:', {
            property,
            value
          });
          return;
        }

        console.log(`Style updated: ${property} = ${value}`);
        const componentId = selected.getAttributes()['data-component-id'];
        let selector = `[data-component-id="${componentId}"]`;

        // Специфические селекторы для компонентов
        if (componentId === 'download') {
          if (
            [
              'border-width',
              'border-style',
              'border-color',
              'background-color'
            ].includes(property.toLowerCase()) &&
            property.toLowerCase().includes('file')
          ) {
            selector = `[data-component-id="${componentId}"] .file-input`;
          } else if (
            [
              'border-width',
              'border-style',
              'border-color',
              'background-color'
            ].includes(property.toLowerCase()) &&
            property.toLowerCase().includes('button')
          ) {
            selector = `[data-component-id="${componentId}"] .file-button`;
          } else if (
            ['width', 'height'].includes(property.toLowerCase()) &&
            property.toLowerCase().includes('file')
          ) {
            selector = `[data-component-id="${componentId}"] .file-input`;
          } else if (
            ['width', 'height'].includes(property.toLowerCase()) &&
            property.toLowerCase().includes('button')
          ) {
            selector = `[data-component-id="${componentId}"] .file-button`;
          } else if (
            [
              'width',
              'height',
              'min-width',
              'min-height',
              'max-width',
              'max-height'
            ].includes(property.toLowerCase())
          ) {
            selector = `[data-component-id="${componentId}"]`;
          } else if (['font-size', 'color'].includes(property.toLowerCase())) {
            selector = `[data-component-id="${componentId}"] .file-button`;
          }
        } else if (componentId === 'radio') {
          if (['font-size', 'color'].includes(property.toLowerCase())) {
            selector = `[data-component-id="${componentId}"] .radio-label`;
          } else if (
            [
              'width',
              'height',
              'min-width',
              'min-height',
              'max-width',
              'max-height'
            ].includes(property.toLowerCase())
          ) {
            selector = `[data-component-id="${componentId}"]`;
          }
        } else if (componentId === 'link' || componentId === 'button') {
          if (['font-size', 'color'].includes(property.toLowerCase())) {
            selector = `[data-component-id="${componentId}"]`;
          }
        }

        // Применяем стиль к компоненту
        editor.Css.setRule(
          selector,
          { [property]: value },
          { important: true }
        );
        console.log(`Applied style to ${selector}: ${property} = ${value}`);
        selected.setStyle({
          ...selected.getStyle(),
          [property]: value
        });
      });

      const traits =
        component.traits?.map((trait) => ({
          type: trait.type,
          name: trait.name,
          label: trait.label,
          value: trait.value,
          options: trait.options?.map((opt) => ({
            id: opt.id,
            value: opt.value,
            name: opt.name
          }))
        })) || [];
      selected.set('traits', traits);
      console.log(`Traits set for ${componentId}:`, traits);

      traitsContainer.innerHTML = '<h3>Elements</h3>';
      editor.TraitManager.render();

      const traitsContent = traitsContainer.innerHTML;
      console.log('Traits container content:', traitsContent);
      if (!traitsContent.includes('gjs-trt-trait')) {
        console.warn('No traits rendered, adding manual traits for debugging');
        const manualTraits = document.createElement('div');
        manualTraits.className = 'manual-traits';
        traits.forEach((trait) => {
          const traitDiv = document.createElement('div');
          traitDiv.className = 'manual-trait';
          traitDiv.innerHTML = `
            <label>${trait.label}</label>
            ${
              trait.type === 'select'
                ? `<select>
                ${trait.options?.map((opt) => `<option value="${opt.value}" ${opt.value === trait.value ? 'selected' : ''}>${opt.name}</option>`).join('')}
              </select>`
                : `<input type="text" value="${trait.value || ''}" />`
            }
          `;
          manualTraits.appendChild(traitDiv);
        });
        traitsContainer.appendChild(manualTraits);
        console.log('Manual traits added:', manualTraits.innerHTML);
      }

      traitsContainer.classList.add(styles.active);
      editor.StyleManager.addSector(`elements-${componentId}`, {
        name: 'Elements',
        open: true,
        properties: []
      });

      const renderElementsSector = () => {
        let elementsContainer = styleManagerContainer.querySelector(
          '.gjs-sm-elements'
        ) as HTMLElement;
        if (!elementsContainer) {
          elementsContainer = document.createElement('div');
          elementsContainer.className = 'gjs-sm-elements';
          styleManagerContainer.appendChild(elementsContainer);
        }
        elementsContainer.innerHTML = '';

        const list = document.createElement('ul');
        const siblings =
          selected
            .parent()
            ?.components()
            .filter((comp: any) =>
              comp.attributes['data-component-id']?.startsWith(componentId)
            ) || [];

        const originalLi = document.createElement('li');
        originalLi.textContent = `Original (${component.name})`;
        originalLi.onclick = () => editor.select(selected);
        const addButton = document.createElement('button');
        addButton.textContent = '+';
        addButton.onclick = () => {
          const parent = selected.parent();
          if (parent) {
            const clone = selected.clone();
            clone.attributes['data-component-id'] =
              `${componentId}-clone-${Date.now()}`;
            parent.append(clone, { at: parent.components().length });
            updatePanels(selected);
          }
        };
        originalLi.appendChild(addButton);
        list.appendChild(originalLi);

        siblings.forEach((comp: any, index: number) => {
          if (comp.attributes['data-component-id'] !== componentId) {
            const li = document.createElement('li');
            li.textContent = `Clone ${index + 1} (${component.name})`;
            li.onclick = () => editor.select(comp);
            list.appendChild(li);
          }
        });

        elementsContainer.appendChild(list);
      };

      renderElementsSector();
      editor.on('styleManager:render', () => {
        console.log('StyleManager rendered');
        renderElementsSector();
      });

      styleManagerContainer.classList.add(styles.active);
      blocksContainers.forEach(
        (c) => ((c as HTMLElement).style.display = 'none')
      );
      editor.StyleManager.render();
    };

    editor.on('component:selected', (selected) => {
      console.log(
        'Component selected:',
        selected.getAttributes()['data-component-id'],
        'attributes:',
        selected.getAttributes()
      );
      updatePanels(selected);
    });
    editor.on('component:deselected', () => {
      console.log('Component deselected');
      updatePanels(null);
    });

    editor.on('component:add', (component) => {
      console.log(
        'Component added to canvas:',
        component.getAttributes()['data-component-id'],
        'attributes:',
        component.getAttributes()
      );
      if (!component.getAttributes()['data-component-id']) {
        const comp = components.find((c) => c.id === component.get('type'));
        if (comp) {
          component.setAttributes({
            ...component.getAttributes(),
            'data-component-id': comp.id
          });
          console.log(`Forced data-component-id: ${comp.id}`);
        }
      }
    });

    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Blocks';
    backButton.className = styles.backButton;
    backButton.onclick = () => {
      editor.select();
      updatePanels(null);
    };
    document.querySelector('#style-manager')?.prepend(backButton);

    console.log(
      'Available component types:',
      editor.Components.getTypes().map((t) => t.id)
    );
  }, []);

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
            },
            '@grapesjs/studio-sdk'
          ]}
          options={{
            height: '100vh',
            width: '100%',
            storageManager: false,
            showToolbar: false,
            panels: { defaults: [] },
            canvas: { styles: ['/styles/custom-grapes.css'] },
            blockManager: { appendTo: '#template-blocks' },
            styleManager: { appendTo: '#style-manager' },
            layerManager: { appendTo: '#layers', sortable: true },
            traitManager: { appendTo: '#traits' }
          }}
          onEditor={onEditor}
        />
      </div>
      <div
        className={styles.rightPanel}
        style={{ overflowY: 'scroll' }}
      >
        <div
          className={styles.blocksContainer}
          style={{ overflowY: 'scroll' }}
        >
          <div
            id='template-blocks'
            className={styles.blocks}
          ></div>
        </div>
        <div
          id='style-manager'
          style={{ overflowY: 'scroll' }}
          className={styles.styleManager}
        >
          <div
            id='traits'
            className={styles.traits}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
