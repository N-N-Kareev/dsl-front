'use client';

import { useEffect, useState } from 'react';

import { Box, Stack, TextField } from '@mui/material';

import { ExitIcon } from '@/public/icons/Exit.icon';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { SunOrMoonIcon } from '@/public/icons/SunOrMoon.icon';
import { NotificationsIcon } from '@/public/icons/Notifications.icon';

import { ProfileModal } from '../AllModals/ProfileModal/ProfileModal';

import { FilterButton, input } from './style';
import { Filter } from './interfaces';
import { FilterTwoIcon } from '@/public/icons/FilterTwo.icon';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { SearchIcon } from '@/public/icons/Search.icon';
import WidgetsMenu from './DepartmentMenu/DepartmentMenu';
import { scripts } from '../AllModals/SearchModal/constants';
import { SearchModal } from '../AllModals/SearchModal/SearchModal';
import DepartmentAddButton from './DepartmentMenu/DepartmentAddButton';
import { store } from '@/src/store/store';
import { getDepartments } from '@/src/store/actions/getDepartments';
import { Department } from '@/src/store/counter/departmentsSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

export const Header = ({
  openSearch,
  setOpenBar,
  useDepartmentMenu,
  addDepartmentButton
}: {
  openSearch: boolean;
  setOpenBar: React.Dispatch<React.SetStateAction<boolean>>;
  useDepartmentMenu?: boolean;
  addDepartmentButton?: boolean;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState('');
  const [filter, setFilter] = useState<Filter[] | null>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase();
    setSearchValue(value);
    const filteredByName = scripts.filter((item) => {
      return item.name.toLowerCase().includes(value);
    });

    if (filteredByName.length > 0) {
      setFilter(filteredByName);
    } else {
      const filteredByScript = scripts.filter((item) => {
        return item.script.toLowerCase().includes(value);
      });
      setFilter(filteredByScript);
    }
  };

  useEffect(() => {
    if (filter && filter.length > 0) {
      setSearch(true);
      setOpenBar(false);
    }
  }, [filter]);

  const handleOpen = () => setOpen(true);

  const handleSearchOpen = () => {
    setOpenBar(false);
    setSearch(true);
  };

  useEffect(() => {
    store.dispatch(getDepartments());
  }, []);

  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );

  useEffect(() => {
    sessionStorage.setItem('departmentId', departments[0]?.id);
  }, [departments[0]?.id]);

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'end',
        alignItems: 'center',
        width: '100%',
        height: '80px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
        paddingRight: '69px',
        ...(openSearch
          ? {
              paddingLeft: '40px'
            }
          : {})
      }}
    >
      {openSearch && !search && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px',
            marginRight: 'auto'
          }}
        >
          <Box
            sx={{
              width: '300px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px',
              '&:hover': {
                width: '298.5px',
                border: '1px solid #4170FF',
                backgroundColor: 'rgba(255, 255, 255, 0.15)'
              },
              '&:active': {
                width: '298.5px',
                border: '1px solid #4170FF',
                backgroundColor: 'rgba(255, 255, 255, 0.15)'
              },
              borderRadius: '4px',
              background: 'rgba(255, 255, 255, 0.10)',
              paddingLeft: '18px'
            }}
          >
            <SearchIcon />
            <TextField
              variant='standard'
              placeholder='Search'
              InputProps={input}
              name='xyz123'
              id='xyz123'
              autoComplete='xyz123'
              value={searchValue}
              onChange={handleInputChange}
            />
          </Box>
          <FilterButton onClick={handleSearchOpen}>
            <FilterTwoIcon />
          </FilterButton>
        </Box>
      )}
      <Stack
        flexDirection={'row'}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: '24px',
          marginRight: '69px'
        }}
      >
        <Stack
          flexDirection={'row'}
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          {useDepartmentMenu && (
            <Stack
              flexDirection={'row'}
              gap={'14px'}
            >
              {addDepartmentButton && <DepartmentAddButton />}

              <WidgetsMenu departments={departments} />
            </Stack>
          )}
          <SunOrMoonIcon />
          <ArrowUpIcon />
        </Stack>
        <NotificationsIcon />
        <IconButtonWithoutBackground
          onClick={handleOpen}
          disableTouchRipple={true}
        >
          <ExitIcon />
        </IconButtonWithoutBackground>
      </Stack>
      {openSearch ? (
        <SearchModal
          search={search}
          setSearch={setSearch}
          filter={filter}
          searchValue={searchValue}
          handleInputChange={handleInputChange}
        />
      ) : null}

      <ProfileModal
        open={open}
        setOpen={setOpen}
      />
    </Stack>
  );
};
