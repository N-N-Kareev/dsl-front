import { buttons } from '@/app/access_settings/constants';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';
import ScriptSetupButton from '../../ScriptSetupButton/ScriptSetupButton';
import ScriptActionTable from '../ScriptActionTable/ScriptActionTable';
import { ScriptWidgetModal } from '../ScriptModal/ScriptWidgetModal';
import ScriptTerminal from '../ScriptTerminal/ScriptTerminal';
import { useState } from 'react';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';

interface LogsModal {
  open: boolean;
  toggleModal: () => void;
  type: string;
}

export const LogsModal = ({ open, toggleModal, type }: LogsModal) => {
  //   const [stateButton, setStateButton] = useState('Logs');
  //   const [buttons, setButtons] = useState(['Logs', 'Action', 'Errors']);
  //   const [open, setOpen] = useState(false);
  const [state, setState] = useState(0);
  console.log(open);
  return (
    <Modal
      open={open}
      onClose={toggleModal}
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
          //   border: '1px solid rgba(255, 255, 255, 0.15)',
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
              type={type === 'Logs' ? 'logs' : 'error'}
              state={state}
              setState={setState}
            />
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
