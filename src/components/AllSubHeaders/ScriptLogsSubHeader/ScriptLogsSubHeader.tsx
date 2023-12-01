'use client';

import { useState } from 'react';
import { Typography } from '@mui/material';
import { Box } from '@mui/system';

import ScriptSetupButton from '../../ScriptSetupButton/ScriptSetupButton';
import { RunBuildIcon } from '@/public/icons/RunBuild.icon';
import { PauseBuildIcon } from '@/public/icons/PauseBuild.icon';
import { DropBuildIcon } from '@/public/icons/DropBuild.icon';

import {
  ButtonWrapper,
  FieldOfButtons,
  MainWrapperStyle,
  SetupFieldStyle,
  StyleBackButton,
  StyleEditButton,
  StyleFieldOfDate,
  StyleTextButton,
  SubTitleStyle,
  SubWrapperStyle,
  TitleStyle,
} from './Styles/Styles';

const ScriptLogsSubHeader = ({ pageName }: { pageName: string }) => {
  const [status, setStatus] = useState('COMPLETED');
  const [state, setState] = useState(0);
  const [mainAction, setMainAction] = useState('Back');
  const [subButtons, setSubByttons] = useState(['Back', 'Edit']);
  const [dateByBuild, setDateByBuild] = useState(
    new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  );
  const [dateByUpdate, setDateByUpdate] = useState(
    new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  );

  return (
    <Box sx={MainWrapperStyle}>
      <Box sx={SubWrapperStyle}>
        <Typography sx={TitleStyle}>{pageName}</Typography>
        <Box sx={ButtonWrapper}>
          {subButtons.map((button, index) => {
            return (
              <ScriptSetupButton
                key={index}
                children={
                  <Typography sx={StyleTextButton}>{button}</Typography>
                }
                action={() => console.log('mainAction', button)}
                styles={button !== 'Edit' ? StyleBackButton : StyleEditButton}
              />
            );
          })}
        </Box>
      </Box>
      <Typography></Typography>
      <Box sx={SetupFieldStyle}>
        <Box sx={{ display: 'flex' }}>
          <Typography sx={SubTitleStyle}>{status}</Typography>
          {state === 0 ? (
            <ScriptSetupButton
              children={RunBuildIcon()}
              action={() => setState(1)}
              styles={{
                marginLeft: '43px',
              }}
            />
          ) : state === 1 ? (
            <Box sx={FieldOfButtons}>
              <ScriptSetupButton
                children={PauseBuildIcon()}
                action={() => setState(2)}
                styles={{ marginLeft: '43px' }}
              />
              <ScriptSetupButton
                children={DropBuildIcon()}
                action={() => setState(0)}
                styles={{ marginLeft: '8px' }}
              />
            </Box>
          ) : state === 2 ? (
            <Box sx={FieldOfButtons}>
              <ScriptSetupButton
                children={RunBuildIcon()}
                action={() => setState(1)}
                styles={{ marginLeft: '43px' }}
              />
              <ScriptSetupButton
                children={DropBuildIcon()}
                action={() => setState(0)}
                styles={{ marginLeft: '8px' }}
              />
            </Box>
          ) : null}
        </Box>
        <Typography sx={StyleFieldOfDate}>
          Create at {dateByBuild} by wzadmin. Last updated at {dateByUpdate} by
          wzadmin.
        </Typography>
      </Box>
    </Box>
  );
};

export default ScriptLogsSubHeader;
