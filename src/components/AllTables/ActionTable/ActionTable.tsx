import { DataTable } from '@/app/widget_action/interface';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  BlueLink,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { MyProfileLogsList } from '../../MyProfile/Common/MyProfileLogsList';

export const ActionTable = ({
  dataPage
}: {
  dataPage: DataTable[];
}): JSX.Element => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                sx={{
                  height: '44px',
                  pl: '34px',
                  width: '20%'
                }}
              >
                Name
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  height: '44px'
                }}
                align='center'
              >
                Date
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  height: '44px'
                }}
                align='center'
              >
                Action
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage.map((item, index) => (
              <MyProfileLogsList
                key={index}
                path={item.path}
                name={item.name}
                date={item.date}
                action={item.action}
                blueAction={item.blueAction}
              />
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
