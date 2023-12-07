import InfoIcon from '@/public/icons/scriptEditor/Info.icon';
import { CheckBox } from '@mui/icons-material';
import { Box, Checkbox, Typography } from '@mui/material';
import { Stack } from '@mui/system';

const ScriptEditorCollaboration = ({ checked }: { checked?: boolean }) => {
  return (
    <Stack sx={{ flexDirection: 'row', alignItems: 'center' }}>
      <Checkbox
        sx={{ color: '#41454c' }}
        size="medium"
        disableTouchRipple={true}
      />
      <Typography
        sx={{
          color: '#FFFFFF',
          fontFamily: 'Montserrat',
          fontSize: '16px',
          fontStyle: 'normal',
          fontWeight: '500',
          marginRight: '8px',
        }}
      >
        Collaboration
      </Typography>
      <InfoIcon />
    </Stack>
  );
};

export default ScriptEditorCollaboration;
