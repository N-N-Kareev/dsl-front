'use client';

import {
  TableCellLeft,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import {DashboardWidget} from "@/src/store/slices/dashboard.slice";

const WidgetsTable = ({
  pageData,
  departmentId, onSelect
}: {
  pageData: DashboardWidget[] | null;
  departmentId: string;
  onSelect: (widgetTemplate: DashboardWidget) => void
}) => {

  return (
    <div>
      <TableContainer
        sx={{
          width: 'calc(100%)'
        }}
      >
        <TableStyled sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellLeft
                sx={{
                  textTransform: 'initial',
                  width: '15%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Name'}
                </TypographyMontserrat500>
              </TableCellLeft>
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
            {pageData?.map((row, key) => (
              <TableRowStyled key={key}>
                <TableCellStyled  onClick={() => onSelect(row)}
                  sx={{ width: '15%', height: '64px', maxWidth: '150px' }}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      alignItems: 'center',
                      gap: '12px',
                      marginLeft: '25px'
                    }}
                  >
                    <ChartOutlinedIcon />
                    <TypographyMontserrat500
                      sx={{
                        fontSize: '16px',
                        width: '100%',
                        color: '#4170FF'
                      }}
                      noWrap
                    >
                      {row.name}
                    </TypographyMontserrat500>
                  </Stack>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </div>
  );
};

export default WidgetsTable;
