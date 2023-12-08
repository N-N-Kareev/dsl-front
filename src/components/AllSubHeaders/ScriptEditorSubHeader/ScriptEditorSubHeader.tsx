'use client';

import { Stack, Typography } from '@mui/material';
import { Box } from '@mui/system';
import ScriptEditorOptions from './Buttons/ScriptEditorOptions/ScriptEditorOptions';
import ScriptEditorCollaboration from './Buttons/ScriptEditorCollaboration/ScriptEditorCollaboration';
import { ButtonMediumRounded } from '@/src/styles/muiEditorStyles';
import ScriptEditorCopyBtn from './Buttons/ScriptEditorCopyBtn/ScriptEditorCopyBtn';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

const ScriptEditorSubHeader = ({ pageName }: { pageName: string }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Stack sx={{ flexDirection: 'row' }}>
        <Typography
          sx={{
            fontFamily: 'Montserrat',
            fontSize: '32px',
            fontWeight: '500',
            color: '#FFFFFF',
            marginRight: '42px'
          }}
        >
          {pageName}
        </Typography>
        <ScriptEditorOptions marginRight={'16px'} />
        <ScriptEditorCollaboration />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px'
          }}
        ></Box>
      </Stack>
      <Stack
        flexDirection={'row'}
        gap={'14px'}
      >
        <ScriptEditorCopyBtn isAvaliable={false} />
        <ButtonMediumRounded
          disableTouchRipple={true}
          primary={false}
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Back
          </TypographyMontserrat500>
        </ButtonMediumRounded>
        <ButtonMediumRounded
          disableTouchRipple={true}
          primary
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Save
          </TypographyMontserrat500>
        </ButtonMediumRounded>
      </Stack>
    </Box>
  );
};

export default ScriptEditorSubHeader;
