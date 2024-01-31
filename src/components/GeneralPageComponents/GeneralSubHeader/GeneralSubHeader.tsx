'use client';

import {
  BigBlueButton,
  BigLightBlueButton,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Avatar, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import AddDashboardModal from '../../AllModals/AddDashboardModal/AddDashboardModal';
import { checkRole } from '@/src/requests/checkRole';
import { Company } from '@/src/store/counter/companySlice';
import { CreateCompanyModal } from '../../AllModals/CreateCompanyModal/CreateCompanyModal';
import { createCompanyDraft } from '@/src/requests/createCompanyDraft';

export const GeneralSubHeader = ({
  name,
  company,
  subHeaderPadding
}: {
  name: string;
  company: Company;
  subHeaderPadding: string;
}) => {
  const [openDashboardModal, setOpenDashboardModal] = useState<boolean>(false);
  const [openEditCompany, setEditCompany] = useState<boolean>(false);
  const [role, setRole] = useState<string>('');
  const [roleId, setRoleId] = useState<string>('');

  useEffect(() => {
    const idRole = sessionStorage.getItem('roleId');
    if (idRole) {
      setRoleId(idRole);
    }
  }, [sessionStorage.getItem('roleId')]);

  useEffect(() => {
    if (roleId) {
      const asyncCheckRole = async () => {
        const data = await checkRole(roleId);
        if (data) {
          setRole(data.name);
        }
      };

      asyncCheckRole();
    }
  }, [roleId]);

  const handleDasahboardModalOpen = () => {
    setOpenDashboardModal(true);
  };

  const handleCloseEditCompanyModal = () => {
    setEditCompany(false);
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
      <CreateCompanyModal
        title='Edit a company'
        openModal={openEditCompany}
        company={company}
        singlePage={false}
        handleClose={handleCloseEditCompanyModal}
      />
      <Stack
        direction={'column'}
        sx={{ alignItems: 'start', gap: '4px' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          {`Hello, ${name}`}
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{ justifyContent: 'center', gap: '11px' }}
        >
          <Avatar
            alt={company.name}
            src={company?.logoUrl}
            sx={{ width: 20, height: 20 }}
          />
          <TypographyMontserrat500
            sx={{
              fontSize: '16px'
            }}
          >
            {`Company: ${company.name}`}
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      {role === 'Administrator' && (
        <Stack
          direction='row'
          gap='14px'
        >
          <BigBlueButton
            disableTouchRipple
            sx={{
              width: '200px',
              height: '44px'
            }}
            onClick={async () => {
              await createCompanyDraft(setEditCompany, company.id);
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              Edit company
            </TypographyMontserrat500>
          </BigBlueButton>
          <BigLightBlueButton
            sx={{
              width: '200px',
              height: '44px'
            }}
            onClick={() => {
              handleDasahboardModalOpen();
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              Add dashboard
            </TypographyMontserrat500>
          </BigLightBlueButton>
        </Stack>
      )}
    </Stack>
  );
};
