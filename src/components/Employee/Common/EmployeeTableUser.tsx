import {
  TableStyled,
  TableRowStyled,
  TableCellStyled
} from '@/src/styles/muiStyledGlobal';
import {
  TableContainer,
  TableHead,
  TableBody,
  Box,
  Stack
} from '@mui/material';
import { EmployeeRowUser } from './EmployeeRowUser';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { employeerFakeUsers } from '../FakeData';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';

export const EmployeeTable = () => {
  return (
    <TableContainer sx={{ width: '1046px', borderRadius: '5px' }}>
      <TableStyled sx={{ tableLayout: 'fixed' }}>
        <TableHead>
          <TableRowStyled sx={{ width: '100%' }}>
            <TableCellStyled
              sx={{
                height: '44px',
                pl: '34px'
              }}
            >
              Name
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px'
              }}
            >
              Creation Date
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px'
              }}
            >
              Expiration Date
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px'
              }}
            >
              Role
            </TableCellStyled>
          </TableRowStyled>
        </TableHead>
        <TableBody>
          {employeerFakeUsers.map((item, index) => (
            <EmployeeRowUser
              key={index}
              {...item}
            />
          ))}
        </TableBody>
      </TableStyled>
      {/* <Stack
        direction={'row'}
        sx={{ width: '100%', mt: '4px', background: 'rgba(16, 22, 28, 0.50))' }}
      >
        <Box>
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            name
          </TypographyMontserrat500>
        </Box>
        <Box>
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            creationDate
          </TypographyMontserrat500>
        </Box>
        <Box>
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            expiredDate
          </TypographyMontserrat500>
        </Box>
        <Box>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
            sx={{ width: '80%' }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              Role
            </TypographyMontserrat500>
          </Stack>
        </Box>
      </Stack> */}
      <SimpleMUIButton
        sx={{ width: '1046px', height: '44px', borderRadius: '0' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Add an employee
        </TypographyMontserrat500>
      </SimpleMUIButton>
    </TableContainer>
  );
};
