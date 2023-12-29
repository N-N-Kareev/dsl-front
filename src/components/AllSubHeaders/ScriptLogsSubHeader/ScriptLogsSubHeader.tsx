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
import { formatedDateWithTime } from '@/src/helpers/formatedDateWithTime';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { postScriptStop } from '@/src/store/actions/postScriptStop';
import { postScriptStopRequest } from '@/src/requests/postScriptStopRequest';
import { postScriptPauseRequest } from '@/src/requests/postScriptPauseRequest';
import { postScriptStartRequest } from '@/src/requests/postScriptStartRequest';

const ScriptLogsSubHeader = ({
  pageName,
  scriptData
}: {
  pageName: string;
  scriptData: ScriptInterface;
}) => {
  // const handleScriptStop = async (scriptId: string) => {
  //   const statusCode = await postScriptStopRequest(scriptData.id);

  // };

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
            {scriptData.containerStatus}
          </TypographyMontserrat500>
          {scriptData.containerStatus === 'COMPLETE' && (
            <Stack
              flexDirection={'row'}
              sx={{ gap: '6px', marginLeft: '24px' }}
            >
              <GreenButton
                onClick={() => {
                  // postScriptPauseRequest(scriptData.id);
                }}
              >
                <PauseIcon />
              </GreenButton>
              <GreenButton
                onClick={() => {
                  // handleScriptStop(scriptData.id);
                  // postScriptStop(scriptData.id);
                }}
              >
                <StopIcon />
              </GreenButton>
            </Stack>
          )}
          {scriptData.containerStatus === 'STOP_ERROR' && (
            <Stack
              flexDirection={'row'}
              sx={{ gap: '6px', marginLeft: '24px' }}
            >
              <GreenButton
                onClick={() => {
                  // postScriptStartRequest(scriptData.id);
                }}
              >
                <ArrowLeftIcon />
              </GreenButton>
            </Stack>
          )}
          {scriptData.containerStatus === 'PAUSE_ERROR' && (
            <Stack
              flexDirection={'row'}
              sx={{ gap: '4px', marginLeft: '24px' }}
            >
              <GreenButton
                onClick={() => {
                  // postScriptPauseRequest(scriptData.id);
                }}
              >
                <PauseIcon />
              </GreenButton>
              <GreenButton
                onClick={() => {
                  // handleScriptStop(scriptData.id);
                }}
              >
                <StopIcon />
              </GreenButton>
            </Stack>
          )}
        </Stack>
        <TypographyMontserrat500
          sx={{
            marginTop: '14px',
            fontSize: '14px',
            color: '#FFFFFF26'
          }}
        >
          {`Created at ${formatedDateWithTime(
            scriptData.createdTimestamp
          )} by ${
            scriptData.createdByName
          }. Last updated at ${formatedDateWithTime(
            scriptData.createdTimestamp
          )} by
          ${scriptData.createdByName}.`}
        </TypographyMontserrat500>
      </Stack>
    </Stack>
  );
};

export default ScriptLogsSubHeader;
