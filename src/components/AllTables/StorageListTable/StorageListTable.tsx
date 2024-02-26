import {
  BlueLink,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { Storage } from '@/src/store/counter/storagesSlice';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import Link from 'next/link';

export const StorageListTable = ({
  dataPage,
  departmentId
}: {
  departmentId: string;
  dataPage: Storage[] | null;
}): JSX.Element => {
  return (
    <TableWrapperBox>
      <TableContainer
        sx={{
          width: '100%'
        }}
      >
        <TableStyled sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellLeft sx={{ width: '20%' }}>
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Name
                </TypographyMontserrat500>
              </TableCellLeft>

              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Created date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Modified date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Modified by
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Type
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellRight
                sx={{ width: '16%' }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Group
                </TypographyMontserrat500>
              </TableCellRight>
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
            {dataPage?.map((row, index) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px', width: '20%' }}
              >
                <TableCellStyled>
                  <Stack
                    direction={'row'}
                    sx={{
                      alignItems: 'center',
                      gap: '6px',
                      marginLeft: '30px'
                    }}
                  >
                    <ChartOutlinedIcon />
                    {/* <BlueLink
                      href={sanitizePath(
                        `/viewing_dashboard_page/1?departmentId=${departmentId}`
                      )}
                    >
                      {row.name}
                    </BlueLink> */}
                    <Link
                      href={sanitizePath(
                        `/viewing_dashboard_page/1?departmentId=${departmentId}`
                      )}
                      style={{ textDecoration: 'none' }}
                    >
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
                    </Link>
                  </Stack>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedDate(row.createdTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedTime(row.createdTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedDate(row.lastModifiedTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedTime(row.lastModifiedTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.lastModifiedByName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.type}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  sx={{ width: '16%' }}
                  align='center'
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.groupName}
                  </TypographyMontserrat500>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
