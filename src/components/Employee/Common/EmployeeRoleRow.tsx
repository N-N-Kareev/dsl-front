import { ThreeDots } from '@/public/icons/ThreeDots';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { TableRowStyled, TableCellStyled } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';

interface EmployeeRoleRowProps {
  role: string;
}
export const EmployeeRoleRow = (props: EmployeeRoleRowProps) => {
  const { role } = props;

  return (
    <TableRowStyled sx={{ width: '100%', mt: '4px' }}>
      <TableCellStyled sx={{ p: ' 0 34px', height: '64px' }}>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            {role}
          </TypographyMontserrat500>
          <SimpleMUIButton
            isicon
            verysmall
          >
            <ThreeDots />
          </SimpleMUIButton>
        </Stack>
      </TableCellStyled>
    </TableRowStyled>
  );
};
