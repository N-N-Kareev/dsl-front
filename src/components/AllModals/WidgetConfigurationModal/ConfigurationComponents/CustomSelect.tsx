import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';

import {
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
  InputLabel
} from '@mui/material';
import { Box } from '@mui/system';
import { MouseEventHandler, forwardRef, useRef, useState } from 'react';
import { UseFormRegister } from 'react-hook-form';
import { Inputs } from './EditConfigurationComponents';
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

interface ActivitiesMenuProps extends UseFormRegister<Inputs> {
  menuItem: string[];
  selected: string;
}

export const CustomSelect = forwardRef((props: ActivitiesMenuProps, ref) => {
  const { selected, menuItem, onChange, ...other } = props;
  const selectRef = useRef<HTMLSelectElement>(null);
  const [open, setOpen] = useState(false);
  const handleLabelClick = () => {
    if (selectRef.current) {
      selectRef.current.click();
    }
  };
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
        onClick={handleLabelClick}
      >
        <OptionsOpenIcon />
      </Box>

      <Select
        defaultValue={selected}
        id='demo-simple-select'
        onChange={(e) => {
          onChange(e);
          setOpen(false);
        }}
        {...other}
        IconComponent={() => null}
        sx={selectStyle}
        MenuProps={{ ...MenuProps, onClick: () => setOpen(false) }}
        disableUnderline
        ref={selectRef}
        onClick={handleClick}
        open={open}
      >
        {menuItem.map((item, index) => (
          <MenuItem
            value={item}
            key={index}
            onClick={(e) => e.stopPropagation()}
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
