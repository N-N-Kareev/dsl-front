import { Box } from '@mui/system';
import { logs } from './Constants/Constants';
import {
  TypographyMontserrat500,
  WhiteIconButton
} from '@/src/styles/muiStyledGlobal';
import { FullScreenIcon } from '@/public/icons/FullScreen.icon';

const ScriptTerminal = ({
  type,
  state,
  setState
}: {
  type: string;
  state: number;
  setState: React.Dispatch<React.SetStateAction<number>>;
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
          color: type === 'logs' ? '#FFFFFF26' : '#BA584F',
          whiteSpace: 'pre'
        }}
      >
        {logs}
      </TypographyMontserrat500>
      {state === 0 && (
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
