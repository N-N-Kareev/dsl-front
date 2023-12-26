'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Box, Button, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import AddDashboardModal from '../../AllModals/AddDashboardModal/AddDashboardModal';
import { checkRole } from '@/src/requests/checkRole';

export const GeneralSubHeader = ({
  name,
  companyName,
  subHeaderPadding
}: {
  name: string;
  companyName: string;
  subHeaderPadding: string;
}) => {
  const [openDashboardModal, setOpenDashboardModal] = useState<boolean>(false);
  const [role, setRole] = useState<string>('');

  useEffect(() => {
    const asyncCheckRole = async () => {
      const data = await checkRole();
      if (data) {
        setRole(data.name);
      }
    };

    asyncCheckRole();
  }, []);

  const handleDasahboardModalOpen = () => {
    setOpenDashboardModal(true);
  };

  const handleDasahboardModalClose = () => {
    setOpenDashboardModal(false);
  };

  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: subHeaderPadding
      }}
    >
      {openDashboardModal && (
        <AddDashboardModal
          openModal={true}
          handleCloseModal={handleDasahboardModalClose}
        />
      )}
      <Stack
        direction={'column'}
        sx={{ alignItems: 'center', gap: '4px' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          {`Hello, ${name}`}
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{ justifyContent: 'center', gap: '11px' }}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#D9D9D9',
              borderRadius: '50px'
            }}
          />
          <TypographyMontserrat500
            sx={{
              fontSize: '16px'
            }}
          >
            {`Company: ${companyName}`}
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      {role === 'Administrator' && (
        <Button
          sx={{
            width: '200px',
            height: '44px',
            borderRadius: '6px',
            backgroundColor: '#4170FF',
            textTransform: 'capitalize'
          }}
          onClick={() => {
            handleDasahboardModalOpen();
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Add dashboard
          </TypographyMontserrat500>
        </Button>
      )}
    </Stack>
  );
};
