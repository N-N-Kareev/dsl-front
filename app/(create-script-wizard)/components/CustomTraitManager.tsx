import * as React from 'react';
import { Editor, Trait } from 'grapesjs';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { mdiMenuDown } from '@mdi/js';
import Icon from '@mdi/react';
import { cx, MAIN_BG_COLOR } from './common';
import ColorElement from './ColorPicker';

interface CustomTraitManagerProps {
  traits: Trait[];
}

const accordionIcon = (
  <Icon
    path={mdiMenuDown}
    size={0.7}
  />
);

export default function CustomTraitManager({
  traits
}: CustomTraitManagerProps) {
  const handleTraitChange = (trait: Trait, value: string | boolean) => {
    console.log(`Setting trait ${trait.getName()} to:`, value);
    trait.setValue(value);
  };

  const [editor, setEditor] = React.useState<Editor | null>(null);

  const handleFileChange = (
    trait: Trait,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      handleTraitChange(trait, fileUrl);
    }
  };

  const handleButtonClick = (trait: Trait) => {
    const editor = (window as any).editor as Editor;
    // Проверяем, что editor существует и является объектом с методом getSelected
    if (!editor || typeof editor.getSelected !== 'function') {
      console.error(
        'Editor is not initialized or invalid in CustomTraitManager'
      );
      return;
    }

    const component = editor.getSelected() || trait.attributes.target;
    const command = trait.attributes.command;

    if (typeof command !== 'string') {
      console.warn(
        `Command is not a string for trait: ${trait.getName()}`,
        command
      );
      return;
    }

    if (!component) {
      console.warn(`No component selected or provided for command: ${command}`);
      return;
    }

    // Проверяем, зарегистрирована ли команда
    if (editor.Commands.get(command)) {
      try {
        console.log(`Running command ${command} for component`, component);
        editor.runCommand(command, { component });
      } catch (error) {
        console.error(`Error running command ${command}:`, error);
      }
    } else {
      // Ждем регистрации команды
      console.warn(`Command ${command} not found, retrying after 100ms`);
      setTimeout(() => {
        if (editor.Commands.get(command)) {
          try {
            console.log(`Retrying command ${command} for component`, component);
            editor.runCommand(command, { component });
          } catch (error) {
            console.error(
              `Error running command ${command} after retry:`,
              error
            );
          }
        } else {
          console.error(`Command ${command} still not registered after retry`);
        }
      }, 100);
    }
  };

  // Проверяем, готов ли editor для использования
  React.useEffect(() => {
    const editor = (window as any).editor as Editor;

    setEditor(editor);
  }, [editor]);
  const isEditorReady = !!editor && typeof editor.getSelected === 'function';

  // Group traits
  const generalTraits = traits.filter(
    (trait) =>
      !trait.getName().startsWith('point') &&
      !trait.getName().startsWith('row') &&
      !trait.getName().startsWith('remove-row-') &&
      trait.getName() !== 'add-row' &&
      trait.getName() !== 'add-point' &&
      trait.getName() !== 'remove-point'
  );
  const pointTraits = traits.filter((trait) =>
    trait.getName().startsWith('point')
  );
  const rowTraits = traits.filter((trait) => trait.getName().startsWith('row'));
  const addRowTrait = traits.find((trait) => trait.getName() === 'add-row');
  const removeRowTraits = traits.filter((trait) =>
    trait.getName().startsWith('remove-row-')
  );
  const addPointTrait = traits.find((trait) => trait.getName() === 'add-point');
  const removePointTrait = traits.find(
    (trait) => trait.getName() === 'remove-point'
  );

  // Group point traits by point number
  const pointGroups: { [key: string]: Trait[] } = {};
  pointTraits.forEach((trait) => {
    const match = trait.getName().match(/point(\d+)-/);
    if (match) {
      const pointNum = match[1];
      if (!pointGroups[pointNum]) {
        pointGroups[pointNum] = [];
      }
      pointGroups[pointNum].push(trait);
    }
  });

  return (
    <div className={cx('gjs-custom-trait-manager text-left mt-3 p-1')}>
      <h3 className='text-lg font-bold mb-2'>Properties</h3>
      {traits.length > 0 ? (
        <>
          {/* General Traits */}
          {generalTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
            >
              <AccordionSummary
                className='!bg-slate-800'
                expandIcon={accordionIcon}
              >
                General
              </AccordionSummary>
              <AccordionDetails
                className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
              >
                {generalTraits.map((trait) => {
                  const type = trait.getType();
                  const name = trait.getName();
                  const label = trait.getLabel();
                  const value = trait.getValue();

                  switch (type) {
                    case 'text':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <TextField
                            size='small'
                            fullWidth
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                          />
                        </div>
                      );
                    case 'number':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <TextField
                            size='small'
                            fullWidth
                            type='number'
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                          />
                        </div>
                      );
                    case 'select':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <FormControl
                            fullWidth
                            size='small'
                          >
                            <Select
                              value={value || ''}
                              onChange={(e) =>
                                handleTraitChange(trait, e.target.value)
                              }
                            >
                              {trait.getOptions().map((option: any) => (
                                <MenuItem
                                  key={option.id}
                                  value={option.value}
                                >
                                  {option.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                      );
                    case 'checkbox':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={!!value}
                                onChange={(e) =>
                                  handleTraitChange(trait, e.target.checked)
                                }
                              />
                            }
                            label={label}
                          />
                        </div>
                      );
                    case 'color':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <ColorElement
                            value={value || '#000000'}
                            onChange={(color) =>
                              handleTraitChange(trait, color)
                            }
                          />
                        </div>
                      );
                    case 'file':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <input
                            type='file'
                            accept='image/*'
                            onChange={(e) => handleFileChange(trait, e)}
                            className='block w-full text-sm'
                          />
                          {value && (
                            <div className='mt-2'>
                              <img
                                src={value}
                                alt='Preview'
                                className='max-w-full h-auto'
                              />
                            </div>
                          )}
                        </div>
                      );
                    case 'button':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <IconButton
                            color='primary'
                            onClick={() => handleButtonClick(trait)}
                            title={label}
                            disabled={!isEditorReady}
                          >
                            <AddIcon />
                          </IconButton>
                        </div>
                      );
                    default:
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label className='block capitalize mb-1 text-sm'>
                            {label}
                          </label>
                          <TextField
                            size='small'
                            fullWidth
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                          />
                        </div>
                      );
                  }
                })}
              </AccordionDetails>
            </Accordion>
          )}

          {/* Rows Traits */}
          {rowTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
            >
              <AccordionSummary
                className='!bg-slate-800'
                expandIcon={accordionIcon}
              >
                Rows
              </AccordionSummary>
              <AccordionDetails
                className={`${MAIN_BG_COLOR} flex flex-col gap-4`}
              >
                {rowTraits.map((trait) => {
                  const name = trait.getName();
                  const label = trait.getLabel();
                  const value = trait.getValue();
                  const rowNum = name.match(/row(\d+)/)?.[1];
                  const removeTrait = removeRowTraits.find(
                    (t) => t.getName() === `remove-row-${rowNum}`
                  );

                  return (
                    <div
                      key={name}
                      className='w-full flex items-end gap-2'
                    >
                      <div className='flex-1'>
                        <label className='block capitalize mb-1 text-sm'>
                          {label}
                        </label>
                        <TextField
                          size='small'
                          fullWidth
                          value={value || ''}
                          onChange={(e) =>
                            handleTraitChange(trait, e.target.value)
                          }
                        />
                      </div>
                      {removeTrait && (
                        <IconButton
                          color='error'
                          onClick={() => handleButtonClick(removeTrait)}
                          title='Remove Row'
                          disabled={rowTraits.length <= 1 || !isEditorReady}
                        >
                          <RemoveIcon />
                        </IconButton>
                      )}
                    </div>
                  );
                })}
                {addRowTrait && (
                  <div className='w-full mt-2 flex gap-2'>
                    <IconButton
                      color='primary'
                      onClick={() => handleButtonClick(addRowTrait)}
                      title={addRowTrait.getLabel()}
                      disabled={!isEditorReady}
                    >
                      <AddIcon />
                    </IconButton>
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {/* Points Traits */}
          {Object.keys(pointGroups).length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
            >
              <AccordionSummary
                className='!bg-slate-800'
                expandIcon={accordionIcon}
              >
                Points
              </AccordionSummary>
              <AccordionDetails
                className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
              >
                {Object.entries(pointGroups).map(([pointNum, traits]) => (
                  <div
                    key={`point-${pointNum}`}
                    className='w-full border-b border-gray-600 pb-2 mb-2'
                  >
                    <h4 className='text-sm font-semibold mb-2'>
                      Point {pointNum}
                    </h4>
                    <div className='flex flex-col gap-2'>
                      {traits.map((trait) => {
                        const type = trait.getType();
                        const name = trait.getName();
                        const label = trait.getLabel();
                        const value = trait.getValue();

                        switch (type) {
                          case 'number':
                            return (
                              <div
                                key={name}
                                className='w-full'
                              >
                                <label className='block capitalize mb-1 text-xs'>
                                  {label}
                                </label>
                                <TextField
                                  size='small'
                                  fullWidth
                                  type='number'
                                  value={value || ''}
                                  onChange={(e) =>
                                    handleTraitChange(trait, e.target.value)
                                  }
                                />
                              </div>
                            );
                          case 'color':
                            return (
                              <div
                                key={name}
                                className='w-full'
                              >
                                <label className='block capitalize mb-1 text-xs'>
                                  {label}
                                </label>
                                <ColorElement
                                  value={value || '#000000'}
                                  onChange={(color) =>
                                    handleTraitChange(trait, color)
                                  }
                                />
                              </div>
                            );
                          default:
                            return null;
                        }
                      })}
                    </div>
                  </div>
                ))}
                {(addPointTrait || removePointTrait) && (
                  <div className='w-full mt-2 flex gap-2'>
                    {addPointTrait && (
                      <IconButton
                        color='primary'
                        onClick={() => handleButtonClick(addPointTrait)}
                        title={addPointTrait.getLabel()}
                        disabled={!isEditorReady}
                      >
                        <AddIcon />
                      </IconButton>
                    )}
                    {removePointTrait && (
                      <IconButton
                        color='error'
                        onClick={() => handleButtonClick(removePointTrait)}
                        title={removePointTrait.getLabel()}
                        disabled={!isEditorReady}
                      >
                        <RemoveIcon />
                      </IconButton>
                    )}
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          )}
        </>
      ) : (
        <p className='text-gray-400'>No properties available</p>
      )}
    </div>
  );
}
// import * as React from 'react';
// import { Editor, Trait } from 'grapesjs';
// import TextField from '@mui/material/TextField';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import Accordion from '@mui/material/Accordion';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import IconButton from '@mui/material/IconButton';
// import AddIcon from '@mui/icons-material/Add';
// import RemoveIcon from '@mui/icons-material/Remove';
// import { mdiMenuDown } from '@mdi/js';
// import Icon from '@mdi/react';
// import { cx, MAIN_BG_COLOR } from './common';
// import ColorElement from './ColorPicker';

// interface CustomTraitManagerProps {
//   traits: Trait[];
//   editor: Editor;
// }

// const accordionIcon = (
//   <Icon
//     path={mdiMenuDown}
//     size={0.7}
//   />
// );

// export default function CustomTraitManager({
//   traits,
//   editor
// }: CustomTraitManagerProps) {
//   const handleTraitChange = (trait: Trait, value: string | boolean) => {
//     console.log(`Setting trait ${trait.getName()} to:`, value);
//     trait.setValue(value);
//   };

//   const handleFileChange = (
//     trait: Trait,
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const fileUrl = URL.createObjectURL(file);
//       handleTraitChange(trait, fileUrl);
//     }
//   };

//   const handleButtonClick = (trait: Trait) => {
//     const component = trait.attributes.target;
//     const command = trait.attributes.command;
//     if (editor && typeof command === 'string') {
//       console.log(`Running command ${command} for component`, component);
//       editor.runCommand(command, { component });
//     } else {
//       console.warn(
//         'Editor not found or command is not a string for trait:',
//         trait.getName()
//       );
//     }
//   };

//   // Group traits
//   const generalTraits = traits.filter(
//     (trait) =>
//       !trait.getName().startsWith('point') &&
//       !trait.getName().startsWith('row') &&
//       !trait.getName().startsWith('remove-row-') &&
//       trait.getName() !== 'add-row' &&
//       trait.getName() !== 'add-point' &&
//       trait.getName() !== 'remove-point'
//   );
//   const pointTraits = traits.filter((trait) =>
//     trait.getName().startsWith('point')
//   );
//   const rowTraits = traits.filter((trait) => trait.getName().startsWith('row'));
//   const addRowTrait = traits.find((trait) => trait.getName() === 'add-row');
//   const removeRowTraits = traits.filter((trait) =>
//     trait.getName().startsWith('remove-row-')
//   );
//   const addPointTrait = traits.find((trait) => trait.getName() === 'add-point');
//   const removePointTrait = traits.find(
//     (trait) => trait.getName() === 'remove-point'
//   );

//   // Group point traits by point number
//   const pointGroups: { [key: string]: Trait[] } = {};
//   pointTraits.forEach((trait) => {
//     const match = trait.getName().match(/point(\d+)-/);
//     if (match) {
//       const pointNum = match[1];
//       if (!pointGroups[pointNum]) {
//         pointGroups[pointNum] = [];
//       }
//       pointGroups[pointNum].push(trait);
//     }
//   });

//   return (
//     <div className={cx('gjs-custom-trait-manager text-left mt-3 p-1')}>
//       <h3 className='text-lg font-bold mb-2'>Properties</h3>
//       {traits.length > 0 ? (
//         <>
//           {/* General Traits */}
//           {generalTraits.length > 0 && (
//             <Accordion
//               disableGutters
//               defaultExpanded
//             >
//               <AccordionSummary
//                 className='!bg-slate-800'
//                 expandIcon={accordionIcon}
//               >
//                 General
//               </AccordionSummary>
//               <AccordionDetails
//                 className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
//               >
//                 {generalTraits.map((trait) => {
//                   const type = trait.getType();
//                   const name = trait.getName();
//                   const label = trait.getLabel();
//                   const value = trait.getValue();

//                   switch (type) {
//                     case 'text':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'number':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             type='number'
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'select':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <FormControl
//                             fullWidth
//                             size='small'
//                           >
//                             <Select
//                               value={value || ''}
//                               onChange={(e) =>
//                                 handleTraitChange(trait, e.target.value)
//                               }
//                             >
//                               {trait.getOptions().map((option: any) => (
//                                 <MenuItem
//                                   key={option.id}
//                                   value={option.value}
//                                 >
//                                   {option.name}
//                                 </MenuItem>
//                               ))}
//                             </Select>
//                           </FormControl>
//                         </div>
//                       );
//                     case 'checkbox':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <FormControlLabel
//                             control={
//                               <Checkbox
//                                 checked={!!value}
//                                 onChange={(e) =>
//                                   handleTraitChange(trait, e.target.checked)
//                                 }
//                               />
//                             }
//                             label={label}
//                           />
//                         </div>
//                       );
//                     case 'color':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <ColorElement
//                             value={value || '#000000'}
//                             onChange={(color) =>
//                               handleTraitChange(trait, color)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'file':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <input
//                             type='file'
//                             accept='image/*'
//                             onChange={(e) => handleFileChange(trait, e)}
//                             className='block w-full text-sm'
//                           />
//                           {value && (
//                             <div className='mt-2'>
//                               <img
//                                 src={value}
//                                 alt='Preview'
//                                 className='max-w-full h-auto'
//                               />
//                             </div>
//                           )}
//                         </div>
//                       );
//                     case 'button':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <IconButton
//                             color='primary'
//                             onClick={() => handleButtonClick(trait)}
//                             title={label}
//                           >
//                             <AddIcon />
//                           </IconButton>
//                         </div>
//                       );
//                     default:
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                   }
//                 })}
//               </AccordionDetails>
//             </Accordion>
//           )}

//           {/* Rows Traits */}
//           {rowTraits.length > 0 && (
//             <Accordion
//               disableGutters
//               defaultExpanded
//             >
//               <AccordionSummary
//                 className='!bg-slate-800'
//                 expandIcon={accordionIcon}
//               >
//                 Rows
//               </AccordionSummary>
//               <AccordionDetails
//                 className={`${MAIN_BG_COLOR} flex flex-col gap-4`}
//               >
//                 {rowTraits.map((trait) => {
//                   const name = trait.getName();
//                   const label = trait.getLabel();
//                   const value = trait.getValue();
//                   const rowNum = name.match(/row(\d+)/)?.[1];
//                   const removeTrait = removeRowTraits.find(
//                     (t) => t.getName() === `remove-row-${rowNum}`
//                   );

//                   return (
//                     <div
//                       key={name}
//                       className='w-full flex items-end gap-2'
//                     >
//                       <div className='flex-1'>
//                         <label className='block capitalize mb-1 text-sm'>
//                           {label}
//                         </label>
//                         <TextField
//                           size='small'
//                           fullWidth
//                           value={value || ''}
//                           onChange={(e) =>
//                             handleTraitChange(trait, e.target.value)
//                           }
//                         />
//                       </div>
//                       {removeTrait && (
//                         <IconButton
//                           color='error'
//                           onClick={() => handleButtonClick(removeTrait)}
//                           title='Remove Row'
//                           disabled={rowTraits.length <= 1}
//                         >
//                           <RemoveIcon />
//                         </IconButton>
//                       )}
//                     </div>
//                   );
//                 })}
//                 {addRowTrait && (
//                   <div className='w-full mt-2 flex gap-2'>
//                     <IconButton
//                       color='primary'
//                       onClick={() => handleButtonClick(addRowTrait)}
//                       title={addRowTrait.getLabel()}
//                     >
//                       <AddIcon />
//                     </IconButton>
//                   </div>
//                 )}
//               </AccordionDetails>
//             </Accordion>
//           )}

//           {/* Points Traits */}
//           {Object.keys(pointGroups).length > 0 && (
//             <Accordion
//               disableGutters
//               defaultExpanded
//             >
//               <AccordionSummary
//                 className='!bg-slate-800'
//                 expandIcon={accordionIcon}
//               >
//                 Points
//               </AccordionSummary>
//               <AccordionDetails
//                 className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
//               >
//                 {Object.entries(pointGroups).map(([pointNum, traits]) => (
//                   <div
//                     key={`point-${pointNum}`}
//                     className='w-full border-b border-gray-600 pb-2 mb-2'
//                   >
//                     <h4 className='text-sm font-semibold mb-2'>
//                       Point {pointNum}
//                     </h4>
//                     <div className='flex flex-col gap-2'>
//                       {traits.map((trait) => {
//                         const type = trait.getType();
//                         const name = trait.getName();
//                         const label = trait.getLabel();
//                         const value = trait.getValue();

//                         switch (type) {
//                           case 'number':
//                             return (
//                               <div
//                                 key={name}
//                                 className='w-full'
//                               >
//                                 <label className='block capitalize mb-1 text-xs'>
//                                   {label}
//                                 </label>
//                                 <TextField
//                                   size='small'
//                                   fullWidth
//                                   type='number'
//                                   value={value || ''}
//                                   onChange={(e) =>
//                                     handleTraitChange(trait, e.target.value)
//                                   }
//                                 />
//                               </div>
//                             );
//                           case 'color':
//                             return (
//                               <div
//                                 key={name}
//                                 className='w-full'
//                               >
//                                 <label className='block capitalize mb-1 text-xs'>
//                                   {label}
//                                 </label>
//                                 <ColorElement
//                                   value={value || '#000000'}
//                                   onChange={(color) =>
//                                     handleTraitChange(trait, color)
//                                   }
//                                 />
//                               </div>
//                             );
//                           default:
//                             return null;
//                         }
//                       })}
//                     </div>
//                   </div>
//                 ))}
//                 {(addPointTrait || removePointTrait) && (
//                   <div className='w-full mt-2 flex gap-2'>
//                     {addPointTrait && (
//                       <IconButton
//                         color='primary'
//                         onClick={() => handleButtonClick(addPointTrait)}
//                         title={addPointTrait.getLabel()}
//                       >
//                         <AddIcon />
//                       </IconButton>
//                     )}
//                     {removePointTrait && (
//                       <IconButton
//                         color='error'
//                         onClick={() => handleButtonClick(removePointTrait)}
//                         title={removePointTrait.getLabel()}
//                       >
//                         <RemoveIcon />
//                       </IconButton>
//                     )}
//                   </div>
//                 )}
//               </AccordionDetails>
//             </Accordion>
//           )}
//         </>
//       ) : (
//         <p className='text-gray-400'>No properties available</p>
//       )}
//     </div>
//   );
// }

// import * as React from 'react';
// import { Editor, Trait } from 'grapesjs';
// import TextField from '@mui/material/TextField';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import Accordion from '@mui/material/Accordion';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import IconButton from '@mui/material/IconButton';
// import AddIcon from '@mui/icons-material/Add';
// import RemoveIcon from '@mui/icons-material/Remove';
// import { mdiMenuDown } from '@mdi/js';
// import Icon from '@mdi/react';
// import { cx, MAIN_BG_COLOR } from './common';
// import ColorElement from './ColorPicker';

// interface CustomTraitManagerProps {
//   traits: Trait[];
//   editor: Editor;
// }

// const accordionIcon = (
//   <Icon
//     path={mdiMenuDown}
//     size={0.7}
//   />
// );

// export default function CustomTraitManager({
//   traits,
//   editor
// }: CustomTraitManagerProps) {
//   const handleTraitChange = (trait: Trait, value: string | boolean) => {
//     console.log(`Setting trait ${trait.getName()} to:`, value);
//     trait.setValue(value);
//   };

//   const handleFileChange = (
//     trait: Trait,
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const fileUrl = URL.createObjectURL(file);
//       handleTraitChange(trait, fileUrl);
//     }
//   };

//   const handleButtonClick = (trait: Trait) => {
//     const component = trait.attributes.target;
//     const command = trait.attributes.command;
//     if (editor && typeof command === 'string') {
//       editor.runCommand(command, { component });
//     } else {
//       console.warn(
//         'Editor not found or command is not a string for trait:',
//         trait.getName()
//       );
//     }
//   };

//   // Group traits
//   const generalTraits = traits.filter(
//     (trait) =>
//       !trait.getName().startsWith('point') &&
//       trait.getName() !== 'add-point' &&
//       trait.getName() !== 'remove-point'
//   );
//   const pointTraits = traits.filter((trait) =>
//     trait.getName().startsWith('point')
//   );
//   const addPointTrait = traits.find((trait) => trait.getName() === 'add-point');
//   const removePointTrait = traits.find(
//     (trait) => trait.getName() === 'remove-point'
//   );

//   // Group point traits by point number
//   const pointGroups: { [key: string]: Trait[] } = {};
//   pointTraits.forEach((trait) => {
//     const match = trait.getName().match(/point(\d+)-/);
//     if (match) {
//       const pointNum = match[1];
//       if (!pointGroups[pointNum]) {
//         pointGroups[pointNum] = [];
//       }
//       pointGroups[pointNum].push(trait);
//     }
//   });

//   return (
//     <div className={cx('gjs-custom-trait-manager text-left mt-3 p-1')}>
//       <h3 className='text-lg font-bold mb-2'>Properties</h3>
//       {traits.length > 0 ? (
//         <>
//           {/* General Traits */}
//           {generalTraits.length > 0 && (
//             <Accordion
//               disableGutters
//               defaultExpanded
//             >
//               <AccordionSummary
//                 className='!bg-slate-800'
//                 expandIcon={accordionIcon}
//               >
//                 General
//               </AccordionSummary>
//               <AccordionDetails
//                 className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
//               >
//                 {generalTraits.map((trait) => {
//                   const type = trait.getType();
//                   const name = trait.getName();
//                   const label = trait.getLabel();
//                   const value = trait.getValue();

//                   switch (type) {
//                     case 'text':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'number':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             type='number'
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'select':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <FormControl
//                             fullWidth
//                             size='small'
//                           >
//                             <Select
//                               value={value || ''}
//                               onChange={(e) =>
//                                 handleTraitChange(trait, e.target.value)
//                               }
//                             >
//                               {trait.getOptions().map((option: any) => (
//                                 <MenuItem
//                                   key={option.id}
//                                   value={option.value}
//                                 >
//                                   {option.name}
//                                 </MenuItem>
//                               ))}
//                             </Select>
//                           </FormControl>
//                         </div>
//                       );
//                     case 'checkbox':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <FormControlLabel
//                             control={
//                               <Checkbox
//                                 checked={!!value}
//                                 onChange={(e) =>
//                                   handleTraitChange(trait, e.target.checked)
//                                 }
//                               />
//                             }
//                             label={label}
//                           />
//                         </div>
//                       );
//                     case 'color':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <ColorElement
//                             value={value || '#000000'}
//                             onChange={(color) =>
//                               handleTraitChange(trait, color)
//                             }
//                           />
//                         </div>
//                       );
//                     case 'file':
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <input
//                             type='file'
//                             accept='image/*'
//                             onChange={(e) => handleFileChange(trait, e)}
//                             className='block w-full text-sm'
//                           />
//                           {value && (
//                             <div className='mt-2'>
//                               <img
//                                 src={value}
//                                 alt='Preview'
//                                 className='max-w-full h-auto'
//                               />
//                             </div>
//                           )}
//                         </div>
//                       );
//                     default:
//                       return (
//                         <div
//                           key={name}
//                           className='w-full mb-2'
//                         >
//                           <label className='block capitalize mb-1 text-sm'>
//                             {label}
//                           </label>
//                           <TextField
//                             size='small'
//                             fullWidth
//                             value={value || ''}
//                             onChange={(e) =>
//                               handleTraitChange(trait, e.target.value)
//                             }
//                           />
//                         </div>
//                       );
//                   }
//                 })}
//               </AccordionDetails>
//             </Accordion>
//           )}

//           {/* Points Traits */}
//           {Object.keys(pointGroups).length > 0 && (
//             <Accordion
//               disableGutters
//               defaultExpanded
//             >
//               <AccordionSummary
//                 className='!bg-slate-800'
//                 expandIcon={accordionIcon}
//               >
//                 Points
//               </AccordionSummary>
//               <AccordionDetails
//                 className={`${MAIN_BG_COLOR} flex flex-wrap gap-4`}
//               >
//                 {Object.entries(pointGroups).map(([pointNum, traits]) => (
//                   <div
//                     key={`point-${pointNum}`}
//                     className='w-full border-b border-gray-600 pb-2 mb-2'
//                   >
//                     <h4 className='text-sm font-semibold mb-2'>
//                       Point {pointNum}
//                     </h4>
//                     <div className='flex flex-col gap-2'>
//                       {traits.map((trait) => {
//                         const type = trait.getType();
//                         const name = trait.getName();
//                         const label = trait.getLabel();
//                         const value = trait.getValue();

//                         switch (type) {
//                           case 'number':
//                             return (
//                               <div
//                                 key={name}
//                                 className='w-full'
//                               >
//                                 <label className='block capitalize mb-1 text-xs'>
//                                   {label}
//                                 </label>
//                                 <TextField
//                                   size='small'
//                                   fullWidth
//                                   type='number'
//                                   value={value || ''}
//                                   onChange={(e) =>
//                                     handleTraitChange(trait, e.target.value)
//                                   }
//                                 />
//                               </div>
//                             );
//                           case 'color':
//                             return (
//                               <div
//                                 key={name}
//                                 className='w-full'
//                               >
//                                 <label className='block capitalize mb-1 text-xs'>
//                                   {label}
//                                 </label>
//                                 <ColorElement
//                                   value={value || '#000000'}
//                                   onChange={(color) =>
//                                     handleTraitChange(trait, color)
//                                   }
//                                 />
//                               </div>
//                             );
//                           default:
//                             return null;
//                         }
//                       })}
//                     </div>
//                   </div>
//                 ))}
//                 {(addPointTrait || removePointTrait) && (
//                   <div className='w-full mt-2 flex gap-2'>
//                     {addPointTrait && (
//                       <IconButton
//                         color='primary'
//                         onClick={() => handleButtonClick(addPointTrait)}
//                         title={addPointTrait.getLabel()}
//                       >
//                         <AddIcon />
//                       </IconButton>
//                     )}
//                     {removePointTrait && (
//                       <IconButton
//                         color='error'
//                         onClick={() => handleButtonClick(removePointTrait)}
//                         title={removePointTrait.getLabel()}
//                       >
//                         <RemoveIcon />
//                       </IconButton>
//                     )}
//                   </div>
//                 )}
//               </AccordionDetails>
//             </Accordion>
//           )}
//         </>
//       ) : (
//         <p className='text-gray-400'>No properties available</p>
//       )}
//     </div>
//   );
// }

// import * as React from 'react';
// import { Trait } from 'grapesjs';
// import TextField from '@mui/material/TextField';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import { cx } from './common';

// interface CustomTraitManagerProps {
//   traits: Trait[];
// }

// export default function CustomTraitManager({
//   traits
// }: CustomTraitManagerProps) {
//   const handleTraitChange = (trait: Trait, value: string | boolean) => {
//     console.log(`Setting trait ${trait.getName()} to:`, value);
//     trait.setValue(value);
//   };

//   const handleFileChange = (
//     trait: Trait,
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const fileUrl = URL.createObjectURL(file);
//       handleTraitChange(trait, fileUrl);
//     }
//   };

//   return (
//     <div className={cx('gjs-custom-style-manager text-left mt-3 p-1')}>
//       <h3 className='text-lg font-bold mb-2'>Elements</h3>
//       {traits.length > 0 ? (
//         traits.map((trait) => {
//           const type = trait.getType();
//           const name = trait.getName();
//           const label = trait.getLabel();
//           const value = trait.getValue();

//           switch (type) {
//             case 'text':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <TextField
//                     size='small'
//                     fullWidth
//                     value={value || ''}
//                     onChange={(e) => handleTraitChange(trait, e.target.value)}
//                   />
//                 </div>
//               );
//             case 'select':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <FormControl
//                     fullWidth
//                     size='small'
//                   >
//                     <Select
//                       value={value || ''}
//                       onChange={(e) => handleTraitChange(trait, e.target.value)}
//                     >
//                       {trait.getOptions().map((option: any) => (
//                         <MenuItem
//                           key={option.id}
//                           value={option.value}
//                         >
//                           {option.name}
//                         </MenuItem>
//                       ))}
//                     </Select>
//                   </FormControl>
//                 </div>
//               );
//             case 'checkbox':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={!!value}
//                         onChange={(e) =>
//                           handleTraitChange(trait, e.target.checked)
//                         }
//                       />
//                     }
//                     label={label}
//                   />
//                 </div>
//               );
//             case 'file':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <input
//                     type='file'
//                     accept='image/*'
//                     onChange={(e) => handleFileChange(trait, e)}
//                     className='block—wide w-full'
//                   />
//                   {value && (
//                     <div className='mt-2'>
//                       <img
//                         src={value}
//                         alt='Preview'
//                         className='max-w-full h-auto'
//                       />
//                     </div>
//                   )}
//                 </div>
//               );
//             default:
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <TextField
//                     size='small'
//                     fullWidth
//                     value={value || ''}
//                     onChange={(e) => handleTraitChange(trait, e.target.value)}
//                   />
//                 </div>
//               );
//           }
//         })
//       ) : (
//         <p className='text-gray-400'>No properties available</p>
//       )}
//     </div>
//   );
// }
