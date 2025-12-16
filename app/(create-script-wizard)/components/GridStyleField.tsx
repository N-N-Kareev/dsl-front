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
              disabled={items.length <= 1}
              sx={{
                backgroundColor: '#3D3AB8',
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                flexShrink: 0,
                '&:hover': { backgroundColor: '#3D3AB8' },
                '&:disabled': { backgroundColor: '#3D3AB8' }
              }}
            >
              <svg
                width='12'
                height='12'
                viewBox='0 0 12 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                  fill='white'
                />
              </svg>
            </IconButton>
          </Box>
        ))}
        <IconButton
          onClick={addItem}
          disabled={false}
          sx={{
            backgroundColor: '#4170ff',
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            flexShrink: 0,
            '&:hover': { backgroundColor: '#365fd9' },
            '&:disabled': { backgroundColor: 'rgba(65, 112, 255, 0.5)' }
          }}
        >
          <svg
            width='14'
            height='14'
            viewBox='0 0 14 14'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M7 0.75V13.25M13.25 7H0.75'
              stroke='white'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </IconButton>
      </Box>
    );
  }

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
