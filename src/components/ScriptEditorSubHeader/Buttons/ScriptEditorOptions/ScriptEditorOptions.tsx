import { MenuItemTypography } from '@/src/styles/scriptEditorStyles';
import {
  Button,
  Box,
  FormControl,
  FormHelperText,
  Menu,
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { useState } from 'react';

const ScriptEditorSelect = () => {
  const [selectedModal, setSelectedModal] = useState<string>('Info');

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    // <Button
    //   id=""
    //   sx={{
    //     width: '202px',
    //     borderRadius: '6px',
    //     // backgroundColor: 'rgba(16, 22, 28, 0.40)',
    //     backgroundColor: 'red',
    //   }}
    // >
    //   <Select
    //     sx={{
    //       color: '#FFFFFF',
    //       '.MuiOutlinedInput-notchedOutline': { border: 0 },
    //       borderRadius: '6px',
    //     }}
    //     value={selectedModal}
    //     onChange={handleChange}
    //     displayEmpty
    //     inputProps={{ 'aria-label': 'scriptEditorSelect' }}
    //   >
    //     <MenuItem value={'Info'}>
    //       <MenuItemTypography>Info</MenuItemTypography>
    //     </MenuItem>
    //     <MenuItem value={'Configuration'}>
    //       <MenuItemTypography>Configuration</MenuItemTypography>
    //     </MenuItem>
    //     <MenuItem value={'Versions'}>
    //       <MenuItemTypography>Versions</MenuItemTypography>
    //     </MenuItem>
    //     <MenuItem value={'Remove'}>
    //       <MenuItemTypography>Remove</MenuItemTypography>
    //     </MenuItem>
    //   </Select>
    // </Button>
    <Box>
      {' '}
      <Button
        id="scriptEditorOptions-btn"
        onClick={handleClick}
        aria-controls={open ? 'scriptEditorOptions-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
      >
        Options
      </Button>
      <Menu
        id="scriptEditorOptions-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{ 'aria-labelledby': 'scriptEditorOptions-btn' }}
      >
        <MenuItem onClick={handleClose}>Info</MenuItem>
        <MenuItem onClick={handleClose}>Configuration</MenuItem>
        <MenuItem onClick={handleClose}>Versions</MenuItem>
        <MenuItem onClick={handleClose}>Remove</MenuItem>
      </Menu>
    </Box>
  );
};

export default ScriptEditorSelect;
