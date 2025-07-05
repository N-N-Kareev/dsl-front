import * as React from 'react';
import { SelectorsResultProps } from '@grapesjs/react';
import { mdiClose, mdiPlus } from '@mdi/js';
import Icon from '@mdi/react';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import { cx } from './common'; // Убрали MAIN_BORDER_COLOR
import { Typography } from '@mui/material';
import { CustomSelect } from './Select';

// Аналог TypographyMontserrat500 (если нет, определите его или используйте стандартный Typography)
const TypographyMontserrat500 = ({ children, ...props }) => (
  <Typography
    {...props}
    sx={{
      fontFamily: 'Montserrat, sans-serif',
      fontWeight: 500,
      ...props.sx
    }}
  >
    {children}
  </Typography>
);

const OptionsOpenIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M7 10L12 15L17 10'
      stroke='white'
      stroke-width='2'
      stroke-linecap='round'
      stroke-linejoin='round'
    />
  </svg>
);

export default function CustomSelectorManager({
  selectors,
  selectedState,
  states,
  targets,
  setState,
  addSelector,
  removeSelector
}: Omit<SelectorsResultProps, 'Container'>) {
  const addNewSelector = () => {
    const next = selectors.length + 1;
    addSelector({ name: `Class_name${next}`, label: `Class_name` });
  };

  const targetStr = targets.join(', ');

  return (
    <div
      className='gjs-custom-selector-manager flex flex-col gap-2 text-left  bg-[rgba(16,22,28,0.5)] '
      style={{ padding: '0 16px' }}
    >
      <div className='flex items-center'>
        <div className='flex gap-[28px] items-center'>
          <TypographyMontserrat500
            sx={{ fontSize: '16px', fontFamily: 'Montserrat, sans-serif' }}
          >
            Selectors
          </TypographyMontserrat500>
          <CustomSelect
            maxWidth='202px'
            options={[
              { value: '', label: 'State' },
              ...states.map((state) => ({
                value: state.id,
                label: state.getName()
              }))
            ]}
            activeOption={
              selectedState
                ? {
                    value: selectedState,
                    label:
                      states
                        .find((state) => state.id === selectedState)
                        ?.getName() || 'State'
                  }
                : { value: '', label: 'State' }
            }
            onChange={(option) => setState(option.value)}
            placeholder='State'
            size='sm'
            color='secondary'
            truncateLength={20}
            className='hover:bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.1)]'
            mainStyles={{
              background: 'rgba(255, 255, 255, 0.1)',
              height: '34px',
              width: '205px !important', // Жёсткое задание ширины
              borderRadius: '6px',
              border: 'none',
              color: '#fff',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 500,
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center'
            }}
            icon={<OptionsOpenIcon />}
          />
        </div>
      </div>
      <div
        className={cx(
          'flex items-center gap-[16px] flex-wrap p-2 bg-black/30 rounded min-h-[45px]'
        )}
      >
        {targetStr && (
          <button
            type='button'
            onClick={addNewSelector}
            className={cx('rounded px-2 py-1')}
            style={{
              width: '36px',
              height: '36px',
              background: 'rgba(65, 112, 255, 1)',
              border: 'none',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <svg
              width='15'
              height='14'
              viewBox='0 0 15 14'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              style={{
                display: 'block'
              }}
            >
              <path
                d='M7.25 0.75V13.25M13.5 7H1'
                stroke='white'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </button>
        )}
        {selectors.map((selector) => (
          <div
            key={selector.toString()}
            className=' max-w-[147px]w-[auto] h-[34px] px-[12px] py-[7px] flex items-center gap-[2px] whitespace-nowrap bg-[rgba(16,22,28,0.5)] rounded border border-[rgba(255,255,255,0.15)]'
          >
            <div>{selector.getLabel()}</div>
            <button
              type='button'
              onClick={() => removeSelector(selector)}
              style={{ border: 'none' }}
            >
              <Icon
                size={0.7}
                path={mdiClose}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
