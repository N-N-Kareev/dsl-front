import { ThreeDotsMini } from '@/public/icons/ThreeDotsMini.icon';
import { getRoleAction } from '@/src/store/actions/getRoleAction';
import { Role, RolesData } from '@/src/store/counter/rolesSlice';
import { store } from '@/src/store/store';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { IconButton } from '@mui/material';
import { Box } from '@mui/system';
import { Dispatch, SetStateAction, useState } from 'react';
import { EditRoleModal } from '../AllModals/ EditRoleModal/EditRoleModal';

interface AccessSettingsTabsProps {
  activeButton: string;
  setActiveButton: Dispatch<SetStateAction<string>>;
  item: Role;
}

export const AccessSettingsTabs = (props: AccessSettingsTabsProps) => {
  const { activeButton, setActiveButton, item } = props;
  const [openModal, setOpenModal] = useState(false);
  const [hover, setHover] = useState(false);
  return (
    <Box
      sx={{ position: 'relative' }}
      key={item.id}
    >
      <TabMUIButton
        selected={activeButton === item.id}
        onClick={() => {
          setActiveButton(item.id);
          store.dispatch(getRoleAction(item.id));
        }}
        sx={{
          padding: '0',
          margin: '0',
          width: '180px',
          height: '100%',
          background: hover ? '#547FFF' : ''
        }}
      >
        <TypographyMontserrat500
          noWrap
          sx={{ fontSize: '14px', width: '120px' }}
        >
          {item.name}
        </TypographyMontserrat500>
      </TabMUIButton>
      <IconButton
        onMouseEnter={() => {
          setHover(true);
        }}
        onMouseLeave={() => {
          setHover(false);
        }}
        sx={{
          padding: '0px',
          height: '100%',
          width: '34px',
          position: 'absolute',
          right: '5px',
          top: '0',
          '&:hover': {
            background: 'transparent'
          }
        }}
        onClick={() => {
          if (!(activeButton === item.id)) {
            setActiveButton(item.id);
            store.dispatch(getRoleAction(item.id));
            console.log('click');
          }
          setOpenModal((prev) => !prev);
        }}
        disableTouchRipple={true}
      >
        <ThreeDotsMini />
      </IconButton>
      <EditRoleModal
        value={item.name}
        roleId={item.id}
        open={openModal}
        setOpen={setOpenModal}
      />
    </Box>
  );
};
