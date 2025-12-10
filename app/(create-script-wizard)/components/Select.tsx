import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import clsx from 'clsx';

import { selectStyles } from './componentsConfig';
import { OptionType, SelectProps } from './types';
import { SelectIcon } from './icons/Select';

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
  truncateLength = 15,
  onRename,
  extendable
}: SelectProps) => {
  const isSmall = size === 'sm';
  const isMedium = size === 'md';

  const [open, setOpen] = useState<boolean>(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const primaryStyles = 'bg-dsl-purple-700';
  const secondaryStyles = 'bg-white bg-opacity-10';

  const onCloseSelect = () => {
    setOpen(false);
    if (isEditing) cancelEdit();
  };

  const onChangeSelectOption = (option: OptionType) => {
    onChange(option);
    setOpen(false);
  };

  const onBodyOpenToggle = (e: React.MouseEvent) => {
    if (disabled) return;
    // Не открываем/закрываем список, если кликнули по полю ввода при редактировании
    if ((e.target as HTMLElement).tagName === 'INPUT') return;
    setOpen((prev) => !prev);
  };

  // Синхронизация значения инпута с текущей выбранной опцией
  useEffect(() => {
    if (activeOption) {
      setEditValue(activeOption.label || activeOption.name || '');
    }
  }, [activeOption]);

  // Автофокус при включении режима редактирования
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  // Колбэки на открытие/закрытие
  useEffect(() => {
    if (open && onOpen) {
      onOpen();
    } else if (!open && onClose) {
      onClose();
    }
  }, [open, onOpen, onClose]);

  const getMaxWidth = () => {
    if (typeof maxWidth === 'string') return maxWidth;
    return maxWidth?.md || '100%';
  };

  // --- Логика редактирования ---

  const handleDoubleClick = (e: React.MouseEvent) => {
    // Включаем редактирование только если передана функция onRename и есть что редактировать
    if (onRename && activeOption) {
      e.stopPropagation(); // Чтобы не сработало открытие/закрытие списка
      setIsEditing(true);
      setOpen(false); // Гарантированно закрываем список при редактировании
    }
  };

  const saveEdit = () => {
    if (onRename && editValue.trim() !== '') {
      onRename(editValue);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditValue(activeOption?.label || '');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const truncatedLabel =
    activeOption?.label || activeOption?.name
      ? (activeOption.label || '').length > truncateLength
        ? `${(activeOption.label || '').slice(0, truncateLength)}...`
        : activeOption.label
      : placeholder || 'Select option...';

  return (
    <div
      className={clsx('flex flex-col gap-1.5', className)}
      style={{
        ...mainStyles,
        maxWidth: getMaxWidth()
      }}
    >
      <style>{selectStyles}</style>
      {label && <div className='text-sm font-medium text-white'>{label}</div>}

      <div
        className={classNames(
          { 'opacity-50 pointer-events-none': disabled },
          'relative z-30 px-[0]',
          'w-full'
        )}
        style={{ maxWidth: getMaxWidth() }}
      >
        {/* ЗАМЕНА BUTTON НА DIV: Чтобы можно было вставить input.
            Семантически это по-прежнему кнопка (role="button") */}
        <div
          className={classNames(
            {
              'rounded-b-md': !open,
              'h-[36px] sm:h-[44px] py-2 sm:py-3 text-sm': isMedium,
              'h-[30px] sm:h-[34px] py-1.5 text-xs': isSmall,
              [primaryStyles]: color === 'primary',
              [secondaryStyles]: color === 'secondary',
              'text-white': true,
              'cursor-pointer': !isEditing, // Курсор "рука" только если не редактируем
              'ring-1 ring-blue-500': isEditing // Подсветка границ при редактировании
            },
            'flex items-center justify-between gap-2 sm:gap-4 px-[0px] w-full rounded-t-md leading-none transition-colors outline-none'
          )}
          onClick={onBodyOpenToggle}
          role='button'
          tabIndex={0}
        >
          <div
            className={classNames(
              {
                'h-[30px] sm:h-[34px]': isSmall,
                'h-[36px] sm:h-[44px]': isMedium
              },
              'text-left pl-3 sm:pl-4 pr-8 sm:pr-12 flex items-center'
            )}
            style={{ width: 'calc(100% - 40px)' }}
          >
            {isEditing ? (
              // --- ПОЛЕ ВВОДА ---
              <input
                ref={inputRef}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={saveEdit}
                onKeyDown={handleKeyDown}
                onClick={(e) => e.stopPropagation()} // Клик по инпуту не должен закрывать его
                className='bg-transparent text-white w-full border-none outline-none p-0 m-0 font-inherit h-full'
              />
            ) : (
              // --- ТЕКСТ (с обработчиком двойного клика) ---
              <span
                className={classNames(
                  {
                    'leading-[30px] sm:leading-[34px]': isSmall,
                    'leading-[36px] sm:leading-[44px]': isMedium,
                    'text-white': true
                  },
                  'text-xs sm:text-[14px] w-full block truncate select-none'
                )}
                onDoubleClick={handleDoubleClick}
                title={activeOption?.label} // Тултип с полным именем при наведении
              >
                {truncatedLabel}
              </span>
            )}
          </div>

          {/* Иконка стрелки (скрываем при редактировании, чтобы не мешала визуально) */}
          {!isEditing && (
            <div
              className={classNames(
                {
                  'h-[30px] w-[30px] sm:h-[34px] sm:w-[34px]': isSmall,
                  'h-[36px] w-[36px] sm:h-[44px] sm:w-[44px]': isMedium
                },
                'absolute top-0 right-[4px] sm:right-[8px] flex justify-center items-center pointer-events-none'
              )}
            >
              <span className={classNames('select-icon', { open })}>
                {icon || <SelectIcon />}
              </span>
            </div>
          )}
        </div>

        {/* --- ВЫПАДАЮЩИЙ СПИСОК --- */}
        {open && (
          <div className='border border-dsl-gray-800 absolute left-0 top-full flex flex-col pt-1 pb-2 bg-black selector-scroll-drop-down-list rounded-b-md overflow-hidden w-full max-h-60 overflow-y-auto z-50 shadow-xl'>
            {options.length === 0 ? (
              <div className='px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm text-gray-400'>
                No options available
              </div>
            ) : (
              options.map((option) => (
                <button
                  className={classNames(
                    {
                      'py-2': isSmall,
                      'py-2 sm:py-3': isMedium
                    },
                    'active-option flex px-4 sm:px-5 text-xs sm:text-sm text-white hover:bg-gray-800 w-full text-left transition-colors'
                  )}
                  type='button'
                  key={option.value + option.label}
                  onClick={() => onChangeSelectOption(option)}
                  onDoubleClick={option.onDoubleClick}
                >
                  {option.label}
                </button>
              ))
            )}

            {/* --- КНОПКА ДОБАВЛЕНИЯ НОВОЙ СТРАНИЦЫ (sticky footer) --- */}
            {extendable && (
              <div className='border-t border-gray-700 mt-1 pt-1 sticky bottom-0 bg-black'>
                <button
                  type='button'
                  className={classNames(
                    'w-full text-left px-4 sm:px-5 text-xs sm:text-sm text-blue-400 hover:bg-gray-800 hover:text-blue-300 transition-colors font-medium flex items-center gap-2',
                    isSmall ? 'py-2' : 'py-3'
                  )}
                  onClick={() => {
                    extendable.onClick();
                    setOpen(false); // Закрываем список после клика
                  }}
                >
                  {/* Иконка плюса */}
                  <span>+</span>
                  {/* {extendable.label} */}
                </button>
              </div>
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
