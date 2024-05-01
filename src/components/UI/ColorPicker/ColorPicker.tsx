import React from 'react';
import { Sketch } from '@uiw/react-color';
import classNames from 'classnames';

interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ onChange, value, position = 'bottom' }) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const topStyles = 'bottom-full left-1/2 -translate-x-1/2';
  const bottomStyles = 'top-full left-1/2 -translate-x-1/2';
  const leftStyles = 'right-full top-1/2 -translate-y-1/2';
  const rightStyles = 'left-full top-1/2 -translate-y-1/2';
  const topLeftStyles = 'bottom-full left-0';
  const topRightStyles = 'bottom-full right-0';
  const bottomLeftStyles = 'top-full left-0';
  const bottomRightStyles = 'top-full right-0';

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  const close = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        className="w-8 h-8 rounded-md border border-white box-content"
        onClick={toggle}
        style={{ backgroundColor: value }}
      ></button>
      {isOpen ? (
        <>
          <div
            className={classNames(
              {
                [topStyles]: position === 'top',
                [bottomStyles]: position === 'bottom',
                [leftStyles]: position === 'left',
                [rightStyles]: position === 'right',
                [topLeftStyles]: position === 'top-left',
                [topRightStyles]: position === 'top-right',
                [bottomLeftStyles]: position === 'bottom-left',
                [bottomRightStyles]: position === 'bottom-right',
              },
              'absolute z-50'
            )}
          >
            <Sketch color={value} onChange={(color) => onChange(color.hex)} />
          </div>
          <div className="fixed left-0 top-0 w-screen h-screen z-40" onClick={close}></div>
        </>
      ) : null}
    </div>
  );
};
