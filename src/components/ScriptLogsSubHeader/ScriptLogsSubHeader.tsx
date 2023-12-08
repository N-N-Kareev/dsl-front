'use client';

import { useState } from 'react';
import { Stack } from '@mui/material';

import ScriptSetupButton from '../ScriptSetupButton/ScriptSetupButton';
import { RunBuildIcon } from '@/public/icons/RunBuild.icon';
import { PauseBuildIcon } from '@/public/icons/PauseBuild.icon';
import { DropBuildIcon } from '@/public/icons/DropBuild.icon';
import { ButtonMediumRounded } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

const ScriptLogsSubHeader = ({ pageName }: { pageName: string }) => {
  const [status, setStatus] = useState('COMPLETED');
  const [state, setState] = useState(0);
  const [dateByBuild, setDateByBuild] = useState(
    new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  );
  const [dateByUpdate, setDateByUpdate] = useState(
    new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  );

  return (
    <Stack
      direction={'column'}
      sx={{
        padding: '0 40px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          justifyContent: 'space-between',
          marginTop: '40px'
        }}
      >
        <TypographyMontserrat500
          sx={{
            fontSize: '32px'
          }}
        >
          {pageName}
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{
            gap: '14px'
          }}
        >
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
      </Stack>
      <Stack
        direction={'column'}
        sx={{
          height: '102px',
          marginTop: '43px',
          paddingTop: '30px',
          paddingLeft: '30px',
          background: 'rgba(16, 22, 28, 0.50)',
          borderRadius: '6px'
        }}
      >
        <Stack direction={'row'}>
          <TypographyMontserrat500
            sx={{
              fontSize: '14px'
            }}
          >
            {status}
          </TypographyMontserrat500>
          {state === 0 ? (
            <ScriptSetupButton
              children={RunBuildIcon()}
              action={() => setState(1)}
              styles={{
                marginLeft: '43px'
              }}
            />
          ) : state === 1 ? (
            <Stack direction={'row'}>
              <ScriptSetupButton
                children={PauseBuildIcon()}
                action={() => setState(2)}
                styles={{ marginLeft: '43px' }}
              />
              <ScriptSetupButton
                children={DropBuildIcon()}
                action={() => setState(0)}
                styles={{ marginLeft: '8px' }}
              />
            </Stack>
          ) : state === 2 ? (
            <Stack direction={'row'}>
              <ScriptSetupButton
                children={RunBuildIcon()}
                action={() => setState(1)}
                styles={{ marginLeft: '43px' }}
              />
              <ScriptSetupButton
                children={DropBuildIcon()}
                action={() => setState(0)}
                styles={{ marginLeft: '8px' }}
              />
            </Stack>
          ) : null}
        </Stack>
        <TypographyMontserrat500
          sx={{
            marginTop: '14px',
            fontSize: '14px',
            color: 'rgba(255, 255, 255, 0.15)'
          }}
        >
          Create at {dateByBuild} by wzadmin. Last updated at {dateByUpdate} by
          wzadmin.
        </TypographyMontserrat500>
      </Stack>
    </Stack>
  );
};

export default ScriptLogsSubHeader;
