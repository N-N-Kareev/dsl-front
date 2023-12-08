import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';
import { employeerFakeRoles } from '../FakeData';
import { EmployeeRoleRow } from './EmployeeRoleRow';

interface EmployeeRowProps {
  openModal: (value: boolean) => void;
  value: boolean;
}

export const EmployeeRoleList = ({ openModal, value }: EmployeeRowProps) => {
  return (
    <TableContainer
      sx={{ minWidth: '470px', maxWidth: '35%', borderRadius: '5px' }}
    >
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
        sx={{ width: '100%', height: '44px', borderRadius: '0' }}
        onClick={() => openModal(!value)}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Add an employee
        </TypographyMontserrat500>
      </SimpleMUIButton>
    </TableContainer>
  );
};
