import { DataTableActivities } from '@/app/my_profile/activities/interaface';
import { Activitie } from '@/src/store/counter/activitiesSlice';
import {
  TableWrapperBox,
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody } from '@mui/material';

export const ActivitiesTablePages = ({
  dataPage
}: {
  dataPage: Activitie[];
}) => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                sx={{
                  // height: '44px',
                  pl: '34px',
                  width: '20%'
                }}
              >
                Name
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  // height: '44px',
                  width: '80%'
                }}
                align='center'
              >
                Date
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {/* {dataPage.map((item, index) => (
              // <TableRowStyled key={index}>
              //   <TableCellStyled
              //     sx={{
              //       // height: '64px',
              //       pl: '34px',
              //       width: '20%'
              //     }}
              //   >
              //     {item.name}
              //   </TableCellStyled>
              //   <TableCellStyled
              //     sx={{
              //       // height: '64px',
              //       width: '80%'
              //     }}
              //     align='center'
              //   >
              //     {item.date}
              //   </TableCellStyled>
              // </TableRowStyled>
            ))} */}
            <TypographyMontserrat500>in development</TypographyMontserrat500>
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
