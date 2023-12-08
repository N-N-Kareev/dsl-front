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
      sx={{
        minWidth: '35%'
      }}
    >
      <TableStyled
        sx={{
          tableLayout: 'fixed',
          borderRadius: '6px 6px 0px 0px',
          flexGrow: 1
        }}
      >
        <TableHead>
          <TableRowStyled>
            <TableCellStyled
              sx={{
                height: '44px',
                pl: '34px',
                borderRadius: '6px 6px 0 0'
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
        sx={{ width: '100%', height: '44px', borderRadius: '0 0 6px 6px' }}
        onClick={() => openModal(!value)}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Add an employee
        </TypographyMontserrat500>
      </SimpleMUIButton>
    </TableContainer>
  );
};
