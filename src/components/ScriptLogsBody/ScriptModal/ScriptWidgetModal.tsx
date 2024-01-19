'use client';

import { CrossIcon } from '@/public/icons/Cross.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';
import { MediumMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { useState } from 'react';
import { ScriptDashboardModal } from './ScriptDashboardModal';
import { ChartPie } from '../../Statistics/Chart/ChartPie';
import { StyledBackdrop } from '@/public/style';

interface ScriptWidgetModalProps {
  openModal: boolean;
  handleClose: () => void;
}

export const ScriptWidgetModal = (
  props: ScriptWidgetModalProps
): JSX.Element => {
  const { openModal, handleClose } = props;
  const [openDashboardModal, setOpenDashboardModal] = useState(false);
  return (
    <Modal
      open={openModal}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '760px',

          height: '600px',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
        gap={'24px'}
      >
        <ScriptDashboardModal
          openModal={openDashboardModal}
          handleClose={() => {
            handleClose();
            setOpenDashboardModal((prev) => !prev);
          }}
        />
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          sx={{ width: '100%' }}
        >
          <TypographyMontserrat500>Widget Name</TypographyMontserrat500>
          <Stack
            direction={'row'}
            gap={'14px'}
          >
            <MediumMUIButton
              sx={{ borderRadius: '6px' }}
              onClick={() => setOpenDashboardModal((prev) => !prev)}
            >
              <TypographyMontserrat500 fontSize={'16px'}>
                Open widget
              </TypographyMontserrat500>
            </MediumMUIButton>
            <SimpleMUIButton
              isicon
              verysmall
              onClick={() => handleClose()}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
        </Stack>
        <Stack
          direction={'column'}
          alignItems={'center'}
          sx={{
            width: '100%',
            height: '100%'
          }}
        >
          <Stack
            sx={{ width: '470px' }}
            gap={'4px'}
          >
            <ChartPie />
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
