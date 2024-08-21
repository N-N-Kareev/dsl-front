import { useEffect, useState } from 'react';
import { CheckboxCheckedIcon } from '@/public/icons/CheckboxChecked.icon';
import { CheckboxUncheckedIcon } from '@/public/icons/CheckboxUnchecked.icon';
import { NewCheckboxProps } from './NewCheckbox.props';

export const NewCheckbox = ({
  activeCheckbox,
  ...props
}: NewCheckboxProps): JSX.Element => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(activeCheckbox);
  }, [activeCheckbox]);

  return (
    <div
      {...props}
      role='button'
      onClick={() => setActive(!active)}
    >
      {active ? <CheckboxCheckedIcon /> : <CheckboxUncheckedIcon />}
    </div>
  );
};
