'use client';

import { StyledBackdrop } from '@/public/style';
import { Avatar, Button, Modal, Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import {
  TypographyMontserrat400,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';
import { MediumMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { ModalProps } from './interfaces';
import { CreateGroupModal } from '@/src/components/AllModals/CreateGroupModal/CreateGroupModal';
import backgroundImage from '../../../../../public/images/dashedBorder.png';
import { UploadPhotoIcon } from '@/public/icons/UploadPhoto.icon';
import { addWidgetSvg } from '@/src/requests/addWidgetSvg';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getWidgetSvg } from '@/src/requests/getWidgetSvg';
import { ErrorTypography } from '@/src/components/common/CustomInput/ErrorTypography';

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
  setGroupName,
  groupType,
  isNew,
  handleSave,
  checkName,
  setCheckName
}: ModalProps) => {
  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [openCreateGroup, setOpenCreateGroup] = useState<boolean>(false);

  const handleCloseCreateGroupModal = () => {
    setOpenCreateGroup(false);
  };
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const [avatarId, setAvatarId] = useState<string>('');
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const file = event.target.files[0];
      if (isScript) {
        addWidgetSvg(
          file,
          scriptDraft.sourceId,
          scriptDraft.draftId,
          setAvatarId,
          isScript
        );
        return;
      }
      addWidgetSvg(
        file,
        widgetTemplateDraft.sourceId,
        widgetTemplateDraft.draftId,
        setAvatarId,
        isScript
      );
    }
  };
  useEffect(() => {
    if (isScript && !isNew && scriptDraft.sourceId && scriptDraft.draftId) {
      getWidgetSvg(
        scriptDraft.sourceId,
        scriptDraft.draftId,
        setAvatarId,
        isScript
      );
      return;
    }
    if (!isNew && widgetTemplateDraft.sourceId && widgetTemplateDraft.draftId) {
      getWidgetSvg(
        widgetTemplateDraft.sourceId,
        widgetTemplateDraft.draftId,
        setAvatarId,
        isScript
      );
    }
  }, [
    widgetTemplateDraft.lastModifiedTimestamp,
    scriptDraft.lastModifiedTimestamp
  ]);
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
        <CreateGroupModal
          open={openCreateGroup}
          handleClose={handleCloseCreateGroupModal}
          groupType={groupType}
        />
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
        <Stack
          flexDirection={'column'}
          gap={'12px'}
          sx={{
            width: '100%',
            alignItems: 'center',
            marginBottom: '24px'
          }}
        >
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
            <TypographyMontserrat400 sx={{ fontSize: '14px', mt: '26px' }}>
              Download SVG
            </TypographyMontserrat400>

            <Box>
              {avatarId ? (
                <Avatar
                  src={avatarId}
                  sx={{ width: '117px', height: '117px', borderRadius: '10px' }}
                />
              ) : (
                <Stack
                  flexDirection={'row'}
                  sx={{
                    width: '117px',
                    height: '117px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    borderRadius: '10px',
                    backgroundImage: `url(${backgroundImage.src})`
                  }}
                >
                  <UploadPhotoIcon />
                </Stack>
              )}
            </Box>
          </Button>
        </Stack>
        <Box sx={{ mt: '24px' }}>
          <Box sx={{ mb: '20px', width: '432px', position: 'relative' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Name'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              sx={
                checkName
                  ? {
                      '& fieldset': {
                        borderColor: '#BB382F !important'
                      },
                      '&:hover fieldset': {
                        borderColor: '#BB382F !important'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#BB382F !important'
                      },
                      mt: '6px'
                    }
                  : { mt: '6px' }
              }
              variant='outlined'
              inputProps={{
                style: { minHeight: '34px', padding: '0 14px' }
              }}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setCheckName(false);
              }}
              size='small'
            />
            {checkName && (
              <ErrorTypography>{'Data entered incorrectly'}</ErrorTypography>
            )}
          </Box>

          <Box sx={{ mb: '14px', width: '432px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Description'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              sx={{ mt: '6px' }}
              variant='outlined'
              multiline
              rows={4}
              inputProps={{
                style: { minHeight: '34px', maxHeight: '72px', padding: '0' }
              }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              // disabled={isScript}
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
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{ width: '100%' }}
              >
                <Box>{groupName}</Box>

                <OptionsOpenIcon />
              </Stack>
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
                backgroundColor: 'transparent',
                width: '430px'
              }
            }}
          >
            <Stack
              flexDirection={'column'}
              sx={{
                width: '100%',
                maxHeight: '145px',
                padding: '12px 0',
                borderRadius: '10px',
                backgroundColor: '#10161C',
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
              <Stack
                alignItems={'center'}
                marginTop='10px'
              >
                <MediumMUIButton
                  sx={{
                    width: '90%',
                    height: '34px',
                    textTransform: 'initial'
                  }}
                  onClick={() => {
                    setOpenCreateGroup(true);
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

          <Stack alignItems={'flex-end'}>
            <MediumMUIButton
              sx={{ height: '44px' }}
              onClick={handleSave}
            >
              <TypographyMontserrat500 fontSize={'16px'}>
                Save
              </TypographyMontserrat500>
            </MediumMUIButton>
          </Stack>
        </Box>
      </Box>
    </Modal>
  );
};
