import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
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
import { fakeProfileData } from './fakeData';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const MyProfileLogs = () => {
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
            href={sanitizePath('/my_profile/activities')}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', color: '#4170FF' }}
            >
              View all
            </TypographyMontserrat500>
          </BlueLink>
        </Stack>

        <Box sx={{ mt: '24px' }}>
          <TableContainer>
            <TableStyled sx={{ tableLayout: 'fixed' }}>
              <TableHead>
                <TableRowStyled sx={{ width: '100%' }}>
                  <TableCellStyled
                    sx={{
                      height: '44px',
                      pl: '34px',
                      width: '20%'
                    }}
                  >
                    Name
                  </TableCellStyled>
                  <TableCellStyled
                    sx={{
                      height: '44px'
                    }}
                    align='center'
                  >
                    Date
                  </TableCellStyled>
                  <TableCellStyled
                    sx={{
                      height: '44px'
                    }}
                    align='center'
                  >
                    Action
                  </TableCellStyled>
                </TableRowStyled>
              </TableHead>
              <TableBody>
                {fakeProfileData.map((item, index) => (
                  <MyProfileLogsList
                    key={index}
                    path={item.path}
                    name={item.name}
                    date={item.date}
                    action={item.action}
                    blueAction={item.blueAction}
                  />
                ))}
              </TableBody>
            </TableStyled>
          </TableContainer>
        </Box>
      </Box>
    </TableWrapperBox>
  );
};
