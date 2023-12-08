import {
  TableStyled,
  TableRowStyled,
  TableCellStyled
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';
import { EmployeeRowUser } from './EmployeeRowUser';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { employeerFakeUsers } from '../FakeData';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';

interface EmployeeTableProps {
  openModal: (value: boolean) => void;
  value: boolean;
  searchValue: string;
}

export const EmployeeTable = ({
  openModal,
  value,
  searchValue
}: EmployeeTableProps) => {
  return (
    <TableContainer sx={{ minWidth: '65%', borderRadius: '5px', pr: '14px' }}>
      <TableStyled sx={{ tableLayout: 'fixed' }}>
        <TableHead>
          <TableRowStyled sx={{ width: '100%' }}>
            <TableCellStyled
              sx={{
                height: '44px',
                pl: '34px',
                borderRadius: '6px 0 0 0'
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
                height: '44px',
                borderRadius: '0 6px 0 0'
              }}
            >
              Role
            </TableCellStyled>
          </TableRowStyled>
        </TableHead>
        <TableBody>
          {employeerFakeUsers
            .filter((item) => {
              const lowerCase = item.name.toLowerCase();
              const search = searchValue.toLowerCase();
              return lowerCase.includes(search);
            })
            .map((item, index) => (
              <EmployeeRowUser
                key={index}
                {...item}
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
