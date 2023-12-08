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
import { Box, Button, Modal, Stack } from '@mui/material';
import { useState } from 'react';
import { laguages, types } from './constants';
import { ModalItem } from '../ProfileModal/style';

export const DefinitionsModal = ({
  open,
  closeModal
}: {
  open: boolean;
  closeModal: () => void;
}): JSX.Element => {
  const [openLanguageModal, setOpenLaguageModal] = useState<boolean>(false);
  const [openTypeModal, setOpenTypeModal] = useState<boolean>(false);
  return (
    <Modal
      open={open}
      BackdropComponent={StyledBackdrop}
      onClose={closeModal}
    >
      <ModaLBox sx={{ width: '480px', gap: '24px' }}>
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
          <GrayButton
            disableTouchRipple={true}
            onClick={closeModal}
          >
            <PictureSmallIcon />
          </GrayButton>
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
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Language
            </TypographyMontserrat500>
            <Stack
              flexDirection={'row'}
              sx={{ height: '34px', width: '100%' }}
            >
              <Button
                disableTouchRipple={true}
                onClick={() => {
                  setOpenLaguageModal(!openLanguageModal);
                }}
                sx={{
                  height: '100%',
                  width: '100%',
                  backgroundColor: '#FFFFFF1A',
                  borderRadius: '6px',
                  alignItems: 'center',
                  padding: '0 18px',
                  justifyContent: 'space-between',
                  '&:hover': {
                    backgroundColor: '#FFFFFF26'
                  },
                  '&:active': {
                    backgroundColor: '#FFFFFF26'
                  }
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '14px', textTransform: 'initial' }}
                >
                  {'Choose language'}
                </TypographyMontserrat500>
                <Box sx={{ display: 'flex' }}>
                  <ArrowUpIcon />
                </Box>
              </Button>
            </Stack>
          </Stack>
          {openLanguageModal && (
            <Stack
              flexDirection={'column'}
              sx={{
                width: '91%',
                padding: '12px 0',
                top: '140px',
                position: 'absolute',
                borderRadius: '10px',
                backgroundColor: 'rgba(16, 22, 28)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                zIndex: '1'
              }}
            >
              {laguages.map((item, index) => (
                <ModalItem
                  key={index}
                  index={index}
                >
                  {item}
                </ModalItem>
              ))}
            </Stack>
          )}
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Type
            </TypographyMontserrat500>
            <Stack
              flexDirection={'row'}
              sx={{ height: '34px', width: '100%' }}
            >
              <Button
                disableTouchRipple={true}
                onClick={() => {
                  setOpenTypeModal(!openTypeModal);
                }}
                sx={{
                  height: '100%',
                  width: '100%',
                  backgroundColor: '#FFFFFF1A',
                  borderRadius: '6px',
                  alignItems: 'center',
                  padding: '0 18px',
                  justifyContent: 'space-between',
                  '&:hover': {
                    backgroundColor: '#FFFFFF26'
                  },
                  '&:active': {
                    backgroundColor: '#FFFFFF26'
                  }
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '14px', textTransform: 'initial' }}
                >
                  {'Choose type'}
                </TypographyMontserrat500>
                <Box sx={{ display: 'flex' }}>
                  <ArrowUpIcon />
                </Box>
              </Button>
            </Stack>
            {openTypeModal && (
              <Stack
                flexDirection={'column'}
                sx={{
                  width: '91%',
                  padding: '12px 0',
                  top: '215px',
                  position: 'absolute',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(16, 22, 28)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  zIndex: '1'
                }}
              >
                {types.map((item, index) => (
                  <ModalItem
                    key={index}
                    index={index}
                  >
                    {item}
                  </ModalItem>
                ))}
              </Stack>
            )}
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px',
              marginBottom: '14px'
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
              placeholder='Enter...'
              InputLabelProps={{
                shrink: false,
                style: { height: '34px' }
              }}
              variant='outlined'
              inputProps={{
                style: {
                  height: '100px',
                  scrollbarWidth: 'none'
                }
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
////
