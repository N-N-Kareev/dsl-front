'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { TableRowStyled, TableCellStyled } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
import { DataBody } from './interfaces';
import { useState } from 'react';
import { IconButton } from '@mui/material';
import { ArrowRightIcon } from '@mui/x-date-pickers';

interface DataAccessTableRowProps {
  object: string;
  child: DataBody[] | null;
  padding: number;
}

export const DataAccessTableRow = (props: DataAccessTableRowProps) => {
  const { object, child, padding } = props;
  const [open, setOpen] = useState(false);
  const paddingLeft = padding + 20;
  return (
    <>
      <TableRowStyled>
        <TableCellStyled
          sx={{ paddingLeft: `${paddingLeft}px`, width: '50%', height: '64px' }}
        >
          <Stack
            direction={'row'}
            sx={{
              gap: '8px',
              alignItems: 'center'
            }}
          >
            {child && (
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
          </Stack>
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '40px', width: '25%', height: '64px' }}
        >
          <CustomCheckbox />
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ paddingRight: '30px', width: '25%', height: '64px' }}
        >
          <CustomCheckbox />
        </TableCellStyled>
      </TableRowStyled>
      {open && (
        <>
          {child !== null &&
            child.map((item, index) => (
              <DataAccessTableRow
                object={item.object}
                child={item.child}
                padding={20 + paddingLeft}
                key={index}
              />
            ))}
        </>
      )}
    </>
  );
};
