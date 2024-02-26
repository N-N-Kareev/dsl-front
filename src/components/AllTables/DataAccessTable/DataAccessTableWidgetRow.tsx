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

  const [checkBox, setCheckBox] = useState<'READ' | 'WRITE' | ''>('');

  useEffect(() => {
    if (
      widgetDataAccess?.find((dep) => dep.id === departmentItem.id)?.access ===
      'READ'
    ) {
      setCheckBox('READ');
      return;
    }
    if (
      widgetDataAccess?.find((dep) => dep.id === departmentItem.id)?.access ===
      'WRITE'
    ) {
      setCheckBox('WRITE');
      return;
    }
    setCheckBox('');
  }, [widgetDataAccess, departmentItem.id]);
  const handleCheck = (check: 'READ' | 'WRITE') => {
    if (!widgetDataAccess) return;
    if (checkBox !== check) {
      if (widgetDataAccess?.find((dep) => dep.id === departmentItem.id)) {
        const modifiedDepartmentDataAccess = widgetDataAccess.map(
          (department) => {
            if (department.id === departmentItem.id) {
              const updatedDepartment = { ...department, access: check };
              return updatedDepartment;
            }
            return department;
          }
        );
        setWidgetDataAccess(() => modifiedDepartmentDataAccess);
      } else {
        const createdDepartmentDataAccess = {
          id: departmentItem.id,
          access: check
        };
        widgetDataAccess = [...widgetDataAccess, createdDepartmentDataAccess];
        setWidgetDataAccess(widgetDataAccess);
      }
      setCheckBox(check);
      return;
    }
    const modifiedDepartmentDataAccess = widgetDataAccess.filter(
      (dep) => dep.id !== departmentItem.id
    );

    setWidgetDataAccess(modifiedDepartmentDataAccess);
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
    </>
  );
};
