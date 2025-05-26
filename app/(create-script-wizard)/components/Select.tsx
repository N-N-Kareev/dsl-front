import React, { useEffect } from 'react';
import { AddCircleOutlineIcon, ShevronDownIcon } from '../../../assets/icons';
import classNames from 'classnames';
import { Button } from './Button';
import clsx from 'clsx';

export interface OptionType {
  value: string;
  label: string;
}

export interface ExtendableType {
  label: string;
  onClick: () => void;
}

interface SelectProps {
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
  truncateLength?: number; // New prop to control truncation length
}

export const Select: React.FC<SelectProps> = ({
  options,
  activeOption,
  onChange = () => {},
  disabled,
  size = 'md',
  className,
  label,
  placeholder,
  extendable,
  color = 'secondary',
  onOpen,
  onClose,
  mainStyles,
  truncateLength = 5 // Default to 5 characters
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

  // Truncate the activeOption.label to the specified length and add ellipsis if needed
  const truncatedLabel = activeOption?.label
    ? activeOption.label.length > truncateLength
      ? `${activeOption.label.slice(0, truncateLength)}...`
      : activeOption.label
    : placeholder || 'Select option...';

  return (
    <div
      className={clsx('flex flex-col gap-1.5', className)}
      style={mainStyles}
    >
      {label && <div className='text-sm font-medium text-white'>{label}</div>}
      <div
        className={classNames(
          { 'opacity-50 pointer-events-none': disabled },
          'relative z-30'
        )}
      >
        <button
          className={classNames(
            {
              'rounded-b-md': !open,
              'h-[44px] py-3 text-sm': isMedium,
              'h-[36px] py-1.5 text-xs': isSmall,
              [primaryStyles]: color === 'primary',
              [secondaryStyles]: color === 'secondary',
              'text-white': true
            },
            'flex items-center justify-between gap-4 px-4 w-full rounded-t-md leading-none'
          )}
          type='button'
          onClick={onBodyOpenToggle}
        >
          <div
            className={classNames(
              {
                'h-[36px]': isSmall,
                'h-[44px]': isMedium
              },
              'text-left pl-4 pr-12'
            )}
            style={{ width: 'calc(100% - 44px)' }}
          >
            <span
              className={classNames({
                'leading-[36px]': isSmall,
                'leading-[44px]': isMedium,
                'text-white': true
              })}
            >
              {truncatedLabel}
            </span>
          </div>
          <div
            className={classNames(
              {
                'h-[36px] w-[36px]': isSmall,
                'h-[44px] w-[44px]': isMedium
              },
              'absolute top-0 right-0 flex justify-center items-center'
            )}
          >
            <ShevronDownIcon stroke='white' />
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
          className='fixed left-0 top-0 w-screen h-screen z-20'
          onClick={onCloseSelect}
        />
      )}
    </div>
  );
};
