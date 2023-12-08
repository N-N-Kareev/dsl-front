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
  Checkbox,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { ScriptTableRowInterface, titles } from './constants';
import { GroupIcon } from '@/public/icons/Group.icon';
import { ArrowLeftIcon } from '@/public/icons/ArrowLeft.icon';
import { PauseIcon } from '@/public/icons/Puse.icon';
import { StopIcon } from '@/public/icons/Stop.icon';

export const ScriptsTable = ({
  dataPage
}: {
  dataPage: ScriptTableRowInterface[] | null;
}): JSX.Element => {
  const [scripts, setScripts] = useState(dataPage);

  useEffect(() => {
    setScripts(dataPage);
  }, [dataPage]);

  const toggleEnableState = (index: number) => {
    if (scripts) {
      const updatedScripts = [...scripts];
      updatedScripts[index] = {
        ...updatedScripts[index],
        started: !updatedScripts[index].started
      };
      setScripts(updatedScripts);
    }
  };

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
            {scripts?.map((row, index) => {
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
                        href='/script_editor/logs'
                      >
                        {row.name}
                      </BlueLink>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled align='center'>{row.state}</TableCellStyled>
                  <TableCellStyled align='center'>
                    {row.startedDate}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {row.completedDate}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {row.modifiedDate}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {row.modifiedBy}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    <Checkbox
                      checked={row.started ? true : false}
                      inputProps={{ 'aria-label': 'controlled' }}
                      sx={{
                        color: '#FFF',
                        cursor: 'default'
                      }}
                    />
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '100px' }}
                  >
                    {row.started ? (
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <GreenButton disableTouchRipple={true}>
                          <PauseIcon />
                        </GreenButton>
                        <GreenButton
                          disableTouchRipple={true}
                          onClick={() => toggleEnableState(index)}
                        >
                          <StopIcon />
                        </GreenButton>
                      </Box>
                    ) : (
                      <GreenButton
                        disableTouchRipple={true}
                        onClick={() => toggleEnableState(index)}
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
////
