import { sanitizePath } from '@/src/helpers/basePrefix';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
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
    <TableRowStyled
      sx={{
        width: '100%',
        height: '64px'
      }}
    >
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
      <TableCellStyled align='center'>
        <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
          {formatedDate(date)}
        </TypographyMontserrat500>
        <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
          {formatedTime(date)}
        </TypographyMontserrat500>
      </TableCellStyled>
      {isAllActivities && seeEmployee && (
        <TableCellStyled align='center'>{employee}</TableCellStyled>
      )}
      <TableCellStyled align='center'>
        <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
          {action}&nbsp;
        </TypographyMontserrat500>

        <BlueLink sx={{ '&:hover': { cursor: 'pointer' } }}>
          <TypographyMontserrat500 sx={{ fontSize: '14px', color: '#4170FF' }}>
            {blueAction}
          </TypographyMontserrat500>
        </BlueLink>
      </TableCellStyled>
    </TableRowStyled>
  );
};
