'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { StyledBackdrop } from '@/public/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';

import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  BigBlueButton,
  BigGreyButton,
  IconButtonWithoutBackground,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Button, Modal, Stack } from '@mui/material';
import { useSelector } from 'react-redux';
import { RolesData } from '@/src/store/counter/rolesSlice';
import { State } from '@/src/store/initialState';
import { useState } from 'react';
import { invitationUser } from '@/src/requests/invitationUser';

export const CreateEmployeeModal = ({
  open,
  handleClose
}: {
  open: boolean;
  handleClose: () => void;
}): JSX.Element => {
  const roles: RolesData = useSelector((state: State) => state.roles);

  const [openRoleModal, setOpenRoleModal] = useState<boolean>(false);
  const [selectRole, setSelectRole] = useState<string>('');
  const [selectRoleId, setSelectRoleId] = useState<string>('');

  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');

  const handleFirstName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value);
  };

  const handleLastName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastName(e.target.value);
  };

  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox sx={{ width: '500px' }}>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Invite a new employee
          </TypographyMontserrat600>
        </Stack>
        <Stack
          direction={'column'}
          sx={{ gap: '24px', width: '100%', margin: '42px 0 40px 0' }}
        >
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              onChange={handleFirstName}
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
              Last name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter last name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              onChange={handleLastName}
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
              E-mail*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter e-mail'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              onChange={handleEmail}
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
              Phone number
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter phone number'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              onChange={handlePhone}
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px',
              position: 'relative'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Role*
            </TypographyMontserrat500>
            <Button
              disableTouchRipple={true}
              sx={{
                flexDirection: 'row',
                width: '100%',
                height: '34px',
                padding: '0 16px',
                boxSizing: 'border-box',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF30',
                textTransform: 'initial',
                '&:active': {
                  backgroundColor: '#FFFFFF30'
                },
                '&:hover': {
                  backgroundColor: '#FFFFFF30'
                }
              }}
              onClick={() => {
                setOpenRoleModal(!openRoleModal);
              }}
            >
              <TypographyMontserrat500
                sx={{ color: '#FFFFFF70', fontSize: '13px' }}
              >
                {selectRole ? selectRole : 'Choose role'}
              </TypographyMontserrat500>
              <ArrowUpIcon />
            </Button>
            {openRoleModal && (
              <Stack
                sx={{
                  width: '100%',
                  height: '154px',
                  backgroundColor: '#10161C',
                  borderRadius: '6px',
                  position: 'absolute',
                  zIndex: 10,
                  border: '1px solid #FFFFFF26',
                  top: '70px',
                  overflowY: 'auto',
                  '&::-webkit-scrollbar': {
                    width: '4px'
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'transparent'
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: '#D9D9D9',
                    borderRadius: '8px'
                  },
                  scrollbarWidth: 'thin',
                  scrollbarColor: 'rgba(0,0,0,.1) transparent'
                }}
              >
                {roles.content.map((role) => (
                  <Button
                    key={role.id}
                    disableTouchRipple={true}
                    onClick={() => {
                      setSelectRole(role.name);
                      setSelectRoleId(role.id);
                      setOpenRoleModal(false);
                    }}
                    sx={
                      selectRole === role.name
                        ? {
                            background: '#2A2B6B',
                            backdropFilter: 'blur(2px)',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '8px',
                              height: '100%',
                              background: '#3D3AB8'
                            },
                            justifyContent: 'start',
                            alignItems: 'center',
                            gap: '14px',
                            height: '40px',
                            textTransform: 'initial',
                            '&:hover': {
                              background: '#2A2B6B',
                              backdropFilter: 'blur(2px)',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '8px',
                                height: '100%',
                                background: '#3D3AB8'
                              }
                            },
                            '&:active': {
                              background: '#2A2B6B',
                              backdropFilter: 'blur(2px)',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '8px',
                                height: '100%',
                                background: '#3D3AB8'
                              }
                            }
                          }
                        : {
                            justifyContent: 'start',
                            alignItems: 'center',
                            gap: '14px',
                            height: '40px',
                            textTransform: 'initial',
                            '&:hover': {
                              background: '#2A2B6B',
                              backdropFilter: 'blur(2px)',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '8px',
                                height: '100%',
                                background: '#3D3AB8'
                              }
                            },
                            '&:active': {
                              background: '#2A2B6B',
                              backdropFilter: 'blur(2px)',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '8px',
                                height: '100%',
                                background: '#3D3AB8'
                              }
                            }
                          }
                    }
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: '14px', marginLeft: '8px' }}
                    >
                      {role.name}
                    </TypographyMontserrat500>
                  </Button>
                ))}
              </Stack>
            )}
          </Stack>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'end',
            width: '100%',
            gap: '14px'
          }}
        >
          <BigGreyButton
            onClick={handleClose}
            disableTouchRipple={true}
          >
            Back
          </BigGreyButton>
          <BigBlueButton
            onClick={async () => {
              if (firstName && lastName && email && selectRoleId) {
                await invitationUser(
                  firstName,
                  lastName,
                  email,
                  phone,
                  selectRoleId
                );
                handleClose();
              }
            }}
            disableTouchRipple={true}
          >
            Save
          </BigBlueButton>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
