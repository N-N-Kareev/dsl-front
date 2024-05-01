import React from 'react';
import classNames from 'classnames';
import {IconType} from "@/src/models/IWidgetTemplate";

export type ButtonProps = {
  icon?: IconType;
  children?: string;
  color?: 'primary' | 'secondary' | 'dark';
  disabled?: boolean;
  size?: 'sm' | 'md';
  align?: 'left' | 'center' | 'right';
  fitContent?: boolean;
  fontWeight?: 'normal' | 'semibold' | 'bold';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  icon,
  children,
  disabled,
  color = 'primary',
  size = 'md',
  align = 'center',
  fitContent = false,
  fontWeight = 'normal',
  ...props
}) => {
  const isPrimary = color === 'primary';
  const isSecondary = color === 'secondary';
  const isDark = color === 'dark';
  const isSmall = size === 'sm';
  const isMedium = size === 'md';
  const isNormal = fontWeight === 'normal';
  const isSemibold = fontWeight === 'semibold';
  const isBold = fontWeight === 'bold';

  if (!children && icon) {
    fitContent = true;
  }

  const Icon = icon;

  return (
    <button
      {...props}
      className={classNames(
        {
          'justify-start text-left': align === 'left',
          'justify-center text-center': align === 'center',
          'justify-end text-right': align === 'right',
          'min-w-32 w-full': !fitContent,
          'p-1 text-sm': isSmall || (isMedium && !children),
          'p-2.5': isMedium && children,
          'font-normal': isNormal,
          'font-semibold': isSemibold,
          'font-bold': isBold,
          'bg-dsl-purple-700 hover:bg-dsl-purple-600 active:bg-dsl-purple-500': isPrimary,
          'bg-dsl-gray-600 hover:bg-dsl-gray-500 active:bg-dsl-gray-400': isSecondary,
          'text-dsl-gray-100 bg-black hover:bg-dsl-purple-600 active:bg-dsl-purple-500': isDark,
          'opacity-50 pointer-events-none': disabled,
        },
        'flex items-center gap-2 rounded-md'
      )}
    >
      {Icon ? <Icon className="text-white" width={size === 'md' ? 32 : 24} height={size === 'md' ? 32 : 24} /> : null}
      {children}
    </button>
  );
};
