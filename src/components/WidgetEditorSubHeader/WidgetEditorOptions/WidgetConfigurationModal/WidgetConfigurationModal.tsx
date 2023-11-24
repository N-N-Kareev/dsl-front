import { Button, Grid, Modal } from '@mui/material';
import { StyledBackdrop } from '@/public/style';
import { Box, Stack } from '@mui/system';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';
import {
  ConfigurationInnerButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from '@/src/styles/muiEditorStyles';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { InfoIcon } from '@/public/icons/Info.icon';
import { ItalicIcon } from '@/public/icons/widgetEditor/configurationOption/Italic.icon';
import { UnderlineIcon } from '@/public/icons/widgetEditor/configurationOption/Underline.icon';
import { OpChickSmallIcon } from '@/public/icons/widgetEditor/configurationOption/OpChickSmall.icon';
import { useState } from 'react';
import ConfigurationCssUiMode from './ConfigurationCssUiMode';
import ConfigurationFilterMode from './ConfigurationFilterMode';
import ConfigurationComponentsMode from './ConfigurationComponentsMode';
import ConfigurationUiMode from './ConfigurationUiMode';

const WidgetConfigurationModal = ({
  openModal,
  handleCloseModal,
}: {
  openModal: boolean;
  handleCloseModal: () => void;
}) => {
  const [selectedMode, setSelectedMode] = useState<string>('Components');

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '447px',
          // height: '492px',
          display: 'flex',
          flexDirection: 'column',
          // justifyContent: 'center',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            justifyContent: 'right',
            marginBottom: '14px',
          }}
        >
          {' '}
          <BlueButton disableTouchRipple={true} onClick={handleCloseModal}>
            <CrossIcon />
          </BlueButton>
        </Box>
        <Box
          sx={{
            width: '100%',
            padding: '5px',
            borderRadius: '6px',
            backgroundColor: '#10161C80',
            marginBottom: '14px',
          }}
        >
          <Grid
            gridTemplateColumns={
              '[start] 30% [componentsLine] auto [cssUiLine] auto [filterLine] auto [uiLine]'
            }
            sx={{
              display: 'inline-grid',
              width: '100%',
              gap: '5px',
              // flexDirection: 'row',
              // width: '100%',
              // justifyContent: 'space-between',
              // padding: '5px',
            }}
          >
            <ConfigurationInnerButton
              selected={selectedMode === 'Components' ? true : false}
              sx={{ justifyItems: 'center', gap: '8px' }}
              onClick={() => setSelectedMode('Components')}
            >
              <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                Components
              </TypographyMontserrat600>
              <InfoIcon />
            </ConfigurationInnerButton>
            <ConfigurationInnerButton
              selected={selectedMode === 'CSS UI' ? true : false}
              sx={{ justifyItems: 'center', gap: '8px' }}
              onClick={() => setSelectedMode('CSS UI')}
            >
              <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                CSS UI
              </TypographyMontserrat600>
              <InfoIcon />
            </ConfigurationInnerButton>
            <ConfigurationInnerButton
              selected={selectedMode === 'Filter' ? true : false}
              sx={{ justifyItems: 'center', gap: '8px' }}
              onClick={() => setSelectedMode('Filter')}
            >
              <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                Filter
              </TypographyMontserrat600>
              <InfoIcon />
            </ConfigurationInnerButton>
            <ConfigurationInnerButton
              selected={selectedMode === 'UI' ? true : false}
              sx={{ justifyItems: 'center', gap: '8px' }}
              onClick={() => setSelectedMode('UI')}
            >
              <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                UI
              </TypographyMontserrat600>
              <InfoIcon />
            </ConfigurationInnerButton>
          </Grid>
        </Box>
        {selectedMode === 'Components' && <ConfigurationComponentsMode />}
        {selectedMode === 'CSS UI' && <ConfigurationCssUiMode />}
        {selectedMode === 'Filter' && <ConfigurationFilterMode />}
        {selectedMode === 'UI' && <ConfigurationUiMode />}
      </Box>
    </Modal>
  );
};

export default WidgetConfigurationModal;
