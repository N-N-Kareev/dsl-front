import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { NewCheckbox } from '@/src/components';
import { DataTable } from './interfaces';
import { IconButton } from '@mui/material';
import { useState } from 'react';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';

export interface DataTableProps {
  object: string;
  isRead?: boolean;
  isWrite?: boolean;
  isCreate?: boolean;
  isFull?: boolean;
  chidlren: DataTable[] | null;
  padding: number;
  isHighlighted?: boolean;
  nameKey: number;
}

export const AccessSettingsTableRow = (props: DataTableProps) => {
  const {
    object,
    isRead,
    isWrite,
    isCreate,
    isFull,
    chidlren,
    padding,
    isHighlighted,
    nameKey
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
            width: `calc(30% - ${paddingLeft}px)`,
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
              onClick={(e) => {
                e.stopPropagation();
                setOpen((prev) => !prev);
              }}
            >
              {open ? (
                <>
                  <ArrowUpIcon />
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '16px',
                      border: isHighlighted ? '1px solid #4441CC' : '',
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
                      border: isHighlighted ? '1px solid #4441CC' : '',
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
                border: isHighlighted ? '1px solid #4441CC' : '',
                padding: '4px 6px 4px 6px'
              }}
            >
              {object}
            </TypographyMontserrat500>
          )}
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '16.5%', height: '64px' }}
        >
          <NewCheckbox
            activeCheckbox={!!isRead}
            name={`read-${object}-${nameKey}`}
          />
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '16.5%', height: '64px' }}
        >
          <NewCheckbox
            activeCheckbox={!!isWrite}
            name={`write-${object}-${nameKey}`}
          />
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '16.5%', height: '64px' }}
        >
          <NewCheckbox
            activeCheckbox={!!isCreate}
            name={`create-${object}-${nameKey}`}
          />
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ width: '16.5%', height: '64px' }}
        >
          <NewCheckbox
            activeCheckbox={!!isFull}
            name={`full-${object}-${nameKey}`}
          />
        </TableCellStyled>
      </TableRowStyled>
      {open && (
        <>
          {chidlren !== null &&
            chidlren.map((item, index) => (
              <AccessSettingsTableRow
                object={item.object}
                isRead={item.isRead}
                isWrite={item.isWrite}
                isCreate={item.isCreate}
                isFull={item.isFull}
                chidlren={item.children}
                isHighlighted={item.isHighlighted}
                padding={20 + paddingLeft}
                key={index}
                nameKey={index}
              />
            ))}
        </>
      )}
    </>
  );
};
