'use client';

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

  const sortedMenu = () => {
    const filteredOption = options.filter((item) => item !== menuOption);
    setOptions([menuOption, ...filteredOption]);
  };
  const [options, setOptions] = useState(['ONCE', 'CRON', 'RUN_BY_INTERVAL']);

  return (
    <Stack sx={{ height: '44px' }}>
      <Button
        id='optionsWidgetsMenu-btn'
        onClick={(event) => {
          handleMenuOpen(event);
          sortedMenu();
        }}
        aria-controls={openMenu ? 'optionsWidgetsMenu-menu' : undefined}
        aria-haspopup='true'
        aria-expanded={openMenu ? 'true' : undefined}
        disableTouchRipple={true}
        sx={{
          height: '100%',
          width: '759px',

          backgroundColor: '#2c3138',
          borderRadius: anchorElMenu ? '4px 4px 0 0' : '4px',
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
          vertical: 'top',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
        open={openMenu}
        onClose={handleMenuClose}
        MenuListProps={{
          'aria-labelledby': 'optionsWidgetsMenu-btn',
          style: {
            padding: 0,
            borderRadius: '4px 4px 0 0'
          }
        }}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#2c3138',
            width: '759px',
            pt: '0'
          },
          fontStyle: ''
        }}
        elevation={0}
      >
        {options.map((item, index) => (
          <OptionsMenuItem
            key={index}
            sx={{ height: '44px' }}
            onClick={() => {
              setMenuOption(item);
              handleMenuClose();
            }}
          >
            <Stack
              direction={'row'}
              justifyContent={'space-between'}
              sx={{
                width: '100%'
              }}
            >
              <Stack direction={'row'}>
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item}
                </TypographyMontserrat500>
                <InfoIcon />
              </Stack>
              {index === 0 && <OptionsOpenIcon />}
            </Stack>
          </OptionsMenuItem>
        ))}
      </Menu>
    </Stack>
  );
};

export default ScheduleMenu;
