import { Grid, Modal, Stack } from '@mui/material';
import { StyledBackdrop } from '@/public/style';
import { Box } from '@mui/system';
import { ConfigurationInnerButton } from '@/src/styles/muiEditorStyles';
import { InfoIcon } from '@/public/icons/Info.icon';
import { useState } from 'react';
import ConfigurationCssUiMode from './ConfigurationCssUiMode';
import ConfigurationFilterMode from './ConfigurationFilterMode';
import ConfigurationComponentsMode from './ConfigurationComponents/ConfigurationComponentsMode';
import ConfigurationUiMode from './ConfigurationUiMode';
import {
  BigLightBlueButton,
  BlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { ArrowDropDownIcon } from '@mui/x-date-pickers';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';

const WidgetConfigurationModal = ({
  openModal,
  handleCloseModal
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
          width: selectedMode === 'Components' ? '808px' : '447px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px',
          maxHeight: '840px'
        }}
      >
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            justifyContent: 'left',
            marginBottom: '14px'
          }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Stack
              flexDirection={'row'}
              gap={'5px'}
            >
              <ArrowUpIcon />
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                Widget name
              </TypographyMontserrat500>
            </Stack>
            {/* Не удалять  */}
            {/* <BlueButton
              disableTouchRipple={true}
              onClick={handleCloseModal}
            >
              <CrossIcon />
            </BlueButton> */}
          </Stack>
        </Stack>
        <Box
          sx={{
            width: '100%',
            padding: '5px',
            borderRadius: '6px',
            backgroundColor: '#10161C80',
            marginBottom: '14px'
          }}
        >
          <Grid
            gridTemplateColumns={
              '[start] 33% [componentsLine] auto [cssUiLine] auto [filterLine]'
            }
            sx={{
              display: 'inline-grid',
              width: '100%',
              gap: '5px'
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
            {/* <ConfigurationInnerButton
              selected={selectedMode === 'UI' ? true : false}
              sx={{ justifyItems: 'center', gap: '8px' }}
              onClick={() => setSelectedMode('UI')}
            >
              <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                UI
              </TypographyMontserrat600>
              <InfoIcon />
            </ConfigurationInnerButton> */}
          </Grid>
        </Box>
        {selectedMode === 'Components' && (
          <ConfigurationComponentsMode handleClose={handleCloseModal} />
        )}
        {selectedMode === 'CSS UI' && <ConfigurationCssUiMode />}
        {selectedMode === 'Filter' && <ConfigurationFilterMode />}
        {/* {selectedMode === 'UI' && <ConfigurationUiMode />} */}
        {selectedMode !== 'Components' && (
          <Stack
            direction={'row'}
            sx={{ width: '100%', justifyContent: 'end', marginTop: '24px' }}
          >
            <BigLightBlueButton
              disableTouchRipple={true}
              onClick={handleCloseModal}
            >
              Save
            </BigLightBlueButton>
          </Stack>
        )}
      </Box>
    </Modal>
  );
};

export default WidgetConfigurationModal;
