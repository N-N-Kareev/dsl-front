import { ButtonMediumRounded } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Stack, Typography } from '@mui/material';

const ScriptsLibrarySubHeader = ({ pageName }: { pageName: string }) => {
  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Typography
        sx={{
          fontFamily: 'Montserrat',
          fontSize: '32px',
          fontWeight: '500',
          color: '#FFFFFF'
        }}
      >
        {pageName}
      </Typography>
      <ButtonMediumRounded
        disableTouchRipple={true}
        primary
      >
        <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
          Save
        </TypographyMontserrat500>
      </ButtonMediumRounded>
    </Stack>
  );
};

export default ScriptsLibrarySubHeader;
