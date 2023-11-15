'use client';

import { Typography } from '@mui/material';
import { Box } from '@mui/system';
import ScriptEditorSelect from './Buttons/ScriptEditorOptions/ScriptEditorOptions';

const ScriptEditorSubHeader = ({
  pageName,
  selectedModal,
}: {
  pageName: string;
  selectedModal?: string;
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'start',
        // alignItems: 'center',
        padding: '42px 40px 43px 40px',
        gap: '42px',
      }}
    >
      <Typography
        sx={{
          fontFamily: 'Montserrat',
          fontSize: '32px',
          fontWeight: '500',
          color: '#FFFFFF',
        }}
      >
        {pageName}
      </Typography>
      <Typography></Typography>
      <ScriptEditorSelect />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '14px',
        }}
      ></Box>
    </Box>
  );
};

export default ScriptEditorSubHeader;
