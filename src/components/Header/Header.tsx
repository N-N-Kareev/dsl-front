'use client';

import { useEffect, useState } from 'react';

import { Box, Stack, TextField } from '@mui/material';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { SunOrMoonIcon } from '@/public/icons/SunOrMoon.icon';
import { NotificationsIcon } from '@/public/icons/Notifications.icon';
import { FilterButton, input } from './style';
import { Filter } from './interfaces';
import { FilterTwoIcon } from '@/public/icons/FilterTwo.icon';
import { SearchIcon } from '@/public/icons/Search.icon';
import DepartmentMenu from './DepartmentMenu/DepartmentMenu';
import { scripts } from '../AllModals/SearchModal/constants';
import { SearchModal } from '../AllModals/SearchModal/SearchModal';
import DepartmentAddButton from './DepartmentMenu/DepartmentAddButton';
import { store } from '@/src/store/store';
import { getDepartments } from '@/src/store/actions/getDepartments';
import { Department } from '@/src/store/counter/departmentsSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { useRouter, useSearchParams } from 'next/navigation';
import { PopoverButton } from './ PopoverButton';

export const Header = ({
  openSearch,
  setBarOpen,
  useDepartmentMenu,
  addDepartmentButton
}: {
  openSearch: boolean;
  setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  useDepartmentMenu?: boolean;
  addDepartmentButton?: boolean;
}) => {
  const [search, setSearch] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState('');
  const [filter, setFilter] = useState<Filter[] | null>(null);
  const [path, setPath] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const company = useSelector((state: State) => state.company);
  const [fiteredDepartment, setFilteredDepartment] = useState<Department[]>([]);
  const router = useRouter();

  const searchParams = useSearchParams();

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
      setBarOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleSearchOpen = () => {
    setBarOpen(false);
    setSearch(true);
  };

  useEffect(() => {
    if (company.id) {
      store.dispatch(getDepartments());
      setDepartmentId(searchParams.get('departmentId'));
    }
  }, [searchParams, company]);

  useEffect(() => {
    setPath(window.location.pathname);
  }, []);

  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );
  const userRole = useSelector((state: State) => state.userRole);

  useEffect(() => {
    if (userRole.departmentDataAccess) {
      const filterDepartment = departments.filter((item) => {
        const hasRole = userRole.departmentDataAccess.find(
          (roleItem) =>
            roleItem.id === item.id || userRole.name === 'Administrator'
        );
        return hasRole;
      });
      setFilteredDepartment(filterDepartment);
    }
  }, [departments, userRole]);
  useEffect(() => {
    if (path && !departmentId) {
      router.push(
        window.location.search
          ? `${path}${window.location.search}&departmentId=${fiteredDepartment[0]?.id}`
          : `${path}?departmentId=${fiteredDepartment[0]?.id}`
      );
    }
  }, [departmentId, fiteredDepartment, path, router]);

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

        paddingLeft: '36px'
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
              {addDepartmentButton && (
                <DepartmentAddButton
                  departmentId={departmentId}
                  setDepartmentId={setDepartmentId}
                />
              )}

              <DepartmentMenu
                departments={fiteredDepartment}
                departmentId={departmentId}
                setDepartmentId={setDepartmentId}
              />
            </Stack>
          )}
          <SunOrMoonIcon />
          <ArrowUpIcon />
        </Stack>
        <NotificationsIcon />
        <PopoverButton />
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
    </Stack>
  );
};
