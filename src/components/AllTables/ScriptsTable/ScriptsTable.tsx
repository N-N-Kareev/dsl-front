'use client';

import { useState } from 'react';

import {
  BlueLink,
  GreenButton,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { GroupIcon } from '@/public/icons/Group.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { useRouter } from 'next/navigation';
import { postScriptStartRequest } from '@/src/requests/postScriptStartRequest';
import { postScriptStopRequest } from '@/src/requests/postScriptStopRequest';
import { postScriptPauseRequest } from '@/src/requests/postScriptPauseRequest';
import { startScript } from '@/src/store/actions/startScript';
import { store } from '@/src/store/store';
import { pauseScript } from '@/src/store/actions/pauseScript';
import { stopScript } from '@/src/store/actions/stopScript';
import { formatedDate } from '@/src/helpers/formatedDate';

export const ScriptsTable = ({
  scriptsPageData
}: {
  scriptsPageData: ScriptInterface[] | null;
}): JSX.Element => {
  const router = useRouter();

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft sx={{ width: '16%' }}>Name</TableCellLeft>
              <TableCellStyled
                align='center'
                sx={{ width: '12%' }}
              >
                State
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '14%' }}
              >
                Started Date
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '14%' }}
              >
                Completed Date
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '14%' }}
              >
                Modified Date
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '14%' }}
              >
                Modified by
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '8%' }}
              >
                Enabled
              </TableCellStyled>
              <TableCellRight
                align='right'
                sx={{ width: '8%' }}
              ></TableCellRight>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>
      <TableContainer
        sx={{
          height: 'calc(100vh - 387px)',
          overflow: 'auto',

          '&::-webkit-scrollbar': {
            width: '4px'
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent'
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#D9D9D9',
            borderRadius: '8px'
          },
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(0,0,0,.1) transparent'
        }}
      >
        <TableStyled>
          <TableBody>
            {scriptsPageData?.map((scriptItem, index) => {
              return (
                <TableRowStyled key={index}>
                  <TableCellStyled
                    align='left'
                    sx={{ height: '64px', width: '16%' }}
                  >
                    <Stack
                      flexDirection={'row'}
                      sx={{
                        justifyContent: 'start',
                        alignItems: 'center',
                        marginLeft: '25px',
                        gap: '8px'
                      }}
                    >
                      <GroupIcon />
                      <BlueLink
                        padding='4px'
                        href={sanitizePath(
                          `/script_editor/logs?scriptId=${scriptItem.id}`
                        )}
                      >
                        {scriptItem.name}
                      </BlueLink>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12%' }}
                  >
                    {scriptItem.containerStatus
                      ? scriptItem.containerStatus
                      : '-'}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '14%' }}
                  >
                    {formatedDate(scriptItem.createdTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '14%' }}
                  >
                    {formatedDate(scriptItem.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '14%' }}
                  >
                    {formatedDate(scriptItem.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '14%' }}
                  >
                    {scriptItem.lastModifiedByName}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '8%' }}
                  >
                    <CustomCheckbox
                      scriptItem={scriptItem.containerStatus === 'COMPLETE'}
                    />
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '8%' }}
                  >
                    {scriptItem.containerStatus === 'STOP_ERROR' ||
                    !scriptItem.containerStatus ? (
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
                            store.dispatch(startScript(scriptItem.id));
                          }}
                        >
                          <ArrowLeftIcon />
                        </GreenButton>
                      </Stack>
                    ) : scriptItem.containerStatus === 'PAUSE_ERROR' ? (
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
                            store.dispatch(startScript(scriptItem.id));
                          }}
                        >
                          <PauseIcon />
                        </GreenButton>
                      </Stack>
                    ) : (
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
                            store.dispatch(pauseScript(scriptItem.id));
                          }}
                        >
                          <PauseIcon />
                        </GreenButton>
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {
                            store.dispatch(stopScript(scriptItem.id));
                          }}
                        >
                          <StopIcon />
                        </GreenButton>
                      </Stack>
                    )}
                  </TableCellStyled>
                </TableRowStyled>
              );
            })}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
