'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
import { Pagination } from '@/src/components/Pagination/Pagination';
import {
  LightBlueIconButton,
  MediumMUIButton,
  SimpleMUIButton
} from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useState } from 'react';
import { ModalItemWorking } from '../../ProfileModal/style';
import { RemoveModal } from '../../RemoveModal/RemoveModal';

interface EditConfigurationComponentsProps {
  component: string;
  handleModalClose: () => void;
}

export const EditConfigurationComponents = (
  props: EditConfigurationComponentsProps
) => {
  const { component, handleModalClose } = props;
  const [page, setPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  return (
    <Stack
      justifyContent={'space-between'}
      sx={{ height: '100%', pt: '10px' }}
    >
      <Stack gap={'24px'}>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
        >
          <TypographyMontserrat500 fontSize={'16px'}>
            {component}
          </TypographyMontserrat500>
          <Stack
            direction={'row'}
            gap={'14px'}
          >
            <SimpleMUIButton
              sx={{ height: '44px' }}
              onClick={() => setOpenModal(true)}
            >
              <TypographyMontserrat500 fontSize={'16px'}>
                Remove
              </TypographyMontserrat500>
            </SimpleMUIButton>
            <MediumMUIButton sx={{ borderRadius: '6px' }}>
              <TypographyMontserrat500 fontSize={'16px'}>
                Save
              </TypographyMontserrat500>
            </MediumMUIButton>
            <SimpleMUIButton
              isicon
              verysmall
              onClick={() => handleModalClose()}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
        </Stack>
        {page === 1 && (
          <Stack sx={{ gap: '24px' }}>
            <Stack
              flexDirection={'column'}
              sx={{ gap: '6px' }}
            >
              <TypographyMontserrat500 fontSize={'14px'}>
                {'Name'}
              </TypographyMontserrat500>
              <TextFieldConfCustom
                placeholder='Enter name'
                InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                variant='outlined'
                inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              />
            </Stack>
            <Stack sx={{ gap: '14px' }}>
              <TypographyMontserrat500 fontSize={'14px'}>
                {'JS - Client - Data'}
              </TypographyMontserrat500>
              <Box
                sx={{
                  width: 'calc(100% - 28px)',
                  borderRadius: '6px',
                  padding: '14px',
                  backgroundColor: '#FFFFFF26',
                  height: '227px'
                }}
              >
                <Stack
                  flexDirection={'column'}
                  sx={{ gap: '14px' }}
                >
                  <Stack
                    flexDirection={'column'}
                    sx={{ gap: '6px' }}
                  >
                    <Stack
                      flexDirection={'row'}
                      sx={{
                        justifyContent: 'space-between'
                      }}
                    >
                      <TypographyMontserrat500 fontSize={'14px'}>
                        {'Data'}
                      </TypographyMontserrat500>
                      <IconButtonWithoutBackground disableTouchRipple={true}>
                        <ArrowUpIcon />
                      </IconButtonWithoutBackground>
                    </Stack>
                    <TextFieldConfCustom
                      placeholder='Enter data'
                      InputLabelProps={{
                        shrink: false,
                        style: { height: '34px' }
                      }}
                      variant='outlined'
                      size='small'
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
                  <Stack
                    flexDirection={'column'}
                    sx={{ gap: '6px' }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      {'Handler'}
                    </TypographyMontserrat500>
                    <TextFieldConfCustom
                      placeholder='Enter handler'
                      InputLabelProps={{
                        shrink: false,
                        style: { height: '34px' }
                      }}
                      variant='outlined'
                      inputProps={{
                        style: { height: '34px', padding: '0 14px' }
                      }}
                    />
                  </Stack>
                </Stack>
              </Box>
            </Stack>

            <Stack
              flexDirection={'column'}
              sx={{ gap: '6px' }}
            >
              <Stack
                flexDirection={'row'}
                sx={{
                  justifyContent: 'space-between'
                }}
              >
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Description'}
                </TypographyMontserrat500>
                <IconButtonWithoutBackground disableTouchRipple={true}>
                  <ArrowUpIcon />
                </IconButtonWithoutBackground>
              </Stack>
              <TextFieldConfCustom
                placeholder='Enter description'
                InputLabelProps={{
                  shrink: false,
                  style: { height: '34px' }
                }}
                variant='outlined'
                size='small'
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
        )}
        {page === 2 && (
          <Box
            sx={{
              width: 'calc(100% - 28px)',
              borderRadius: '6px',
              padding: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              marginBottom: '14px',
              marginTop: '14px'
            }}
          >
            <Stack
              flexDirection={'column'}
              sx={{ gap: '14px' }}
            >
              <Stack
                flexDirection={'column'}
                sx={{ gap: '6px' }}
              >
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Selector == Component'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter selector'
                  InputLabelProps={{
                    shrink: false,
                    style: { height: '34px' }
                  }}
                  variant='outlined'
                  inputProps={{
                    style: { height: '34px', padding: '0 14px' }
                  }}
                />
              </Stack>
              <Stack
                flexDirection={'column'}
                sx={{ gap: '6px' }}
              >
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'CSS_Class'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Text'
                  InputLabelProps={{
                    shrink: false,
                    style: { height: '34px' }
                  }}
                  variant='outlined'
                  inputProps={{
                    style: { height: '34px', padding: '0 14px' }
                  }}
                />
              </Stack>
              <Box
                sx={{
                  width: 'calc(100% - 28px)',
                  borderRadius: '6px',
                  padding: '14px',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  marginBottom: '14px',
                  marginTop: '14px'
                }}
              >
                <Stack
                  flexDirection={'row'}
                  sx={{
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                    alignItems: 'center'
                  }}
                >
                  <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                    events
                  </TypographyMontserrat500>
                  <LightBlueIconButton
                    disableTouchRipple={true}
                    onClick={(e) => handleClick(e)}
                  >
                    <MoreMenuIcon />
                  </LightBlueIconButton>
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
                      backgroundColor: 'transparent'
                    }
                  }}
                >
                  <Stack
                    flexDirection={'column'}
                    sx={{
                      width: '150px',
                      padding: '12px 0',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(16, 22, 28)',
                      border: '1px solid rgba(255, 255, 255, 0.15)'
                    }}
                  >
                    {['Edit', 'Delete'].map((item, index) => (
                      <ModalItemWorking
                        selected={false}
                        key={index}
                        onClick={(e) => {
                          handleClick(e);
                        }}
                        sx={{
                          cursor: 'pointer',
                          p: '10px 0px 10px 24px',
                          textTransform: 'capitalize'
                        }}
                      >
                        <TypographyMontserrat500
                          noWrap
                          sx={{ fontSize: '14px', lineHeight: 1 }}
                        >
                          {item}
                        </TypographyMontserrat500>
                      </ModalItemWorking>
                    ))}
                  </Stack>
                </Popover>
                <Stack
                  flexDirection={'column'}
                  sx={{ gap: '6px' }}
                >
                  <TypographyMontserrat500 fontSize={'14px'}>
                    {'event_type'}
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder='Enter event_type'
                    InputLabelProps={{
                      shrink: false,
                      style: { height: '34px' }
                    }}
                    variant='outlined'
                    inputProps={{
                      style: { height: '34px', padding: '0 14px' }
                    }}
                  />
                </Stack>
                <Stack
                  flexDirection={'column'}
                  sx={{ gap: '6px', marginTop: '6px' }}
                >
                  <TypographyMontserrat500 fontSize={'14px'}>
                    {'action'}
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder='Enter action'
                    InputLabelProps={{
                      shrink: false,
                      style: { height: '34px' }
                    }}
                    variant='outlined'
                    inputProps={{
                      style: { height: '34px', padding: '0 14px' }
                    }}
                  />
                </Stack>
                <Stack
                  flexDirection={'column'}
                  sx={{ gap: '6px', marginTop: '6px' }}
                >
                  <TypographyMontserrat500 fontSize={'14px'}>
                    {'selector'}
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder='Enter selector'
                    InputLabelProps={{
                      shrink: false,
                      style: { height: '34px' }
                    }}
                    variant='outlined'
                    inputProps={{
                      style: { height: '34px', padding: '0 14px' }
                    }}
                  />
                </Stack>
              </Box>
            </Stack>
          </Box>
        )}
      </Stack>

      <Stack>
        <Pagination
          totalElements={20}
          handleChange={handleChange}
          disableArrow
        />
      </Stack>
      <RemoveModal
        openModal={openModal}
        handleCloseModal={() => setOpenModal(false)}
      />
    </Stack>
  );
};
