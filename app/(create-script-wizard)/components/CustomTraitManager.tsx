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
import { cx, MAIN_TXT_COLOR, ROUND_BORDER_COLOR } from './common';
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
  }, []);

  const isEditorReady = !!editor && typeof editor.getSelected === 'function';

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
        'gjs-custom-trait-manager text-left mt-3 w-[350px]',
        MAIN_TXT_COLOR
      )}
      style={{
        backgroundColor: 'rgba(16, 22, 28, 0.5)',
        color: 'rgba(65, 112, 255, 1)'
      }}
    >
      {traits.length > 0 ? (
        <>
          {generalTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={{
                color: 'rgba(65, 112, 255, 1)',
                backgroundColor: 'rgba(16, 22, 28, 0.5)',
                '&.MuiAccordion-root': {
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  color: 'rgba(65, 112, 255, 1)',
                  '&:before': {
                    display: 'none'
                  },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)'
                  }
                }
              }}
            >
              <AccordionSummary
                expandIcon={accordionIcon}
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordionSummary-root': {
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  }
                }}
              >
                <span
                  style={{
                    color: 'rgba(65, 112, 255, 1)',
                    fontSize: '16px',
                    fontWeight: 700
                  }}
                >
                  General
                </span>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                {generalTraits.map((trait) => {
                  const type = trait.getType();
                  const name = trait.getName();
                  const label = trait.getLabel();
                  const value = trait.getValue();
                  const isRemoveTrait =
                    name.startsWith('remove-row-') || name === 'remove-point';

                  switch (type) {
                    case 'text':
                      return (
                        <div
                          key={name}
                          className='w-full mb-2'
                        >
                          <label
                            className={cx(
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
                          >
                            {label}
                          </label>
                          <TextField
                            fullWidth
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                            sx={{
                              height: '34px',
                              '& .MuiInputBase-root': {
                                height: '34px',
                                color: '#fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '4px'
                              },
                              '& .MuiInputBase-input': {
                                height: '34px',
                                padding: '0 14px',
                                boxSizing: 'border-box'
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
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
                          >
                            {label}
                          </label>
                          <TextField
                            fullWidth
                            type='number'
                            value={value || ''}
                            onChange={(e) =>
                              handleTraitChange(trait, e.target.value)
                            }
                            sx={{
                              height: '34px',
                              '& .MuiInputBase-root': {
                                height: '34px',
                                color: '#fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '4px'
                              },
                              '& .MuiInputBase-input': {
                                height: '34px',
                                padding: '0 14px',
                                boxSizing: 'border-box'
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
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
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
                                height: '34px',
                                color: '#fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '4px',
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
                              <span
                                className={cx(MAIN_TXT_COLOR)}
                                style={{ fontSize: '14px' }}
                              >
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
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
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
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
                          >
                            {label}
                          </label>
                          <label
                            className={cx(
                              'inline-flex items-center justify-center gap-2',
                              'px-4 py-2 rounded border cursor-pointer',
                              'hover:bg-opacity-30 transition-colors'
                            )}
                            style={{
                              backgroundColor: 'rgba(65, 112, 255, 0.2)',
                              borderColor: 'rgba(65, 112, 255, 1)',
                              color: '#fff'
                            }}
                          >
                            <span className='flex items-center justify-center'>
                              <svg
                                width='18'
                                height='22'
                                viewBox='0 0 18 22'
                                fill='none'
                                xmlns='http://www.w3.org/2000/svg'
                                style={{ display: 'inline-block' }}
                              >
                                <path
                                  d='M2.48585 0.714233C1.94027 0.714233 1.41702 0.930968 1.03123 1.31676C0.645445 1.70255 0.428711 2.22579 0.428711 2.77138V19.2285C0.428711 19.7741 0.645445 20.2973 1.03123 20.6831C1.41702 21.0689 1.94027 21.2857 2.48585 21.2857H15.5144C16.06 21.2857 16.5833 21.0689 16.969 20.6831C17.3548 20.2973 17.5716 19.7741 17.5716 19.2285V8.92395C17.5716 8.29909 17.323 7.69995 16.8816 7.25766L10.9407 1.3168C10.5549 0.93101 10.0317 0.714259 9.48614 0.714233H2.48585ZM1.71443 2.77138C1.71443 2.56678 1.7957 2.37056 1.94037 2.22589C2.08504 2.08122 2.28126 1.99995 2.48585 1.99995H9.00014V7.57138C9.00014 8.02603 9.18075 8.46207 9.50224 8.78356C9.82373 9.10505 10.2598 9.28566 10.7144 9.28566H16.2859V19.2285C16.2859 19.4331 16.2046 19.6293 16.0599 19.774C15.9152 19.9187 15.719 19.9999 15.5144 19.9999H2.48585C2.28126 19.9999 2.08504 19.9187 1.94037 19.774C1.7957 19.6293 1.71443 19.4331 1.71443 19.2285V2.77138ZM15.8059 7.99995H10.7144C10.6008 7.99995 10.4918 7.9548 10.4114 7.87442C10.331 7.79405 10.2859 7.68504 10.2859 7.57138V2.47995L15.8059 7.99995Z'
                                  fill='currentColor'
                                />
                              </svg>
                            </span>
                            <span>Choose file</span>
                            <input
                              type='file'
                              accept='image/*'
                              onChange={(e) => handleFileChange(trait, e)}
                              className='hidden'
                            />
                          </label>
                          {value && (
                            <div className='mt-2'>
                              <img
                                src={value}
                                alt='Preview'
                                className='max-w-full h-auto rounded'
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
                            color={isRemoveTrait ? 'error' : 'primary'}
                            onClick={() => handleButtonClick(trait)}
                            title={label}
                            disabled={!isEditorReady}
                            sx={{
                              fontSize: '14px',
                              color: isRemoveTrait ? '#f44336' : '#4170ff',
                              '&:hover': {
                                backgroundColor: isRemoveTrait
                                  ? 'rgba(244, 67, 54, 0.1)'
                                  : 'rgba(65, 112, 255, 0.1)'
                              }
                            }}
                          >
                            {isRemoveTrait ? <RemoveIcon /> : <AddIcon />}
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
                              'block capitalize mb-[11px] text-sm',
                              MAIN_TXT_COLOR
                            )}
                            style={{ fontSize: '14px' }}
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
                              height: '34px',
                              '& .MuiInputBase-root': {
                                height: '34px',
                                color: '#fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '4px'
                              },
                              '& .MuiInputBase-input': {
                                height: '34px',
                                padding: '0 14px',
                                boxSizing: 'border-box'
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
              sx={{
                color: 'rgba(65, 112, 255, 1)',
                backgroundColor: 'rgba(16, 22, 28, 0.5)',
                '&.MuiAccordion-root': {
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&:before': {
                    display: 'none'
                  },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)'
                  }
                }
              }}
            >
              <AccordionSummary
                expandIcon={accordionIcon}
                sx={{
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordionSummary-root': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  }
                }}
              >
                <span
                  style={{
                    color: 'rgba(65, 112, 255, 1)',
                    fontSize: '16px',
                    fontWeight: 700
                  }}
                >
                  Rows
                </span>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: 'rgba(255, 255, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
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
                            'block capitalize mb-[11px] text-sm',
                            MAIN_TXT_COLOR
                          )}
                          style={{ fontSize: '14px' }}
                        >
                          {label}
                        </label>
                        <TextField
                          fullWidth
                          value={value || ''}
                          onChange={(e) =>
                            handleTraitChange(trait, e.target.value)
                          }
                          sx={{
                            height: '34px',
                            '& .MuiInputBase-root': {
                              height: '34px',
                              color: '#fff',
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                              borderRadius: '4px'
                            },
                            '& .MuiInputBase-input': {
                              height: '34px',
                              padding: '0 14px',
                              boxSizing: 'border-box'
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
                  <div className='w-full mt-2 flex gap-2'>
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
              sx={{
                color: 'rgba(65, 112, 255, 1)',
                backgroundColor: 'rgba(16, 22, 28, 0.5)',
                '&.MuiAccordion-root': {
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&:before': {
                    display: 'none'
                  },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)'
                  }
                }
              }}
            >
              <AccordionSummary
                expandIcon={accordionIcon}
                sx={{
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordionSummary-root': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  }
                }}
              >
                <span
                  className={cx(MAIN_TXT_COLOR)}
                  style={{ fontSize: '14px' }}
                >
                  Points
                </span>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: 'rgba(255, 255, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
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
                                    'block capitalize mb-[11px] text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                  style={{ fontSize: '14px' }}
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
                                    height: '34px',
                                    '& .MuiInputBase-root': {
                                      height: '34px',
                                      color: '#fff',
                                      backgroundColor:
                                        'rgba(255, 255, 255, 0.1)',
                                      borderRadius: '0.375rem'
                                    },
                                    '& .MuiInputBase-input': {
                                      height: '34px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box'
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
                                    'block capitalize mb-[11px] text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                  style={{ fontSize: '14px' }}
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
