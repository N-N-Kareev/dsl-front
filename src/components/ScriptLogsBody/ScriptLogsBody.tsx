import { useState } from 'react';
import { Stack, Typography } from '@mui/material';

import ScriptSetupButton from '../ScriptSetupButton/ScriptSetupButton';

import ScriptActionTable from './ScriptActionTable/ScriptActionTable';
import ScriptTerminal from './ScriptTerminal/ScriptTerminal';

const ScriptLogsBody = (props: any): JSX.Element => {
  const {} = props;
  const [state, setState] = useState('Logs');
  const [buttons, setButtons] = useState(['Logs', 'Action', 'Errors']);

  return (
    <Stack
      direction={'column'}
      sx={{
        // margin: "4px 40px 100px 40px",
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
                <Typography
                  sx={{
                    fontFamily: 'Montserrat',
                    fontSize: '14px',
                    fontStyle: 'normal',
                    fontWeight: '500',
                    textTransform: 'none'
                  }}
                >
                  {button}
                </Typography>
              }
              action={() => setState(button)}
              styles={
                state !== button
                  ? {
                      borderRadius: '6px 6px 0px 0px',
                      maxWidth: '200px',
                      maxHeight: '34px',
                      minWidth: '200px',
                      minHeight: '34px',
                      background: '#10161C'
                    }
                  : {
                      borderRadius: '6px 6px 0px 0px',
                      maxWidth: '200px',
                      maxHeight: '34px',
                      minWidth: '200px',
                      minHeight: '34px',
                      background: '#4170FF'
                    }
              }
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
          overflowY: 'auto',
          overflowX: 'hidden',
          height: '100%',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none'
          }
        }}
      >
        {state === 'Action' ? (
          <ScriptActionTable />
        ) : state === 'Logs' ? (
          <ScriptTerminal type='logs' />
        ) : (
          <ScriptTerminal type='errors' />
        )}
      </Stack>
    </Stack>
  );
};

export default ScriptLogsBody;
