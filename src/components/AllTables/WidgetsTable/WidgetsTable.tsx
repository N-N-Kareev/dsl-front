'use client';

import { TextIcon } from '@/public/icons/Text.icon';
import {
  BlueLink,
  GridBox,
  NumberBox,
  SmallIconButton,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { useState } from 'react';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import { QuestionIcon } from '@/public/icons/Question.icon';
import { DescriptionModal } from '../../AllModals/DescriptionModal/DescriptionModal';
import { CustomTooltip } from '@/src/styles/muiTooltipStyles';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { WidgetTemplate } from '@/src/store/counter/widgetTemplatesSlice';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import { titles } from './constants';
import Link from 'next/link';

const WidgetsTable = ({
  pageData,
  departmentId
}: {
  pageData: WidgetTemplate[] | null;
  departmentId: string;
}) => {
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };
  // 'Name',
  // 'Created date',
  // 'Modified date',
  // 'Modified by',
  // 'Description',
  // 'Group',
  // 'Components'
  return (
    <TableWrapperBox>
      <TableContainer
        sx={{
          width: 'calc(100%)'
        }}
      >
        <TableStyled sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              {/* {titles.map((fieldName, key) =>
                key === 0 ? (
                  <TableCellLeft
                    key={key}
                    sx={{
                      textTransform: 'initial',
                      width: '15%'
                    }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {fieldName}
                    </TypographyMontserrat500>
                  </TableCellLeft>
                ) : key === titles.length - 1 ? (
                  <TableCellRight
                    key={key}
                    align='center'
                    sx={{ textTransform: 'initial', width: '15%', pl: '0' }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {fieldName}
                    </TypographyMontserrat500>
                  </TableCellRight>
                ) : (
                  <TableCellStyled
                    key={key}
                    align='center'
                    sx={{
                      textTransform: 'initial',
                      width: '13%'
                    }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      {fieldName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                )
              )} */}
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
              <TableCellStyled
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '17%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Created date'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '17%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Modified date'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '15%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Modified by'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '12%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Description'}
                </TypographyMontserrat500>
              </TableCellStyled>

              <TableCellStyled
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '12%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Group'}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellRight
                align='center'
                sx={{
                  textTransform: 'initial',
                  width: '12%',
                  pl: '0'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Components'}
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
            {pageData?.map((row, key) => (
              <TableRowStyled key={key}>
                <TableCellStyled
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
                    {/* <BlueLink
                      sx={{ '&:hover': { cursor: 'pointer' } }}
                      href={sanitizePath(
                        `/edit_widget?widgetTemplateId=${row.id}&departmentId=${departmentId}`
                      )}
                    >
                      {row.name}
                    </BlueLink> */}
                    <Link
                      href={sanitizePath(
                        `/edit_widget?widgetTemplateId=${row.id}&departmentId=${departmentId}`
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
                    <CustomTooltip
                      title='Виджет с бар-чартами (данные статичны)'
                      placement='right'
                    >
                      <Stack sx={{ '&:hover': { cursor: 'pointer' } }}>
                        <QuestionIcon />
                      </Stack>
                    </CustomTooltip>
                  </Stack>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '17%', height: '64px' }}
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
                  sx={{ width: '17%', height: '64px' }}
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
                  sx={{ width: '15%', height: '64px' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.lastModifiedByName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '12%', height: '64px' }}
                >
                  <SmallIconButton
                    disableTouchRipple={true}
                    onClick={() => {
                      handleDescriptionOpen(key);
                    }}
                  >
                    <TextIcon />
                  </SmallIconButton>
                  {openedDescriptionIndex === key && (
                    <DescriptionModal
                      title={row.description}
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '12%', height: '64px' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.groupName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '12%', height: '64px' }}
                >
                  <GridBox>
                    <NumberBox>{row.componentCount}</NumberBox>
                  </GridBox>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};

export default WidgetsTable;
