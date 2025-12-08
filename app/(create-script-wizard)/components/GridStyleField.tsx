// GridStyleField.tsx
import React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { Property, PropertyRadio } from 'grapesjs';
import { JustifySelfIcons } from './icons/GridIcons';
// Импортируем иконки для Align Self из FlexIcons (так как они одинаковые)
import { AlignSelfIcons } from './icons/FlexIcons';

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

  // Общие стили для кнопок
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

  // 1. JUSTIFY SELF
  if (propId === 'justify-self') {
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

          if (optId === 'start') icon = JustifySelfIcons.start;
          if (optId === 'end') icon = JustifySelfIcons.end;
          if (optId === 'stretch') icon = JustifySelfIcons.stretch;
          // Предполагаем, что 4-я иконка это 'auto' или 'space-between',
          // проверьте значение в конфиге GrapesJS
          if (optId === 'auto' || optId === 'between')
            icon = JustifySelfIcons.icon4;
          if (optId === 'center') icon = JustifySelfIcons.center;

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

  // 2. ALIGN SELF (Логика полностью повторяет Flex-Children)
  // 2. ALIGN SELF
  if (propId === 'align-self') {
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

          // Отладка: посмотрите в консоли, какие ID приходят
          // console.log('Align Self Option ID:', optId);

          if (optId === 'auto') icon = AlignSelfIcons.auto;

          // Добавлены варианты: 'start', 'flex-start', 'self-start'
          if (['start', 'flex-start', 'self-start'].includes(optId)) {
            icon = AlignSelfIcons.start;
          }

          if (optId === 'center') icon = AlignSelfIcons.center;

          // Добавлены варианты: 'stretch'
          if (optId === 'stretch') icon = AlignSelfIcons.stretch;

          // Если вдруг используется 'end' (в гридах бывает)
          // if (['end', 'flex-end', 'self-end'].includes(optId)) icon = AlignSelfIcons.end;

          return (
            <ToggleButton
              key={optId}
              value={optId}
              sx={toggleBtnSx}
            >
              {/* Если иконка не найдена, выводится текст. Если вы видите текст, значит icon === null */}
              {icon || radioProp.getOptionLabel(option)}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    );
  }

  return null;
};
