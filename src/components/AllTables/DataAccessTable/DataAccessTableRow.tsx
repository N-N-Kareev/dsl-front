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
import { DashboardsData } from '@/src/store/counter/dashboardsSlice';
import { Department } from '@/src/store/counter/departmentsSlice';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';
import { DataAccessTableDashboardRow } from './DataAccessTableDashboardRow';
import { Access } from '@/app/access_settings/interfaces';
import { DoneIcon } from '@/public/icons/Done.icon';

interface DataAccessTableRowProps {
  departmentItem: Department;
  padding: number;
  departmentDataAccess: Access[] | null;
  setDepartmentDataAccess: React.Dispatch<
    React.SetStateAction<Access[] | null>
  >;
  dashboardDataAccess: Access[] | null;
  setDashboardDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
  widgetDataAccess: Access[] | null;
  setWidgetDataAccess: React.Dispatch<React.SetStateAction<Access[] | null>>;
}

export const DataAccessTableRow = ({
  departmentItem,
  padding,
  departmentDataAccess,
  setDepartmentDataAccess,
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
      departmentDataAccess?.find((dep) => dep.id === departmentItem.id)
        ?.access === 'READ'
    );
    setWrite(
      departmentDataAccess?.find((dep) => dep.id === departmentItem.id)
        ?.access === 'WRITE'
    );
  }, [departmentDataAccess]);

  const handleReadDepartmentDataAccess = () => {
    if (departmentDataAccess) {
      if (departmentDataAccess?.find((dep) => dep.id === departmentItem.id)) {
        const modifiedDepartmentDataAccess = departmentDataAccess.map(
          (department) => {
            if (department.id === departmentItem.id) {
              const updatedDepartment = { ...department, access: 'READ' };
              setRead(true);
              setWrite(false);
              return updatedDepartment;
            }
            return department;
          }
        );

        setDepartmentDataAccess(() => modifiedDepartmentDataAccess);
      } else {
        const createdDepartmentDataAccess = {
          id: departmentItem.id,
          access: 'READ'
        };
        departmentDataAccess = [
          ...departmentDataAccess,
          createdDepartmentDataAccess
        ];
        setDepartmentDataAccess(departmentDataAccess);
        setRead(true);
        setWrite(false);
      }
    }
  };

  const handleWriteDepartmentDataAccess = () => {
    if (departmentDataAccess) {
      if (departmentDataAccess?.find((dep) => dep.id === departmentItem.id)) {
        const modifiedDepartmentDataAccess = departmentDataAccess.map(
          (department) => {
            if (department.id === departmentItem.id) {
              const updatedDepartment = { ...department, access: 'WRITE' };
              setRead(false);
              setWrite(true);
              return updatedDepartment;
            }
            return department;
          }
        );

        setDepartmentDataAccess(() => modifiedDepartmentDataAccess);
      } else {
        const createdDepartmentDataAccess = {
          id: departmentItem.id,
          access: 'WRITE'
        };
        departmentDataAccess = [
          ...departmentDataAccess,
          createdDepartmentDataAccess
        ];
        setDepartmentDataAccess(departmentDataAccess);
        setRead(false);
        setWrite(true);
      }
    }
  };

  return (
    <>
      <TableRowStyled>
        <TableCellStyled
          sx={{
            paddingLeft: `${paddingLeft}px`,
            width: '50%',
            height: '64px',
            maxWidth: '200px'
          }}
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
                setDashboards(
                  await getDashboardsRequest(0, departmentItem.id, '', 9999)
                );
              }}
            >
              {open ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: 'white' }} />
              )}
            </IconButton>
            <TypographyMontserrat500
              sx={{ fontSize: '16px', color: 'white' }}
              noWrap
            >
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
            onClick={handleReadDepartmentDataAccess}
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
            onClick={handleWriteDepartmentDataAccess}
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
                <DataAccessTableDashboardRow
                  departmentItem={item}
                  key={item.id}
                  padding={20 + paddingLeft}
                  dashboardDataAccess={dashboardDataAccess}
                  setDashboardDataAccess={setDashboardDataAccess}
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
