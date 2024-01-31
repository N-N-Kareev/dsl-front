'use client';

import {
  TableCellLeft,
  TableCellRight,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import {
  BlueLink,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { TableBody, TableContainer, TableHead } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { MyProfileLogsList } from './Common/MyProfileLogsList';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { useEffect, useState } from 'react';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { getUser } from '@/src/store/actions/getUser';
import { getActivities } from '@/src/store/actions/getActivities';
import { ActivitieData } from '@/src/store/counter/activitiesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { checkRole } from '@/src/requests/checkRole';

export const MyProfileLogs = () => {
  const [role, setRole] = useState<string>('');
  const [roleId, setRoleId] = useState<string>('');

  useEffect(() => {
    const idRole = sessionStorage.getItem('roleId');
    if (idRole) {
      setRoleId(idRole);
    }
  }, [sessionStorage.getItem('roleId')]);

  useEffect(() => {
    if (roleId) {
      const asyncCheckRole = async () => {
        const data = await checkRole(roleId);
        if (data) {
          setRole(data.name);
        }
      };

      asyncCheckRole();
    }
  }, [roleId]);

  useEffect(() => {
    store.dispatch(getCompany(false));
    store.dispatch(getUser());
    store.dispatch(
      getActivities(1, role === 'Administrator', 'ALL', '', '', '', '')
    );
  }, []);

  const activities: ActivitieData = useSelector(
    (state: State) => state.activities
  );

  const slicedActivities = activities.content?.slice(0, 3);

  return (
    <TableWrapperBox>
      <Box sx={{ mt: '12px' }}>
        <Stack
          alignItems={'center'}
          justifyContent={'space-between'}
          direction={'row'}
        >
          <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
            Actions
          </TypographyMontserrat500>
          <BlueLink
            sx={{ '&:hover': { cursor: 'pointer' } }}
            href={sanitizePath(
              role === 'Administrator'
                ? '/activities'
                : '/my_profile/activities'
            )}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', color: '#4170FF' }}
            >
              View all
            </TypographyMontserrat500>
          </BlueLink>
        </Stack>
        {activities?.content?.length > 0 && (
          <Box sx={{ mt: '24px' }}>
            <TableContainer>
              <TableStyled sx={{ tableLayout: 'fixed' }}>
                <TableHead>
                  <TableRowStyled sx={{ width: '100%', height: '44px' }}>
                    <TableCellLeft
                      sx={{
                        pl: '34px',
                        width: '20%'
                      }}
                    >
                      <TypographyMontserrat500
                        sx={{ fontSize: '16px', color: 'white' }}
                      >
                        Name
                      </TypographyMontserrat500>
                    </TableCellLeft>
                    <TableCellStyled align='center'>
                      <TypographyMontserrat500
                        sx={{ fontSize: '16px', color: 'white' }}
                      >
                        Date
                      </TypographyMontserrat500>
                    </TableCellStyled>
                    <TableCellRight
                      align='center'
                      sx={{ paddingLeft: 0 }}
                    >
                      <TypographyMontserrat500
                        sx={{ fontSize: '16px', color: 'white' }}
                      >
                        Action
                      </TypographyMontserrat500>
                    </TableCellRight>
                  </TableRowStyled>
                </TableHead>
                <TableBody>
                  {slicedActivities?.map((item, index) => (
                    <MyProfileLogsList
                      key={index}
                      path='/404'
                      name={item.entity}
                      date={item.createdTimestamp}
                      action={item.action}
                      blueAction={''}
                    />
                  ))}
                </TableBody>
              </TableStyled>
            </TableContainer>
          </Box>
        )}
      </Box>
    </TableWrapperBox>
  );
};
