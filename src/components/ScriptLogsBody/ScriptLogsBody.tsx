import { useState } from 'react';
import { Stack } from '@mui/material';

import ScriptSetupButton from '../ScriptSetupButton/ScriptSetupButton';

import ScriptActionTable from './ScriptActionTable/ScriptActionTable';
import ScriptTerminal from './ScriptTerminal/ScriptTerminal';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { ScriptWidgetModal } from './ScriptModal/ScriptWidgetModal';
import { LogsModal } from './LogsModal/LogsModal';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';

const ScriptLogsBody = (props: {
  state: number;
  setState: React.Dispatch<React.SetStateAction<number>>;
}): JSX.Element => {
  const [stateButton, setStateButton] = useState('Logs');
  const [buttons, setButtons] = useState(['Logs', 'Action', 'Errors']);
  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const toggleModal = () => {
    setOpenModal((prev) => !prev);
  };
  return (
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
      <ScriptWidgetModal
        openModal={open}
        handleClose={() => setOpen((prev) => !prev)}
      />

      <LogsModal
        type={stateButton}
        open={openModal}
        toggleModal={toggleModal}
      />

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
        {buttons.map((button, index) => {
          return (
            <TabMUIButton
              sx={{ width: '200px', height: '34px' }}
              selected={stateButton === button}
              onClick={() => setStateButton(button)}
              key={index}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                {button}
              </TypographyMontserrat500>
            </TabMUIButton>
            // <ScriptSetupButton
            //   key={index}
            //   children={
            //     <TypographyMontserrat500
            //       sx={{
            //         fontSize: '14px'
            //       }}
            //     >
            //       {button}
            //     </TypographyMontserrat500>
            //   }
            //   action={() => setStateButton(button)}
            //   styles={{
            //     borderRadius: '6px 6px 0px 0px',
            // maxWidth: '200px',
            // maxHeight: '34px',
            // minWidth: '200px',
            // minHeight: '34px',
            //     background: stateButton !== button ? '#10161C' : '#4170FF'
            //   }}
            // />
          );
        })}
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
          height: '60vh'
        }}
      >
        {stateButton === 'Action' ? (
          <ScriptActionTable />
        ) : stateButton === 'Logs' ? (
          <ScriptTerminal
            type='logs'
            open={openModal}
            toggleModal={toggleModal}
          />
        ) : (
          <ScriptTerminal
            type='errors'
            open={openModal}
            toggleModal={toggleModal}
          />
        )}
      </Stack>
    </Stack>
  );
};

export default ScriptLogsBody;
