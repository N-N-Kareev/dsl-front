'use client';

import { Stack } from '@mui/material';

import {
  BigGreyButton,
  BigLightBlueButton,
  GreenButton,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { startScriptOne } from '@/src/store/actions/startScriptOne';
import { store } from '@/src/store/store';
import { pauseScriptOne } from '@/src/store/actions/pauseScriptOne';
import { stopScriptOne } from '@/src/store/actions/stopScriptOne';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import { useRouter } from 'next/navigation';
import { sanitizePath } from '@/src/helpers/basePrefix';
const ScriptLogsSubHeader = ({
  pageName,
  scriptData,
  scriptId,
  departmentId
}: {
  pageName: string;
  scriptData: ScriptOne;
  scriptId: string | null;
  departmentId: string;
}) => {
  const router = useRouter();

  const created = `${formatedDate(scriptData.createdTimestamp)} ${formatedTime(
    scriptData.createdTimestamp
  )}`;
  const updated = `${formatedDate(
    scriptData.lastModifiedTimestamp
  )} ${formatedTime(scriptData.lastModifiedTimestamp)}`;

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
          {`${pageName} "${scriptData.name}"`}
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{
            gap: '14px'
          }}
        >
          <BigGreyButton
            disableTouchRipple={true}
            onClick={() => {
              router.push(
                sanitizePath(`/scripts?departmentId=${departmentId}`)
              );
            }}
          >
            Back
          </BigGreyButton>
          <BigLightBlueButton
            disableTouchRipple={true}
            onClick={() => {
              router.push(
                sanitizePath(
                  `/edit_script?scriptId=${scriptId}&departmentId=${departmentId}`
                )
              );
            }}
          >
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
              fontSize: '14px',
              marginRight: '24px'
            }}
          >
            {scriptData.containerStatus}
          </TypographyMontserrat500>
          {scriptData.containerStatus === 'STOPPING' ||
          scriptData.containerStatus === 'COMPLETE' ||
          !scriptData.containerStatus ? (
            <Stack
              flexDirection={'row'}
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <GreenButton
                disableTouchRipple={true}
                onClick={() => {
                  store.dispatch(startScriptOne(scriptData.id));
                }}
              >
                <ArrowLeftIcon />
              </GreenButton>
            </Stack>
          ) : scriptData.containerStatus === 'STARTING' ? (
            <Stack
              flexDirection={'row'}
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <GreenButton
                disableTouchRipple={true}
                onClick={() => {
                  store.dispatch(pauseScriptOne(scriptData.id));
                }}
              >
                <PauseIcon />
              </GreenButton>
              <GreenButton
                disableTouchRipple={true}
                onClick={() => {
                  store.dispatch(stopScriptOne(scriptData.id));
                }}
              >
                <StopIcon />
              </GreenButton>
            </Stack>
          ) : scriptData.containerStatus === 'PAUSING' ||
            scriptData.containerStatus === 'START_ERROR' ||
            scriptData.containerStatus === 'UNPAUSE_ERROR' ||
            scriptData.containerStatus === 'STOP_ERROR' ||
            scriptData.containerStatus === 'PAUSE_ERROR' ? (
            <Stack
              flexDirection={'row'}
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <GreenButton
                disableTouchRipple={true}
                onClick={() => {
                  store.dispatch(startScriptOne(scriptData.id));
                }}
              >
                <ArrowLeftIcon />
              </GreenButton>
              <GreenButton
                disableTouchRipple={true}
                onClick={() => {
                  store.dispatch(stopScriptOne(scriptData.id));
                }}
              >
                <StopIcon />
              </GreenButton>
            </Stack>
          ) : null}
        </Stack>
        <TypographyMontserrat500
          suppressHydrationWarning={true}
          sx={{
            marginTop: '14px',
            fontSize: '14px',
            color: '#FFFFFF80'
          }}
        >
          {`Created at ${created} by ${scriptData.createdByName}. Last updated at ${updated} by
          ${scriptData.lastModifiedByName}.`}
        </TypographyMontserrat500>
      </Stack>
    </Stack>
  );
};

export default ScriptLogsSubHeader;
