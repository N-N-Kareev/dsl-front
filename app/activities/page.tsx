'use client';
import { ActivitiesHeader } from '@/src/components/Activities/ActivitiesHeader';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useState } from 'react';

export default function Activities(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={true}
          setOpenBar={setOpenBar}
        />
        <Stack
          sx={{ p: '40px 40px 90px 40px' }}
          // direction={'row'}
        >
          <ActivitiesHeader name='Ivan Petrov' />
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
