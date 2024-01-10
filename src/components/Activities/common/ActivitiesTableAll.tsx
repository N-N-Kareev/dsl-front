import { sanitizePath } from '@/src/helpers/basePrefix';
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
  const rowCount = isAdmin ? 4 : 3;

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled sx={{ borderSpacing: '0' }}>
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
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                Type
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                Date
              </TableCellStyled>
              {isAdmin && (
                <TableCellStyled
                  align='center'
                  sx={{ width: `calc(85%/${rowCount})` }}
                >
                  Employee
                </TableCellStyled>
              )}
              <TableCellStyled
                sx={{
                  height: '44px',
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                Action
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>

      <TableContainer
        sx={{
          height: 'calc(100vh - 387px)',
          overflow: 'auto',

          '&::-webkit-scrollbar': {
            width: '4px'
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent'
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#D9D9D9',
            borderRadius: '8px'
          },
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(0,0,0,.1) transparent'
        }}
      >
        <TableStyled>
          <TableBody>
            {dataPage?.map((item, index) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px' }}
              >
                <TableCellStyled
                  sx={{
                    pl: '34px',
                    width: '15%'
                  }}
                >
                  <BlueLink href={sanitizePath('/404')}>
                    {item.entityName}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: `calc(85%/${rowCount})`
                  }}
                  align='center'
                >
                  {item.entity}
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: `calc(85%/${rowCount})`
                  }}
                  align='center'
                >
                  {formatedDate(item.createdTimestamp)}
                </TableCellStyled>
                {isAdmin && (
                  <TableCellStyled
                    align='center'
                    sx={{ width: `calc(85%/${rowCount})` }}
                  >
                    {item.createdByName}
                  </TableCellStyled>
                )}
                <TableCellStyled
                  align='center'
                  sx={{ width: `calc(85%/${rowCount})` }}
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
