'use client';

import { useState } from 'react';
import { Stack } from '@mui/material';

import ScriptSetupButton from '../../ScriptSetupButton/ScriptSetupButton';
import { RunBuildIcon } from '@/public/icons/RunBuild.icon';
import { DropBuildIcon } from '@/public/icons/DropBuild.icon';
import {
  BigGreyButton,
  BigLightBlueButton,
  GreenButton,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';

const ScriptLogsSubHeader = ({
  pageName,
  state,
  setState
}: {
  pageName: string;
  state: number;
  setState: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const [status, setStatus] = useState('COMPLETED');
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
        justifyContent: 'start'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          height: '10vh',
          justifyContent: 'space-between',
          alignItems: 'center'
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
          <BigGreyButton disableTouchRipple={true}>Back</BigGreyButton>
          <BigLightBlueButton disableTouchRipple={true}>
            Edit
          </BigLightBlueButton>
        </Stack>
      </Stack>
      <Stack
        direction={'column'}
        sx={{
          height: '10vh',
          paddingLeft: '30px',
          background: 'rgba(16, 22, 28, 0.50)',
          borderRadius: '6px',
          justifyContent: 'center'
        }}
      >
        <Stack
          direction={'row'}
          sx={{ alignItems: 'center' }}
        >
          <TypographyMontserrat500
            sx={{
              fontSize: '14px'
            }}
          >
            {status}
          </TypographyMontserrat500>
          {state === 0 ? (
            <GreenButton
              sx={{ marginLeft: '42px' }}
              onClick={() => setState(1)}
            >
              <ArrowLeftIcon />
            </GreenButton>
          ) : state === 1 ? (
            <Stack
              direction={'row'}
              sx={{ marginLeft: '42px', gap: '6px' }}
            >
              <GreenButton disableTouchRipple={true}>
                <PauseIcon />
              </GreenButton>
              <GreenButton
                disableTouchRipple={true}
                onClick={() => setState(0)}
              >
                <StopIcon />
              </GreenButton>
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
            color: '#FFFFFF26'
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
