import { Box } from '@mui/system';
import { logs } from './Constants/Constants';
import {
  TypographyMontserrat500,
  WhiteIconButton
} from '@/src/styles/muiStyledGlobal';
import { FullScreenIcon } from '@/public/icons/FullScreen.icon';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';

const ScriptTerminal = ({
  mode,
  scriptData
}: {
  mode: string;
  scriptData: ScriptInterface;
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '93%',
        background: '#10161C',
        padding: '20px',
        borderRadius: '6px'
      }}
    >
      <TypographyMontserrat500
        sx={{
          fontSize: '14px',
          color: mode === 'logs' ? '#FFFFFF26' : '#BA584F',
          whiteSpace: 'pre'
        }}
      >
        {scriptData.content}
      </TypographyMontserrat500>
      {scriptData.containerStatus === 'STOP_ERROR' && (
        <WhiteIconButton
          disableTouchRipple={true}
          sx={{
            backgroundColor: '#727170',
            position: 'absolute',
            bottom: '15px',
            right: '18px',
            '&:hover': {
              backgroundColor: '#898887'
            },
            '&:active': {
              backgroundColor: '#959595'
            }
          }}
        >
          <FullScreenIcon />
        </WhiteIconButton>
      )}
    </Box>
  );
};

export default ScriptTerminal;
