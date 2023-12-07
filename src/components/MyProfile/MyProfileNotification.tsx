import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { TableWrapperBox } from '@/src/styles/muiStyledGlobal';
import { NotificationList } from './Common/NotificationList';
import { Box } from '@mui/system';

export const MyProfileNotification = () => {
  return (
    <TableWrapperBox sx={{ mt: '16px' }}>
      <TypographyMontserrat500 sx={{ fontSize: '20px', color: '#FFF' }}>
        Notification
      </TypographyMontserrat500>
      <Box sx={{ mt: '24px' }}>
        <NotificationList />
        <NotificationList />
        <NotificationList />
        <NotificationList />
      </Box>
    </TableWrapperBox>
  );
};
