import { Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import WidgetEditorOptions from './WidgetEditorOptions/WidgetEditorOptions';
import ScriptEditorCopyBtn from '../ScriptEditorSubHeader/Buttons/ScriptEditorCopyBtn/ScriptEditorCopyBtn';
import { ButtonMediumRounded } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

const WidgetEditorSubHeader = ({
  pageName,
  displaysOption,
  setDisplaysOption
}: {
  pageName: string;
  displaysOption: boolean;
  setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Stack sx={{ flexDirection: 'row' }}>
        <Typography
          sx={{
            fontFamily: 'Montserrat',
            fontSize: '32px',
            fontWeight: '500',
            color: '#FFFFFF',
            marginRight: '42px'
          }}
        >
          {pageName}
        </Typography>
        <WidgetEditorOptions
          marginRight={'16px'}
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
        />
      </Stack>
      <Stack
        flexDirection={'row'}
        gap={'14px'}
      >
        <ScriptEditorCopyBtn isAvaliable={false} />
        <ButtonMediumRounded
          disableTouchRipple={true}
          primary={false}
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Back
          </TypographyMontserrat500>
        </ButtonMediumRounded>
        <ButtonMediumRounded
          disableTouchRipple={true}
          primary
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Save
          </TypographyMontserrat500>
        </ButtonMediumRounded>
      </Stack>
    </Box>
  );
};

export default WidgetEditorSubHeader;
