'use client';

import { Widget } from '@/app/widgets/interfaces';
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
import {
  Box,
  Stack,
  TableBody,
  TableContainer,
  TableHead,
  Tooltip
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import { QuestionIcon } from '@/public/icons/Question.icon';
import { DescriptionModal } from '../../AllModals/DescriptionModal/DescriptionModal';
import { CustomTooltip } from '@/src/styles/muiTooltipStyles';
import { sanitizePath } from '@/src/helpers/basePrefix';

const WidgetsTable = ({ pageData }: { pageData: Widget[] | null }) => {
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

  const [fieldsName, setFieldsName] = useState<string[]>([]);

  const getAvaliableFields = () => {
    let namesCalc: string[] = [];
    pageData?.map((widget, key) => {
      Object.keys(widget).map((fieldKeyName, key) => {
        let transformedName = fieldKeyName
          .replace(/([a-z])([A-Z])/g, '$1 $2')
          .replace(/.*/, (match) => match.toLowerCase())
          .trim()
          .replace(/\b\w/, (match) => match.toUpperCase());

        if (!namesCalc.includes(transformedName)) {
          namesCalc.push(transformedName);
        }
      });
    });
    setFieldsName(namesCalc);
  };

  useEffect(() => {
    getAvaliableFields();
  }, [pageData]);

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              {fieldsName.map((fieldName, key) =>
                key === 0 ? (
                  <TableCellLeft
                    key={key}
                    sx={{
                      textTransform: 'initial'
                    }}
                  >
                    {fieldName}
                  </TableCellLeft>
                ) : key === fieldsName.length - 1 ? (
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
                      onClick={() => {
                        router.push(sanitizePath('/widget_editor'));
                      }}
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
                  {row.createdDate}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {row.modifiedDate}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {row.modifiedBy}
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
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled align='center'>{row.group}</TableCellStyled>
                <TableCellStyled align='center'>
                  <GridBox>
                    <NumberBox>{row.components.length}</NumberBox>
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
