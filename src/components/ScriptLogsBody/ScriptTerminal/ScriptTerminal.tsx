import { Box } from '@mui/system';
import { logs } from './Constants/Constants';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';

const ScriptTerminal = ({ type }: { type: string }) => {
  return (
    <Box
      sx={{
        width: '100%',
        background: '#10161C',
        padding: '20px',
        borderRadius: '6px',
        overflowY: 'auto',
      }}
    >
      <TypographyMontserrat500
        sx={{
          fontSize: '14px',
          color: type === 'logs' ? '#FFFFFF26' : '#BA584F',
          whiteSpace: 'pre',
        }}
      >
        {logs}
      </TypographyMontserrat500>
    </Box>
  );
};

export default ScriptTerminal;
///
