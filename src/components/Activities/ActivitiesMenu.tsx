import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import {
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent
} from '@mui/material';
import { Box } from '@mui/system';
const MenuProps = {
  PaperProps: {
    style: {
      background: '#393D45'
    }
  }
};

const selectStyle = {
  background: 'rgba(16, 22, 28, 0.40)',
  width: '202px',
  color: '#FFF',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontWeight: '500',
  lineHeight: '35px',
  borderRadius: '6px',
  pl: '15px'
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
  selected: string;
  handleChange: (event: SelectChangeEvent) => void;
}

export const ActivitiesMenu = (props: ActivitiesMenuProps) => {
  const { selected, handleChange } = props;
  const selectedItem = [
    'All',
    'widgets',
    'dashboard',
    'pages',
    'scripts',
    'storage'
  ];
  return (
    <FormControl
      variant='standard'
      fullWidth
      sx={{ position: 'relative' }}
    >
      <Box sx={{ position: 'absolute', right: '10px', top: '10px' }}>
        <OptionsOpenIcon />
      </Box>

      <Select
        id='demo-simple-select'
        value={selected}
        onChange={handleChange}
        IconComponent={() => null}
        sx={selectStyle}
        MenuProps={MenuProps}
        disableUnderline
      >
        {selectedItem.map((item, index) => (
          <MenuItem
            value={item}
            key={index}
            sx={menuItemStyle}
            disableTouchRipple
          >
            {item}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
