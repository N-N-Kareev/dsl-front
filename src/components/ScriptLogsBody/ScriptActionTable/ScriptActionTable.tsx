'use client';

import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { useState } from 'react';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { actions, tableBody, tableHeaders } from './constants';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  IconButtonWithoutBackground,
  TableCellLeft,
  TableCellStyled,
  TableRowStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import { ScriptWidgetModal } from '../ScriptModal/ScriptWidgetModal';

const ScriptActionTable = () => {
  const [openActions, setOpenActions] = useState<number[]>([0, 1, 2]);
  const [open, setOpen] = useState(false);
  return (
    <Stack
      direction={'column'}
      sx={{
        alignItems: 'start',
        gap: '19px',
        width: '100%',
        height: '100%',
        marginBottom: '-20px',
        paddingBottom: '14px'
      }}
    >
      <ScriptWidgetModal
        openModal={open}
        handleClose={() => setOpen((prev) => !prev)}
      />
      {actions.map((item, index) => (
        <Stack
          key={index}
          direction={'column'}
          sx={{ width: '100%', gap: '14px' }}
        >
          <Stack
            direction={'row'}
            sx={{ gap: '6px', width: '100%' }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {item}
            </TypographyMontserrat500>
            <IconButtonWithoutBackground
              disableTouchRipple={true}
              onClick={() => {
                if (openActions.includes(index)) {
                  setOpenActions(
                    openActions.filter((element) => element !== index)
                  );
                } else {
                  setOpenActions([...openActions, index]);
                }
              }}
            >
              {openActions.includes(index) ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon />
              )}
            </IconButtonWithoutBackground>
          </Stack>
          {openActions.includes(index) && (
            <TableContainer>
              <TableStyled>
                <TableHead sx={{ height: '44px' }}>
                  <TableRowStyled>
                    <TableCellLeft
                      sx={{ width: '200px', borderRadius: '6px 0 0 0' }}
                    >
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {`${item.slice(0, -1)} Name`}
                      </TypographyMontserrat500>
                    </TableCellLeft>
                    {tableHeaders.map((item, index) => (
                      <TableCellStyled
                        key={index}
                        align='center'
                        sx={{
                          borderRadius: index === 2 ? '0 6px 0 0' : ''
                        }}
                      >
                        <TypographyMontserrat500 fontSize={'16px'}>
                          {item}
                        </TypographyMontserrat500>
                      </TableCellStyled>
                    ))}
                  </TableRowStyled>
                </TableHead>
                <TableBody sx={{ height: '64px' }}>
                  <TableRowStyled>
                    <TableCellStyled sx={{ paddingLeft: '35px' }}>
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {`${item.slice(0, -1)}${tableBody.name}`}
                      </TypographyMontserrat500>
                    </TableCellStyled>
                    <TableCellStyled align='center'>
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {tableBody.method}
                      </TypographyMontserrat500>
                    </TableCellStyled>
                    <TableCellStyled align='center'>
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {tableBody.parameters}
                      </TypographyMontserrat500>
                    </TableCellStyled>
                    <TableCellStyled
                      align='center'
                      sx={{ whiteSpace: 'pre', textAlign: 'center' }}
                    >
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {tableBody.credentials}
                      </TypographyMontserrat500>
                    </TableCellStyled>
                  </TableRowStyled>
                </TableBody>
              </TableStyled>
            </TableContainer>
          )}
        </Stack>
      ))}
    </Stack>
  );
};

export default ScriptActionTable;
