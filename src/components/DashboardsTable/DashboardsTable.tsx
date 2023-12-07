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
  TableWrapperBox,
} from '@/src/styles/muiStyledGlobal';
import { Props } from './interfaces';
import { TableBody, TableContainer, TableHead } from '@mui/material';
import { TextIcon } from '@/public/icons/Text.icon';
import { DescriptionModal } from '../DescriptionModal/DescriptionModal';
import { QuestionIcon } from '@/public/icons/Question.icon';
import { GridModal } from '../GridModal/GridModal';
import { titles } from './constants';
import { useEffect, useState } from 'react';

export const DashboardsTable = ({ dataPage }: Props): JSX.Element => {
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

  useEffect(() => {
    console.log('STATE', openedDescriptionIndex);
  }, [openedDescriptionIndex]);

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft>Name</TableCellLeft>
              {titles.map((item, index) => (
                <TableCellStyled key={index} align="center">
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight align="center">Number of widgets</TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((row: any, index: number) => (
              <TableRowStyled key={index}>
                <TableCellStyled>
                  <BlueLink padding="24px" href="/404">
                    {row.name}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled align="center">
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
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled align="center">
                  {row.createdDate}
                </TableCellStyled>
                <TableCellStyled align="center">
                  {row.modifiedDate}
                </TableCellStyled>
                <TableCellStyled align="center">
                  {row.modifiedBy}
                </TableCellStyled>
                <TableCellStyled align="center">{row.group}</TableCellStyled>
                <TableCellStyled align="center">
                  <GridBox>
                    <NumberBox>{row.grid.x}</NumberBox>x
                    <NumberBox>{row.grid.y}</NumberBox>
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
                        x={row.grid.x}
                        y={row.grid.y}
                        openGridModal={true}
                        handleGridModal={handleGridClose}
                      />
                    )}
                  </GridBox>
                </TableCellStyled>
                <TableCellStyled align="center">
                  <GridBox>
                    <NumberBox>{row.numberOfWidgets}</NumberBox>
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
