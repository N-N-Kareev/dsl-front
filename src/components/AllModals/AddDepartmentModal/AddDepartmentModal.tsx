'use client';

import { CrossIcon } from '@/public/icons/Cross.icon';
import { PasteImageIcon } from '@/public/icons/generalPage/PasteImage.icon';
import { StyledBackdrop } from '@/public/style';
import { createDepartment } from '@/src/store/actions/createDepartment';
import { store } from '@/src/store/store';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  GrayButton,
  TypographyMontserrat400,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Box, Modal, Stack } from '@mui/material';
import { ChangeEvent, useState } from 'react';

const AddDepartmentModal = ({
  openModal,
  handleCloseModal,
  departmnetDraftId
}: {
  openModal: boolean;
  handleCloseModal: () => void;
  departmnetDraftId: string | null;
}) => {
  const [name, setName] = useState<string>('');

  const handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          flexDirection={'column'}
          sx={{ width: '100%' }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: '26px'
            }}
          >
            <TypographyMontserrat600>
              {'Create a new department'}
            </TypographyMontserrat600>
            <SimpleMUIButton
              isicon
              verysmall
              onClick={() => {
                handleCloseModal();
              }}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'12px'}
            sx={{
              width: '100%',
              alignItems: 'center',
              marginBottom: '24px'
            }}
          >
            <TypographyMontserrat400 fontSize={'14px'}>
              {'Upload one file'}
            </TypographyMontserrat400>
            <Box>
              <PasteImageIcon />
            </Box>
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'6px'}
            marginBottom={'24px'}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Department name'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              onChange={handleChangeName}
              placeholder='Enter department name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'row'}
            gap={'14px'}
            sx={{ width: '100%', justifyContent: 'end' }}
          >
            <GrayButton
              onClick={() => {
                handleCloseModal();
              }}
              sx={{ height: '44px', width: '140px' }}
            >
              <TypographyMontserrat500>{'Back'}</TypographyMontserrat500>
            </GrayButton>
            <SimpleMUIButton
              sx={{ height: '44px' }}
              onClick={() => {
                store.dispatch(createDepartment(name, departmnetDraftId));
                handleCloseModal();
              }}
            >
              <TypographyMontserrat500>{'Save'}</TypographyMontserrat500>
            </SimpleMUIButton>
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};

export default AddDepartmentModal;
