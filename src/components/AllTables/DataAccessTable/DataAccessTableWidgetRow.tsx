'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { TableRowStyled, TableCellStyled } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { Access } from '@/app/access_settings/interfaces';
import { DoneIcon } from '@/public/icons/Done.icon';
import { Dashboard } from '@/src/store/counter/dashboardsSlice';

interface DataAccessTableRowProps {
  departmentItem: Dashboard;
  padding: number;
  widgetDataAccess: Access[] | null;
  setWidgetDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
}

export const DataAccessTableWidgetRow = ({
  departmentItem,
  padding,
  widgetDataAccess,
  setWidgetDataAccess
}: DataAccessTableRowProps) => {
  const [open, setOpen] = useState(false);
  const paddingLeft = padding + 20;
  const [read, setRead] = useState(false);
  const [write, setWrite] = useState(false);

  useEffect(() => {
    setRead(
      widgetDataAccess?.find((wid) => wid.id === departmentItem.id)?.access ===
        'READ'
    );
    setWrite(
      widgetDataAccess?.find((wid) => wid.id === departmentItem.id)?.access ===
        'WRITE'
    );
  }, [widgetDataAccess]);

  const handleReadWidgetDataAccess = () => {
    if (widgetDataAccess) {
      if (widgetDataAccess?.find((wid) => wid.id === departmentItem.id)) {
        const modifiedWidgetDataAccess = widgetDataAccess.map((widget) => {
          if (widget.id === departmentItem.id) {
            const updatedWidget = { ...widget, access: 'READ' };
            setRead(true);
            setWrite(false);
            return updatedWidget;
          }
          return widget;
        });

        setWidgetDataAccess(() => modifiedWidgetDataAccess);
      } else {
        const createdWidgetDataAccess = {
          id: departmentItem.id,
          access: 'READ'
        };
        widgetDataAccess = [...widgetDataAccess, createdWidgetDataAccess];
        setWidgetDataAccess(widgetDataAccess);
        setRead(true);
        setWrite(false);
      }
    }
  };

  const handleWriteWidgetDataAccess = () => {
    if (widgetDataAccess) {
      if (widgetDataAccess?.find((wid) => wid.id === departmentItem.id)) {
        const modifiedWidgetDataAccess = widgetDataAccess.map((widget) => {
          if (widget.id === departmentItem.id) {
            const updatedWidget = { ...widget, access: 'WRITE' };
            setRead(false);
            setWrite(true);
            return updatedWidget;
          }
          return widget;
        });

        setWidgetDataAccess(() => modifiedWidgetDataAccess);
      } else {
        const createdWidgetDataAccess = {
          id: departmentItem.id,
          access: 'WRITE'
        };
        widgetDataAccess = [...widgetDataAccess, createdWidgetDataAccess];
        setWidgetDataAccess(widgetDataAccess);
        setRead(false);
        setWrite(true);
      }
    }
  };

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
            <IconButton
              sx={{ height: '20px' }}
              onClick={async () => {
                setOpen((prev) => !prev);
              }}
            >
              {open ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: 'white' }} />
              )}
            </IconButton>
            {departmentItem.name}
          </Stack>
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '40px', width: '25%', height: '64px' }}
        >
          <IconButton
            disableTouchRipple={true}
            onClick={handleReadWidgetDataAccess}
            sx={{
              width: '24px',
              height: '24px',
              backgroundColor: read ? '#4170FF' : 'transparent',
              border: read ? 'none' : '1px solid #FFFFFF26',
              borderRadius: '2px',
              padding: 0,
              '&:hover': {
                backgroundColor: read ? '#4170FF' : 'transparent'
              },
              '&:active': {
                backgroundColor: read ? '#4170FF' : 'transparent'
              }
            }}
          >
            {read && (
              <Box>
                <DoneIcon />
              </Box>
            )}
          </IconButton>
        </TableCellStyled>
        <TableCellStyled
          align='center'
          sx={{ paddingRight: '30px', width: '25%', height: '64px' }}
        >
          <IconButton
            disableTouchRipple={true}
            onClick={handleWriteWidgetDataAccess}
            sx={{
              width: '24px',
              height: '24px',
              backgroundColor: read ? '#4170FF' : 'transparent',
              border: read ? 'none' : '1px solid #FFFFFF26',
              borderRadius: '2px',
              padding: 0,
              '&:hover': {
                backgroundColor: read ? '#4170FF' : 'transparent'
              },
              '&:active': {
                backgroundColor: read ? '#4170FF' : 'transparent'
              }
            }}
          >
            {read && (
              <Box>
                <DoneIcon />
              </Box>
            )}
          </IconButton>
        </TableCellStyled>
      </TableRowStyled>
    </>
  );
};
