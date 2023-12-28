import { DataTable } from '@/app/widget_action/interface';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { TableBody, TableContainer, TableHead } from '@mui/material';
import { MyProfileLogsList } from '../../MyProfile/Common/MyProfileLogsList';
import { Activitie } from '@/src/store/counter/activitiesSlice';

export const ActionTable = ({
  dataPage,
  isAllActivities,
  seeEmployee
}: {
  dataPage: any;
  isAllActivities?: boolean;
  seeEmployee?: boolean;
}): JSX.Element => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                sx={{
                  pl: '34px',
                  width: '20%'
                }}
              >
                Name
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: isAllActivities ? '20%' : '30%'
                }}
                align='center'
              >
                Date
              </TableCellStyled>
              {isAllActivities && seeEmployee && (
                <TableCellStyled
                  sx={{
                    width: '30%'
                  }}
                  align='center'
                >
                  Employee
                </TableCellStyled>
              )}

              <TableCellStyled
                sx={{
                  height: '44px',
                  width: isAllActivities ? '30%' : '50%'
                }}
                align='center'
              >
                Action
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage.map((item: any, index: number) => (
              <MyProfileLogsList
                key={index}
                path={item.path}
                name={item.name}
                date={item.date}
                action={item.action}
                blueAction={item.blueAction}
                employee={item.employee}
                isAllActivities={isAllActivities}
                seeEmployee={seeEmployee}
              />
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
