'use client';

import { useState } from 'react';

import { MenuOpenIcon } from '@/public/icons/MenuOpen.icon';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import {
  ConfigurationInnerButton,
  TextFieldConfCustom,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiEditorStyles';
import { Box, Button, Stack } from '@mui/material';
import { IconButtonStyled } from '@/src/components/SideBar/style';
import {
  BigBlueIconButton,
  BlueButton,
  IconButtonWithoutBackground
} from '@/src/styles/muiStyledGlobal';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
import { CalendarIcon } from '@/public/icons/Calendar.icon';
import { ModalItem } from '@/src/components/ProfileModal/style';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';

const ConfigurationComponentsMode = (): JSX.Element => {
  const [openList, setOpenList] = useState<boolean>(true);
  const [openComponentModal, setOpenComponentModal] = useState<boolean>(false);
  const [openComponentModalTwo, setOpenComponentModalTwo] =
    useState<boolean>(false);
  const [openComponentModalThree, setOpenComponentModalThree] =
    useState<boolean>(false);
  const [openComponentModalFour, setOpenComponentModalFour] =
    useState<boolean>(false);

  const componentList = ['CSS UI', 'Filter'];
  const componentListTwo = ['Edit', 'Delete'];
  const componentListThree = ['Add', 'Delete'];

  return (
    <Box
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
        {/* <IconButtonStyled
					sx={{
						position: "absolute",
						float: "left",
						height: "30px",
					}}
					onClick={() => {
						setOpenList(!openList);
					}}
				>
					<MenuOpenIcon />
				</IconButtonStyled> */}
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
              '&:hover': { cursor: 'pointer' }
            }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', textTransform: 'capitalize' }}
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
                sx={{ justifyContent: 'space-between', marginTop: '10px' }}
              >
                <ConfigurationInnerButton
                  sx={{
                    width: '180px',
                    height: '34px',
                    backgroundColor: '#4170FF',
                    textTransform: 'capitalize',
                    gap: '14px'
                  }}
                >
                  <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                    Components #
                  </TypographyMontserrat500>
                  <ArrowUpIcon />
                </ConfigurationInnerButton>
                <SimpleMUIButton
                  isicon
                  onClick={() => {
                    setOpenComponentModalTwo(!openComponentModalTwo);
                  }}
                >
                  <MoreMenuIcon />
                </SimpleMUIButton>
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
              <Stack
                flexDirection={'column'}
                sx={{ gap: '6px' }}
              >
                <Stack
                  flexDirection={'row'}
                  sx={{ justifyContent: 'space-between' }}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{ gap: '6px' }}
                  >
                    <TypographyMontserrat500 fontSize={'14px'}>
                      {'Data'}
                    </TypographyMontserrat500>
                    <CalendarIcon />
                  </Stack>
                  <IconButtonWithoutBackground>
                    <ArrowUpIcon />
                  </IconButtonWithoutBackground>
                </Stack>
                <TextFieldConfCustom
                  placeholder='Enter data'
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant='outlined'
                  size='small'
                  inputProps={{
                    style: {
                      height: '100px',
                      // padding: '0 14px',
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
                  {'Selector'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter selector'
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
                  {'Handler'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder='Enter handler'
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant='outlined'
                  inputProps={{ style: { height: '34px', padding: '0 14px' } }}
                />
              </Stack>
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
                  <IconButtonWithoutBackground>
                    <ArrowUpIcon />
                  </IconButtonWithoutBackground>
                </Stack>
                <TextFieldConfCustom
                  placeholder='Enter dara'
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant='outlined'
                  size='small'
                  inputProps={{
                    style: {
                      height: '100px',
                      // padding: '0 14px',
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
                  {'Generators '}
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
                      <SimpleMUIButton isicon>
                        <MoreMenuIcon />
                      </SimpleMUIButton>
                    </Stack>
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
                      sx={{ gap: '6px' }}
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
                      sx={{ gap: '6px' }}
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
                    Input #1
                  </TypographyMontserrat500>
                  <SimpleMUIButton
                    isicon
                    onClick={() => {
                      setOpenComponentModalThree(!openComponentModalThree);
                    }}
                  >
                    <MoreMenuIcon />
                  </SimpleMUIButton>
                </Stack>
                {openComponentModalThree && (
                  <Stack
                    flexDirection={'column'}
                    sx={{
                      width: '150px',
                      padding: '12px 6px',
                      top: '1878px',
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
                        <IconButtonWithoutBackground>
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
                            // padding: '0 14px',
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
                  <SimpleMUIButton
                    isicon
                    onClick={() => {
                      setOpenComponentModalFour(!openComponentModalFour);
                    }}
                  >
                    <MoreMenuIcon />
                  </SimpleMUIButton>
                </Stack>
                {openComponentModalFour && (
                  <Stack
                    flexDirection={'column'}
                    sx={{
                      width: '150px',
                      padding: '12px 6px',
                      top: '2289px',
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
                        <IconButtonWithoutBackground>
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
                            // padding: '0 14px',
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
    </Box>
  );
};

export default ConfigurationComponentsMode;
