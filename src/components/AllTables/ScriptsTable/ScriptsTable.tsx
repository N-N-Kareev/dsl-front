'use client';

import { useState, useEffect } from 'react';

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
import { titles } from './constants';
import { GroupIcon } from '@/public/icons/Group.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { formatedDateWithTime } from '@/src/helpers/formatedDateWithTime';
import { useRouter } from 'next/navigation';

export const ScriptsTable = ({
  scriptsPageData
}: {
  scriptsPageData: ScriptInterface[] | null;
}): JSX.Element => {
  const router = useRouter();

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft>Name</TableCellLeft>
              {titles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight align='right'></TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {scriptsPageData?.map((scriptItem, index) => {
              return (
                <TableRowStyled key={index}>
                  <TableCellStyled align='left'>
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
                        // onClick={() => {router.push(`/script_editor/logs?scriptId=${row.id}`)}}
                        href={sanitizePath(
                          `/script_editor/logs?scriptId=${scriptItem.id}`
                        )}
                      >
                        {scriptItem.name}
                      </BlueLink>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {scriptItem.containerStatus}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(scriptItem.createdTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(scriptItem.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(scriptItem.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {scriptItem.lastModifiedByName}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    <CustomCheckbox scriptItem={scriptItem} />
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '100px' }}
                  >
                    {scriptItem.containerStatus === 'STOP_ERROR' ? (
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
                          onClick={() => {}}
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
                          onClick={() => {}}
                        >
                          <PauseIcon />
                        </GreenButton>
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {}}
                        >
                          <StopIcon />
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
                          onClick={() => {}}
                        >
                          <PauseIcon />
                        </GreenButton>
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {}}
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
