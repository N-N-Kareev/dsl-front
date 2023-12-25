import { DashboardRowInterface } from '@/app/dashboards/interfaces';
import { TextIcon } from '@/public/icons/Text.icon';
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
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { TableBody, TableContainer, TableHead } from '@mui/material';
import { DescriptionModal } from '../DescriptionModal/DescriptionModal';
import { useState } from 'react';
import WidgetConfigurationModal from '../WidgetConfigurationModal/WidgetConfigurationModal';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const ModalDashboardTable = ({
  dataPage
}: {
  dataPage: DashboardRowInterface[];
}) => {
  const [openWidgetsModal, setOpenWidgetsModal] = useState<number | null>(null);
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };

  const handleWidgetsModalClose = () => {
    setOpenWidgetsModal(null);
  };

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft
                align='left'
                sx={{
                  width: '500px',
                  padding: '0 40px'
                  // backgroundColor: 'red'
                }}
              >
                {'Name'}
              </TableCellLeft>
              <TableCellStyled
                align='center'
                sx={
                  {
                    // backgroundColor: 'orange'
                  }
                }
              >
                {'Description'}
              </TableCellStyled>
              <TableCellRight
                sx={{
                  width: '250px'
                  // backgroundColor: 'yellow'
                }}
                align='center'
              >
                {'Number of widgets'}
              </TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((row: DashboardRowInterface, index: number) => (
              <TableRowStyled key={index}>
                <TableCellStyled
                  align='left'
                  sx={{ padding: '0 40px' }}
                >
                  <BlueLink href={sanitizePath('/viewing_dashboard/1')}>
                    {row.name}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={
                    {
                      // width: '150px'
                    }
                  }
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
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{
                    // width: '150px',
                    padding: '0 40px'
                  }}
                >
                  <GridBox>
                    <NumberBox>
                      <IconButtonWithoutBackground
                        disableTouchRipple={true}
                        onClick={() => {
                          setOpenWidgetsModal(index);
                        }}
                      >
                        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                          {row.numberOfWidgets}
                        </TypographyMontserrat500>
                      </IconButtonWithoutBackground>
                    </NumberBox>
                  </GridBox>
                </TableCellStyled>
                {openWidgetsModal === index && (
                  <WidgetConfigurationModal
                    openModal={true}
                    handleCloseModal={handleWidgetsModalClose}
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
