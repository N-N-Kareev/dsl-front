import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TableStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import {
  TableContainer,
  TableHead,
  TableBody,
  Box,
  Stack
} from '@mui/material';
import { employeerFakeRoles } from '../FakeData';
import { EmployeeRoleRow } from './EmployeeRoleRow';
import { PlusIcon } from '@/public/icons/Plus.icon';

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
          borderRadius: '6px 6px 0px 0px'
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
              List of roles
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
      <MediumMUIButton
        sx={{ width: '100%', height: '44px', borderRadius: '0 0 6px 6px' }}
        onClick={() => openModal(!value)}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          gap={'8px'}
        >
          <PlusIcon />

          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Add a role
          </TypographyMontserrat500>
        </Stack>
      </MediumMUIButton>
    </TableContainer>
  );
};
