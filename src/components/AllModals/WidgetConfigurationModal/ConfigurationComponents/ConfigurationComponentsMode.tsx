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
import { PlusIcon } from '@/public/icons/Plus.icon';

interface ConfigurationComponentsModeProps {
  handleClose: () => void;
}

const ConfigurationComponentsMode = ({
  handleClose
}: ConfigurationComponentsModeProps): JSX.Element => {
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
        height: '760px',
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
          <EditConfigurationComponents
            handleModalClose={handleClose}
            component={component}
          />
        ) : (
          <>
            <Stack
              gap={'24px'}
              sx={{ pt: '10px' }}
            >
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
                    onClick={() => handleClose()}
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
                    sx={{ gap: '4px' }}
                  >
                    <TypographyMontserrat500
                      fontSize={'14px'}
                      sx={{ mb: '24px' }}
                    >
                      {'List of components'}
                    </TypographyMontserrat500>

                    {listOfComponents.map((item, index) => (
                      <Stack
                        justifyContent={'center'}
                        key={index}
                        sx={{
                          height: '64px',
                          background: 'rgba(16, 22, 28, 0.50)',
                          pl: '14px'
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
                    <MediumMUIButton
                      sx={{
                        width: '100%',
                        borderRadius: '0px 0px 6px 6px',
                        gap: '8px'
                      }}
                    >
                      <PlusIcon></PlusIcon>
                      <TypographyMontserrat500 fontSize={'16px'}>
                        {'Add new component'}
                      </TypographyMontserrat500>
                    </MediumMUIButton>
                  </Stack>
                </>
              )}
            </Stack>

            <Stack>
              <Pagination
                totalElements={20}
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
