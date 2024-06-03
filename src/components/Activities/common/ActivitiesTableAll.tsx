import { sanitizePath } from '@/src/helpers/basePrefix';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import { Activitie } from '@/src/store/counter/activitiesSlice';
import {
  TableWrapperBox,
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  BlueLink,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import {TableContainer, TableHead, TableBody, SxProps} from '@mui/material';
import Link from 'next/link';
import {useSearchParams} from "next/navigation";

export const ActivitiesTableAll = ({
  isAdmin,
  sx,
  dataPage
}: {
  dataPage: Activitie[];
  isAdmin: boolean;
  sx?: SxProps
}) => {
  const rowCount = isAdmin ? 4 : 3;
  const depParams = useSearchParams();
  const depId = depParams.get('departmentId');

  return (
    <TableWrapperBox sx={sx}>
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
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  {'Name'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  {'Type'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                sx={{
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  {'Date'}
                </TypographyMontserrat500>
              </TableCellStyled>
              {isAdmin && (
                <TableCellStyled
                  align='center'
                  sx={{ width: `calc(85%/${rowCount})` }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    {'Employee'}
                  </TypographyMontserrat500>
                </TableCellStyled>
              )}
              <TableCellStyled
                sx={{
                  height: '44px',
                  width: `calc(85%/${rowCount})`
                }}
                align='center'
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  {'Action'}
                </TypographyMontserrat500>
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
                    width: '15%',
                    maxWidth: '150px'
                  }}
                >
                  {/* <BlueLink
                    href={sanitizePath('/404')}
                    sx={{ width: '100%' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', width: '100%', color: '#4170FF' }}
                      noWrap
                    >
                      {item.entityName}
                    </TypographyMontserrat500>
                  </BlueLink> */}
                  <Link
                    href={item.entity === 'SCRIPT' ?  sanitizePath(
                      `/script_editor/logs?scriptId=${item.entityId}&departmentId=${depId}`
                    ) : sanitizePath('/404')}
                    style={{ textDecoration: 'none' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', width: '100%', color: '#4170FF' }}
                      noWrap
                    >
                      {item.entityName}
                    </TypographyMontserrat500>
                  </Link>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: `calc(85%/${rowCount})`
                  }}
                  align='center'
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {item.entity}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    width: `calc(85%/${rowCount})`
                  }}
                  align='center'
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedDate(item.createdTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {formatedTime(item.createdTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                {isAdmin && (
                  <TableCellStyled
                    align='center'
                    sx={{ width: `calc(85%/${rowCount})` }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {item.createdByName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                )}
                <TableCellStyled
                  align='center'
                  sx={{ width: `calc(85%/${rowCount})` }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {item.action}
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
