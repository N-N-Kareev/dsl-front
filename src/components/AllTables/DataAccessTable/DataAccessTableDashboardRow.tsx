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
  const [checkBox, setCheckBox] = useState<'READ' | 'WRITE' | ''>('');

  const [dashboards, setDashboards] = useState<DashboardsData | null>(null);
  useEffect(() => {
    if (
      dashboardDataAccess?.find((dep) => dep.id === departmentItem.id)
        ?.access === 'READ'
    ) {
      setCheckBox('READ');
      return;
    }
    if (
      dashboardDataAccess?.find((dep) => dep.id === departmentItem.id)
        ?.access === 'WRITE'
    ) {
      setCheckBox('WRITE');
      return;
    }
    setCheckBox('');
  }, [dashboardDataAccess, departmentItem.id]);

  const handleCheck = (check: 'READ' | 'WRITE') => {
    if (!dashboardDataAccess) return;
    if (checkBox !== check) {
      if (dashboardDataAccess?.find((dep) => dep.id === departmentItem.id)) {
        const modifiedDepartmentDataAccess = dashboardDataAccess.map(
          (department) => {
            if (department.id === departmentItem.id) {
              const updatedDepartment = { ...department, access: check };
              return updatedDepartment;
            }
            return department;
          }
        );
        setDashboardDataAccess(() => modifiedDepartmentDataAccess);
      } else {
        const createdDepartmentDataAccess = {
          id: departmentItem.id,
          access: check
        };
        dashboardDataAccess = [
          ...dashboardDataAccess,
          createdDepartmentDataAccess
        ];
        setDashboardDataAccess(dashboardDataAccess);
      }
      setCheckBox(check);
      return;
    }
    const modifiedDepartmentDataAccess = dashboardDataAccess.filter(
      (dep) => dep.id !== departmentItem.id
    );

    setDashboardDataAccess(modifiedDepartmentDataAccess);
    setCheckBox('');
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
            onClick={() => handleCheck('READ')}
            sx={{
              width: '24px',
              height: '24px',
              backgroundColor: checkBox === 'READ' ? '#4170FF' : 'transparent',
              border: checkBox === 'READ' ? 'none' : '1px solid #FFFFFF26',
              borderRadius: '2px',
              padding: 0,
              '&:hover': {
                backgroundColor: checkBox === 'READ' ? '#4170FF' : 'transparent'
              },
              '&:active': {
                backgroundColor: checkBox === 'READ' ? '#4170FF' : 'transparent'
              }
            }}
          >
            {checkBox === 'READ' && (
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
            onClick={() => handleCheck('WRITE')}
            sx={{
              width: '24px',
              height: '24px',
              backgroundColor: checkBox === 'WRITE' ? '#4170FF' : 'transparent',
              border: checkBox === 'WRITE' ? 'none' : '1px solid #FFFFFF26',
              borderRadius: '2px',
              padding: 0,
              '&:hover': {
                backgroundColor:
                  checkBox === 'WRITE' ? '#4170FF' : 'transparent'
              },
              '&:active': {
                backgroundColor:
                  checkBox === 'WRITE' ? '#4170FF' : 'transparent'
              }
            }}
          >
            {checkBox === 'WRITE' && (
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
