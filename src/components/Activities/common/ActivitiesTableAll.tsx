import { formatedDate } from '@/src/helpers/formatedDate';
import { Activitie } from '@/src/store/counter/activitiesSlice';
import {
  TableWrapperBox,
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  BlueLink
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';

export const ActivitiesTableAll = ({
  isAdmin,
  dataPage
}: {
  dataPage: Activitie[];
  isAdmin: boolean;
}) => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                sx={{
                  pl: '34px',
                  width: '15%'
                }}
              >
                Name
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: '20%'
                }}
                align='center'
              >
                Type
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: '20%'
                }}
                align='center'
              >
                Date
              </TableCellStyled>
              {isAdmin && (
                <TableCellStyled align='center'>Employee</TableCellStyled>
              )}
              <TableCellStyled
                sx={{
                  height: '44px'
                  // width: '35%'
                }}
                align='center'
              >
                Action
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((item, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled
                  sx={{
                    pl: '34px',
                    width: '10%'
                  }}
                >
                  <BlueLink>{item.entityName}</BlueLink>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: '20%'
                  }}
                  align='center'
                >
                  {item.entity}
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: '20%'
                  }}
                  align='center'
                >
                  {/* {item.date} */}
                  {formatedDate(item.createdTimestamp)}
                </TableCellStyled>
                {isAdmin && (
                  <TableCellStyled align='center'>
                    {item.createdByName}
                  </TableCellStyled>
                )}
                <TableCellStyled
                  sx={
                    {
                      // width: '35%'
                    }
                  }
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
