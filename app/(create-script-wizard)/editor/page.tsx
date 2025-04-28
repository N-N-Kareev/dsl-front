'use client';

import * as React from 'react';
import { useState } from 'react';
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider
} from '@grapesjs/react';
import type { Editor, EditorConfig } from 'grapesjs';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CustomModal from '../components/CustomModal';
import CustomAssetManager from '../components/CustomAssetManager';
import Topbar from '../components/Topbar';
import RightSidebar from '../components/RightSidebar';
import LeftSidebar from '../components/LeftSidebar';
import { ComponentConfig, components } from '../data/elements';
import 'grapesjs/dist/css/grapes.min.css';

const MAIN_BORDER_COLOR = 'border-gray-700';

const theme = createTheme({
  palette: { mode: 'dark' }
});

const customTemplates = [
  {
    name: 'Home Page',
    component: `
      <div class="container mx-auto p-4">
        <h1 class="text-3xl font-bold text-white">Welcome to My Site</h1>
        <p class="text-gray-300">This is a custom home page template.</p>
      </div>
    `
  },
  {
    name: 'About Page',
    component: `
      <div class="container mx-auto p-4">
        <h1 class="text-3xl font-bold text-white">About Us</h1>
        <p class="text-gray-300">Learn more about our company.</p>
      </div>
    `
  }
];

const gjsOptions: EditorConfig = {
  height: '100vh',
  storageManager: false,
  undoManager: { trackSelection: false },
  selectorManager: { componentFirst: true },
  projectData: { assets: [], pages: customTemplates }
};

export default function EditorPage() {
  const [selectedTab, setSelectedTab] = useState(1);

  const onEditor = (editor: Editor) => {
    console.log('Editor loaded:', editor);
    (window as any).editor = editor;

    editor.BlockManager.getAll().reset();
    editor.StyleManager.getSectors().reset();

    const updateStyleManagerSectors = (selectedComponent: any) => {
      editor.StyleManager.getSectors().reset();
      if (!selectedComponent) return;

      const componentId =
        selectedComponent.getAttributes()['data-component-id'];
      const componentConfig = components.find((c) => c.id === componentId);

      if (componentConfig) {
        componentConfig.styleConfig.sectors.forEach((sector) => {
          editor.StyleManager.addSector(sector.id, {
            name: sector.name,
            open: sector.open ?? true,
            properties: sector.properties.map((prop) => ({
              id: prop.id,
              name: prop.name,
              property: prop.property,
              type: prop.type,
              defaults: prop.default,
              units: prop.units || ['px', '%', 'em', 'rem', 'vh', 'vw'],
              options: prop.options
            }))
          });
        });
      }
    };

    components.forEach((component: ComponentConfig) => {
      if (!component.id || !component.type || !component.content) {
        console.error('Invalid component config:', component);
        return;
      }

      const baseAttributes =
        typeof component.content === 'string'
          ? component.attributes || {}
          : component.content.attributes || {};

      const defaultAttributes = {
        ...baseAttributes,
        'data-component-id': component.id,
        class: baseAttributes.class || '',
        ...component.traits.reduce(
          (attrs, trait) => {
            attrs[trait.name] = trait.value || '';
            return attrs;
          },
          {} as Record<string, any>
        )
      };

      const realTagName =
        typeof component.content === 'string'
          ? component.tagName || 'div'
          : component.content.tagName || 'div';

      editor.Components.addType(component.type, {
        model: {
          defaults: {
            type: component.type,
            tagName: realTagName,
            draggable: true,
            droppable:
              typeof component.content === 'string'
                ? true
                : (component.content.droppable ?? true),
            attributes: defaultAttributes,
            content:
              typeof component.content === 'string'
                ? component.content
                : undefined,
            components:
              typeof component.content === 'string'
                ? undefined
                : component.content.components,
            traits: component.traits.map((trait) => ({
              ...trait,
              changeProp: true,
              type: trait.name === 'options' ? 'dynamic-options' : trait.type
            })),
            propagate: true,
            stylable: component.styleConfig.sectors.flatMap((sector) =>
              sector.properties.map((prop) => prop.property)
            ),
            style: component.styleConfig.sectors.reduce(
              (acc, sector) => {
                sector.properties.forEach((prop) => {
                  if (prop.default) {
                    acc[prop.property] = prop.default;
                  }
                });
                return acc;
              },
              {} as Record<string, string>
            ),
            script: component.script,
            text:
              component.traits.find((t) => t.name === 'text')?.value ||
              'Default Text'
          },

          init() {
            // Применяем дефолтные стили из свойства styles
            if (component.styles) {
              editor.Css.setRule(`.${component.attributes?.class}`, {});
              editor.BlockManager.get(component.id).set({
                content: { style: component.styles }
              });
              console.log(
                'styles for component',
                editor.BlockManager.get(component.id).set({
                  content: { style: `${component.styles}` }
                })
              );
            }

            // Применяем начальные значения из styleConfig
            const initialStyles = component.styleConfig.sectors.reduce(
              (acc, sector) => {
                sector.properties.forEach((prop) => {
                  if (prop.default) {
                    acc[prop.property] = prop.default;
                  }
                });
                return acc;
              },
              {} as Record<string, string>
            );
            this.addStyle(initialStyles);

            // Handle attribute changes (including checked and disabled)
            this.on('change:attributes', (model, attributes) => {
              const updatedAttrs = { ...attributes };
              this.setAttributes(updatedAttrs);

              // Update the input element's checked and disabled properties
              const el = this.getEl();
              if (el) {
                const inputEl = el.querySelector('input');
                if (inputEl) {
                  inputEl.checked =
                    attributes.checked === true ||
                    attributes.checked === 'true';
                  inputEl.disabled =
                    attributes.disabled === true ||
                    attributes.disabled === 'true';
                }
              }
            });

            // Handle trait changes for label, checked, and disabled
            this.on('change:label', () => {
              const label = this.get('label');
              const el = this.getEl();
              if (el) {
                const labelEl =
                  el.querySelector(
                    'span:not(.switch-track):not(.switch-thumb)'
                  ) || el.querySelector('label');
                if (labelEl) {
                  labelEl.textContent = label;
                }
              }
            });

            this.on('change:checked', () => {
              const checked = this.get('checked');
              this.addAttributes({ checked });
              const el = this.getEl();
              if (el) {
                const inputEl = el.querySelector('input');
                if (inputEl) {
                  inputEl.checked = checked;
                }
              }
            });

            this.on('change:disabled', () => {
              const disabled = this.get('disabled');
              this.addAttributes({ disabled });
              const el = this.getEl();
              if (el) {
                const inputEl = el.querySelector('input');
                if (inputEl) {
                  inputEl.disabled = disabled;
                }
              }
            });

            // Handle text trait if present
            this.on('change:text', () => {
              const text = this.get('text');
              this.set('content', text);
              this.trigger('rerender');
            });

            if (component.script) {
              try {
                const el = this.getEl();
                if (el) {
                  const scriptFunc = new Function(component.script);
                  scriptFunc.call(el);
                }
              } catch (error) {
                console.error(
                  'Error executing script for component:',
                  component.id,
                  error
                );
              }
            }
          }
        },
        view: {
          onRender() {
            const text = this.model.get('text');
            const label = this.model.get('label');
            const checked = this.model.get('checked');
            const disabled = this.model.get('disabled');

            // Update label text
            const labelEl =
              this.el.querySelector(
                'span:not(.switch-track):not(.switch-thumb)'
              ) || this.el.querySelector('label');
            if (labelEl && label) {
              labelEl.textContent = label;
            }

            // Update input element
            const inputEl = this.el.querySelector('input');
            if (inputEl) {
              inputEl.checked = checked;
              inputEl.disabled = disabled;
            }

            // Update text content if applicable
            if (text && !labelEl) {
              this.el.textContent = text;
            }
          }
        }
      });

      const blockContent =
        typeof component.content === 'string'
          ? {
              type: component.type,
              attributes: defaultAttributes,
              content: component.content
            }
          : {
              type: component.type,
              tagName: component.content.tagName,
              attributes: component.attributes,
              components: component.content.components || component.content
            };

      editor.BlockManager.add(component.id, {
        label: component.label,
        content: blockContent,
        category: component.category,
        media: `<img src="${component.icon}" style="width: 24px; height: 24px;" />`,
        attributes: { class: component.attributes?.class || '' }
      });
    });

    editor.on('component:selected', (component) => {
      if (component) {
        updateStyleManagerSectors(component);
        setSelectedTab(0);
      }
    });

    editor.on('component:add', (component) => {
      if (component) {
        updateStyleManagerSectors(component);
        setSelectedTab(0);
      }
    });

    editor.on('component:deselected', () => {
      editor.StyleManager.getSectors().reset();
    });

    editor.on('style:property:update', ({ property, value }) => {
      const selected = editor.getSelected();
      if (selected) {
        selected.addStyle({ [property]: value });
      }
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <GjsEditor
        className='gjs-custom-editor text-white bg-slate-900'
        grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
        options={gjsOptions}
        onEditor={onEditor}
      >
        <Topbar className='min-h-[48px]' />
        <div className={`flex h-full border-t ${MAIN_BORDER_COLOR}`}>
          <LeftSidebar
            className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
          />
          <div className='gjs-column-m flex flex-col flex-grow'>
            <Canvas className='flex-grow gjs-custom-editor-canvas' />
          </div>
          <RightSidebar
            className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
            activeTab={selectedTab}
            onTabChange={setSelectedTab}
          />
        </div>
        <ModalProvider>
          {({ open, title, content, close }) => (
            <CustomModal
              open={open}
              title={title as React.ReactNode}
              children={content}
              close={close}
            />
          )}
        </ModalProvider>
        <AssetsProvider>
          {({ assets, select, close, Container }) => (
            <Container>
              <CustomAssetManager
                assets={assets.map((asset) =>
                  typeof asset === 'string' ? asset : asset.getSrc()
                )}
                select={select}
                close={close}
              />
            </Container>
          )}
        </AssetsProvider>
      </GjsEditor>
    </ThemeProvider>
  );
}

// 'use client';

// import * as React from 'react';
// import { useState } from 'react';
// import GjsEditor, {
//   AssetsProvider,
//   Canvas,
//   ModalProvider
// } from '@grapesjs/react';
// import type { Editor, EditorConfig } from 'grapesjs';
// import { ThemeProvider, createTheme } from '@mui/material/styles';
// import CustomModal from '../components/CustomModal';
// import CustomAssetManager from '../components/CustomAssetManager';
// import Topbar from '../components/Topbar';
// import RightSidebar from '../components/RightSidebar';
// import LeftSidebar from '../components/LeftSidebar';
// import { ComponentConfig, components } from '../data/elements';
// import 'grapesjs/dist/css/grapes.min.css';

// const MAIN_BORDER_COLOR = 'border-gray-700';

// const theme = createTheme({
//   palette: { mode: 'dark' }
// });

// const customTemplates = [
//   {
//     name: 'Home Page',
//     component: `
//       <div class="container mx-auto p-4">
//         <h1 class="text-3xl font-bold text-white">Welcome to My Site</h1>
//         <p class="text-gray-300">This is a custom home page template.</p>
//       </div>
//     `
//   },
//   {
//     name: 'About Page',
//     component: `
//       <div class="container mx-auto p-4">
//         <h1 class="text-3xl font-bold text-white">About Us</h1>
//         <p class="text-gray-300">Learn more about our company.</p>
//       </div>
//     `
//   }
// ];

// const gjsOptions: EditorConfig = {
//   height: '100vh',
//   storageManager: true,
//   undoManager: { trackSelection: false },
//   selectorManager: { componentFirst: true },
//   projectData: { assets: [], pages: customTemplates }
// };

// export default function EditorPage() {
//   const [selectedTab, setSelectedTab] = useState(1);

//   const onEditor = (editor: Editor) => {
//     console.log('Editor loaded:', editor);
//     (window as any).editor = editor;

//     editor.BlockManager.getAll().reset();
//     editor.StyleManager.getSectors().reset();

//     const updateStyleManagerSectors = (selectedComponent: any) => {
//       editor.StyleManager.getSectors().reset();
//       if (!selectedComponent) return;

//       const componentId =
//         selectedComponent.getAttributes()['data-component-id'];
//       const componentConfig = components.find((c) => c.id === componentId);

//       if (componentConfig) {
//         componentConfig.styleConfig.sectors.forEach((sector) => {
//           editor.StyleManager.addSector(sector.id, {
//             name: sector.name,
//             open: sector.open ?? true,
//             properties: sector.properties.map((prop) => ({
//               id: prop.id,
//               name: prop.name,
//               property: prop.property,
//               type: prop.type,
//               defaults: prop.default,
//               units: prop.units || ['px', '%', 'em', 'rem', 'vh', 'vw'],
//               options: prop.options
//             }))
//           });
//         });
//       }
//     };

//     components.forEach((component: ComponentConfig) => {
//       if (!component.id || !component.type || !component.content) {
//         console.error('Invalid component config:', component);
//         return;
//       }

//       const baseAttributes =
//         typeof component.content === 'string'
//           ? component.attributes || {}
//           : component.content.attributes || {};

//       const defaultAttributes = {
//         ...baseAttributes,
//         'data-component-id': component.id,
//         class: baseAttributes.class || '',
//         ...component.traits.reduce(
//           (attrs, trait) => {
//             attrs[trait.name] = trait.value || '';
//             return attrs;
//           },
//           {} as Record<string, any>
//         )
//       };

//       const realTagName =
//         typeof component.content === 'string'
//           ? component.tagName || 'div'
//           : component.content.tagName || 'div';

//       editor.Components.addType(component.type, {
//         model: {
//           defaults: {
//             type: component.type,
//             tagName: realTagName,
//             draggable: true,
//             droppable:
//               typeof component.content === 'string'
//                 ? true
//                 : (component.content.droppable ?? true),
//             attributes: defaultAttributes,
//             content:
//               typeof component.content === 'string'
//                 ? component.content
//                 : undefined,
//             components:
//               typeof component.content === 'string'
//                 ? undefined
//                 : component.content.components,
//             traits: component.traits.map((trait) => ({
//               ...trait,
//               changeProp: true,
//               type: trait.name === 'options' ? 'dynamic-options' : trait.type
//             })),
//             propagate: true,
//             stylable: component.styleConfig.sectors.flatMap((sector) =>
//               sector.properties.map((prop) => prop.property)
//             ),
//             style: component.styleConfig.sectors.reduce(
//               (acc, sector) => {
//                 sector.properties.forEach((prop) => {
//                   if (prop.default) {
//                     acc[prop.property] = prop.default;
//                   }
//                 });
//                 return acc;
//               },
//               {} as Record<string, string>
//             ),
//             script: component.script,
//             text:
//               component.traits.find((t) => t.name === 'text')?.value ||
//               'Default Text'
//           },

//           init() {
//             if (component.styles) {
//               editor.Css.setRule(`.${component.attributes?.class}`);
//             }

//             // Handle attribute changes (including checked and disabled)
//             this.on('change:attributes', (model, attributes) => {
//               const updatedAttrs = { ...attributes };
//               this.setAttributes(updatedAttrs);

//               // Update the input element's checked and disabled properties
//               const el = this.getEl();
//               if (el) {
//                 const inputEl = el.querySelector('input');
//                 if (inputEl) {
//                   inputEl.checked =
//                     attributes.checked === true ||
//                     attributes.checked === 'true';
//                   inputEl.disabled =
//                     attributes.disabled === true ||
//                     attributes.disabled === 'true';
//                 }
//               }
//             });

//             // Handle trait changes for label, checked, and disabled
//             this.on('change:label', () => {
//               const label = this.get('label');
//               const el = this.getEl();
//               if (el) {
//                 const labelEl =
//                   el.querySelector(
//                     'span:not(.switch-track):not(.switch-thumb)'
//                   ) || el.querySelector('label');
//                 if (labelEl) {
//                   labelEl.textContent = label;
//                 }
//               }
//             });

//             this.on('change:checked', () => {
//               const checked = this.get('checked');
//               this.addAttributes({ checked });
//               const el = this.getEl();
//               if (el) {
//                 const inputEl = el.querySelector('input');
//                 if (inputEl) {
//                   inputEl.checked = checked;
//                 }
//               }
//             });

//             this.on('change:disabled', () => {
//               const disabled = this.get('disabled');
//               this.addAttributes({ disabled });
//               const el = this.getEl();
//               if (el) {
//                 const inputEl = el.querySelector('input');
//                 if (inputEl) {
//                   inputEl.disabled = disabled;
//                 }
//               }
//             });

//             // Handle text trait if present
//             this.on('change:text', () => {
//               const text = this.get('text');
//               this.set('content', text);
//               this.trigger('rerender');
//             });

//             if (component.script) {
//               try {
//                 const el = this.getEl();
//                 if (el) {
//                   const scriptFunc = new Function(component.script);
//                   scriptFunc.call(el);
//                 }
//               } catch (error) {
//                 console.error(
//                   'Error executing script for component:',
//                   component.id,
//                   error
//                 );
//               }
//             }
//           }
//         },
//         view: {
//           onRender() {
//             const text = this.model.get('text');
//             const label = this.model.get('label');
//             const checked = this.model.get('checked');
//             const disabled = this.model.get('disabled');

//             // Update label text
//             const labelEl =
//               this.el.querySelector(
//                 'span:not(.switch-track):not(.switch-thumb)'
//               ) || this.el.querySelector('label');
//             if (labelEl && label) {
//               labelEl.textContent = label;
//             }

//             // Update input element
//             const inputEl = this.el.querySelector('input');
//             if (inputEl) {
//               inputEl.checked = checked;
//               inputEl.disabled = disabled;
//             }

//             // Update text content if applicable
//             if (text && !labelEl) {
//               this.el.textContent = text;
//             }
//           }
//         }
//       });

//       const blockContent =
//         typeof component.content === 'string'
//           ? {
//               type: component.type,
//               attributes: defaultAttributes,
//               content: component.content
//             }
//           : {
//               type: component.type,
//               tagName: component.content.tagName,
//               attributes: component.attributes,
//               components: component.content.components || component.content
//             };

//       editor.BlockManager.add(component.id, {
//         label: component.label,
//         content: blockContent,
//         category: component.category,
//         media: `<img src="${component.icon}" style="width: 24px; height: 24px;" />`,
//         attributes: { class: component.attributes?.class || '' }
//       });
//     });

//     editor.on('component:selected', (component) => {
//       if (component) {
//         updateStyleManagerSectors(component);
//         setSelectedTab(0);
//       }
//     });

//     editor.on('component:add', (component) => {
//       if (component) {
//         updateStyleManagerSectors(component);
//         setSelectedTab(0);
//       }
//     });

//     editor.on('component:deselected', () => {
//       editor.StyleManager.getSectors().reset();
//     });

//     editor.on('style:property:update', ({ property, value }) => {
//       const selected = editor.getSelected();
//       if (selected) {
//         selected.addStyle({ [property]: value });
//       }
//     });
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <GjsEditor
//         className='gjs-custom-editor text-white bg-slate-900'
//         grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
//         options={gjsOptions}
//         onEditor={onEditor}
//       >
//         <Topbar className='min-h-[48px]' />
//         <div className={`flex h-full border-t ${MAIN_BORDER_COLOR}`}>
//           <LeftSidebar
//             className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
//           />
//           <div className='gjs-column-m flex flex-col flex-grow'>
//             <Canvas className='flex-grow gjs-custom-editor-canvas' />
//           </div>
//           <RightSidebar
//             className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
//             activeTab={selectedTab}
//             onTabChange={setSelectedTab}
//           />
//         </div>
//         <ModalProvider>
//           {({ open, title, content, close }) => (
//             <CustomModal
//               open={open}
//               title={title as React.ReactNode}
//               children={content}
//               close={close}
//             />
//           )}
//         </ModalProvider>
//         <AssetsProvider>
//           {({ assets, select, close, Container }) => (
//             <Container>
//               <CustomAssetManager
//                 assets={assets.map((asset) =>
//                   typeof asset === 'string' ? asset : asset.getSrc()
//                 )}
//                 select={select}
//                 close={close}
//               />
//             </Container>
//           )}
//         </AssetsProvider>
//       </GjsEditor>
//     </ThemeProvider>
//   );
// }
