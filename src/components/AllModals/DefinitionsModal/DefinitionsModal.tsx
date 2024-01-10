'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { FolderOutlinedIcon } from '@/public/icons/FolderOutlined.icon';
import { PictureSmallIcon } from '@/public/icons/PictureSmall.icon';
import { StyledBackdrop } from '@/public/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  BigBlueButton,
  BigGreyButton,
  GrayButton,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Box, Button, Modal, Popover, Stack } from '@mui/material';
import { useState } from 'react';
import { laguages, types } from './constants';
import { ModalItem, ModalItemWorking } from '../ProfileModal/style';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { DefinitionsInput } from './DefinitionsInput';

export const DefinitionsModal = ({
  open,
  closeModal
}: {
  open: boolean;
  closeModal: () => void;
}): JSX.Element => {
  const [openTypeModal, setOpenTypeModal] = useState<boolean>(false);

  const [language, setLanguage] = useState('');
  const [type, setType] = useState('');
  return (
    <Modal
      open={open}
      BackdropComponent={StyledBackdrop}
      onClose={closeModal}
    >
      <ModaLBox sx={{ width: '480px', gap: '14px' }}>
        <Stack
          direction={'row'}
          sx={{
            width: '100%',
            justifyContent: 'space-between'
          }}
        >
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Definitions
          </TypographyMontserrat600>
          <SimpleMUIButton
            isicon
            verysmall
            onClick={closeModal}
          >
            <CrossIcon />
          </SimpleMUIButton>
        </Stack>
        <Stack
          direction={'column'}
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px',
            width: '100%'
          }}
        >
          <DefinitionsInput
            title={language}
            items={laguages}
            setValue={setLanguage}
          />

          <DefinitionsInput
            title={type}
            items={types}
            setValue={setType}
          />

          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
              // marginBottom: '14px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Name
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Description
            </TypographyMontserrat500>
            <TextFieldConfCustom
              variant='outlined'
              inputProps={{
                style: { height: '100px', padding: '0' }
              }}
              size='small'
              placeholder='Enter...'
              InputLabelProps={{
                shrink: false,
                style: { height: '34px' }
              }}
              multiline
              rows={6}
            />
          </Stack>
        </Stack>
        <Button
          disableTouchRipple={true}
          sx={{
            textTransform: 'initial',
            width: '100%',
            height: '64px',
            border: '1px dashed #4170FF',
            backgroundColor: '#4170FF33',
            '&: hover': {
              backgroundColor: '#4170FF33'
            },
            '&:active': {
              backgroundColor: '#4170FF33'
            }
          }}
        >
          <Stack
            direction={'row'}
            sx={{ gap: '8px' }}
          >
            <FolderOutlinedIcon />
            <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
              Сhoose file
            </TypographyMontserrat500>
          </Stack>
        </Button>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'end',
            width: '100%',
            gap: '14px'
          }}
        >
          <BigGreyButton
            onClick={closeModal}
            disableTouchRipple={true}
          >
            Back
          </BigGreyButton>
          <BigBlueButton
            onClick={closeModal}
            disableTouchRipple={true}
          >
            Save
          </BigBlueButton>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
