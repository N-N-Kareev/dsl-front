import { TableRowStyled, TableCellStyled } from '@/src/styles/muiStyledGlobal';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { DataTable } from './interfaces';
import { IconButton } from '@mui/material';
import { useState } from 'react';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { height } from '@mui/system';

export interface DataTableProps {
  object: string;
  isImport?: boolean;
  isExport?: boolean;
  add?: boolean;
  white?: boolean;
  read?: boolean;
  chidlren: DataTable[] | null;
  padding: number;
}

export const StorageAccessTableRow = (props: DataTableProps) => {
  const { object, isImport, isExport, add, white, read, chidlren, padding } =
    props;
  const [open, setOpen] = useState(false);
  const paddingLeft = padding + 20;
  return (
    <>
      <TableRowStyled>
        <TableCellStyled sx={{ paddingLeft: `${paddingLeft}px` }}>
          {chidlren && (
            <IconButton
              sx={{ height: '20px' }}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: 'white' }} />
              )}
            </IconButton>
          )}

          {object}
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '50px' }}
        >
          {isImport && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '50px' }}
        >
          {isExport && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '45px' }}
        >
          {add && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '45px' }}
        >
          {white && <CustomCheckbox />}
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '45px' }}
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
                white={item.white}
                read={item.read}
                chidlren={item.children}
                padding={20 + paddingLeft}
                key={index}
              />
            ))}
        </>
      )}
    </>
  );
};
