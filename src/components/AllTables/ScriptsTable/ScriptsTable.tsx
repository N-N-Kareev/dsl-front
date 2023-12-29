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
  Table,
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
import { Script } from '@/src/store/counter/scriptsSlice';
import { formatedDateWithTime } from '@/src/helpers/formatedDateWithTime';

export const ScriptsTable = ({
  dataPage
}: {
  dataPage: Script[] | null;
}): JSX.Element => {
  const [activeScripts, setActiveScripts] = useState<string[]>([]);
  // const toggleEnableState = (index: number) => {
  //   if (scripts) {
  //     const updatedScripts = [...scripts];
  //     updatedScripts[index] = {
  //       ...updatedScripts[index],
  //       started: !updatedScripts[index].started
  //     };
  //     setScripts(updatedScripts);
  //   }
  // };

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled sx={{ borderSpacing: '0' }}>
          {' '}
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
            {dataPage?.map((row, index) => {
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
                        href={sanitizePath('/script_editor/logs')}
                      >
                        {row.name}
                      </BlueLink>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '12%' }}
                  >
                    COMPLETED
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '14%' }}
                  >
                    {formatedDateWithTime(row.createdTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '14%' }}
                  >
                    {formatedDateWithTime(row.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '14%' }}
                  >
                    {formatedDateWithTime(row.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '14%' }}
                  >
                    {row.lastModifiedByName}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ height: '64px', width: '8%' }}
                  >
                    <CustomCheckbox />
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '8%' }}
                  >
                    {activeScripts.includes(row.id) ? (
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {
                            const deletedScript = activeScripts.filter(
                              (id) => id !== row.id
                            );
                            setActiveScripts(deletedScript);
                          }}
                        >
                          <PauseIcon />
                        </GreenButton>
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => {
                            const deletedScript = activeScripts.filter(
                              (id) => id !== row.id
                            );
                            setActiveScripts(deletedScript);
                          }}
                        >
                          <StopIcon />
                        </GreenButton>
                      </Box>
                    ) : (
                      <GreenButton
                        disableTouchRipple={true}
                        onClick={() =>
                          setActiveScripts([...activeScripts, row.id])
                        }
                      >
                        <ArrowLeftIcon />
                      </GreenButton>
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
