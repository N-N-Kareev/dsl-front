// FlexStyleField.tsx
import React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { Property, PropertyRadio, PropertyComposite } from 'grapesjs';
import {
  FlexOrderTypeIcons,
  FlexGrowShrinkIcons,
  AlignSelfIcons
} from './icons/FlexIcons';
import StylePropertyField from './StylePropertyField'; // Импортируем для рекурсии (вложенных инпутов)

interface FlexStyleFieldProps {
  prop: Property;
  onChange: (value: any) => void;
  value: string;
}

export const FlexStyleField: React.FC<FlexStyleFieldProps> = ({
  prop,
  onChange,
  value
}) => {
  const propId = prop.getId();

  // 1. FLEX ORDER TYPE & ALIGN SELF (Radio Buttons with Icons)
  if (propId === 'flex-order-type' || propId === 'align-self') {
    const radioProp = prop as PropertyRadio;

    return (
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(e, newVal) => newVal && onChange(newVal)}
        sx={{
          display: 'flex',
          gap: '8px',
          width: '100%',
          backgroundColor: 'transparent'
        }}
      >
        {radioProp.getOptions().map((option) => {
          const optId = radioProp.getOptionId(option);
          let icon = null;

          if (propId === 'flex-order-type') {
            if (optId === '0' || optId === 'type1')
              icon = FlexOrderTypeIcons.type1;
            if (optId === '1' || optId === 'type2')
              icon = FlexOrderTypeIcons.type2;
          } else if (propId === 'align-self') {
            if (optId === 'auto') icon = AlignSelfIcons.auto;
            if (optId === 'flex-start') icon = AlignSelfIcons.start;
            if (optId === 'center') icon = AlignSelfIcons.center;
            if (optId === 'stretch') icon = AlignSelfIcons.stretch;
          }

          return (
            <ToggleButton
              key={optId}
              value={optId}
              sx={{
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
              }}
            >
              {icon || radioProp.getOptionLabel(option)}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    );
  }

  // 2. FLEX GROW / SHRINK / BASIS GROUP (Composite)
  if (propId === 'flex-grow-shrink-group') {
    const compositeProp = prop as PropertyComposite;

    return (
      <div className='flex flex-col gap-2 w-full'>
        {compositeProp.getProperties().map((subProp) => {
          const subId = subProp.getId();
          let icon = null;

          if (subId === 'flex-shrink') icon = FlexGrowShrinkIcons.shrink;
          if (subId === 'flex-grow') icon = FlexGrowShrinkIcons.grow;
          if (subId === 'flex-basis') icon = FlexGrowShrinkIcons.basis;

          return (
            <div
              key={subId}
              className='flex gap-2 items-center'
            >
              <div
                className='flex items-center justify-center rounded-md'
                style={{
                  width: '34px',
                  height: '34px',
                  minWidth: '34px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }}
              >
                {icon}
              </div>
              <div className='flex-grow w-full'>
                {/* 
                  Здесь мы используем StylePropertyField, так как логика Number Input
                  с юнитами уже там реализована. 
                */}
                <StylePropertyField
                  prop={subProp}
                  style={{ marginBottom: 0, padding: 0, width: '100%' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};
