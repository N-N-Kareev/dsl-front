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
import { formatedDate } from '@/src/helpers/formatedDate';

export const DashboardsTable = ({
  dataPage
}: {
  dataPage: Dashboard[] | null;
}): JSX.Element => {
  const [openModal, setOpenModal] = useState<number | null>(null);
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

  const handleModalClose = () => {
    setOpenModal(null);
  };
  const asdasd = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}];
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft sx={{ width: '17%' }}>Name</TableCellLeft>
              {titles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight
                align='center'
                sx={{ width: '20%' }}
              >
                Number of widgets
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
                <TableCellStyled sx={{ width: '17%' }}>
                  <BlueLink
                    padding='24px'
                    href={sanitizePath('/viewing_dashboard/1')}
                  >
                    {row.name}
                  </BlueLink>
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
                  {formatedDate(row.createdTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  {formatedDate(row.lastModifiedTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  {row.lastModifiedByName}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  Deals
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: '10.5%' }}
                >
                  <GridBox>
                    <NumberBox>{row.rows}</NumberBox>x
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
                  sx={{ width: '20%' }}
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
