import { ThreeDots } from '@/public/icons/ThreeDots';
import { SmallMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Popover } from '@mui/material';
import { Stack } from '@mui/system';
import { ModalItemWorking } from '../../AllModals/ProfileModal/style';
import { useEffect, useState } from 'react';
import { EditRoleModal } from '../../AllModals/ EditRoleModal/EditRoleModal';
import { deleteRole } from '@/src/requests/deleteRole';
import { useSearchParams } from 'next/navigation';
import { getRoles } from '@/src/store/actions/getRoles';
import { store } from '@/src/store/store';

interface EmployeeRoleRowProps {
  role: string;
  roleId: string;
}
export const EmployeeRoleRow = (props: EmployeeRoleRowProps) => {
  const { role, roleId } = props;
  const [departmentId, setDepartmentId] = useState('');

  const searchParams = useSearchParams();
  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);
  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  const ModalItem = [
    {
      name: 'Edit',
      function: () => setOpenModal((prev) => !prev)
    },
    {
      name: 'Remove',
      function: async () => {
        await deleteRole(roleId);
        store.dispatch(getRoles(departmentId));
      }
    }
  ];
  return (
    <>
      <TableRowStyled sx={{ width: '100%', mt: '4px' }}>
        <TableCellStyled sx={{ p: ' 0 34px', height: '64px' }}>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
          >
            <TypographyMontserrat500
              noWrap
              sx={{ fontSize: '16px' }}
            >
              {role}
            </TypographyMontserrat500>
            <Stack>
              <SmallMUIButton onClick={handleClick}>
                <ThreeDots />
              </SmallMUIButton>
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
                {ModalItem.map((item, index) => (
                  <ModalItemWorking
                    selected={false}
                    key={index}
                    onClick={(e) => {
                      item.function();
                      handleClick(e);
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
                      {item.name}
                    </TypographyMontserrat500>
                  </ModalItemWorking>
                ))}
              </Stack>
            </Popover>
          </Stack>
        </TableCellStyled>
      </TableRowStyled>

      <EditRoleModal
        value={role}
        roleId={roleId}
        open={openModal}
        setOpen={setOpenModal}
      />
    </>
  );
};
