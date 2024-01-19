import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { dataTable } from './constants';
import { DoneIcon } from '@/public/icons/Done.icon';

export const ComponentAccessTable = ({
  departmentAccess,
  setDepartmentAccess,
  dashboardAccess,
  setDashboardAccess
}: {
  departmentAccess: boolean;
  setDepartmentAccess: React.Dispatch<React.SetStateAction<boolean>>;
  dashboardAccess: boolean;
  setDashboardAccess: React.Dispatch<React.SetStateAction<boolean>>;
}): JSX.Element => {
  const handleDepartmentAccess = () => {
    setDepartmentAccess(!departmentAccess);
  };
  const handleDashboardAccess = () => {
    setDashboardAccess(!dashboardAccess);
  };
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
          width: '100%',
          justifyContent: 'start',
          alignItems: 'center',
          height: '40px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
          Components Access
        </TypographyMontserrat500>
      </Stack>
      <Stack
        flexDirection={'column'}
        sx={{ height: 'calc(100% - 40px - 16px)' }}
      >
        <Table>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '37px',
                  width: '60%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Object
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '40%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Create
                </TypographyMontserrat500>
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
          <TableStyled>
            <TableBody>
              {dataTable.map((item, index) => (
                <TableRowStyled key={index}>
                  <TableCellStyled
                    sx={{ paddingLeft: '37px', width: '60%', height: '64px' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {item.object}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '40%', height: '64px' }}
                  >
                    {item.object === 'Department' ? (
                      <IconButton
                        disableTouchRipple={true}
                        onClick={handleDepartmentAccess}
                        sx={{
                          width: '24px',
                          height: '24px',
                          backgroundColor: departmentAccess
                            ? '#4170FF'
                            : 'transparent',
                          border: departmentAccess
                            ? 'none'
                            : '1px solid #FFFFFF26',
                          borderRadius: '2px',
                          padding: 0,
                          '&:hover': {
                            backgroundColor: departmentAccess
                              ? '#4170FF'
                              : 'transparent'
                          },
                          '&:active': {
                            backgroundColor: departmentAccess
                              ? '#4170FF'
                              : 'transparent'
                          }
                        }}
                      >
                        {departmentAccess && (
                          <Box>
                            <DoneIcon />
                          </Box>
                        )}
                      </IconButton>
                    ) : (
                      <IconButton
                        disableTouchRipple={true}
                        onClick={handleDashboardAccess}
                        sx={{
                          width: '24px',
                          height: '24px',
                          backgroundColor: dashboardAccess
                            ? '#4170FF'
                            : 'transparent',
                          border: dashboardAccess
                            ? 'none'
                            : '1px solid #FFFFFF26',
                          borderRadius: '2px',
                          padding: 0,
                          '&:hover': {
                            backgroundColor: dashboardAccess
                              ? '#4170FF'
                              : 'transparent'
                          },
                          '&:active': {
                            backgroundColor: dashboardAccess
                              ? '#4170FF'
                              : 'transparent'
                          }
                        }}
                      >
                        {dashboardAccess && (
                          <Box>
                            <DoneIcon />
                          </Box>
                        )}
                      </IconButton>
                    )}
                  </TableCellStyled>
                </TableRowStyled>
              ))}
            </TableBody>
          </TableStyled>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
