import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Property, PropertyRadio } from 'grapesjs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';

import {
  AlignItemsIcons,
  JustifyContentIcons,
  JustifyItemsIcons
} from './icons/GridIcons';

interface GridStyleFieldProps {
  prop: Property;
  onChange: (value: any) => void;
  value: string;
}

interface GridTrackGroup {
  value: string;
  unit: string;
  count: string;
  id: string;
}

export const GridStyleField: React.FC<GridStyleFieldProps> = ({
  prop,
  onChange,
  value
}) => {
  const propId = prop.getId();
  const radioProp = prop as PropertyRadio;
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (propId === 'grid-template-columns' || propId === 'grid-template-rows') {
      if (rootRef.current) {
        const parentProp = rootRef.current.closest(
          '.gjs-sm-property'
        ) as HTMLElement;
        if (parentProp) {
          parentProp.style.width = '100%';
          parentProp.style.flexBasis = '100%';
          parentProp.style.maxWidth = '100%';
        }
      }
    }
  }, [propId]);

  const availableUnits = ['px', '%', 'fr', 'rem', 'calc'];

  // --- Хелпер для безопасного сплита по пробелам (игнорируя скобки для calc) ---
  const splitSafe = (str: string) => {
    const result: string[] = [];
    let current = '';
    let depth = 0;

    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      if (char === '(') depth++;
      if (char === ')') depth--;

      if (char === ' ' && depth === 0) {
        if (current) result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    if (current) result.push(current);
    return result;
  };

  const parseValueToGroups = (cssValue: string): GridTrackGroup[] => {
    if (!cssValue)
      return [
        { value: '1', unit: 'fr', count: '1', id: Date.now().toString() }
      ];

    // Используем безопасный сплиттер вместо split(' ')
    const items = splitSafe(cssValue);
    const groups: GridTrackGroup[] = [];

    let currentVal = '';
    let currentUnit = '';
    let currentCount = 0;

    const processItem = (item: string) => {
      // Проверка на calc
      if (item.startsWith('calc(') && item.endsWith(')')) {
        const val = item.slice(5, -1); // убираем calc( и )
        return { val, unit: 'calc' };
      }

      const match = item.match(/^(-?\d*\.?\d*)(\D+)?$/);
      const val = match?.[1] === '' || !match?.[1] ? '' : match[1];
      const unit = match?.[2] || item; // fallback если юнита нет
      return { val, unit: unit || 'fr' };
    };

    items.forEach((item, index) => {
      const { val: normalizedVal, unit: normalizedUnit } = processItem(item);

      if (index === 0) {
        currentVal = normalizedVal;
        currentUnit = normalizedUnit;
        currentCount = 1;
      } else {
        if (normalizedVal === currentVal && normalizedUnit === currentUnit) {
          currentCount++;
        } else {
          groups.push({
            value: currentVal,
            unit: currentUnit,
            count: String(currentCount),
            id: `${Date.now()}-${index}`
          });
          currentVal = normalizedVal;
          currentUnit = normalizedUnit;
          currentCount = 1;
        }
      }
    });

    groups.push({
      value: currentVal,
      unit: currentUnit,
      count: String(currentCount),
      id: `${Date.now()}-last`
    });

    return groups;
  };

  const [groups, setGroups] = useState<GridTrackGroup[]>(() =>
    parseValueToGroups(value)
  );

  const [newValue, setNewValue] = useState('1');
  const [newUnit, setNewUnit] = useState('fr');
  const [newCount, setNewCount] = useState('1');

  useEffect(() => {
    if (value && document.activeElement?.tagName !== 'INPUT') {
      const serializedCurrent = groupsToCss(groups);
      if (serializedCurrent !== value) {
        setGroups(parseValueToGroups(value));
      }
    }
  }, [value]);

  const groupsToCss = (currentGroups: GridTrackGroup[]) => {
    return currentGroups
      .map((g) => {
        const count = parseInt(g.count) || 1;
        let valStr = '';
        if (g.unit === 'calc') {
          valStr = `calc(${g.value})`;
        } else {
          valStr = g.value + g.unit;
        }
        return Array(count).fill(valStr).join(' ');
      })
      .join(' ');
  };

  const handleGroupChange = (
    index: number,
    field: keyof GridTrackGroup,
    val: string
  ) => {
    const updatedGroups = [...groups];
    updatedGroups[index] = { ...updatedGroups[index], [field]: val };

    if (field === 'unit' && val === 'calc' && !updatedGroups[index].value) {
    }

    setGroups(updatedGroups);
    onChange(groupsToCss(updatedGroups));
  };

  const handleRemoveGroup = (index: number) => {
    const updatedGroups = groups.filter((_, i) => i !== index);
    setGroups(updatedGroups);
    onChange(groupsToCss(updatedGroups));
  };

  const handleAddGroup = () => {
    const newGroup: GridTrackGroup = {
      value: newValue,
      unit: newUnit,
      count: newCount,
      id: Date.now().toString()
    };
    const updatedGroups = [...groups, newGroup];
    setGroups(updatedGroups);
    onChange(groupsToCss(updatedGroups));

    setNewValue('1');
    setNewCount('1');
  };

  const handleGroupCountCycle = (index: number, direction: 'up' | 'down') => {
    const group = groups[index];
    let val = parseInt(group.count) || 0;
    if (direction === 'up') val += 1;
    else val = val > 1 ? val - 1 : 1;
    handleGroupChange(index, 'count', String(val));
  };

  const handleNewCountCycle = (direction: 'up' | 'down') => {
    let val = parseInt(newCount) || 0;
    if (direction === 'up') val += 1;
    else val = val > 1 ? val - 1 : 1;
    setNewCount(String(val));
  };

  const handleUnitCycle = (
    isNew: boolean,
    index: number | null,
    direction: 'up' | 'down'
  ) => {
    const unit = isNew ? newUnit : groups[index!].unit;
    if (unit === 'calc') return;

    const step = 1;
    let valStr = isNew ? newValue : groups[index!].value;
    let val = parseFloat(valStr) || 0;

    val = direction === 'up' ? val + step : val - step;
    const res = String(val);

    if (isNew) {
      setNewValue(res);
    } else if (index !== null) {
      handleGroupChange(index, 'value', res);
    }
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

  const textFieldSx = {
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
        padding: '0 10px',
        height: '34px',
        fontFamily: 'Montserrat',
        color: 'white',
        fontSize: '13px'
      }
    }
  };

  const selectSx = {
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
      textAlign: 'center !important',
      fontFamily: 'Montserrat'
    },
    '& .MuiSelect-icon': { display: 'none' },
    width: '24px',
    height: '24px',
    minWidth: '24px'
  };

  const renderUnitSelect = (
    currentUnit: string,
    onChangeUnit: (u: string) => void
  ) => (
    <Select
      value={currentUnit}
      onChange={(e) => onChangeUnit(e.target.value)}
      variant='outlined'
      disableUnderline
      sx={selectSx}
      MenuProps={{
        PaperProps: {
          sx: {
            backgroundColor: 'black',
            border: '1px solid #2D3748',
            borderRadius: '6px',
            '& .MuiMenuItem-root': {
              fontSize: '14px',
              color: 'white',
              fontFamily: 'Montserrat',
              '&:hover': { backgroundColor: 'rgba(42, 43, 107)' }
            }
          }
        }
      }}
    >
      {availableUnits.map((u) => (
        <MenuItem
          key={u}
          value={u}
        >
          {u}
        </MenuItem>
      ))}
    </Select>
  );

  const renderArrows = (isNew: boolean, index: number | null, unit: string) => {
    // Скрываем стрелки если calc
    if (unit === 'calc') return null;

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', ml: '4px' }}>
        <svg
          width='12'
          height='12'
          viewBox='0 0 12 12'
          fill='none'
          style={{ cursor: 'pointer' }}
          onClick={() => handleUnitCycle(isNew, index, 'up')}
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
          style={{ cursor: 'pointer' }}
          onClick={() => handleUnitCycle(isNew, index, 'down')}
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
    );
  };

  if (propId === 'grid-template-columns' || propId === 'grid-template-rows') {
    return (
      <Box
        ref={rootRef}
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {/* --- Блок добавления (NEW) --- */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <TextField
              // Если calc - блокируем ввод и визуально центрируем селект
              value={newUnit === 'calc' ? '' : newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder={newUnit === 'calc' ? '' : 'Val'}
              disabled={newUnit === 'calc'}
              size='small'
              sx={{
                ...textFieldSx,
                flex: 2,
                // Стили для центрирования селекта при calc
                ...(newUnit === 'calc' && {
                  '& .MuiInputBase-root': {
                    justifyContent: 'center',
                    paddingRight: '0 !important', // убираем паддинг справа, чтобы селект был по центру
                    width: '55px'
                  },
                  '& input': {
                    display: 'none' // полностью скрываем инпут
                  },
                  // Хакаем позиционирование Adornment, чтобы он был по центру
                  '& .MuiInputAdornment-positionEnd': {
                    marginLeft: 0,
                    marginRight: 0
                  }
                })
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment
                    position='end'
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    {renderUnitSelect(newUnit, setNewUnit)}
                    {renderArrows(true, null, newUnit)}
                  </InputAdornment>
                )
              }}
            />
            <TextField
              value={newCount}
              onChange={(e) => setNewCount(e.target.value)}
              placeholder='x'
              size='small'
              type='number'
              sx={{
                ...textFieldSx,
                flex: 1,
                minWidth: '60px',
                '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
                  {
                    '-webkit-appearance': 'none',
                    margin: 0
                  },
                '& input[type=number]': {
                  '-moz-appearance': 'textfield'
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        marginRight: '-8px'
                      }}
                    >
                      <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleNewCountCycle('up')}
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
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleNewCountCycle('down')}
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
              onClick={handleAddGroup}
              sx={{
                backgroundColor: '#4170ff',
                width: '36px',
                height: '34px',
                borderRadius: '6px',
                flexShrink: 0,
                '&:hover': { backgroundColor: '#365fd9' }
              }}
            >
              <svg
                width='14'
                height='14'
                viewBox='0 0 14 14'
                fill='none'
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

          {/* Дополнительный инпут для CALC (NEW) */}
          {newUnit === 'calc' && (
            <TextField
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder='e.g. 100% - 20px'
              size='small'
              fullWidth
              sx={{ ...textFieldSx, marginTop: '4px' }}
            />
          )}
        </Box>

        {/* --- Список существующих групп --- */}
        {groups.map((group, index) => (
          <Box
            key={group.id}
            sx={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            <Box
              display='flex'
              alignItems='center'
              gap='8px'
            >
              <TextField
                value={group.unit === 'calc' ? '' : group.value}
                onChange={(e) =>
                  handleGroupChange(index, 'value', e.target.value)
                }
                disabled={group.unit === 'calc'}
                size='small'
                sx={{
                  ...textFieldSx,
                  flex: 2,
                  ...(group.unit === 'calc' && {
                    '& .MuiInputBase-root': {
                      justifyContent: 'center',
                      paddingRight: '0 !important'
                    },
                    '& input': { display: 'none' },
                    '& .MuiInputAdornment-positionEnd': {
                      marginLeft: 0,
                      marginRight: 0
                    }
                  })
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment
                      position='end'
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      {renderUnitSelect(group.unit, (u) =>
                        handleGroupChange(index, 'unit', u)
                      )}
                      {renderArrows(false, index, group.unit)}
                    </InputAdornment>
                  )
                }}
              />

              <TextField
                value={group.count}
                onChange={(e) =>
                  handleGroupChange(index, 'count', e.target.value)
                }
                size='small'
                type='number'
                sx={{
                  ...textFieldSx,
                  flex: 1,
                  minWidth: '60px',
                  '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
                    {
                      '-webkit-appearance': 'none',
                      margin: 0
                    },
                  '& input[type=number]': {
                    '-moz-appearance': 'textfield'
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          marginRight: '-8px'
                        }}
                      >
                        <svg
                          width='12'
                          height='12'
                          viewBox='0 0 12 12'
                          fill='none'
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleGroupCountCycle(index, 'up')}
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
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleGroupCountCycle(index, 'down')}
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
                onClick={() => handleRemoveGroup(index)}
                sx={{
                  backgroundColor: '#3D3AB8',
                  width: '36px',
                  height: '34px',
                  borderRadius: '6px',
                  flexShrink: 0,
                  '&:hover': { backgroundColor: '#302d91' }
                }}
              >
                <svg
                  width='12'
                  height='12'
                  viewBox='0 0 12 12'
                  fill='none'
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

            {/* Дополнительный инпут для CALC (Existing Group) */}
            {group.unit === 'calc' && (
              <TextField
                value={group.value}
                onChange={(e) =>
                  handleGroupChange(index, 'value', e.target.value)
                }
                placeholder='e.g. 100% - 20px'
                size='small'
                fullWidth
                sx={{ ...textFieldSx, marginTop: '4px' }}
              />
            )}
          </Box>
        ))}
      </Box>
    );
  }

  // ... (justify/align logic remains same)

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
