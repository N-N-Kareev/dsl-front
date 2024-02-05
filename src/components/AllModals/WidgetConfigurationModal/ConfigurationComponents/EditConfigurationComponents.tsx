'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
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
import { Modal, Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import { ModalItemWorking } from '../../ProfileModal/style';
import { RemoveModal } from '../../RemoveModal/RemoveModal';
import { StyledBackdrop } from '@/public/style';
import { createComponentDraft } from '@/src/requests/Components/createComponentDraft';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getCurrentComponent } from '@/src/store/actions/Component/getCurrentComponent';
import { store } from '@/src/store/store';
import { updateComponentDraft } from '@/src/requests/Components/updateCurrentComponent';
import { getComponents } from '@/src/store/actions/Component/getComponents';
import { deleteComponentDraft } from '@/src/requests/Components/deleteComponent';
import { SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { CustomSelect } from './CustomSelect';
import { Component } from '@/src/store/counter/componentSlice';

interface EditConfigurationComponentsProps {
  draftId: string;
  openModal: boolean;
  handleCloseModal: () => void;
}

export const EditConfigurationComponents = (
  props: EditConfigurationComponentsProps
) => {
  const component = useSelector((state: State) => state.component);

  const { draftId, handleCloseModal, openModal } = props;
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Component>({
    defaultValues: {
      name: component.name ? component.name : component.name,
      description: component.description ? component.description : '',
      selector: component.selector ? component.selector : '',
      handler: component.handler ? component.handler : '',
      cssClass: component.cssClass ? component.cssClass : '',
      data: component.data ? component.data : '',
      generators: component.generators
        ? component.generators
        : [
            {
              eventType: '',
              action: '',
              selector: ''
            }
          ]
    }
  });

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  useEffect(() => {
    reset(component);
  }, [component]);
  useEffect(() => {
    if (draftId) {
      store.dispatch(getCurrentComponent(draftId));
      reset(component);
    }
  }, [draftId]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleSave = async (data: Component) => {
    if (draftId) {
      await updateComponentDraft(draftId, data);
      store.dispatch(getCurrentComponent(draftId));
      store.dispatch(getComponents(widgetTemplateDraft.draftId));
      return;
    }

    await createComponentDraft(widgetTemplateDraft.draftId, data);
    store.dispatch(getComponents(widgetTemplateDraft.draftId));
  };
  const handleDelete = async () => {
    if (draftId) {
      await deleteComponentDraft(draftId);
      store.dispatch(getComponents(widgetTemplateDraft.draftId));
      handleCloseModal();
    }
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'generators'
  });
  const onSubmit: SubmitHandler<Component> = (data) => handleSave(data);
  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        gap={'24px'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '760px',

          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          justifyContent={'space-between'}
          sx={{ height: '100%', pt: '10px', width: '100%' }}
        >
          <Stack gap={'24px'}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {' '}
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
              >
                <TypographyMontserrat500 fontSize={'16px'}>
                  {component.name}
                </TypographyMontserrat500>
                <Stack
                  direction={'row'}
                  gap={'14px'}
                >
                  <SimpleMUIButton
                    sx={{ height: '44px' }}
                    onClick={handleDelete}
                  >
                    <TypographyMontserrat500 fontSize={'16px'}>
                      Remove
                    </TypographyMontserrat500>
                  </SimpleMUIButton>
                  <MediumMUIButton
                    sx={{ borderRadius: '6px' }}
                    type='submit'
                  >
                    <TypographyMontserrat500 fontSize={'16px'}>
                      Save
                    </TypographyMontserrat500>
                  </MediumMUIButton>
                  <SimpleMUIButton
                    isicon
                    verysmall
                    onClick={handleCloseModal}
                  >
                    <CrossIcon />
                  </SimpleMUIButton>
                </Stack>
              </Stack>
              <Stack
                sx={{
                  overflow: 'auto',
                  maxHeight: '80vh',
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
                      InputLabelProps={{
                        shrink: false,
                        style: { height: '34px' }
                      }}
                      variant='outlined'
                      inputProps={{
                        style: { height: '34px', padding: '0 14px' }
                      }}
                      {...register('name')}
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
                            <IconButtonWithoutBackground
                              disableTouchRipple={true}
                            >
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
                            {...register('data')}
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
                            {...register('handler')}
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
                      {...register('description')}
                    />
                  </Stack>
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
                        {...register('selector')}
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
                        {...register('cssClass')}
                      />
                    </Stack>
                    {fields.map((field, index) => (
                      <Box
                        key={field.id}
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
                            {['Append', 'Remove'].map((item) => (
                              <ModalItemWorking
                                selected={false}
                                key={item}
                                onClick={(e) => {
                                  handleClick(e);
                                  if (item === 'Append') {
                                    append({
                                      eventType: '',
                                      action: '',
                                      selector: ''
                                    });
                                  } else {
                                    remove(index);
                                  }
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

                          <CustomSelect
                            selected={
                              component.generators?.length
                                ? component.generators[index]?.eventType
                                : ''
                            }
                            menuItem={['CLICK']}
                            key={field.id}
                            {...register(`generators.${index}.eventType`)}
                          />
                        </Stack>

                        <Stack
                          flexDirection={'column'}
                          sx={{ gap: '6px', marginTop: '6px' }}
                        >
                          <TypographyMontserrat500 fontSize={'14px'}>
                            {'action'}
                          </TypographyMontserrat500>
                          <CustomSelect
                            selected={
                              component.generators?.length
                                ? component.generators[index]?.action
                                : ''
                            }
                            menuItem={['SERVER_EVENT']}
                            key={field.id}
                            {...register(`generators.${index}.action`)}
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
                            {...register(`generators.${index}.selector`)}
                          />
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </form>
          </Stack>

          {/* <RemoveModal
        openModal={openModal}
        handleCloseModal={() => setOpenModal(false)}
      /> */}
        </Stack>
      </Stack>
    </Modal>
  );
};
