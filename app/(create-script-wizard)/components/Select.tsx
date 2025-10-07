import React, { useEffect } from 'react';
import classNames from 'classnames';
import clsx from 'clsx';

export interface OptionType {
  value: string;
  label: string;
  name?: string;
  onDoubleClick?: () => void;
}

export interface ExtendableType {
  label: string;
  onClick: () => void;
}

interface SelectProps {
  maxWidth: string;
  options: OptionType[];
  onChange?: (option: OptionType) => void;
  activeOption?: OptionType;
  disabled?: boolean;
  size?: 'sm' | 'md';
  label?: string;
  placeholder?: string;
  extendable?: ExtendableType;
  className?: string;
  color?: 'primary' | 'secondary';
  onOpen?: () => void;
  onClose?: () => void;
  mainStyles?: React.CSSProperties;
  truncateLength?: number;
  icon?: React.ReactNode;
}

const SelectIcon: React.FC = () => (
  <svg
    width='20'
    height='20'
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M16.0879 7.38379L16.1299 7.41113C16.1665 7.4477 16.1754 7.50177 16.1572 7.54688L16.1299 7.58887L10.0879 13.6299C10.0514 13.6664 9.99819 13.6754 9.95312 13.6572L9.91113 13.6299L3.86914 7.58887C3.8326 7.55233 3.82364 7.49821 3.8418 7.45312L3.86914 7.41113C3.90568 7.37459 3.9598 7.36563 4.00488 7.38379L4.04688 7.41113L9.64648 13.0117L10 13.3652L10.3535 13.0117L15.9531 7.41113C15.9896 7.37493 16.043 7.36582 16.0879 7.38379Z'
      fill='#D9D9D9'
      stroke='#D9D9D9'
    />
  </svg>
);

const selectStyles = `
  .active-option {
    padding: 8px 20px !important;
    margin: 0 !important;
    text-indent: 0 !important;
    text-align: left !important;
    transform: none !important;
    transition: background-color 0.2s, color 0.2s;
    box-sizing: border-box;
    width: 100%;
  }
  .active-option:hover {
    background-color: rgba(42,43,107) !important;
    color: white !important;
    padding: 8px 20px !important;
    margin: 0 !important;
    text-indent: 0 !important;
    text-align: left !important;
    transform: none !important;
  }
  .select-icon {
    transition: transform 0.2s ease;
  }
  .select-icon.open {
    transform: rotate(180deg);
  }
`;

export const CustomSelect: React.FC<SelectProps> = ({
  maxWidth,
  options,
  activeOption,
  onChange = () => {},
  disabled,
  size = 'md',
  className,
  label,
  placeholder,
  color = 'secondary',
  onOpen,
  onClose,
  icon,
  mainStyles,
  truncateLength = 5
}: SelectProps) => {
  const isSmall = size === 'sm';
  const isMedium = size === 'md';

  const [open, setOpen] = React.useState<boolean>(false);

  const primaryStyles = 'bg-dsl-purple-700';
  const secondaryStyles = 'bg-white bg-opacity-10';

  const onCloseSelect = () => setOpen(false);
  const onChangeSelectOption = (option: OptionType) => {
    onChange(option);
    setOpen(false);
  };
  const onBodyOpenToggle = () => {
    console.log(
      'Select toggled - placeholder:',
      placeholder,
      'activeOption:',
      activeOption
    );
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    console.log(
      'Select useEffect - open:',
      open,
      'activeOption:',
      activeOption
    );
    if (open && onOpen) {
      onOpen();
    } else if (!open && onClose) {
      onClose();
    }
  }, [open, onOpen, onClose]);

  const truncatedLabel =
    activeOption?.label || activeOption?.name
      ? activeOption.label.length > truncateLength
        ? `${activeOption.label.slice(0, truncateLength)}...`
        : activeOption.label
      : placeholder || 'Select option...';

  return (
    <div
      className={clsx(
        'flex flex-col gap-1.5',
        className,
        `max-w-[${maxWidth}] !important`
      )}
      style={mainStyles}
    >
      <style>{selectStyles}</style>
      {label && <div className='text-sm font-medium text-white'>{label}</div>}
      <div
        className={classNames(
          { 'opacity-50 pointer-events-none': disabled },
          'relative z-30 px-[0]',
          'w-full'
        )}
        style={{ ...mainStyles, width: maxWidth }}
      >
        <button
          className={classNames(
            {
              'rounded-b-md': !open,
              'h-[44px] py-3 text-sm': isMedium,
              'h-[34px] py-1.5 text-xs': isSmall,
              [primaryStyles]: color === 'primary',
              [secondaryStyles]: color === 'secondary',
              'text-white': true
            },
            'flex items-center justify-between gap-4 px-[0px] w-full rounded-t-md leading-none'
          )}
          type='button'
          onClick={onBodyOpenToggle}
        >
          <div
            className={classNames(
              {
                'h-[34px]': isSmall,
                'h-[44px]': isMedium
              },
              'text-left pl-4 pr-12'
            )}
            style={{ width: 'calc(100% - 44px)' }}
          >
            <span
              className={classNames(
                {
                  'leading-[34px]': isSmall,
                  'leading-[44px]': isMedium,
                  'text-white': true
                },
                'text-[14px]'
              )}
            >
              {truncatedLabel}
            </span>
          </div>
          <div
            className={classNames(
              {
                'h-[34px] w-[34px]': isSmall,
                'h-[44px] w-[44px]': isMedium
              },
              'absolute top-0 right-[8px] flex justify-center items-center'
            )}
          >
            <span className={classNames('select-icon', { open })}>
              {icon || <SelectIcon />}
            </span>
          </div>
        </button>
        {open && (
          <div className='border border-dsl-gray-800 absolute left-0 top-full flex flex-col pt-1 pb-2 bg-black selector-scroll-drop-down-list rounded-b-md overflow-hidden w-full'>
            {options.length === 0 ? (
              <div className='px-5 py-3 text-sm text-gray-400'>
                No options available
              </div>
            ) : (
              options.map((option) => (
                <button
                  className={classNames(
                    {
                      'py-2': isSmall,
                      'py-3': isMedium
                    },
                    'active-option flex px-5 text-sm text-white hover:bg-gray-800'
                  )}
                  type='button'
                  key={option.value + option.label}
                  onClick={() => onChangeSelectOption(option)}
                  onDoubleClick={option.onDoubleClick} // Добавлен обработчик двойного клика
                >
                  {option.label}
                </button>
              ))
            )}
          </div>
        )}
      </div>
      {open && (
        <div
          className='fixed left-0 top-0 w-screen h-screen'
          onClick={onCloseSelect}
        />
      )}
    </div>
  );
};

// import React, { useEffect } from 'react';
// import classNames from 'classnames';
// import clsx from 'clsx';

// export interface OptionType {
//   value: string;
//   label: string;
//   name?: string;
// }

// export interface ExtendableType {
//   label: string;
//   onClick: () => void;
// }

// interface SelectProps {
//   maxWidth: string;
//   options: OptionType[];
//   onChange?: (option: OptionType) => void;
//   activeOption?: OptionType;
//   disabled?: boolean;
//   size?: 'sm' | 'md';
//   label?: string;
//   placeholder?: string;
//   extendable?: ExtendableType;
//   className?: string;
//   color?: 'primary' | 'secondary';
//   onOpen?: () => void;
//   onClose?: () => void;
//   mainStyles?: React.CSSProperties;
//   truncateLength?: number;
//   icon?: React.ReactNode;
// }

// const SelectIcon: React.FC = () => (
//   <svg
//     width='20'
//     height='20'
//     viewBox='0 0 20 20'
//     fill='none'
//     xmlns='http://www.w3.org/2000/svg'
//   >
//     <path
//       d='M16.0879 7.38379L16.1299 7.41113C16.1665 7.4477 16.1754 7.50177 16.1572 7.54688L16.1299 7.58887L10.0879 13.6299C10.0514 13.6664 9.99819 13.6754 9.95312 13.6572L9.91113 13.6299L3.86914 7.58887C3.8326 7.55233 3.82364 7.49821 3.8418 7.45312L3.86914 7.41113C3.90568 7.37459 3.9598 7.36563 4.00488 7.38379L4.04688 7.41113L9.64648 13.0117L10 13.3652L10.3535 13.0117L15.9531 7.41113C15.9896 7.37493 16.043 7.36582 16.0879 7.38379Z'
//       fill='#D9D9D9'
//       stroke='#D9D9D9'
//     />
//   </svg>
// );

// const selectStyles = `
//   .active-option {
//     padding: 8px 20px !important;
//     margin: 0 !important;
//     text-indent: 0 !important;
//     text-align: left !important;
//     transform: none !important;
//     transition: background-color 0.2s, color 0.2s;
//     box-sizing: border-box;
//     width: 100%;
//   }
//   .active-option:hover {
//     background-color: rgba(42,43, 107) !important;
//     color: white !important;
//     padding: 8px 20px !important;
//     margin: 0 !important;
//     text-indent: 0 !important;
//     text-align: left !important;
//     transform: none !important;
//   }
//   .select-icon {
//     transition: transform 0.2s ease;
//   }
//   .select-icon.open {
//     transform: rotate(180deg);
//   }
// `;

// export const CustomSelect: React.FC<SelectProps> = ({
//   maxWidth,
//   options,
//   activeOption,
//   onChange = () => {},
//   disabled,
//   size = 'md',
//   className,
//   label,
//   placeholder,
//   color = 'secondary',
//   onOpen,
//   onClose,
//   icon,
//   mainStyles,
//   truncateLength = 5
// }: SelectProps) => {
//   const isSmall = size === 'sm';
//   const isMedium = size === 'md';

//   const [open, setOpen] = React.useState<boolean>(false);

//   const primaryStyles = 'bg-dsl-purple-700';
//   const secondaryStyles = 'bg-white bg-opacity-10';

//   const onCloseSelect = () => setOpen(false);
//   const onChangeSelectOption = (option: OptionType) => {
//     onChange(option);
//     setOpen(false);
//   };
//   const onBodyOpenToggle = () => {
//     console.log(
//       'Select toggled - placeholder:',
//       placeholder,
//       'activeOption:',
//       activeOption
//     );
//     setOpen((prev) => !prev);
//   };

//   useEffect(() => {
//     console.log(
//       'Select useEffect - open:',
//       open,
//       'activeOption:',
//       activeOption
//     );
//     if (open && onOpen) {
//       onOpen();
//     } else if (!open && onClose) {
//       onClose();
//     }
//   }, [open, onOpen, onClose]);

//   const truncatedLabel =
//     activeOption?.label || activeOption?.name
//       ? activeOption.label.length > truncateLength
//         ? `${activeOption.label.slice(0, truncateLength)}...`
//         : activeOption.label
//       : placeholder || 'Select option...';

//   return (
//     <div
//       className={clsx(
//         'flex flex-col gap-1.5',
//         className,
//         `max-w-[${maxWidth}] !important`
//       )}
//       style={mainStyles}
//     >
//       <style>{selectStyles}</style>
//       {label && <div className='text-sm font-medium text-white'>{label}</div>}
//       <div
//         className={classNames(
//           { 'opacity-50 pointer-events-none': disabled },
//           'relative z-30 px-[0]',
//           'w-full'
//         )}
//         style={{ ...mainStyles, width: maxWidth }}
//       >
//         <button
//           className={classNames(
//             {
//               'rounded-b-md': !open,
//               'h-[44px] py-3 text-sm': isMedium,
//               'h-[34px] py-1.5 text-xs': isSmall,
//               [primaryStyles]: color === 'primary',
//               [secondaryStyles]: color === 'secondary',
//               'text-white': true
//             },
//             'flex items-center justify-between gap-4 px-[0px] w-full rounded-t-md leading-none'
//           )}
//           type='button'
//           onClick={onBodyOpenToggle}
//         >
//           <div
//             className={classNames(
//               {
//                 'h-[34px]': isSmall,
//                 'h-[44px]': isMedium
//               },
//               'text-left pl-4 pr-12'
//             )}
//             style={{ width: 'calc(100% - 44px)' }}
//           >
//             <span
//               className={classNames(
//                 {
//                   'leading-[34px]': isSmall,
//                   'leading-[44px]': isMedium,
//                   'text-white': true
//                 },
//                 'text-[14px]'
//               )}
//             >
//               {truncatedLabel}
//             </span>
//           </div>
//           <div
//             className={classNames(
//               {
//                 'h-[34px] w-[34px]': isSmall,
//                 'h-[44px] w-[44px]': isMedium
//               },
//               'absolute top-0 right-[8px] flex justify-center items-center'
//             )}
//           >
//             <span className={classNames('select-icon', { open })}>
//               {icon || <SelectIcon />}
//             </span>
//           </div>
//         </button>
//         {open && (
//           <div className='border border-dsl-gray-800 absolute left-0 top-full flex flex-col pt-1 pb-2 bg-black selector-scroll-drop-down-list rounded-b-md overflow-hidden w-full'>
//             {options.length === 0 ? (
//               <div className='px-5 py-3 text-sm text-gray-400'>
//                 No options available
//               </div>
//             ) : (
//               options.map((option) => (
//                 <button
//                   className={classNames(
//                     {
//                       'py-2': isSmall,
//                       'py-3': isMedium
//                     },
//                     'active-option flex px-5 text-sm text-white hover:bg-gray-800'
//                   )}
//                   type='button'
//                   key={option.value + option.label}
//                   onClick={() => onChangeSelectOption(option)}
//                 >
//                   {option.label}
//                 </button>
//               ))
//             )}
//           </div>
//         )}
//       </div>
//       {open && (
//         <div
//           className='fixed left-0 top-0 w-screen h-screen'
//           onClick={onCloseSelect}
//         />
//       )}
//     </div>
//   );
// };
