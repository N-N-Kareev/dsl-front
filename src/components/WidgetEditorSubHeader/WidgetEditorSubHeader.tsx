import { Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';

const WidgetEditorSubHeader = ({ pageName }: { pageName: string }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px',
      }}
    >
      <Stack sx={{ flexDirection: 'row' }}>
        <Typography
          sx={{
            fontFamily: 'Montserrat',
            fontSize: '32px',
            fontWeight: '500',
            color: '#FFFFFF',
            marginRight: '42px',
          }}
        >
          {pageName}
        </Typography>
      </Stack>
    </Box>
  );
};

export default WidgetEditorSubHeader;
