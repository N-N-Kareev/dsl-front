import { useEffect, useState } from 'react';
import { CheckboxCheckedIcon } from '@/public/icons/CheckboxChecked.icon';
import { CheckboxUncheckedIcon } from '@/public/icons/CheckboxUnchecked.icon';
import { NewCheckboxProps } from './NewCheckbox.props';

export const NewCheckbox = ({
  activeCheckbox,
  name,
  ...props
}: NewCheckboxProps): JSX.Element => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(activeCheckbox);
  }, [activeCheckbox]);

  return (
    <div
      {...props}
      // role='button'
      // onClick={() => setActive(!active)}
      style={{ position: 'relative' }}
    >
      <label
        htmlFor={name}
        className='new-checkbox_label'
      >
        {active ? <CheckboxCheckedIcon /> : <CheckboxUncheckedIcon />}
      </label>
      <input
        id={name}
        type='checkbox'
        checked={active}
        onChange={(e) => {
          e.stopPropagation();
          setActive(!active);
        }}
      />
    </div>
  );
};
