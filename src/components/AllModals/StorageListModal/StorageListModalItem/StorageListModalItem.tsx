import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

export const StorageListModalItem = ({
  icon,
  title,
  text,
  colorBlue
}: {
  icon: JSX.Element;
  title: string;
  text: string;
  colorBlue: boolean;
}): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        width: '100%',
        height: '120px',
        borderRadius: '12px',
        border: colorBlue ? '2px solid #4170FF' : 'none',
        backgroundColor: colorBlue ? '#4170FF4D' : '#10161C',
        padding: '0 35px',
        boxSizing: 'border-box',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          height: '100%',
          gap: '18px',
          alignItems: 'center'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            width: '50px',
            height: '50px',
            backgroundColor: colorBlue ? '#10161C80' : '#4170FF',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50px'
          }}
        >
          {icon}
        </Stack>
        <Stack
          direction={'column'}
          sx={{ gap: '4px' }}
        >
          <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
            {title}
          </TypographyMontserrat600>
          <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
            {text}
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      <IconButtonWithoutBackground disableTouchRipple={true}>
        <ArrowRightIcon />
      </IconButtonWithoutBackground>
    </Stack>
  );
};
