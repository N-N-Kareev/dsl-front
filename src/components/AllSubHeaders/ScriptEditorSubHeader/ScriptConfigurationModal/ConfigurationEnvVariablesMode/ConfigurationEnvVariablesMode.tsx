import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack } from '@mui/material';
import { useState } from 'react';
import { EnvVarsMocked } from './const';
import { EnvironmentVariableInterface } from './interfaces';
import EnvStackLayout from './EnvStackLayout';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { PlusIcon } from '@/public/icons/Plus.icon';

const ConfigurationEnvVariablesMode = () => {
  const [envVars, setEnvVars] = useState<EnvironmentVariableInterface[]>([]);

  const removeField = (index: number) => {
    const updatedFields = envVars.filter((_, i) => i !== index);
    setEnvVars(updatedFields);
  };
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
        <SimpleMUIButton
          isicon
          onClick={() => {
            setEnvVars([{ paramKey: '', paramValue: '' }, ...envVars]);
          }}
        >
          <PlusIcon />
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
                removeField={removeField}
              />
            ))}
        </Stack>
      </Grid>
    </Stack>
  );
};

export default ConfigurationEnvVariablesMode;
