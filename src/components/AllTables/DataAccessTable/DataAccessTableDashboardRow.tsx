'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { ArrowRightIcon } from '@mui/x-date-pickers';
import { Dashboard, DashboardsData } from '@/src/store/counter/dashboardsSlice';
import { getWidgetsRequest } from '@/src/requests/getWidgetsRequest';
import { DataAccessTableWidgetRow } from './DataAccessTableWidgetRow';
import { Access } from '@/app/access_settings/interfaces';
import { DoneIcon } from '@/public/icons/Done.icon';

interface DataAccessTableRowProps {
  departmentItem: Dashboard;
  padding: number;
  dashboardDataAccess: Access[] | null;
  setDashboardDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
  widgetDataAccess: Access[] | null;
  setWidgetDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
}

export const DataAccessTableDashboardRow = ({
  departmentItem,
  padding,
  dashboardDataAccess,
  setDashboardDataAccess,
  widgetDataAccess,
  setWidgetDataAccess
}: DataAccessTableRowProps) => {
  const [open, setOpen] = useState(false);
  const paddingLeft = padding + 20;

  const [dashboards, setDashboards] = useState<DashboardsData | null>(null);
  const [read, setRead] = useState(false);
  const [write, setWrite] = useState(false);

  useEffect(() => {
    setRead(
      dashboardDataAccess?.find((dash) => dash.id === departmentItem.id)
        ?.access === 'READ'
    );
    setWrite(
      dashboardDataAccess?.find((dash) => dash.id === departmentItem.id)
        ?.access === 'WRITE'
    );
  }, [dashboardDataAccess]);

  const handleReadDashboardDataAccess = () => {
    if (dashboardDataAccess) {
      if (dashboardDataAccess?.find((dash) => dash.id === departmentItem.id)) {
        const modifiedDashboardDataAccess = dashboardDataAccess.map(
          (dashboard) => {
            if (dashboard.id === departmentItem.id) {
              const updatedDashboard = { ...dashboard, access: 'READ' };
              setRead(true);
              setWrite(false);
              return updatedDashboard;
            }
            return dashboard;
          }
        );

        setDashboardDataAccess(() => modifiedDashboardDataAccess);
      } else {
        const createdDashboardDataAccess = {
          id: departmentItem.id,
          access: 'READ'
        };
        dashboardDataAccess = [
          ...dashboardDataAccess,
          createdDashboardDataAccess
        ];
        setDashboardDataAccess(dashboardDataAccess);
        setRead(true);
        setWrite(false);
      }
    }
  };

  const handleWriteDashboardDataAccess = () => {
    if (dashboardDataAccess) {
      if (dashboardDataAccess?.find((dash) => dash.id === departmentItem.id)) {
        const modifiedDashboardDataAccess = dashboardDataAccess.map(
          (dashboard) => {
            if (dashboard.id === departmentItem.id) {
              const updatedDashboard = { ...dashboard, access: 'WRITE' };
              setRead(false);
              setWrite(true);
              return updatedDashboard;
            }
            return dashboard;
          }
        );

        setDashboardDataAccess(() => modifiedDashboardDataAccess);
      } else {
        const createdDashboardDataAccess = {
          id: departmentItem.id,
          access: 'WRITE'
        };
        dashboardDataAccess = [
          ...dashboardDataAccess,
          createdDashboardDataAccess
        ];
        setDashboardDataAccess(dashboardDataAccess);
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
                setDashboards(await getWidgetsRequest(departmentItem.id));
              }}
            >
              {open ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: 'white' }} />
              )}
            </IconButton>
            <TypographyMontserrat500 sx={{ fontSize: '16px', color: 'white' }}>
              {departmentItem.name}
            </TypographyMontserrat500>
          </Stack>
        </TableCellStyled>
        <TableCellStyled
          align='right'
          sx={{ paddingRight: '40px', width: '25%', height: '64px' }}
        >
          <IconButton
            disableTouchRipple={true}
            onClick={handleReadDashboardDataAccess}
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
            onClick={handleWriteDashboardDataAccess}
            sx={{
              width: '24px',
              height: '24px',
              backgroundColor: write ? '#4170FF' : 'transparent',
              border: write ? 'none' : '1px solid #FFFFFF26',
              borderRadius: '2px',
              padding: 0,
              '&:hover': {
                backgroundColor: write ? '#4170FF' : 'transparent'
              },
              '&:active': {
                backgroundColor: write ? '#4170FF' : 'transparent'
              }
            }}
          >
            {write && (
              <Box>
                <DoneIcon />
              </Box>
            )}
          </IconButton>
        </TableCellStyled>
      </TableRowStyled>
      {open && (
        <>
          {dashboards
            ? dashboards?.content?.map((item, index) => (
                <DataAccessTableWidgetRow
                  departmentItem={item}
                  key={item.id}
                  padding={20 + paddingLeft}
                  widgetDataAccess={widgetDataAccess}
                  setWidgetDataAccess={setWidgetDataAccess}
                />
              ))
            : null}
        </>
      )}
    </>
  );
};
