import { sanitizePath } from '@/src/helpers/basePrefix';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  BlueLink,
  TableCellStyled,
  TableRowStyled
} from '@/src/styles/muiStyledGlobal';

interface MyProfileLogsListProps {
  name: string;
  date: string;
  action: string;
  blueAction?: string;
  path: string;
  employee?: string;
  isAllActivities?: boolean;
  seeEmployee?: boolean;
}
export const MyProfileLogsList = (props: MyProfileLogsListProps) => {
  const {
    name,
    date,
    action,
    blueAction,
    path,
    employee,
    isAllActivities,
    seeEmployee
  } = props;
  return (
    <TableRowStyled sx={{ width: '100%' }}>
      <TableCellStyled
        sx={{
          pl: '34px'
        }}
      >
        <BlueLink href={sanitizePath(path)}>
          <TypographyMontserrat500 sx={{ fontSize: '14px', color: '#4170FF' }}>
            {name}
          </TypographyMontserrat500>
        </BlueLink>
      </TableCellStyled>
      <TableCellStyled
        align='center'
        sx={{ width: '' }}
      >
        {date}
      </TableCellStyled>
      {isAllActivities && seeEmployee && (
        <TableCellStyled align='center'>{employee}</TableCellStyled>
      )}
      <TableCellStyled
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        align='center'
      >
        {action}
        &nbsp;
        <BlueLink sx={{ '&:hover': { cursor: 'pointer' } }}>
          <TypographyMontserrat500 sx={{ fontSize: '14px', color: '#4170FF' }}>
            {blueAction}
          </TypographyMontserrat500>
        </BlueLink>
      </TableCellStyled>
    </TableRowStyled>
  );
};
