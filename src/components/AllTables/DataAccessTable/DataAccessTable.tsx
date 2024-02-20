import { InfoIcon } from '@/public/icons/Info.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { TableCellStyled, TableRowStyled } from '@/src/styles/muiStyledGlobal';
import {
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { DataAccessTableRow } from './DataAccessTableRow';
import { Department } from '@/src/store/counter/departmentsSlice';
import { Access } from '@/app/access_settings/interfaces';

export const DataAccessTable = ({
  departments,
  departmentDataAccess,
  setDepartmentDataAccess,
  dashboardDataAccess,
  setDashboardDataAccess,
  widgetDataAccess,
  setWidgetDataAccess
}: {
  departments: Department[];
  departmentDataAccess: Access[] | null;
  setDepartmentDataAccess: React.Dispatch<
    React.SetStateAction<Access[] | null>
  >;
  dashboardDataAccess: Access[] | null;
  setDashboardDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
  widgetDataAccess: Access[] | null;
  setWidgetDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
}): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        gap: '16px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '40px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
          Data Access
        </TypographyMontserrat500>
      </Stack>
      <Stack sx={{ height: 'calc(100% - 40px - 16px)' }}>
        <Table>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '34px',
                  width: '50%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Object
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='right'
                sx={{ width: '25%' }}
              >
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'end'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Read
                  </TypographyMontserrat500>

                  <InfoIcon />
                </Stack>
              </TableCellStyled>
              <TableCellStyled
                align='right'
                sx={{ width: '25%' }}
              >
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Write
                  </TypographyMontserrat500>

                  <InfoIcon />
                </Stack>
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
        </Table>
        <TableContainer
          sx={{
            overflowY: 'auto',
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
          <Table
            sx={{
              borderCollapse: 'separate',
              borderSpacing: '0 4px'
            }}
          >
            <TableBody>
              {departments.map((item) => {
                return (
                  <DataAccessTableRow
                    departmentItem={item}
                    key={item.id}
                    padding={20}
                    departmentDataAccess={departmentDataAccess}
                    setDepartmentDataAccess={setDepartmentDataAccess}
                    dashboardDataAccess={dashboardDataAccess}
                    setDashboardDataAccess={setDashboardDataAccess}
                    widgetDataAccess={widgetDataAccess}
                    setWidgetDataAccess={setWidgetDataAccess}
                  />
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
