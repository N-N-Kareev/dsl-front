'use client';

import {
  BlueLink,
  GridBox,
  IconButtonWithoutBackground,
  NumberBox,
  SmallIconButton,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { TableBody, TableContainer, TableHead } from '@mui/material';
import { TextIcon } from '@/public/icons/Text.icon';
import { QuestionIcon } from '@/public/icons/Question.icon';
import { titles } from './constants';
import { useState } from 'react';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { DescriptionModal } from '../../AllModals/DescriptionModal/DescriptionModal';
import { GridModal } from '../../AllModals/GridModal/GridModal';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { Dashboard } from '@/src/store/counter/dashboardsSlice';
import { formatedDate, formatedTime } from '@/src/helpers/formatedDate';
import Link from 'next/link';

export const DashboardsTable = ({
  dataPage,
  departmentId
}: {
  departmentId: string;
  dataPage: Dashboard[] | null;
}): JSX.Element => {
  const [openedGridIndex, setOpenedGridIndex] = useState<number | null>(null);
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  const handleGridOpen = (index: number) => {
    setOpenedGridIndex(index);
  };

  const handleGridClose = () => {
    setOpenedGridIndex(null);
  };

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };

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
              <TableCellLeft sx={{ width: '17%' }}>
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  {'Name'}
                </TypographyMontserrat500>
              </TableCellLeft>
              {titles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {item}
                  </TypographyMontserrat500>
                </TableCellStyled>
              ))}
              <TableCellRight
                align='center'
                sx={{ width: '14%' }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: '#D3D6E7' }}
                >
                  Number of widgets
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
            {dataPage?.map((row: Dashboard, index: number) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px' }}
              >
                <TableCellStyled sx={{ width: '17%', padding: '0 0 0 37px' }}>
                  {/* <BlueLink
                    padding='24px'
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
                      sx={{ fontSize: '16px', width: '100%', color: '#4170FF' }}
                      noWrap
                    >
                      {row.name}
                    </TypographyMontserrat500>
                  </Link>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <SmallIconButton
                    disableTouchRipple={true}
                    onClick={() => {
                      handleDescriptionOpen(index);
                    }}
                  >
                    <TextIcon />
                  </SmallIconButton>
                  {openedDescriptionIndex === index && (
                    <DescriptionModal
                      title={row.description}
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '16px',
                      color: '#D3D6E7'
                    }}
                  >
                    {formatedDate(row.createdTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '16px',
                      color: '#D3D6E7'
                    }}
                  >
                    {formatedTime(row.createdTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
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
                  sx={{ width: '10.5%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.lastModifiedByName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: '#D3D6E7' }}
                  >
                    {row.groupName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <GridBox>
                    <NumberBox>{row.rows}</NumberBox>
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: '#D3D6E7' }}
                    >
                      x
                    </TypographyMontserrat500>
                    <NumberBox>{row.columns}</NumberBox>
                    <IconButtonWithoutBackground
                      onClick={() => {
                        handleGridOpen(index);
                      }}
                      disableTouchRipple={true}
                    >
                      <QuestionIcon />
                    </IconButtonWithoutBackground>
                    {openedGridIndex === index && (
                      <GridModal
                        x={row.rows}
                        y={row.columns}
                        openGridModal={true}
                        handleGridModal={handleGridClose}
                      />
                    )}
                  </GridBox>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '14%' }}
                >
                  <GridBox>
                    <NumberBox>
                      <IconButtonWithoutBackground
                        disableTouchRipple={true}
                        sx={{ cursor: 'auto' }}
                      >
                        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                          {row.widgetCount}
                        </TypographyMontserrat500>
                      </IconButtonWithoutBackground>
                    </NumberBox>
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
