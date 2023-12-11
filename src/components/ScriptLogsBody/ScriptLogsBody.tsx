import { useState } from 'react';
import { Stack } from '@mui/material';

import ScriptSetupButton from '../ScriptSetupButton/ScriptSetupButton';

import ScriptActionTable from './ScriptActionTable/ScriptActionTable';
import ScriptTerminal from './ScriptTerminal/ScriptTerminal';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

const ScriptLogsBody = (props: {
  state: number;
  setState: React.Dispatch<React.SetStateAction<number>>;
}): JSX.Element => {
  const { state, setState } = props;
  const [stateButton, setStateButton] = useState('Logs');
  const [buttons, setButtons] = useState(['Logs', 'Action', 'Errors']);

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
            <ScriptSetupButton
              key={index}
              children={
                <TypographyMontserrat500
                  sx={{
                    fontSize: '14px'
                  }}
                >
                  {button}
                </TypographyMontserrat500>
              }
              action={() => setStateButton(button)}
              styles={{
                borderRadius: '6px 6px 0px 0px',
                maxWidth: '200px',
                maxHeight: '34px',
                minWidth: '200px',
                minHeight: '34px',
                background: stateButton !== button ? '#10161C' : '#4170FF'
              }}
            />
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
          // overflowY: 'auto',
          // overflowX: 'hidden',
          height: '60vh'
          // scrollbarWidth: 'none',
          // '&::-webkit-scrollbar': {
          //   display: 'none'
          // }
        }}
      >
        {stateButton === 'Action' ? (
          <ScriptActionTable />
        ) : stateButton === 'Logs' ? (
          <ScriptTerminal
            type='logs'
            state={state}
            setState={setState}
          />
        ) : (
          <ScriptTerminal
            type='errors'
            state={state}
            setState={setState}
          />
        )}
      </Stack>
    </Stack>
  );
};

export default ScriptLogsBody;
