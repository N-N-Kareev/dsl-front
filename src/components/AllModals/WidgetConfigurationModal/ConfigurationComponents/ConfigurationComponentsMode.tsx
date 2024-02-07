'use client';

import { useEffect, useState } from 'react';
import { Box, Stack } from '@mui/material';
import {
  BlueLink,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { MediumMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditConfigurationComponents } from './EditConfigurationComponents';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getComponents } from '@/src/store/actions/Component/getComponents';
import { store } from '@/src/store/store';
import { resetComponent } from '@/src/store/counter/componentSlice';
import { saveWidgetTemplate } from '@/src/requests/Components/saveWidgetTemplate';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { useSearchParams } from 'next/navigation';

interface ConfigurationComponentsModeProps {
  handleClose: () => void;
}

const ConfigurationComponentsMode = ({
  handleClose
}: ConfigurationComponentsModeProps): JSX.Element => {
  const searchParams = useSearchParams();

  const widgetId = searchParams.get('widgetTemplateId');
  const depId = searchParams.get('departmentId');

  const [draftId, setDraftId] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );
  useEffect(() => {
    store.dispatch(getComponents(widgetTemplateDraft.draftId));
  }, [widgetTemplateDraft.draftId]);
  const componentList = useSelector((state: State) => state.componentList);

  const handleCloseModal = () => {
    setOpenModal(false);
    store.dispatch(resetComponent());
    setDraftId('');
  };

  return (
    <Box
      sx={{
        width: '760px',
        maxHeight: '760px',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        padding: '16px 20px',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'hidden'
      }}
    >
      <Stack
        justifyContent={'space-between'}
        sx={{ height: '100%' }}
      >
        <EditConfigurationComponents
          openModal={openModal}
          handleCloseModal={handleCloseModal}
          draftId={draftId}
        />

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
                <MediumMUIButton
                  sx={{ borderRadius: '6px' }}
                  onClick={async () => {
                    await saveWidgetTemplate(widgetTemplateDraft.draftId);
                    if (depId && widgetId) {
                      store.dispatch(
                        createWidgetTemplateDraft(depId, widgetId)
                      );
                    }
                  }}
                >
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

            <Stack>
              <TypographyMontserrat500
                fontSize={'14px'}
                sx={{ mb: '24px' }}
              >
                {componentList.length > 0
                  ? 'List of components'
                  : 'The widget has no components.'}
              </TypographyMontserrat500>
              <Stack
                sx={{
                  maxHeight: '550px',
                  overflow: 'auto',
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
                {componentList.length > 0 && (
                  <Stack
                    flexDirection={'column'}
                    sx={{
                      gap: '4px'
                    }}
                  >
                    {componentList.map((item) => (
                      <Stack
                        justifyContent={'center'}
                        sx={{
                          height: '64px',
                          background: 'rgba(16, 22, 28, 0.50)',
                          pl: '14px'
                        }}
                        key={item.draftId}
                      >
                        <BlueLink
                          sx={{ '&:hover': { cursor: 'pointer' } }}
                          onClick={() => {
                            setDraftId(item.draftId);
                            setOpenModal((prev) => !prev);
                          }}
                        >
                          {item.name}
                        </BlueLink>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </Stack>{' '}
              <MediumMUIButton
                sx={{
                  width: '100%',
                  borderRadius: '0px 0px 6px 6px',
                  gap: '8px',
                  marginTop: '4px'
                }}
                onClick={() => {
                  setOpenModal(true);
                  store.dispatch(resetComponent());
                  setDraftId('');
                }}
              >
                <PlusIcon></PlusIcon>
                <TypographyMontserrat500 fontSize={'16px'}>
                  {'Add new component'}
                </TypographyMontserrat500>
              </MediumMUIButton>
            </Stack>
          </Stack>
        </>
      </Stack>
    </Box>
  );
};

export default ConfigurationComponentsMode;
