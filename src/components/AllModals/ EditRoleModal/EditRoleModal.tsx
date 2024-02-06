'use client';

import { Box, Modal, Stack } from '@mui/material';
import { StyledBackdrop } from '@/public/style';
import {
  BigBlueButton,
  BigGreyButton,
  ModaLBox,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { store } from '@/src/store/store';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, ChangeEvent } from 'react';
import { getRoles } from '@/src/store/actions/getRoles';
import { updateRoleRequest } from '@/src/requests/updateRoleRequest';

export const EditRoleModal = ({
  open,
  setOpen,
  roleId,
  value
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  roleId: string;
  value: string;
}) => {
  const [departmentId, setDepartmentId] = useState('');

  const searchParams = useSearchParams();
  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  const [roleName, setRoleName] = useState<string>('');
  const [checkRole, setCheckRole] = useState(false);
  useEffect(() => {
    setRoleName(value);
  }, [value]);
  const handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    setRoleName(e.target.value);
  };

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox sx={{ width: '500px' }}>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Edit a role
          </TypographyMontserrat600>
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            margin: '42px 0 40px 0'
          }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            Role name
          </TypographyMontserrat500>
          <Box sx={{ position: 'relative' }}>
            <TextFieldConfCustom
              placeholder='Enter role name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              value={roleName}
              onChange={handleChangeName}
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
              sx={
                checkRole
                  ? {
                      '& fieldset': {
                        borderColor: '#BB382F !important'
                      },
                      '&:hover fieldset': {
                        borderColor: '#BB382F !important'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#BB382F !important'
                      }
                    }
                  : null
              }
            />
            {checkRole && (
              <TypographyMontserrat600
                sx={{
                  fontSize: '12px',
                  color: '#BA584F',
                  position: 'absolute',
                  bottom: '-23px',
                  left: 0
                }}
              >
                Data entered incorrectly
              </TypographyMontserrat600>
            )}
          </Box>
        </Stack>

        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'end',
            width: '100%',
            gap: '14px'
          }}
        >
          <BigGreyButton
            onClick={() => setOpen(false)}
            disableTouchRipple={true}
          >
            Back
          </BigGreyButton>
          <BigBlueButton
            onClick={async () => {
              if (roleName.length > 2) {
                await updateRoleRequest(roleId, { name: roleName });
                store.dispatch(getRoles(departmentId));
                setOpen(false);
              }

              if (roleName.length < 2) {
                setCheckRole(true);
              }
            }}
            disableTouchRipple={true}
          >
            Save
          </BigBlueButton>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
