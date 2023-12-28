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
import { Script } from '@/src/store/counter/scriptsSlice';
import { formatedDateWithTime } from '@/src/helpers/formatedDateWithTime';
import { useRouter } from 'next/navigation';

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
            {dataPage?.map((row, index) => {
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
                          `/script_editor/logs?scriptId=${row.id}`
                        )}
                      >
                        {row.name}
                      </BlueLink>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled align='center'>COMPLETED</TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(row.createdTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(row.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {formatedDateWithTime(row.lastModifiedTimestamp)}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    {row.lastModifiedByName}
                  </TableCellStyled>
                  <TableCellStyled align='center'>
                    <CustomCheckbox />
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '100px' }}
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
