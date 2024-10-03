'use client';

import {
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import {TableBody, TableContainer, TableHead} from '@mui/material';
import {Dashboard} from '@/src/store/counter/dashboardsSlice';
import {formatedTime} from "@/src/helpers/formatedDate";

export const ModalDashboardTable = ({
                                      dataPage, onSelect,
                                      departmentId
                                    }: {
  departmentId: string;
  dataPage: Dashboard[];
  onSelect: (dashboard: Dashboard) => void
}) => {

  return (
    <div>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled sx={{height: '44px'}}>
              <TableCellLeft
                align='left'
                sx={{
                  width: '500px',
                  padding: '0 40px'
                }}
              >
                <TypographyMontserrat500
                  sx={{fontSize: '16px', color: 'white'}}
                >
                  {'Name'}
                </TypographyMontserrat500>
              </TableCellLeft>
              <TableCellStyled
                align='center'
                sx={{}}
              >
                <TypographyMontserrat500
                  sx={{fontSize: '16px', color: 'white'}}
                >
                  {'Created date'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellRight
                sx={{
                  width: '250px'
                }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{fontSize: '16px', color: 'white'}}
                >
                  {'Group'}
                </TypographyMontserrat500>
              </TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((row, index: number) => (
              <TableRowStyled
                key={index}
                sx={{height: '64px'}}
              >
                <TableCellStyled
                  align='left'
                  onClick={() => {
                    onSelect(row)
                  }}
                  sx={{padding: '0 40px'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{fontSize: '16px', width: '100%', color: '#4170FF', cursor: 'pointer'}}
                    noWrap
                  >
                    {row.name}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled align='center'>
                  <TypographyMontserrat500
                    sx={{fontSize: '16px', color: '#D3D6E7'}}
                  >
                    {formatedTime(row.createdTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{
                    padding: '0 40px'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{fontSize: '16px', color: '#D3D6E7'}}
                  >
                    {row.groupName}
                  </TypographyMontserrat500>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </div>
  );
};
