import { MenuItemTypography } from '@/src/styles/scriptEditorStyles';
import {
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { useState } from 'react';

const ScriptEditorSelect = () => {
  const [selectedModal, setSelectedModal] = useState<string>('Info');

  const handleChange = (event: SelectChangeEvent) => {
    setSelectedModal(event.target.value);
  };
  return (
    <FormControl
      sx={{
        width: '202px',
        borderRadius: '6px',
        backgroundColor: 'rgba(16, 22, 28, 0.40)',
      }}
    >
      <Select
        sx={{
          color: '#FFFFFF',
          '.MuiOutlinedInput-notchedOutline': { border: 0 },
          borderRadius: '6px',
        }}
        value={selectedModal}
        onChange={handleChange}
        displayEmpty
        inputProps={{ 'aria-label': 'scriptEditorSelect' }}
      >
        <MenuItem value={'Info'}>
          <MenuItemTypography>Info</MenuItemTypography>
        </MenuItem>
        <MenuItem value={'Configuration'}>
          <MenuItemTypography>Configuration</MenuItemTypography>
        </MenuItem>
        <MenuItem value={'Versions'}>
          <MenuItemTypography>Versions</MenuItemTypography>
        </MenuItem>
        <MenuItem value={'Remove'}>
          <MenuItemTypography>Remove</MenuItemTypography>
        </MenuItem>
      </Select>
    </FormControl>
  );
};

export default ScriptEditorSelect;
