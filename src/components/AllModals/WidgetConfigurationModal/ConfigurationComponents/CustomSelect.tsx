import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';

import { FormControl, Select, MenuItem } from '@mui/material';
import { Box } from '@mui/system';
import { forwardRef, useState } from 'react';
import { UseFormRegister } from 'react-hook-form';
import {
  eventType,
  action,
  Component
} from '@/src/store/counter/componentSlice';
const MenuProps = {
  PaperProps: {
    style: {
      background: '#393D45'
    }
  }
};

const selectStyle = {
  background: '#D3D6E740',
  width: '100%',
  color: '#FFF',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontWeight: '500',
  lineHeight: '35px',
  borderRadius: '6px',
  pl: '12px',
  height: '34px'
};

const menuItemStyle = {
  display: 'flex',
  height: '30px',
  padding: '11px 0px 12px 24px',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontWeight: '500',
  color: '#FFF',

  lineHeight: '3',
  '&.Mui-selected:hover': {
    background: '#2A2B6B'
  },
  '&:hover, &.Mui-selected': {
    background: '#2A2B6B',
    backdropFilter: 'blur(2px)'
  },
  '&:hover::before, &.Mui-selected::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '8px',
    height: '100%',
    background: '#3D3AB8'
  }
};

interface ActivitiesMenuProps {
  menuItem: string[];
  selected: eventType | action | string;
  register?: UseFormRegister<Component>;
}

// eslint-disable-next-line react/display-name
export const CustomSelect = forwardRef((props: ActivitiesMenuProps, ref) => {
  const { selected, menuItem, ...other } = props;
  const [open, setOpen] = useState(false);

  const handleClick = (event: any) => {
    if (!event.target.className.includes('MuiModal-backdrop')) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };
  return (
    <FormControl
      variant='standard'
      fullWidth
      sx={{ position: 'relative' }}
    >
      <Box
        sx={{
          position: 'absolute',
          right: '5px',
          top: '6px',
          zIndex: 10,
          cursor: 'pointer'
        }}
        onClick={() => setOpen(true)}
      >
        <OptionsOpenIcon />
      </Box>

      <Select
        defaultValue={selected ?? ''}
        id='demo-simple-select'
        {...other}
        IconComponent={() => null}
        sx={selectStyle}
        MenuProps={{ ...MenuProps, onClick: () => setOpen(false) }}
        disableUnderline
        ref={ref}
        onClick={handleClick}
        open={open}
      >
        {menuItem.map((item, index) => (
          <MenuItem
            value={item}
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            sx={menuItemStyle}
            disableTouchRipple
          >
            {item}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
});
