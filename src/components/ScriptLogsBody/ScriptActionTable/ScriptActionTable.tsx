import {
  Button,
  IconButton,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { useState } from 'react';
import { EyeButtonIcon } from '@/public/icons/EyeButton.icon';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { actions, tableBody, tableHeaders } from './constants';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  IconButtonWithoutBackground,
  TableCellLeft,
  TableCellRight,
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
                <TableHead>
                  <TableRowStyled>
                    <TableCellLeft sx={{ width: '200px' }}>{`${item.slice(
                      0,
                      -1
                    )} Name`}</TableCellLeft>
                    {tableHeaders.map((item, index) => (
                      <TableCellStyled
                        key={index}
                        align='center'
                      >
                        {item}
                      </TableCellStyled>
                    ))}
                    {/* <TableCellRight></TableCellRight> */}
                  </TableRowStyled>
                </TableHead>
                <TableBody>
                  <TableRowStyled>
                    <TableCellStyled sx={{ paddingLeft: '35px' }}>
                      {`${item.slice(0, -1)}${tableBody.name}`}
                    </TableCellStyled>
                    <TableCellStyled align='center'>
                      {tableBody.method}
                    </TableCellStyled>
                    <TableCellStyled align='center'>
                      {tableBody.parameters}
                    </TableCellStyled>
                    <TableCellStyled
                      align='center'
                      sx={{ whiteSpace: 'pre', textAlign: 'center' }}
                    >
                      {tableBody.credentials}
                    </TableCellStyled>
                    {/* <TableCellStyled align='center'>
                      <Stack
                        direction={'row'}
                        sx={{ gap: '6px', alignItems: 'center' }}
                      >
                        <IconButton
                          disableTouchRipple
                          onClick={() => setOpen(true)}
                        >
                          <EyeButtonIcon />
                        </IconButton>
                        <Button
                          sx={{
                            width: '128px',
                            height: '24px',
                            borderRadius: '3px',
                            backgroundColor: '#4170FF',
                            textTransform: 'initial',
                            '&:active': { backgroundColor: '#6188FF' },
                            '&:hover': { backgroundColor: '#547FFF' }
                          }}
                          disableTouchRipple={true}
                        >
                          <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
                            Cancel action
                          </TypographyMontserrat500>
                        </Button>
                      </Stack>
                    </TableCellStyled> */}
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
