import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';
import ScriptTerminal from '../ScriptTerminal/ScriptTerminal';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { Log } from '@/src/store/counter/scriptLogsSlice';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { StyledBackdrop } from '@/public/style';

interface LogsModal {
  open: boolean;
  toggleModal: () => void;
  type: string;
  scriptLogs: Log[];
  scriptData: ScriptOne;
}

export const LogsModal = ({
  open,
  toggleModal,
  type,
  scriptLogs,
  scriptData
}: LogsModal) => {
  console.log(scriptLogs);
  return (
    <Modal
      open={open}
      onClose={toggleModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '95vw',
          height: '90vh',
          padding: '24px',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          direction={'column'}
          sx={{
            borderRadius: '6px',
            width: '100%',
            height: '100%',
            marginTop: '4px',
            marginBottom: '100px'
          }}
        >
          <Stack
            direction={'row'}
            sx={{
              paddingTop: '14px',
              paddingBottom: '4px',
              background: 'rgba(16, 22, 28, 0.50)',
              gap: '4px',
              borderRadius: '6px 6px 0px 0px'
            }}
          >
            <TabMUIButton selected={true}>
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                {type}
              </TypographyMontserrat500>
            </TabMUIButton>
          </Stack>
          <Stack
            direction={'row'}
            sx={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '2px',
              background: 'rgba(16, 22, 28, 0.50)',
              borderRadius: '0px 0px 6px 6px',
              padding: '14px',
              height: '83vh'
            }}
          >
            <ScriptTerminal
              open={open}
              toggleModal={toggleModal}
              scriptLogs={scriptLogs}
              scriptData={scriptData}
              mode={type === 'Logs' ? 'logs' : 'error'}
            />
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
