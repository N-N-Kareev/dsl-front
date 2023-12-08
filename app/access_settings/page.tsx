'use client';

import { AccessSettingsSubHeader } from '@/src/components/AllSubHeaders/AccessSettingsSubHeader/AccessSettingsSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import {
  ContentWrapper,
  WhiteIconButton,
  WrapperBox
} from '@/src/styles/muiStyledGlobal';
import { IconButton, Stack } from '@mui/material';
import { useState } from 'react';
import { buttons } from './constants';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { FullScreenGreyIcon } from '@/public/icons/FullScreenGrey.icon';
import { DataAccessTable } from '@/src/components/AllTables/DataAccessTable/DataAccessTable';
import { ComponentAccessTable } from '@/src/components/AllTables/ComponentAccessTable/ComponentAccessTable';
import { StorageAccessTable } from '@/src/components/AllTables/StorageAccessTable/StorageAccessTable';

export default function AccessSettings(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [activeButton, setActiveButton] = useState<string>('Administrator');
  const [createRole, setCreateRole] = useState<boolean>(false);

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setOpenBar={setOpenBar}
        />
        <AccessSettingsSubHeader
          createRole={createRole}
          setCreateRole={setCreateRole}
        />
        <Stack
          direction={'column'}
          sx={{
            gap: '32px',
            padding: '0 40px 71px 40px',
            alignItems: 'start'
          }}
        >
          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              height: '34px',
              paddingBottom: '4px',
              borderBottom: '1px solid #FFFFFF26',
              gap: '4px'
            }}
          >
            {buttons.map((item, index) => (
              <TabMUIButton
                key={index}
                selected={activeButton === item}
                onClick={() => setActiveButton(item)}
                sx={{
                  padding: '0',
                  margin: '0'
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item}
                </TypographyMontserrat500>
              </TabMUIButton>
            ))}
            <IconButton
              onClick={() => {
                setCreateRole(true);
              }}
              disableTouchRipple={true}
              sx={{
                width: '44px',
                height: '34px',
                borderRadius: '6px 6px 0 0',
                backgroundColor: '#547FFF',
                '&:hover': {
                  backgroundColor: '#4170FF'
                },
                '&:active': {
                  backgroundColor: '#4170FF'
                }
              }}
            >
              <PlusIcon />
            </IconButton>
          </Stack>
          <Stack
            direction={'column'}
            sx={{
              gap: '32px',
              alignItems: 'start',
              width: '100%',
              height: '65vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              justifyContent: 'start',
              '&::-webkit-scrollbar': {
                display: 'none'
              }
            }}
          >
            <Stack
              direction={'row'}
              sx={{
                width: '100%',
                gap: '14px'
              }}
            >
              <DataAccessTable />
              <ComponentAccessTable />
            </Stack>
            <StorageAccessTable />
          </Stack>
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
