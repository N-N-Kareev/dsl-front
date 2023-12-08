import { InfoIcon } from '@/public/icons/Info.icon';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { OptionsMenuItem } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Box, Button, Menu, Stack } from '@mui/material';
import { SetStateAction, useState } from 'react';

const ScheduleMenu = ({
  menuOption,
  setMenuOption
}: {
  menuOption: string;
  setMenuOption: React.Dispatch<SetStateAction<string>>;
}) => {
  const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorElMenu);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElMenu(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorElMenu(null);
  };

  return (
    <Stack sx={{ height: '44px' }}>
      <Button
        id='optionsWidgetsMenu-btn'
        onClick={handleMenuOpen}
        aria-controls={openMenu ? 'optionsWidgetsMenu-menu' : undefined}
        aria-haspopup='true'
        aria-expanded={openMenu ? 'true' : undefined}
        disableTouchRipple={true}
        sx={{
          height: '100%',
          width: '250px',
          backgroundColor: '#2c3138',
          borderRadius: '4px',
          alignItems: 'center',
          padding: '0 18px',
          justifyContent: 'space-between',
          '&:hover': { cursor: 'pointer' },
          marginRight: '5px'
        }}
      >
        <Stack
          flexDirection={'row'}
          sx={{ gap: '8px' }}
        >
          <TypographyMontserrat500
            sx={{ fontSize: '14px', textTransform: 'initial' }}
          >
            {menuOption}
          </TypographyMontserrat500>
        </Stack>

        <Box sx={{ display: 'flex' }}>
          <OptionsOpenIcon />
        </Box>
      </Button>
      <Menu
        id='optionsWidgetsMenu-menu'
        anchorEl={anchorElMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
        open={openMenu}
        onClose={handleMenuClose}
        MenuListProps={{ 'aria-labelledby': 'optionsWidgetsMenu-btn' }}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#2c3138',
            width: '250px',
            borderRadius: '4px',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          },
          fontStyle: ''
        }}
        elevation={0}
      >
        <OptionsMenuItem
          sx={{ height: '44px' }}
          onClick={() => {
            setMenuOption('ONCE');
            handleMenuClose();
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {'ONCE'}
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem
          sx={{ height: '44px' }}
          onClick={() => {
            setMenuOption('CRON');
            handleMenuClose();
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {'CRON'}
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem
          sx={{ height: '44px' }}
          onClick={() => {
            setMenuOption('RUN_BY_INTERVAL');
            handleMenuClose();
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {'RUN_BY_INTERVAL'}
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
      </Menu>
    </Stack>
  );
};

export default ScheduleMenu;
