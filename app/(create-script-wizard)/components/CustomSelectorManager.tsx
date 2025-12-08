import * as React from 'react';
import { useState } from 'react';
import { SelectorsResultProps } from '@grapesjs/react';
import { mdiClose } from '@mdi/js';
import Icon from '@mdi/react';
import { cx } from './common';
import { Typography, TextField } from '@mui/material';
import { CustomSelect } from './Select';
import { OptionsOpenIcon } from './icons/OptionsOpenIcon';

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

// Вынесем опции, чтобы использовать их для поиска лейбла
const SELECT_OPTIONS = [
  { value: '', label: 'Basic' },
  { value: 'Flex', label: 'Flex' },
  { value: 'Grid', label: 'Grid' },
  { value: 'Position', label: 'Position' }
];

// [1] Определяем интерфейс, расширяющий стандартные пропсы
interface CustomSelectorManagerProps
  extends Omit<SelectorsResultProps, 'Container'> {
  onViewModeChange?: (mode: string) => void;
}

export default function CustomSelectorManager({
  selectors,
  selectedState,
  states,
  targets,
  setState,
  addSelector,
  removeSelector,
  onViewModeChange // [2] Принимаем новый проп
}: CustomSelectorManagerProps) {
  const [editingSelector, setEditingSelector] = useState(null);
  const [editValue, setEditValue] = useState('');

  // [3] Локальный стейт для UI-режима (Flex/Grid), так как GrapesJS не хранит их как states
  const [localViewMode, setLocalViewMode] = useState('');

  const addNewSelector = () => {
    const next = selectors.length + 1;
    addSelector({ name: `Class_name${next}`, label: `Class_name` });
  };

  const startEditing = (selector) => {
    setEditingSelector(selector);
    setEditValue(selector.getLabel());
  };

  const saveEdit = (selector) => {
    if (editValue.trim() && editValue !== selector.getLabel()) {
      selector.set('name', editValue.trim());
      selector.set('label', editValue.trim());
    }
    setEditingSelector(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingSelector(null);
    setEditValue('');
  };

  const handleKeyPress = (e, selector) => {
    if (e.key === 'Enter') {
      saveEdit(selector);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const targetStr = targets.join(', ');

  // ЛОГИКА ОПРЕДЕЛЕНИЯ ЛЕЙБЛА
  let currentLabel = 'Basic';

  // 1. Сначала смотрим на локальный режим (UI-only)
  if (localViewMode && localViewMode !== '') {
    const modeOpt = SELECT_OPTIONS.find((opt) => opt.value === localViewMode);
    if (modeOpt) currentLabel = modeOpt.label;
  }
  // 2. Иначе смотрим на GrapesJS State (реальные стейты: hover, click)
  else if (selectedState) {
    const gjsState = states.find((s) => s.id === selectedState);
    if (gjsState) {
      currentLabel = gjsState.getName();
    } else {
      currentLabel = selectedState;
    }
  }

  return (
    <div
      className='gjs-custom-selector-manager flex flex-col gap-2 text-left bg-[rgba(16,22,28,0.5)]'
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
            options={SELECT_OPTIONS}
            activeOption={{
              value: localViewMode || selectedState || '',
              label: currentLabel
            }}
            onChange={(option) => {
              const val = option.value;

              // Проверяем, является ли выбранная опция специальным UI-режимом
              const isUiMode = ['Flex', 'Grid', 'Position'].includes(val);

              if (isUiMode) {
                // Это UI-режим (не меняем стейт GrapesJS, меняем только UI)
                setLocalViewMode(val);
                if (onViewModeChange) onViewModeChange(val);
              } else {
                // Это обычный режим (Basic) или GrapesJS стейт (hover)
                setLocalViewMode(''); // Сбрасываем локальный режим
                setState(val); // Отправляем в GrapesJS
                if (onViewModeChange) onViewModeChange('Basic');
              }
            }}
            placeholder='Basic'
            size='sm'
            color='secondary'
            truncateLength={20}
            className='hover:bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.1)]'
            mainStyles={{
              height: '34px',
              width: '205px !important',
              borderRadius: '6px',
              border: 'none',
              color: '#fff',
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
            className='max-w-[300px] h-[34px] px-[12px] py-[7px] flex items-center gap-[2px] whitespace-nowrap bg-[rgba(16,22,28,0.5)] rounded border border-[rgba(255,255,255,0.15)]'
          >
            {editingSelector === selector ? (
              <TextField
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e, selector)}
                onBlur={() => saveEdit(selector)}
                autoFocus
                size='small'
                variant='outlined'
                sx={{
                  maxWidth: '300px',
                  '& .MuiInputBase-input': {
                    padding: '4px 8px',
                    color: '#fff',
                    fontSize: '14px',
                    fontFamily: 'Montserrat, sans-serif'
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.15)'
                  }
                }}
              />
            ) : (
              <>
                <div
                  onDoubleClick={() => startEditing(selector)}
                  style={{
                    cursor: 'pointer',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    maxWidth: '260px'
                  }}
                >
                  {selector.getLabel()}
                </div>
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
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// import * as React from 'react';
// import { useState } from 'react';
// import { SelectorsResultProps } from '@grapesjs/react';
// import { mdiClose } from '@mdi/js';
// import Icon from '@mdi/react';
// import { cx } from './common';
// import { Typography, TextField } from '@mui/material';
// import { CustomSelect } from './Select';
// import { OptionsOpenIcon } from './icons/OptionsOpenIcon';

// const TypographyMontserrat500 = ({ children, ...props }) => (
//   <Typography
//     {...props}
//     sx={{
//       fontFamily: 'Montserrat, sans-serif',
//       fontWeight: 500,
//       ...props.sx
//     }}
//   >
//     {children}
//   </Typography>
// );

// // Вынесем опции, чтобы использовать их для поиска лейбла
// const SELECT_OPTIONS = [
//   { value: '', label: 'Basic' },
//   { value: 'Flex', label: 'Flex' },
//   { value: 'Grid', label: 'Grid' },
//   { value: 'Position', label: 'Position' }
// ];

// export default function CustomSelectorManager({
//   selectors,
//   selectedState,
//   states,
//   targets,
//   setState,
//   addSelector,
//   removeSelector
// }: Omit<SelectorsResultProps, 'Container'>) {
//   const [editingSelector, setEditingSelector] = useState(null);
//   const [editValue, setEditValue] = useState('');

//   const addNewSelector = () => {
//     const next = selectors.length + 1;
//     addSelector({ name: `Class_name${next}`, label: `Class_name` });
//   };

//   const startEditing = (selector) => {
//     setEditingSelector(selector);
//     setEditValue(selector.getLabel());
//   };

//   const saveEdit = (selector) => {
//     if (editValue.trim() && editValue !== selector.getLabel()) {
//       selector.set('name', editValue.trim());
//       selector.set('label', editValue.trim());
//     }
//     setEditingSelector(null);
//     setEditValue('');
//   };

//   const cancelEdit = () => {
//     setEditingSelector(null);
//     setEditValue('');
//   };

//   const handleKeyPress = (e, selector) => {
//     if (e.key === 'Enter') {
//       saveEdit(selector);
//     } else if (e.key === 'Escape') {
//       cancelEdit();
//     }
//   };

//   const targetStr = targets.join(', ');

//   // ЛОГИКА ОПРЕДЕЛЕНИЯ ЛЕЙБЛА
//   // 1. Сначала ищем в наших кастомных опциях (Flex, Grid...)
//   // 2. Если нет, ищем в стейтах GrapesJS (hover, click...)
//   // 3. Иначе Basic
//   let currentLabel = 'Basic';

//   // Ищем в жестко заданных опциях
//   const customOption = SELECT_OPTIONS.find(
//     (opt) => opt.value === selectedState
//   );
//   if (customOption) {
//     currentLabel = customOption.label;
//   } else if (selectedState) {
//     // Ищем в GrapesJS states
//     const gjsState = states.find((s) => s.id === selectedState);
//     if (gjsState) {
//       currentLabel = gjsState.getName();
//     } else {
//       // Если стейт задан, но мы не знаем его имя - просто выводим ID
//       currentLabel = selectedState;
//     }
//   }

//   return (
//     <div
//       className='gjs-custom-selector-manager flex flex-col gap-2 text-left bg-[rgba(16,22,28,0.5)]'
//       style={{ padding: '0 16px' }}
//     >
//       <div className='flex items-center'>
//         <div className='flex gap-[28px] items-center'>
//           <TypographyMontserrat500
//             sx={{ fontSize: '16px', fontFamily: 'Montserrat, sans-serif' }}
//           >
//             Selectors
//           </TypographyMontserrat500>
//           <CustomSelect
//             maxWidth='202px'
//             options={SELECT_OPTIONS}
//             activeOption={{
//               value: selectedState || '',
//               label: currentLabel
//             }}
//             onChange={(option) => setState(option.value)}
//             placeholder='Basic'
//             size='sm'
//             color='secondary'
//             truncateLength={20}
//             className='hover:bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.1)]'
//             mainStyles={{
//               height: '34px',
//               width: '205px !important',
//               borderRadius: '6px',
//               border: 'none',
//               color: '#fff',
//               fontWeight: 500,
//               fontSize: '14px',
//               display: 'flex',
//               alignItems: 'center'
//             }}
//             icon={<OptionsOpenIcon />}
//           />
//         </div>
//       </div>
//       <div
//         className={cx(
//           'flex items-center gap-[16px] flex-wrap p-2 bg-black/30 rounded min-h-[45px]'
//         )}
//       >
//         {targetStr && (
//           <button
//             type='button'
//             onClick={addNewSelector}
//             className={cx('rounded px-2 py-1')}
//             style={{
//               width: '36px',
//               height: '36px',
//               background: 'rgba(65, 112, 255, 1)',
//               border: 'none',
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center'
//             }}
//           >
//             <svg
//               width='15'
//               height='14'
//               viewBox='0 0 15 14'
//               fill='none'
//               xmlns='http://www.w3.org/2000/svg'
//               style={{
//                 display: 'block'
//               }}
//             >
//               <path
//                 d='M7.25 0.75V13.25M13.5 7H1'
//                 stroke='white'
//                 strokeWidth='1.5'
//                 strokeLinecap='round'
//                 strokeLinejoin='round'
//               />
//             </svg>
//           </button>
//         )}
//         {selectors.map((selector) => (
//           <div
//             key={selector.toString()}
//             className='max-w-[300px] h-[34px] px-[12px] py-[7px] flex items-center gap-[2px] whitespace-nowrap bg-[rgba(16,22,28,0.5)] rounded border border-[rgba(255,255,255,0.15)]'
//           >
//             {editingSelector === selector ? (
//               <TextField
//                 value={editValue}
//                 onChange={(e) => setEditValue(e.target.value)}
//                 onKeyDown={(e) => handleKeyPress(e, selector)}
//                 onBlur={() => saveEdit(selector)}
//                 autoFocus
//                 size='small'
//                 variant='outlined'
//                 sx={{
//                   maxWidth: '300px',
//                   '& .MuiInputBase-input': {
//                     padding: '4px 8px',
//                     color: '#fff',
//                     fontSize: '14px',
//                     fontFamily: 'Montserrat, sans-serif'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'rgba(255,255,255,0.15)'
//                   }
//                 }}
//               />
//             ) : (
//               <>
//                 <div
//                   onDoubleClick={() => startEditing(selector)}
//                   style={{
//                     cursor: 'pointer',
//                     textOverflow: 'ellipsis',
//                     overflow: 'hidden',
//                     whiteSpace: 'nowrap',
//                     maxWidth: '260px'
//                   }}
//                 >
//                   {selector.getLabel()}
//                 </div>
//                 <button
//                   type='button'
//                   onClick={() => removeSelector(selector)}
//                   style={{ border: 'none' }}
//                 >
//                   <Icon
//                     size={0.7}
//                     path={mdiClose}
//                   />
//                 </button>
//               </>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
