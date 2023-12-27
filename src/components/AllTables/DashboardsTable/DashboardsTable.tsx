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
import WidgetConfigurationModal from '../../AllModals/WidgetConfigurationModal/WidgetConfigurationModal';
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

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft>Name</TableCellLeft>
              {titles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight align='center'>Number of widgets</TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((row: Dashboard, index: number) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px' }}
              >
                <TableCellStyled>
                  <BlueLink
                    padding='24px'
                    href={sanitizePath('/viewing_dashboard/1')}
                  >
                    {row.name}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled align='center'>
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
                <TableCellStyled align='center'>
                  {formatedDate(row.createdTimestamp)}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {formatedDate(row.lastModifiedTimestamp)}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {row.lastModifiedByName}
                </TableCellStyled>
                <TableCellStyled align='center'>Deals</TableCellStyled>
                <TableCellStyled align='center'>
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
                <TableCellStyled align='center'>
                  <GridBox>
                    <NumberBox>
                      <IconButtonWithoutBackground
                        disableTouchRipple={true}
                        onClick={() => {
                          setOpenModal(index);
                        }}
                      >
                        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                          {row.widgetCount}
                        </TypographyMontserrat500>
                      </IconButtonWithoutBackground>
                    </NumberBox>
                  </GridBox>
                </TableCellStyled>
                {openModal === index && (
                  <WidgetConfigurationModal
                    openModal={true}
                    handleCloseModal={handleModalClose}
                  />
                )}
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
