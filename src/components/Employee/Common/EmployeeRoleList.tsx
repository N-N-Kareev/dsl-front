import { ThreeDots } from '@/public/icons/ThreeDots';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';
import { employeerFakeRoles, employeerFakeUsers } from '../FakeData';
import { EmployeeRowUser } from './EmployeeRowUser';
import { EmployeeRoleRow } from './EmployeeRoleRow';

export const EmployeeRoleList = () => {
  return (
    <TableContainer sx={{ width: '470px', borderRadius: '5px' }}>
      <TableStyled sx={{ tableLayout: 'fixed' }}>
        <TableHead>
          <TableRowStyled sx={{ width: '100%' }}>
            <TableCellStyled
              sx={{
                height: '44px',
                pl: '34px'
              }}
            >
              Role
            </TableCellStyled>
          </TableRowStyled>
        </TableHead>
        <TableBody>
          {employeerFakeRoles.map((item, index) => (
            <EmployeeRoleRow
              key={index}
              role={item}
            />
          ))}
        </TableBody>
      </TableStyled>
      <SimpleMUIButton
        sx={{ width: '470px', height: '44px', borderRadius: '0' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Add an employee
        </TypographyMontserrat500>
      </SimpleMUIButton>
    </TableContainer>
  );
};
