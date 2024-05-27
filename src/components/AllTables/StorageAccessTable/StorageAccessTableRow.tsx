import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { DataTable } from './interfaces';
import { IconButton } from '@mui/material';
import { useState } from 'react';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';

export interface DataTableProps {
  object: string;
  isImport?: boolean;
  isExport?: boolean;
  add?: boolean;
  write?: boolean;
  read?: boolean;
  chidlren: DataTable[] | null;
  padding: number;
  isHighlighted?: boolean;
}

export const StorageAccessTableRow = (props: DataTableProps) => {
  const {
    object,
    isImport,
    isExport,
    add,
    write,
    read,
    chidlren,
    padding,
    isHighlighted
  } = props;
  const [open, setOpen] = useState(true);
  const paddingLeft = padding + 20;

  return (
    <>
      <TableRowStyled>
        <TableCellStyled
          sx={{
            flexDirection: 'row',
            paddingLeft: `${paddingLeft}px`,
            width: `calc(30% - ${paddingLeft})`,
            height: '64px'
          }}
        >
          {chidlren ? (
            <IconButton
              sx={{
                height: '20px',
                '&:hover': {
                  background: 'none'
                }
              }}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? (
                <>
                  <ArrowUpIcon />
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '16px',
                      border: isHighlighted ? '1px solid white' : '',
                      padding: '4px 6px 4px 6px',
                      marginLeft: isHighlighted ? '5px' : ''
                    }}
                  >
                    {object}
                  </TypographyMontserrat500>
                </>
              ) : (
                <>
                  <ArrowRightIcon sx={{ color: 'white' }} />
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '16px',
                      border: isHighlighted ? '1px solid white' : '',
                      padding: '4px 6px 4px 6px'
                    }}
                  >
                    {object}
                  </TypographyMontserrat500>
                </>
              )}
            </IconButton>
          ) : (
            <TypographyMontserrat500
              sx={{
                fontSize: '16px',
                border: isHighlighted ? '1px solid white' : '',
                padding: '4px 6px 4px 6px'
              }}
            >
              {object}
            </TypographyMontserrat500>
          )}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '14%', height: '64px' }}
        >
          {isImport && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '14%', height: '64px' }}
        >
          {isExport && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '14%', height: '64px' }}
        >
          {add && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '14%', height: '64px' }}
        >
          {write && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '14%', height: '64px' }}
        >
          {read && <CustomCheckbox />}
        </TableCellStyled>
      </TableRowStyled>
      {open && (
        <>
          {chidlren !== null &&
            chidlren.map((item, index) => (
              <StorageAccessTableRow
                object={item.object}
                isImport={item.isImport}
                isExport={item.isExport}
                add={item.add}
                write={item.write}
                read={item.read}
                chidlren={item.children}
                isHighlighted={item.isHighlighted}
                padding={20 + paddingLeft}
                key={index}
              />
            ))}
        </>
      )}
    </>
  );
};
