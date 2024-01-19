'use client';

import { CrossIcon } from '@/public/icons/Cross.icon';
import { UploadPhotoIcon } from '@/public/icons/UploadPhoto.icon';
import { addUserAvatar } from '@/src/requests/addUserAvatar';
import { updateUser } from '@/src/store/actions/updateUser';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { BackMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  TypographyMontserrat400,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Avatar, Box, Button, Modal, Stack } from '@mui/material';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import backgroundImage from '../../../../public/images/dashedBorder.png';
import { StyledBackdrop } from '@/public/style';

export const EditProfileModal = ({
  open,
  userRole,
  handleClose,
  avatar
}: {
  open: boolean;
  userRole: string;
  handleClose: () => void;
  avatar: string | undefined;
}): JSX.Element => {
  const userDraft = useSelector((state: State) => state.userDraft);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('');
  const [openAvatar, setOpenAvatar] = useState<boolean>(false);

  const [userAvatar, setUserAvatar] = useState<string>('');

  useEffect(() => {
    setName(userDraft.firstName || '');
    setEmail(userDraft.email || '');
    setPhone(userDraft.phone || '');
    setLastName(userDraft.lastName || '');
    setRole(userRole || '');
    if (avatar) {
      setUserAvatar(avatar);
    }
  }, [open, userDraft, userRole, avatar]);

  useEffect(() => {
    if (userAvatar || avatar) {
      setOpenAvatar(true);
    }
  }, [userAvatar, avatar]);

  const handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value.replace(/[^\d+]/g, ''); // Оставляем только цифры и символ "+"
    const maxLengthWithPlus = 12;
    const maxLengthWithoutPlus = 11;

    // Обрезаем ввод до максимальной длины
    if (inputValue.startsWith('+')) {
      inputValue = inputValue.slice(0, maxLengthWithPlus);
    } else {
      inputValue = inputValue.slice(0, maxLengthWithoutPlus);
    }

    setPhone(inputValue);
  };

  const handleLastName = (e: ChangeEvent<HTMLInputElement>) => {
    setLastName(e.target.value);
  };

  const handleChangeRole = (e: ChangeEvent<HTMLInputElement>) => {
    setRole(e.target.value);
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const file = event.target.files[0];
      addUserAvatar(file, userDraft.sourceId, userDraft.draftId, setUserAvatar);
    }
  };

  return (
    <Modal
      open={open}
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
          width: '450px',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          flexDirection={'column'}
          gap={'24px'}
          sx={{ width: '100%' }}
        >
          <TypographyMontserrat600 fontSize={'16px'}>
            {'Profile'}
          </TypographyMontserrat600>
          <Stack
            direction={'row'}
            sx={{ width: '100%' }}
            justifyContent={'center'}
          >
            {userAvatar && openAvatar ? (
              <Stack
                direction={'row'}
                sx={{}}
              >
                <Avatar
                  alt={userDraft.firstName}
                  src={userAvatar}
                  sx={{ width: 180, height: 180 }}
                />
                <SimpleMUIButton
                  isicon
                  verysmall
                  sx={{
                    position: 'relative',
                    right: '20px',
                    paddingLeft: '1px'
                  }}
                  onClick={() => {
                    setOpenAvatar(false);
                  }}
                >
                  <CrossIcon />
                </SimpleMUIButton>
              </Stack>
            ) : (
              <>
                <input
                  type='file'
                  accept='image/*'
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileInputChange}
                />
                <Button
                  disableTouchRipple={true}
                  sx={{
                    flexDirection: 'column',
                    gap: '12px',
                    width: '140px',
                    height: '146px',
                    padding: 0,
                    textTransform: 'initial',
                    backgroundColor: 'transparent',
                    '&:acitve': {
                      backgroundColor: 'transparent'
                    },
                    '&:hover': {
                      backgroundColor: 'transparent'
                    }
                  }}
                  onClick={() => {
                    if (fileInputRef.current) {
                      fileInputRef.current.click();
                    }
                  }}
                >
                  <Box>
                    <TypographyMontserrat400 sx={{ fontSize: '14px' }}>
                      Upload one photo
                    </TypographyMontserrat400>
                  </Box>

                  <Box>
                    <Stack
                      flexDirection={'row'}
                      sx={{
                        width: '117px',
                        height: '117px',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `url(${backgroundImage.src})`
                      }}
                    >
                      <UploadPhotoIcon />
                    </Stack>
                  </Box>
                </Button>
              </>
            )}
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
              Name
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeName}
              value={name}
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
              Last name
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter last name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleLastName}
              value={lastName}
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
              E-mail
            </TypographyMontserrat500>
            <TextFieldConfCustom
              type='email'
              placeholder='Enter e-mail'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeEmail}
              value={email}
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
              Phone number
            </TypographyMontserrat500>
            <TextFieldConfCustom
              type='tel'
              placeholder='Enter phone number'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangePhone}
              value={phone}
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
              Role
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter site'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeRole}
              value={role}
              disabled
            />
          </Stack>
          <Stack
            direction={'row'}
            gap={'14px'}
            justifyContent={'flex-end'}
          >
            <BackMUIButton onClick={handleClose}>
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                {'Back'}
              </TypographyMontserrat500>
            </BackMUIButton>
            <SimpleMUIButton
              sx={{ height: '44px' }}
              onClick={() => {
                store.dispatch(
                  updateUser({
                    userDraftId: userDraft.draftId,
                    firstName: name,
                    lastName: lastName,
                    email: email,
                    phone: phone
                  })
                );
                handleClose();
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                {'Save'}
              </TypographyMontserrat500>
            </SimpleMUIButton>
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
