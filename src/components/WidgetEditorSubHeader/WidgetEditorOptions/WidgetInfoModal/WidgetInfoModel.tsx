'use client';

import { StyledBackdrop } from '@/public/style';
import { Button, Modal, Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';
import { ModalItem } from '@/src/components/AllModals/ProfileModal/style';
import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import { useEffect, useState } from 'react';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { ModalProps } from './interfaces';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

export const WidgetInfoModal = ({
  openModal,
  handleCloseModal,
  name,
  setName,
  description,
  setDescription,
  isScript,
  groupId,
  setGroupId,
  groups,
  groupName,
  setGroupName
}: ModalProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // const [groupName, setGroupName] = useState<string>('');

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  // const groups = useSelector((state: State) => state.groups);

  // useEffect(() => {
  //   if (groups.content) {
  //     setGroupId(groups.content[0].id);
  //     setGroupName(groups.content[0].name);
  //   }
  // }, [groups]);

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
          width: '430px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Info
          </TypographyMontserrat500>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleCloseModal}
          >
            <CrossIcon />
          </BlueButton>
        </Box>
        <Box sx={{ mt: '24px' }}>
          <Box sx={{ mb: '14px', width: '432px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Name'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              sx={{ mt: '6px' }}
              variant='outlined'
              inputProps={{
                style: { minHeight: '34px', padding: '0 14px' }
              }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              size='small'
            />
          </Box>
          <Box sx={{ mb: '14px', width: '432px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Description'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              sx={{ mt: '6px' }}
              variant='outlined'
              multiline
              inputProps={{
                style: { minHeight: '34px', padding: '0' }
              }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              disabled={isScript}
            />
          </Box>
          <Stack sx={{ mb: '14px', width: '432px', gap: '6px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Group'}
            </TypographyMontserrat500>
            <Button
              onClick={(event) => handleClick(event)}
              disableTouchRipple
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                borderRadius: '6px',
                color: '#FFF',
                background: 'rgba(255, 255, 255, 0.10)',
                width: '100%',
                height: '34px',
                p: '0 14px',
                textTransform: 'initial',
                '&:hover, &:active': {
                  background: 'rgba(255, 255, 255, 0.10)'
                }
              }}
            >
              {groupName}
              <OptionsOpenIcon />
            </Button>
          </Stack>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left'
            }}
            PaperProps={{
              sx: {
                overflow: 'hidden',
                backgroundColor: 'transparent'
              }
            }}
          >
            <Stack
              flexDirection={'column'}
              sx={{
                width: '278px',
                height: '145px',
                padding: '12px 0',
                borderRadius: '10px',
                backgroundColor: '#FFFFFF26',
                border: '1px solid rgba(255, 255, 255, 0.15)',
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
              {groups?.content?.map((item) => (
                <Button
                  key={item.id}
                  disableTouchRipple
                  onClick={(e) => {
                    setGroupName(item.name);
                    setGroupId(item.id);
                    handleClick(e);
                  }}
                  sx={
                    item.id === groupId
                      ? {
                          display: 'flex',
                          textTransform: 'initial',
                          justifyContent: 'start',
                          alignItens: 'center',
                          height: '36px',
                          padding: '11px 0px 12px 24px',
                          fontFamily: 'Montserrat',
                          fontSize: '14px',
                          fontWeight: '500',
                          color: '#FFF',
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
                      : {
                          display: 'flex',
                          textTransform: 'initial',
                          justifyContent: 'start',
                          alignItens: 'center',
                          height: '36px',
                          padding: '11px 0px 12px 24px',
                          fontFamily: 'Montserrat',
                          fontSize: '14px',
                          fontWeight: '500',
                          color: '#FFF',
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
                  {item.name}
                </Button>
              ))}
              <Stack alignItems={'center'}>
                <MediumMUIButton
                  sx={{
                    width: '250px',
                    height: '34px',
                    textTransform: 'initial'
                  }}
                >
                  <Stack
                    alignItems={'center'}
                    direction={'row'}
                    gap={'5px'}
                  >
                    <PlusInCircle />
                    <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                      Add a new group
                    </TypographyMontserrat500>
                  </Stack>
                </MediumMUIButton>
              </Stack>
            </Stack>
          </Popover>
        </Box>
      </Box>
    </Modal>
  );
};
