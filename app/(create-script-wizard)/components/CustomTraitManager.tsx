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
import {
  cx,
  MAIN_BG_COLOR,
  MAIN_TXT_COLOR,
  ROUND_BORDER_COLOR
} from './common';
import ColorElement from './ColorPicker';

interface CustomTraitManagerProps {
  traits: Trait[];
}

const accordionIcon = (
  <Icon
    path={mdiMenuDown}
    size={0.7}
    className={cx(MAIN_TXT_COLOR)}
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

    if (editor.Commands.get(command)) {
      try {
        console.log(`Running command ${command} for component`, component);
        editor.runCommand(command, { component });
      } catch (error) {
        console.error(`Error running command ${command}:`, error);
      }
    } else {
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

  React.useEffect(() => {
    const editor = (window as any).editor as Editor;
    setEditor(editor);
  }, [editor]);
  const isEditorReady = !!editor && typeof editor.getSelected === 'function';

  const boardStyles = {
    backgroundColor: '#22272E',
    color: '#fff',
    border: '1px solid #64748b',
    borderRadius: '0.375rem'
  };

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
    <div
      className={cx(
        'gjs-custom-trait-manager text-left mt-3 p-2.5 w-[300px]',
        MAIN_BG_COLOR,
        MAIN_TXT_COLOR,
        ROUND_BORDER_COLOR
      )}
    >
      <h3 className={cx('text-lg font-bold mb-2', MAIN_TXT_COLOR)}>
        Properties
      </h3>
      {traits.length > 0 ? (
        <>
          {generalTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={boardStyles}
            >
              <AccordionSummary
                className={cx(MAIN_BG_COLOR)}
                expandIcon={accordionIcon}
              >
                <span className={cx(MAIN_TXT_COLOR)}>General</span>
              </AccordionSummary>
              <AccordionDetails
                className={cx(MAIN_BG_COLOR, 'flex flex-wrap gap-4')}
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
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
                            {label}
                          </label>
                          <TextField
                            size='small'
                            fullWidth
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                            sx={{
                              '& .MuiInputBase-input': {
                                color: '#fff',
                                backgroundColor: '#333',
                                borderRadius: '0.375rem'
                              },
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#64748b'
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#4170ff'
                              }
                            }}
                          />
                        </div>
                      );
                    case 'number':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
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
                            sx={{
                              '& .MuiInputBase-input': {
                                color: '#fff',
                                backgroundColor: '#333',
                                borderRadius: '0.375rem'
                              },
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#64748b'
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#4170ff'
                              }
                            }}
                          />
                        </div>
                      );
                    case 'select':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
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
                              sx={{
                                color: '#fff',
                                backgroundColor: '#333',
                                borderRadius: '0.375rem',
                                '& .MuiOutlinedInput-notchedOutline': {
                                  borderColor: '#64748b'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  borderColor: '#4170ff'
                                },
                                '& .MuiSelect-icon': {
                                  color: '#fff'
                                }
                              }}
                            >
                              {trait.getOptions().map((option: any) => (
                                <MenuItem
                                  key={option.id}
                                  value={option.value}
                                  sx={{
                                    color: '#fff',
                                    backgroundColor: '#333'
                                  }}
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
                                sx={{
                                  color: '#64748b',
                                  '&.Mui-checked': {
                                    color: '#4170ff'
                                  }
                                }}
                              />
                            }
                            label={
                              <span className={cx(MAIN_TXT_COLOR)}>
                                {label}
                              </span>
                            }
                          />
                        </div>
                      );
                    case 'color':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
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
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
                            {label}
                          </label>
                          <input
                            type='file'
                            accept='image/*'
                            onChange={(e) => handleFileChange(trait, e)}
                            className={cx(
                              'block w-full text-sm',
                              MAIN_TXT_COLOR,
                              'bg-[#333] border border-slate-500 rounded p-1'
                            )}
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
                            sx={{
                              color: '#4170ff',
                              '&:hover': {
                                backgroundColor: 'rgba(65, 112, 255, 0.1)'
                              }
                            }}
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
                          <label
                            className={cx(
                              'block capitalize mb-1 text-sm',
                              MAIN_TXT_COLOR
                            )}
                          >
                            {label}
                          </label>
                          <TextField
                            size='small'
                            fullWidth
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                            sx={{
                              '& .MuiInputBase-input': {
                                color: '#fff',
                                backgroundColor: '#333',
                                borderRadius: '0.375rem'
                              },
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#64748b'
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#4170ff'
                              }
                            }}
                          />
                        </div>
                      );
                  }
                })}
              </AccordionDetails>
            </Accordion>
          )}

          {rowTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={boardStyles}
            >
              <AccordionSummary
                className={cx(MAIN_BG_COLOR)}
                expandIcon={accordionIcon}
              >
                <span className={cx(MAIN_TXT_COLOR)}>Rows</span>
              </AccordionSummary>
              <AccordionDetails
                className={cx(MAIN_BG_COLOR, 'flex flex-col gap-4')}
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
                        <label
                          className={cx(
                            'block capitalize mb-1 text-sm',
                            MAIN_TXT_COLOR
                          )}
                        >
                          {label}
                        </label>
                        <TextField
                          size='small'
                          fullWidth
                          value={value || ''}
                          onChange={(e) =>
                            handleTraitChange(trait, e.target.value)
                          }
                          sx={{
                            '& .MuiInputBase-input': {
                              color: '#fff',
                              backgroundColor: '#333',
                              borderRadius: '0.375rem'
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#64748b'
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#4170ff'
                            }
                          }}
                        />
                      </div>
                      {removeTrait && (
                        <IconButton
                          color='error'
                          onClick={() => handleButtonClick(removeTrait)}
                          title='Remove Row'
                          disabled={rowTraits.length <= 1 || !isEditorReady}
                          sx={{
                            color: '#f44336',
                            '&:hover': {
                              backgroundColor: 'rgba(244, 67, 54, 0.1)'
                            }
                          }}
                        >
                          <RemoveIcon />
                        </IconButton>
                      )}
                    </div>
                  );
                })}
                {addRowTrait && (
                  <div className='w-full mt-2= 2.5 w-full mt-2 flex gap-2'>
                    <IconButton
                      color='primary'
                      onClick={() => handleButtonClick(addRowTrait)}
                      title={addRowTrait.getLabel()}
                      disabled={!isEditorReady}
                      sx={{
                        color: '#4170ff',
                        '&:hover': {
                          backgroundColor: 'rgba(65, 112, 255, 0.1)'
                        }
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {Object.keys(pointGroups).length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={boardStyles}
            >
              <AccordionSummary
                className={cx(MAIN_BG_COLOR)}
                expandIcon={accordionIcon}
              >
                <span className={cx(MAIN_TXT_COLOR)}>Points</span>
              </AccordionSummary>
              <AccordionDetails
                className={cx(MAIN_BG_COLOR, 'flex flex-wrap gap-4')}
              >
                {Object.entries(pointGroups).map(([pointNum, traits]) => (
                  <div
                    key={`point-${pointNum}`}
                    className={cx(
                      'w-full border-b pb-2 mb-2',
                      ROUND_BORDER_COLOR
                    )}
                  >
                    <h4
                      className={cx(
                        'text-sm font-semibold mb-2',
                        MAIN_TXT_COLOR
                      )}
                    >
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
                                <label
                                  className={cx(
                                    'block capitalize mb-1 text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                >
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
                                  sx={{
                                    '& .MuiInputBase-input': {
                                      color: '#fff',
                                      backgroundColor: '#333',
                                      borderRadius: '0.375rem'
                                    },
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      borderColor: '#64748b'
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline':
                                      {
                                        borderColor: '#4170ff'
                                      }
                                  }}
                                />
                              </div>
                            );
                          case 'color':
                            return (
                              <div
                                key={name}
                                className='w-full'
                              >
                                <label
                                  className={cx(
                                    'block capitalize mb-1 text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                >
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
                        sx={{
                          color: '#4170ff',
                          '&:hover': {
                            backgroundColor: 'rgba(65, 112, 255, 0.1)'
                          }
                        }}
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
                        sx={{
                          color: '#f44336',
                          '&:hover': {
                            backgroundColor: 'rgba(244, 67, 54, 0.1)'
                          }
                        }}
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
        <p className={cx('text-gray-300', MAIN_TXT_COLOR)}>
          No properties available
        </p>
      )}
    </div>
  );
}
