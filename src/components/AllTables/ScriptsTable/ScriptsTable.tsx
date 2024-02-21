'use client';

import {
  BlueLink,
  GreenButton,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { GroupIcon } from '@/public/icons/Group.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { startScript } from '@/src/store/actions/startScript';
import { store } from '@/src/store/store';
import { pauseScript } from '@/src/store/actions/pauseScript';
import { stopScript } from '@/src/store/actions/stopScript';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import Link from 'next/link';

export const ScriptsTable = ({
  departmentId,
  scriptsPageData
}: {
  departmentId: string;
  scriptsPageData: ScriptInterface[] | null;
}): JSX.Element => {
  return (
    <TableWrapperBox sx={{ width: 'calc(100% - 80px)' }}>
      <TableContainer
        sx={{
          width: 'calc(100%)'
        }}
      >
        <TableStyled sx={{ borderSpacing: '0', width: '100%' }}>
          <TableHead sx={{ width: '100%' }}>
            <TableRowStyled
              sx={{
                width: '100%',
                height: '44px'
              }}
            >
              <TableCellLeft sx={{ width: '17.5%' }}>
                <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                  Name
                </TypographyMontserrat500>
              </TableCellLeft>
              <TableCellStyled
                align='center'
                sx={{ width: '12.5%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  State
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '12.5%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Started Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '12.5%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Completed Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{
                  width: '12.5%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Modified Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '12.5%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Modified by
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '7%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Group
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellRight
                align='right'
                sx={{ width: '6%' }}
              ></TableCellRight>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>
      <TableContainer
        sx={{
          height: 'calc(100vh - 376px)',
          width: '100%',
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
        <TableStyled sx={{ width: '100%' }}>
          <TableBody
            sx={{
              width: '100%'
            }}
          >
            {scriptsPageData?.map((scriptItem, index) => {
              return (
                <TableRowStyled
                  key={index}
                  sx={{ height: '64px', width: '100%' }}
                >
                  <TableCellStyled
                    align='left'
                    sx={{
                      width: '17.5%',
                      overflowX: 'clip'
                    }}
                  >
                    <Stack
                      flexDirection={'row'}
                      sx={{
                        width: '100%',
                        justifyContent: 'start',
                        alignItems: 'center',
                        gap: '8px',
                        paddingLeft: '32px'
                      }}
                    >
                      <GroupIcon />
                      {/* <BlueLink
                        padding='4px'
                        href={sanitizePath(
                          `/script_editor/logs?scriptId=${scriptItem.id}&departmentId=${departmentId}`
                        )}
                      >
                        {scriptItem.name}
                      </BlueLink> */}
                      <Link
                        href={sanitizePath(
                          `/script_editor/logs?scriptId=${scriptItem.id}&departmentId=${departmentId}`
                        )}
                        style={{ textDecoration: 'none' }}
                      >
                        <TypographyMontserrat500
                          sx={{
                            fontSize: '16px',
                            width: '100%',
                            color: '#4170FF'
                          }}
                          noWrap
                        >
                          {scriptItem.name}
                        </TypographyMontserrat500>
                      </Link>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12.5%' }}
                  >
                    <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                      {scriptItem.containerStatus
                        ? scriptItem.containerStatus
                        : '-'}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12.5%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedDate(scriptItem.createdTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedTime(scriptItem.createdTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12.5%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedDate(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedTime(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12.5%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedDate(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {formatedTime(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '12.5%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {scriptItem.lastModifiedByName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '7%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {scriptItem.groupName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '6%' }}
                  >
                    {scriptItem.containerStatus === 'STOPPING' ||
                    scriptItem.containerStatus === 'COMPLETE' ||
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
                    ) : scriptItem.containerStatus === 'STARTING' ? (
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
                    ) : scriptItem.containerStatus === 'PAUSING' ||
                      scriptItem.containerStatus === 'START_ERROR' ||
                      scriptItem.containerStatus === 'UNPAUSE_ERROR' ||
                      scriptItem.containerStatus === 'STOP_ERROR' ||
                      scriptItem.containerStatus === 'PAUSE_ERROR' ? (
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
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {
                            store.dispatch(stopScript(scriptItem.id));
                          }}
                        >
                          <StopIcon />
                        </GreenButton>
                      </Stack>
                    ) : null}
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
