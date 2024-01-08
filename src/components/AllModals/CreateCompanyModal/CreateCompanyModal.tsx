'use client';

import { EmptyImageIcon } from '@/public/icons/createCompanyPage/EmptyImage.icon';
import { createCompanyRequest } from '@/src/requests/createCompanyRequest';
import { createCompany } from '@/src/store/actions/createCompany';
import { store } from '@/src/store/store';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  BigLightBlueButton,
  IconButtonWithoutBackground,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';
import { ChangeEvent, useRef, useState } from 'react';
import { useQuery } from 'react-query';
import { CustomSnackBar } from '../../CustomSnackBar/CustomSnackBar';
import { addCompanyLogo } from '@/src/requests/addCompanyLogo';

export const CreateCompanyModal = ({
  openModal,
  singlePage
}: {
  openModal: boolean;
  singlePage?: boolean;
}) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');

  const handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value);
  };

  const handleChangeAddress = (e: ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value);
  };

  const handleChangeWebSite = (e: ChangeEvent<HTMLInputElement>) => {
    setWebsite(e.target.value);
  };

  // const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  // const { error } = useQuery(
  //   ['dataCompany', name, email, phone, address, website],
  //   () => createCompanyRequest(name, email, phone, address, website)
  // );

  // const handleCloseSnackBar = () => {
  //   setOpenSnackBar(false);
  // };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [avatar, setAvatar] = useState<File | null>(null);

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const file = event.target.files[0];
      setAvatar(file);
      console.log('Выбранный файл:', file);
    }
  };

  return (
    <Modal
      open={openModal}
      onClose={() => {}}
      hideBackdrop={singlePage}
      disableAutoFocus={singlePage}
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
        {/* {!!error && openSnackBar && (
          <CustomSnackBar
            title='Error while executing request of company'
            handleClose={handleCloseSnackBar}
          />
        )} */}
        <Stack
          flexDirection={'column'}
          gap={'24px'}
          sx={{ width: '100%' }}
        >
          <TypographyMontserrat600 fontSize={'16px'}>
            {'Create a new company'}
          </TypographyMontserrat600>
          <Stack
            flexDirection={'row'}
            sx={{ alignItems: 'center' }}
          >
            <input
              type='file'
              accept='image/*'
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleFileInputChange}
            />
            <IconButtonWithoutBackground
              disableTouchRipple={true}
              sx={{
                backgroundColor: '#727170',
                width: '100px',
                height: '100px',
                borderRadius: '12px',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '24px',
                backgroundImage: avatar
                  ? `url(${URL.createObjectURL(avatar)})`
                  : 'none',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                '&:active': {
                  backgroundColor: '#727170'
                },
                '&:hover': {
                  backgroundColor: '#727170'
                }
              }}
              onClick={() => {
                if (fileInputRef.current) {
                  fileInputRef.current.click();
                }
              }}
            >
              {!avatar && <EmptyImageIcon />}
            </IconButtonWithoutBackground>

            <BigLightBlueButton
              sx={{ width: '170px', height: '44px' }}
              disableTouchRipple={true}
              onClick={async () => {
                if (avatar) {
                  await addCompanyLogo(avatar);
                }
              }}
            >
              <TypographyMontserrat500
                textTransform={'initial'}
                sx={{ fontSize: '16px' }}
              >
                {'Add an emblem'}
              </TypographyMontserrat500>
            </BigLightBlueButton>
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
              Company name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter company name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeName}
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
              E-mail*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter e-mail'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeEmail}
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
              placeholder='Enter phone number'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangePhone}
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
              Address
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter address'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeAddress}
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
              Site
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter site'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              onChange={handleChangeWebSite}
            />
          </Stack>
          <SimpleMUIButton
            sx={{ width: '100%', height: '44px' }}
            onClick={() => {
              if (name && email && phone && address && website) {
                store.dispatch(
                  createCompany(name, email, phone, address, website)
                );
              }
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {'Save'}
            </TypographyMontserrat500>
          </SimpleMUIButton>
        </Stack>
      </Stack>
    </Modal>
  );
};
