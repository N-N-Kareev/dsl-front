import {
  TextFieldConfCustom,
  TypographyMontserrat500
} from '@/src/styles/muiEditorStyles';
import { Grid, Stack } from '@mui/material';
import { Box } from '@mui/system';
import { useState } from 'react';
import { EnvVarsMocked } from './const';
import { EnvironmentVariableInterface } from './interfaces';
import EnvStackLayout from './EnvStackLayout';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { PlusIcon } from '@/public/icons/Plus.icon';

const ConfigurationEnvVariablesMode = () => {
  const [envVars, setEnvVars] =
    useState<EnvironmentVariableInterface[]>(EnvVarsMocked);

  return (
    <Stack sx={{ width: '100%' }}>
      <TypographyMontserrat500 fontSize={'14px'}>
        {'Additional parameters passed to script task on start'}
      </TypographyMontserrat500>
      <Grid
        sx={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '14px',
          marginTop: '24px'
        }}
      >
       <SimpleMUIButton isicon >
        <PlusIcon/>
      </SimpleMUIButton> 
        <Stack
          flexDirection={'column'}
          gap={'4px'}
        >
          {envVars.length !== 0 &&
            envVars.map((envVar, key) => (
               <EnvStackLayout
                key={key}
                id={key}
              />
            ))}
        </Stack>
      </Grid>
    </Stack>
  );
};

export default ConfigurationEnvVariablesMode;
