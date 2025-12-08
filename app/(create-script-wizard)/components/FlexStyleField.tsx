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
import StylePropertyField from './StylePropertyField';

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

  // 1. FLEX ORDER TYPE & ALIGN SELF
  if (propId === 'flex-order-type' || propId === 'align-self') {
    const radioProp = prop as PropertyRadio;

    // Рендерим группу кнопок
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

  // 2. FLEX GROW / SHRINK / BASIS GROUP
  if (propId === 'flex-grow-shrink-group') {
    const compositeProp = prop as PropertyComposite;
    const subProps = compositeProp.getProperties();

    return (
      <div className='flex flex-col gap-[24px] w-full'>
        {' '}
        <div className='flex gap-2 w-full'>
          {subProps.map((subProp) => {
            const subId = subProp.getId();
            const subVal = subProp.getValue();
            let icon = null;
            let isSelected = false;

            if (subId === 'flex-shrink') {
              icon = FlexGrowShrinkIcons.shrink;
              isSelected = subVal !== '0' && subVal !== 0 && subVal !== '';
            }
            if (subId === 'flex-grow') {
              icon = FlexGrowShrinkIcons.grow;
              isSelected = subVal !== '0' && subVal !== 0 && subVal !== '';
            }
            if (subId === 'flex-basis') {
              icon = FlexGrowShrinkIcons.basis;
              isSelected = subVal !== 'auto' && subVal !== '';
            }

            const handleIconClick = () => {
              if (subId === 'flex-grow' || subId === 'flex-shrink') {
                subProp.upValue(isSelected ? '0' : '1');
              } else if (subId === 'flex-basis') {
                if (!isSelected) subProp.upValue('100%');
                else subProp.upValue('auto');
              }
            };

            return (
              <ToggleButton
                key={`btn-${subId}`}
                value='check'
                selected={isSelected}
                onClick={handleIconClick}
                sx={{
                  flex: 1,
                  border: 'none',
                  borderRadius: '6px !important',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  height: '34px',
                  padding: '6px',
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(65, 112, 255, 1) !important',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'rgba(65, 112, 255, 0.8)'
                    }
                  },
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)'
                  }
                }}
              >
                {icon}
              </ToggleButton>
            );
          })}
        </div>
        <div className='flex gap-2 w-full'>
          {subProps.map((subProp) => (
            <div
              key={`input-${subProp.getId()}`}
              className='flex-1 flex flex-col gap-2'
            >
              <span
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  textAlign: 'left'
                }}
              >
                {subProp.getLabel()}
              </span>
              <StylePropertyField
                prop={subProp}
                style={{
                  marginBottom: 0,
                  padding: 0,
                  width: '100%',
                  border: 'none'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
