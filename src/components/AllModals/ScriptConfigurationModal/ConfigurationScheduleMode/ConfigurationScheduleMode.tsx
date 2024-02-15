'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { Grid, Stack } from '@mui/material';
import ScheduleMenu from './ScheduleMenu';
import { useState } from 'react';

const ConfigurationScheduleMode = () => {
  const [menuOption, setMenuOption] = useState<string>('ONCE');

  return (
    <Stack
      flexDirection={'column'}
      sx={{ width: '100%' }}
    >
      <TypographyMontserrat500
        fontSize={'14px'}
        sx={{ marginBottom: '4px' }}
      >
        {'Execution'}
      </TypographyMontserrat500>
      <ScheduleMenu
        menuOption={menuOption}
        setMenuOption={setMenuOption}
      />

      {menuOption === 'RUN_BY_INTERVAL' && (
        <Grid
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            marginTop: '40px',
            width: '100%',
            columnGap: '19px'
          }}
        >
          <Stack
            flexDirection={'column'}
            gap={'6px'}
            sx={{ width: '100%' }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Day'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter...'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'6px'}
            sx={{ width: '100%' }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Hour'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter...'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'6px'}
            sx={{ width: '100%' }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Minute'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter...'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
        </Grid>
      )}
      {menuOption === 'CRON' && (
        <Stack
          flexDirection={'row'}
          sx={{ marginTop: '24px', width: '100%' }}
        >
          <TextFieldConfCustom
            placeholder='Enter...'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            multiline
            inputProps={{
              style: { minHeight: '100px', maxHeight: '100px', padding: '0' }
            }}
          />
        </Stack>
      )}
    </Stack>
  );
};

export default ConfigurationScheduleMode;
