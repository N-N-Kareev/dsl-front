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
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import { QuestionIcon } from '@/public/icons/Question.icon';
import { DescriptionModal } from '../../AllModals/DescriptionModal/DescriptionModal';
import { CustomTooltip } from '@/src/styles/muiTooltipStyles';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { WidgetTemplate } from '@/src/store/counter/widgetTemplatesSlice';
import { formatedDate } from '@/src/helpers/formatedDate';
import { titles } from './constants';

const WidgetsTable = ({ pageData }: { pageData: WidgetTemplate[] | null }) => {
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  const router = useRouter();

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              {titles.map((fieldName, key) =>
                key === 0 ? (
                  <TableCellLeft
                    key={key}
                    sx={{
                      textTransform: 'initial'
                    }}
                  >
                    {fieldName}
                  </TableCellLeft>
                ) : key === titles.length - 1 ? (
                  <TableCellRight
                    key={key}
                    align='center'
                    sx={{ textTransform: 'initial' }}
                  >
                    {fieldName}
                  </TableCellRight>
                ) : (
                  <TableCellStyled
                    key={key}
                    align='center'
                    sx={{ textTransform: 'initial' }}
                  >
                    {fieldName}
                  </TableCellStyled>
                )
              )}
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {pageData?.map((row, key) => (
              <TableRowStyled key={key}>
                <TableCellStyled>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      alignItems: 'center',
                      gap: '12px',
                      marginLeft: '25px'
                    }}
                  >
                    <ChartOutlinedIcon />
                    <BlueLink
                      sx={{ '&:hover': { cursor: 'pointer' } }}
                      href={sanitizePath(
                        `/widget_editor?widgetTemplateId=${row.id}`
                      )}
                    >
                      {row.name}
                    </BlueLink>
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
                <TableCellStyled align='center'>
                  {formatedDate(row.createdTimestamp)}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {formatedDate(row.lastModifiedTimestamp)}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {row.lastModifiedByName}
                </TableCellStyled>
                <TableCellStyled align='center'>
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
                <TableCellStyled align='center'>Deals</TableCellStyled>
                <TableCellStyled align='center'>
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
