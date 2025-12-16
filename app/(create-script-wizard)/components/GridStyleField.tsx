import React, { useState, useEffect } from 'react';
import { Property, PropertyRadio } from 'grapesjs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';

import {
  AlignItemsIcons,
  JustifyContentIcons,
  JustifyItemsIcons
} from './icons/GridIcons';
import InputAdornment from '@mui/material/InputAdornment';

interface GridStyleFieldProps {
  prop: Property;
  onChange: (value: any) => void;
  value: string;
}

export const GridStyleField: React.FC<GridStyleFieldProps> = ({
  prop,
  onChange,
  value
}) => {
  const propId = prop.getId();
  const radioProp = prop as PropertyRadio;

  // Хуки на верхнем уровне
  const [items, setItems] = useState<Array<{ value: string; unit: string }>>(
    value
      ? value.split(' ').map((v) => {
          const match = v.match(/^(-?\d*\.?\d*)(\D+)?$/);
          return { value: match?.[1] || '1', unit: match?.[2] || 'fr' };
        })
      : [{ value: '1', unit: 'fr' }]
  );

  useEffect(() => {
    if (value) {
      setItems(
        value.split(' ').map((v) => {
          const match = v.match(/^(-?\d*\.?\d*)(\D+)?$/);
          return { value: match?.[1] || '1', unit: match?.[2] || 'fr' };
        })
      );
    }
  }, [value]);

  const availableUnits = ['px', '%', 'fr', 'rem', 'auto'];

  const addItem = () => {
    const newItems = [...items, { value: '1', unit: 'fr' }];
    setItems(newItems);
    onChange(newItems.map((i) => i.value + i.unit).join(' '));
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    onChange(newItems.map((i) => i.value + i.unit).join(' '));
  };

  const handleChange = (index: number, newValue: string) => {
    const newItems = [...items];
    newItems[index].value = newValue;
    setItems(newItems);
    onChange(newItems.map((i) => i.value + i.unit).join(' '));
  };

  const handleUnitChange = (index: number, newUnit: string) => {
    const newItems = [...items];
    newItems[index].unit = newUnit;
    setItems(newItems);
    onChange(newItems.map((i) => i.value + i.unit).join(' '));
  };

  const handleUnitCycle = (index: number, direction: 'up' | 'down') => {
    const step = 1;
    const newItems = [...items];
    const val = parseFloat(newItems[index].value) || 0;
    const newValue = direction === 'up' ? val + step : val - step;
    newItems[index].value = String(newValue);
    setItems(newItems);
    onChange(newItems.map((i) => i.value + i.unit).join(' '));
  };
  const toggleBtnSx = {
    flex: 1,
    border: 'none',
    borderRadius: '6px !important',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: '6px',
    height: '34px',
    '&.Mui-selected': {
      backgroundColor: 'rgba(65, 112, 255, 1) !important',
      color: 'white'
    },
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.2)'
    }
  };

  const groupSx = {
    display: 'flex',
    gap: '8px',
    width: '100%',
    backgroundColor: 'transparent'
  };

  // Для свойств grid-template-columns и grid-template-rows
  if (propId === 'grid-template-columns' || propId === 'grid-template-rows') {
    return (
      <Box>
        {items.map((item, index) => (
          <Box
            key={index}
            display='flex'
            alignItems='center'
            gap='8px'
            mb='8px'
          >
            <TextField
              value={item.value}
              onChange={(e) => handleChange(index, e.target.value)}
              size='small'
              fullWidth
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { border: 'none' },
                  '&:hover fieldset': { border: 'none' },
                  '&.Mui-focused fieldset': { border: 'none' },
                  height: '34px',
                  fontFamily: 'Montserrat',
                  '& input': {
                    border: 'none',
                    padding: '0 14px',
                    height: '34px',
                    fontFamily: 'Montserrat',
                    color: 'white'
                  }
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment
                    position='end'
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      textAlign: 'center',
                      fontFamily: 'Montserrat'
                    }}
                  >
                    <Select
                      value={item.unit}
                      onChange={(e) => handleUnitChange(index, e.target.value)}
                      variant='outlined'
                      disableUnderline
                      sx={{
                        '& .MuiSelect-select': {
                          fontSize: '10px',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '6px',
                          width: '24px',
                          height: '24px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center !important',
                          padding: '0 !important',
                          margin: '0 !important',
                          boxSizing: 'border-box',
                          textAlign: 'center !important',
                          lineHeight: '24px',
                          overflow: 'hidden',
                          fontFamily: 'Montserrat'
                        },
                        '& .MuiSelect-select.Mui-focused': {
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '6px',
                          width: '24px',
                          height: '24px',
                          padding: '0 !important',
                          margin: '0 !important',
                          lineHeight: '24px',
                          fontFamily: 'Montserrat'
                        },
                        '& .MuiSelect-icon': {
                          display: 'none',
                          fontFamily: 'Montserrat'
                        },
                        width: '24px',
                        height: '24px',
                        minWidth: '24px',
                        fontFamily: 'Montserrat'
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: {
                            backgroundColor: 'black',
                            border: '1px solid #2D3748',
                            borderRadius: '0 0 6px 6px',
                            boxShadow: 'none',
                            marginTop: '4px',
                            '& .MuiMenuItem-root': {
                              padding: '8px 20px',
                              margin: '0',
                              textIndent: '0',
                              textAlign: 'left',
                              transform: 'none',
                              transition: 'background-color 0.2s, color 0.2s',
                              boxSizing: 'border-box',
                              width: '100%',
                              fontSize: '14px',
                              color: 'white',
                              fontFamily: 'Montserrat',
                              '&:hover': {
                                backgroundColor: 'rgba(42, 43, 107)',
                                color: 'white'
                              }
                            }
                          }
                        }
                      }}
                    >
                      {availableUnits.map((unit) => (
                        <MenuItem
                          key={unit}
                          value={unit}
                          sx={{
                            padding: '8px 20px',
                            margin: '0',
                            textIndent: '0',
                            textAlign: 'left',
                            transform: 'none',
                            transition: 'background-color 0.2s, color 0.2s',
                            boxSizing: 'border-box',
                            width: '100%',
                            fontSize: '14px',
                            color: 'white',
                            fontFamily: 'Montserrat',
                            '&:hover': {
                              backgroundColor: 'rgba(42, 43, 107)',
                              color: 'white'
                            }
                          }}
                        >
                          {unit}
                        </MenuItem>
                      ))}
                    </Select>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        ml: '4px'
                      }}
                    >
                      <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleUnitCycle(index, 'up')}
                      >
                        <path
                          d='M8.5 7L6 4.5L3.5 7'
                          stroke='rgba(255, 255, 255, 0.5)'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                      <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleUnitCycle(index, 'down')}
                      >
                        <path
                          d='M3.5 5L6 7.5L8.5 5'
                          stroke='rgba(255, 255, 255, 0.5)'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </Box>
                  </InputAdornment>
                )
              }}
            />
            <IconButton
              onClick={() => removeItem(index)}
              size='small'
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}
        <IconButton
          onClick={addItem}
          size='small'
        >
          <AddIcon />
        </IconButton>
      </Box>
    );
  }

  // Остальная логика для justify-items, justify-self, justify-content, align-items, align-self
  if (propId === 'justify-items' || propId === 'justify-self') {
    return (
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(e, newVal) => newVal && onChange(newVal)}
        sx={groupSx}
      >
        {radioProp.getOptions().map((option) => {
          const optId = radioProp.getOptionId(option);
          let icon = null;

          if (optId === 'start') icon = JustifyItemsIcons.start;
          if (optId === 'end') icon = JustifyItemsIcons.end;
          if (optId === 'stretch') icon = JustifyItemsIcons.stretch;
          if (optId === 'normal' || optId === 'auto')
            icon = JustifyItemsIcons.normal;
          if (optId === 'center') icon = JustifyItemsIcons.center;

          return (
            <ToggleButton
              key={optId}
              value={optId}
              sx={toggleBtnSx}
            >
              {icon || radioProp.getOptionLabel(option)}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    );
  }

  if (propId === 'justify-content') {
    return (
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(e, newVal) => newVal && onChange(newVal)}
        sx={groupSx}
      >
        {radioProp.getOptions().map((option) => {
          const optId = radioProp.getOptionId(option);
          let icon = null;

          if (optId === 'start') icon = JustifyContentIcons.start;
          if (optId === 'end') icon = JustifyContentIcons.end;
          if (optId === 'stretch') icon = JustifyContentIcons.stretch;
          if (optId === 'space-between')
            icon = JustifyContentIcons['space-between'];
          if (optId === 'space-around')
            icon = JustifyContentIcons['space-around'];
          if (optId === 'space-evenly')
            icon = JustifyContentIcons['space-evenly'];
          if (optId === 'center') icon = JustifyContentIcons.center;

          return (
            <ToggleButton
              key={optId}
              value={optId}
              sx={toggleBtnSx}
            >
              {icon || radioProp.getOptionLabel(option)}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    );
  }

  if (propId === 'align-items' || propId === 'align-self') {
    return (
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(e, newVal) => newVal && onChange(newVal)}
        sx={groupSx}
      >
        {radioProp.getOptions().map((option) => {
          const optId = radioProp.getOptionId(option);
          let icon = null;

          if (optId === 'start') icon = AlignItemsIcons.start;
          if (optId === 'end') icon = AlignItemsIcons.end;
          if (optId === 'stretch') icon = AlignItemsIcons.stretch;
          if (optId === 'baseline' || optId === 'auto')
            icon = AlignItemsIcons.baseline;
          if (optId === 'center') icon = AlignItemsIcons.center;

          return (
            <ToggleButton
              key={optId}
              value={optId}
              sx={toggleBtnSx}
            >
              {icon || radioProp.getOptionLabel(option)}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    );
  }

  return null;
};
