import FullWindowGrayIcon from '@/public/icons/widgetEditor/FullWindowGray.icon';
import FullWindowWhiteIcon from '@/public/icons/widgetEditor/FullWindowWhite.icon';
import MultipleWindowsGrayIcon from '@/public/icons/widgetEditor/MultipleWindowsGray.icon';
import MultipleWindowsWhiteIcon from '@/public/icons/widgetEditor/MultipleWindowsWhite.icon';
import { Button } from '@mui/material';
import { Box, Stack } from '@mui/system';

const DisplaysOption = ({
  displaysOption,
  setDisplaysOption,
}: {
  displaysOption: boolean;
  setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <Box>
      <Stack
        flexDirection={'row'}
        sx={{ backgroundColor: '#262626', padding: '2px', borderRadius: '6px' }}
      >
        <Button
          sx={{
            minWidth: '48px',
            minHeight: '30px',
            maxWidth: '48px',
            maxHeight: '30px',
            backgroundColor: displaysOption === false ? '#4170FF' : '#262626',
            '&:hover': {
              backgroundColor: displaysOption === false ? '#6188FF' : '262626',
            },
          }}
          onClick={() => setDisplaysOption(false)}
        >
          {displaysOption === false ? (
            <FullWindowWhiteIcon />
          ) : (
            <FullWindowGrayIcon />
          )}
        </Button>
        <Button
          sx={{
            minWidth: '48px',
            minHeight: '30px',
            maxWidth: '48px',
            maxHeight: '30px',
            backgroundColor: displaysOption === true ? '#4170FF' : '#262626',
            '&:hover': {
              backgroundColor: displaysOption === true ? '#6188FF' : '262626',
            },
          }}
          onClick={() => setDisplaysOption(true)}
        >
          {displaysOption === true ? (
            <MultipleWindowsWhiteIcon />
          ) : (
            <MultipleWindowsGrayIcon />
          )}
        </Button>
      </Stack>
    </Box>
  );
};

export default DisplaysOption;
