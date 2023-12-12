import { DataTableActivities } from '@/app/my_profile/activities/interaface';
import {
  TableWrapperBox,
  TableStyled,
  TableRowStyled,
  TableCellStyled
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';

export const ActivitiesTableAll = ({
  dataPage
}: {
  dataPage: DataTableActivities[];
}) => {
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
                  width: '10%'
                }}
              >
                Name
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  height: '44px',
                  width: '20%'
                }}
                align='center'
              >
                Type
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  height: '44px',
                  width: '35%'
                }}
                align='center'
              >
                Date
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  height: '44px',
                  width: '35%'
                }}
                align='center'
              >
                Action
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage.map((item, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled
                  sx={{
                    height: '64px',
                    pl: '34px',
                    width: '10%'
                  }}
                >
                  {item.name}
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: '20%'
                  }}
                  align='center'
                >
                  {item.type}
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: '35%'
                  }}
                  align='center'
                >
                  {item.date}
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: '35%'
                  }}
                  align='center'
                >
                  {item.action}
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
