import { Box } from '@mui/system';
import {
  TypographyMontserrat500,
  WhiteIconButton
} from '@/src/styles/muiStyledGlobal';
import { FullScreenIcon } from '@/public/icons/FullScreen.icon';
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { LogsModal } from '../LogsModal/LogsModal';
import { Log } from '@/src/store/counter/scriptLogsSlice';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';

const ScriptTerminal = ({
  mode,
  scriptLogs,
  scriptData,
  open,
  toggleModal
}: {
  mode: string;
  scriptLogs: Log[];
  open: boolean;
  scriptData: ScriptOne;
  toggleModal: () => void;
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '95%',
        background: '#10161C',
        padding: '20px 0px 20px 20px',
        borderRadius: '6px'
      }}
    >
      <Box
        sx={{
          overflowY: 'auto',
          height: '100%',
          '&::-webkit-scrollbar': {
            width: '4px'
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent'
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#D9D9D9',
            borderRadius: '8px'
          },
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(0,0,0,.1) transparent'
        }}
      >
        {scriptLogs?.length > 0 ? (
          scriptLogs?.map((item, key) => (
            <TypographyMontserrat500
              key={key}
              sx={{
                fontSize: '14px',
                color: mode === 'logs' ? '#FFFFFF26' : '#BA584F',
                whiteSpace: 'pre'
              }}
            >
              {item.content}
            </TypographyMontserrat500>
          ))
        ) : (
          <TypographyMontserrat500
            sx={{
              fontSize: '14px',
              color: mode === 'logs' ? '#FFFFFF26' : '#BA584F',
              whiteSpace: 'pre'
            }}
          >
            The script has no logs
          </TypographyMontserrat500>
        )}
      </Box>
      {scriptData.containerStatus === 'STOP_ERROR' && (
        <WhiteIconButton
          onClick={toggleModal}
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
