import { FullScreenGreyIcon } from '@/public/icons/FullScreenGrey.icon';
import { InfoIcon } from '@/public/icons/Info.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  IconButtonWithoutBackground,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  WhiteIconButton
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Checkbox,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { dataBody } from './constants';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';

export const DataAccessTable = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        gap: '16px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '40px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
          Data Access
        </TypographyMontserrat500>
        <WhiteIconButton disableTouchRipple={true}>
          <FullScreenGreyIcon />
        </WhiteIconButton>
      </Stack>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '34px'
                }}
              >
                Object
              </TableCellStyled>
              <TableCellStyled align='right'>
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'end'
                  }}
                >
                  Read
                  <InfoIcon />
                </Stack>
              </TableCellStyled>
              <TableCellStyled align='right'>
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  Write
                  <InfoIcon />
                </Stack>
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataBody.map((item, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled sx={{ paddingLeft: item.padding }}>
                  <Stack
                    direction={'row'}
                    sx={{
                      gap: '8px',
                      alignItems: 'center'
                    }}
                  >
                    <IconButtonWithoutBackground disableTouchRipple={true}>
                      <ArrowUpIcon />
                    </IconButtonWithoutBackground>
                    {item.object}
                  </Stack>
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '40px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ paddingRight: '30px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </Stack>
  );
};
