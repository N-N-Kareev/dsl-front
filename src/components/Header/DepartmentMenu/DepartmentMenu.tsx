import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { getDepartmentRequest } from '@/src/requests/getDepartmentsRequest';
import { getDepartments } from '@/src/store/actions/getDepartments';
import { Department } from '@/src/store/counter/departmentsSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { OptionsMenuItem } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Alert, Button, Menu, Snackbar, Stack } from '@mui/material';
import { Box } from '@mui/system';
import { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import { CustomSnackBar } from '../../CustomSnackBar/CustomSnackBar';

const DepartmentMenu = () => {
  const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorElMenu);

  useEffect(() => {
    store.dispatch(getDepartments());

    sessionStorage.setItem('departmentId', departments[0]?.id);
  }, []);

  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );

  const [menuOption, setMenuOption] = useState<string>(departments[0]?.name);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElMenu(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorElMenu(null);
  };

  useEffect(() => {
    setMenuOption(departments[0]?.name);
  }, [departments[0]?.name]);

  const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  const { error } = useQuery('dataCompany', getDepartmentRequest);

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  return (
    <Stack sx={{ height: '44px' }}>
      {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of department'
          handleClose={handleCloseSnackBar}
        />
      )}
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
          backgroundColor: '#10161C66',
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
          <Box
            sx={{
              height: '18px',
              width: '18px',
              backgroundColor: '#D9D9D9',
              borderRadius: '9px'
            }}
          />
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
        {departments.map((department) => (
          <OptionsMenuItem
            key={department.id}
            sx={{ height: '34px' }}
            onClick={() => {
              sessionStorage.setItem('departmentId', department.id);
              setMenuOption(department.name);
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
              {department.name}
            </TypographyMontserrat500>
          </OptionsMenuItem>
        ))}
      </Menu>
    </Stack>
  );
};

export default DepartmentMenu;
