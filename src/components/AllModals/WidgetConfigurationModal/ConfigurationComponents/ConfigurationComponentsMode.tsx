'use client';

import { useState } from 'react';

import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { Box, Button, Stack } from '@mui/material';
import {
  BlueLink,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { ModalItem } from '@/src/components/AllModals/ProfileModal/style';
import { MediumMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { Pagination } from '../../../Pagination/Pagination';
import { EditConfigurationComponents } from './EditConfigurationComponents';

const ConfigurationComponentsMode = (): JSX.Element => {
  const [openList, setOpenList] = useState<boolean>(true);
  const listOfComponents = ['Component#1', 'Component#2', 'Component#3'];
  const [page, setPage] = useState(1);
  const [openEdit, setOpenEdit] = useState(false);
  const [component, setComponent] = useState('');
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Box
      sx={{
        width: '760px',
        height: '720px',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        padding: '16px 20px',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: openList ? 'scroll' : 'hidden',
        '&::-webkit-scrollbar': {
          width: '1px'
        },
        '&::-webkit-scrollbar-thumb': {
          width: '1px',
          height: '38px',
          background: '#FFF'
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: '#23272B'
        },
        '&::-webkit-scrollbar-button': {
          backgroundColor: 'transparent'
        }
      }}
    >
      <Stack
        justifyContent={'space-between'}
        sx={{ height: '100%' }}
      >
        {openEdit ? (
          <EditConfigurationComponents component={component} />
        ) : (
          <>
            <Stack gap={'24px'}>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
              >
                <TypographyMontserrat500 fontSize={'16px'}>
                  Widgets
                </TypographyMontserrat500>
                <Stack
                  direction={'row'}
                  gap={'14px'}
                >
                  <MediumMUIButton sx={{ borderRadius: '6px' }}>
                    <TypographyMontserrat500 fontSize={'16px'}>
                      Save
                    </TypographyMontserrat500>
                  </MediumMUIButton>
                  <SimpleMUIButton
                    isicon
                    verysmall
                  >
                    <CrossIcon />
                  </SimpleMUIButton>
                </Stack>
              </Stack>

              {page === 1 && (
                <Stack flexDirection={'column'}>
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
                      Widget name
                    </TypographyMontserrat500>
                    <TextFieldConfCustom
                      placeholder='Enter widget name'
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
                    sx={{
                      width: '100%',
                      borderRadius: '6px',
                      gap: '6px',
                      marginBottom: '14px'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      Group
                    </TypographyMontserrat500>
                    <TextFieldConfCustom
                      placeholder='Enter group'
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
                    sx={{
                      width: '100%',
                      borderRadius: '6px',
                      gap: '6px',
                      marginBottom: '14px'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      ID
                    </TypographyMontserrat500>
                    <TextFieldConfCustom
                      placeholder='Enter ID'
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
                    sx={{
                      width: '100%',
                      borderRadius: '6px',
                      gap: '6px'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      {'Main description'}
                    </TypographyMontserrat500>
                    <Box
                      sx={{
                        width: 'calc(100% - 28px)',
                        borderRadius: '6px',
                        padding: '14px',
                        backgroundColor: '#FFFFFF26',
                        marginBottom: '14px'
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
                            {'SVG'}
                          </TypographyMontserrat500>
                          <TextFieldConfCustom
                            placeholder='Enter SVG'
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
                            {'Header'}
                          </TypographyMontserrat500>
                          <TextFieldConfCustom
                            placeholder='Enter header'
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
                            {'Picture'}
                          </TypographyMontserrat500>
                          <TextFieldConfCustom
                            placeholder='Enter picture'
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
                            {'Description'}
                          </TypographyMontserrat500>
                          <TextFieldConfCustom
                            placeholder='Enter description'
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
                </Stack>
              )}
              {page === 2 && (
                <>
                  <Stack
                    flexDirection={'column'}
                    sx={{ gap: '6px' }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      {'CSS UI widgets'}
                    </TypographyMontserrat500>
                    <TextFieldConfCustom
                      placeholder='Enter css ui widgets'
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
                    sx={{ gap: '14px' }}
                  >
                    <Stack
                      flexDirection={'column'}
                      sx={{ gap: '6px' }}
                    >
                      <TypographyMontserrat500 fontSize={'14px'}>
                        {'Filter'}
                      </TypographyMontserrat500>
                      <TextFieldConfCustom
                        placeholder='Enter filter'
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
                  <Stack
                    flexDirection={'column'}
                    sx={{ gap: '6px' }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      {'List of components'}
                    </TypographyMontserrat500>

                    {listOfComponents.map((item, index) => (
                      <Stack
                        justifyContent={'center'}
                        key={index}
                        sx={{
                          height: '64px',
                          background: 'rgba(16, 22, 28, 0.50)',
                          ml: '14px'
                        }}
                      >
                        <BlueLink
                          sx={{ '&:hover': { cursor: 'pointer' } }}
                          onClick={() => {
                            setOpenEdit((prev) => !prev);
                            setComponent(item);
                          }}
                        >
                          {item}
                        </BlueLink>
                      </Stack>
                    ))}
                  </Stack>
                </>
              )}
            </Stack>

            <Stack>
              <Pagination
                pagesCount={2}
                handleChange={handleChange}
                disableArrow
              />
            </Stack>
          </>
        )}
      </Stack>
    </Box>
  );
};

export default ConfigurationComponentsMode;
{
  /* <Box
sx={{
  width: '80%',
  height: '755px',
  borderRadius: '5px',
  background: '#10161C80',
  padding: '16px 20px',
  position: 'relative',
  overflowX: 'hidden',
  overflowY: openList ? 'scroll' : 'hidden',
  '&::-webkit-scrollbar': {
    width: '1px'
  },
  '&::-webkit-scrollbar-thumb': {
    width: '1px',
    height: '38px',
    background: '#FFF'
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: '#23272B'
  },
  '&::-webkit-scrollbar-button': {
    backgroundColor: 'transparent'
  }
}}
>
<Stack flexDirection={'column'}>
  <Stack
    flexDirection={'row'}
    sx={{
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      height: '30px',
      marginBottom: '15px'
    }}
  >
    <TypographyMontserrat600 fontSize={'12px'}>
      {'Widgets'}
    </TypographyMontserrat600>
  </Stack>
  <Stack
    flexDirection={'row'}
    sx={{ height: '44px', width: '100%', marginBottom: '24px' }}
  >
    <Button
      onClick={() => {
        setOpenComponentModal(!openComponentModal);
      }}
      sx={{
        height: '100%',
        width: '100%',
        backgroundColor: '#FFFFFF1A',
        borderRadius: '6px',
        alignItems: 'center',
        padding: '0 18px',
        justifyContent: 'space-between',
        border: '1px solid transparent',
        '&:hover': {
          border: '1px solid #4170FF',
          backgroundColor: '#FFFFFF26'
        },
        '&:active': {
          border: '1px solid #4170FF',
          backgroundColor: '#FFFFFF26'
        }
      }}
      disableTouchRipple={true}
    >
      <TypographyMontserrat500
        sx={{ fontSize: '14px', textTransform: 'initial' }}
      >
        {'Components'}
      </TypographyMontserrat500>
      <Box sx={{ display: 'flex' }}>
        <OptionsOpenIcon />
      </Box>
    </Button>
  </Stack>
  {openComponentModal && (
    <Stack
      flexDirection={'column'}
      sx={{
        width: '90%',
        padding: '12px 0',
        top: '110px',
        position: 'absolute',
        borderRadius: '10px',
        backgroundColor: 'rgba(16, 22, 28)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        zIndex: '1'
      }}
    >
      {componentList.map((item, index) => (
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
      borderRadius: '6px',
      gap: '6px',
      marginBottom: '14px'
    }}
  >
    <TypographyMontserrat500 fontSize={'14px'}>
      Widget name
    </TypographyMontserrat500>
    <TextFieldConfCustom
      placeholder='Enter widget name'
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
      gap: '6px',
      marginBottom: '14px'
    }}
  >
    <TypographyMontserrat500 fontSize={'14px'}>
      Group
    </TypographyMontserrat500>
    <TextFieldConfCustom
      placeholder='Enter group'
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
      gap: '6px',
      marginBottom: '14px'
    }}
  >
    <TypographyMontserrat500 fontSize={'14px'}>
      ID
    </TypographyMontserrat500>
    <TextFieldConfCustom
      placeholder='Enter ID'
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
      gap: '6px',
      marginBottom: '14px'
    }}
  >
    {' '}
    <TypographyMontserrat500 fontSize={'14px'}>
      {'Main description'}
    </TypographyMontserrat500>
    <Box
      sx={{
        width: 'calc(100% - 28px)',
        borderRadius: '6px',
        padding: '14px',
        backgroundColor: '#FFFFFF26',
        marginBottom: '14px'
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
            {'SVG'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter SVG'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{ gap: '6px' }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Header'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter header'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{ gap: '6px' }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Picture'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter picture'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{ gap: '6px' }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Description'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter description'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
      </Stack>
    </Box>
    <Stack
      flexDirection={'column'}
      sx={{ gap: '6px' }}
    >
      <TypographyMontserrat500 fontSize={'14px'}>
        {'CSS UI widgets'}
      </TypographyMontserrat500>
      <TextFieldConfCustom
        placeholder='Enter css ui widgets'
        InputLabelProps={{ shrink: false, style: { height: '34px' } }}
        variant='outlined'
        inputProps={{ style: { height: '34px', padding: '0 14px' } }}
      />
    </Stack>
    {openList && (
      <Stack
        flexDirection={'column'}
        sx={{ gap: '14px' }}
      >
        <Stack
          flexDirection={'column'}
          sx={{ gap: '6px' }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Filter'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter filter'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '10px'
          }}
        >
          <ConfigurationInnerButton
            sx={{
              width: '273px',
              height: '34px',
              justifyContent: 'space-between',
              backgroundColor: '#4170FF',
              textTransform: 'initial',
              padding: '0 18px',
              gap: '14px',
              '&:hover': {
                backgroundColor: '#547FFF'
              },
              '&:active': {
                backgroundColor: '#6188FF'
              }
            }}
            disableTouchRipple={true}
          >
            <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
              Create New Component
            </TypographyMontserrat500>
            <ArrowUpIcon />
          </ConfigurationInnerButton>
          <LightBlueIconButton
            disableTouchRipple={true}
            onClick={() => {
              setOpenComponentModalTwo(!openComponentModalTwo);
            }}
          >
            <MoreMenuIcon />
          </LightBlueIconButton>
        </Stack>
        {openComponentModalTwo && (
          <Stack
            flexDirection={'column'}
            sx={{
              width: '150px',
              padding: '12px 6px',
              top: '905px',
              left: '215px',
              position: 'absolute',
              borderRadius: '10px',
              backgroundColor: 'rgba(16, 22, 28)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              zIndex: '1'
            }}
          >
            {componentListTwo.map((item, index) => (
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
        <TypographyMontserrat500 fontSize={'14px'}>
          {'JS - Client - Data'}
        </TypographyMontserrat500>
        <Box
          sx={{
            width: 'calc(100% - 28px)',
            borderRadius: '6px',
            padding: '14px',
            backgroundColor: '#FFFFFF26',
            marginBottom: '14px'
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
                  onClick={() => {
                    setOpenComponentModalFive(!openComponentModalFive);
                  }}
                >
                  <MoreMenuIcon />
                </LightBlueIconButton>
              </Stack>
              {openComponentModalFive && (
                <Stack
                  flexDirection={'column'}
                  sx={{
                    width: '150px',
                    padding: '12px 6px',
                    top: '1707px',
                    left: '187px',
                    position: 'absolute',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(16, 22, 28)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    zIndex: '1'
                  }}
                >
                  {componentListThree.map((item, index) => (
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
        <Stack
          flexDirection={'column'}
          sx={{ gap: '6px' }}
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
              Input #1
            </TypographyMontserrat500>
            <LightBlueIconButton
              disableTouchRipple={true}
              onClick={() => {
                setOpenComponentModalThree(!openComponentModalThree);
              }}
            >
              <MoreMenuIcon />
            </LightBlueIconButton>
          </Stack>
          {openComponentModalThree && (
            <Stack
              flexDirection={'column'}
              sx={{
                width: '150px',
                padding: '12px 6px',
                top: '2005px',
                left: '215px',
                position: 'absolute',
                borderRadius: '10px',
                backgroundColor: 'rgba(16, 22, 28)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                zIndex: '1'
              }}
            >
              {componentListThree.map((item, index) => (
                <ModalItem
                  key={index}
                  index={index}
                >
                  {item}
                </ModalItem>
              ))}
            </Stack>
          )}
          <Box
            sx={{
              width: 'calc(100% - 28px)',
              borderRadius: '6px',
              padding: '14px',
              backgroundColor: '#FFFFFF26',
              marginBottom: '14px'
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
                  sx={{ justifyContent: 'space-between' }}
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
                  size='small'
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
              <Stack
                flexDirection={'column'}
                sx={{ gap: '6px' }}
              >
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Type'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter type'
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
                  {'Color'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter color'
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
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'space-between',
              marginBottom: '10px',
              alignItems: 'center'
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
              Output #1
            </TypographyMontserrat500>
            <LightBlueIconButton
              disableTouchRipple={true}
              onClick={() => {
                setOpenComponentModalFour(!openComponentModalFour);
              }}
            >
              <MoreMenuIcon />
            </LightBlueIconButton>
          </Stack>
          {openComponentModalFour && (
            <Stack
              flexDirection={'column'}
              sx={{
                width: '150px',
                padding: '12px 6px',
                top: '2400px',
                left: '215px',
                position: 'absolute',
                borderRadius: '10px',
                backgroundColor: 'rgba(16, 22, 28)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                zIndex: '1'
              }}
            >
              {componentListThree.map((item, index) => (
                <ModalItem
                  key={index}
                  index={index}
                >
                  {item}
                </ModalItem>
              ))}
            </Stack>
          )}
          <Box
            sx={{
              width: 'calc(100% - 28px)',
              borderRadius: '6px',
              padding: '14px',
              backgroundColor: '#FFFFFF26',
              marginBottom: '14px'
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
                  {'Type'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter type'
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
                  {'Color'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter color'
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
      </Stack>
    )}
  </Stack>
</Stack>
</Box>  */
}
