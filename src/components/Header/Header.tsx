'use client';

import { useEffect, useState } from 'react';

import { Box, Popover, Stack, TextField } from '@mui/material';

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
import { useRouter, useSearchParams } from 'next/navigation';
import { ModalItemWorking } from '../AllModals/ProfileModal/style';
import MyProfile from '@/app/my_profile/page';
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
  }, [filter]);

  // const handleOpen = () => setOpen(true);

  const handleSearchOpen = () => {
    setBarOpen(false);
    setSearch(true);
  };

  useEffect(() => {
    store.dispatch(getDepartments());
    setDepartmentId(searchParams.get('departmentId'));
  }, []);

  useEffect(() => {
    setPath(window.location.pathname);
  }, []);

  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );
  useEffect(() => {
    if (path && !departmentId) {
      router.push(
        window.location.search
          ? `${path}${window.location.search}&departmentId=${departments[0]?.id}`
          : `${path}?departmentId=${departments[0]?.id}`
      );
    }
  }, [departments[0]?.id, path]);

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
              {addDepartmentButton && <DepartmentAddButton />}

              <WidgetsMenu departments={departments} />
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

// export const ActivatesButtonList = ({
//   setFilter,
//   componentList,
//   filter
// }: ActivatesButtonListProps) => {
// const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
// const handleClick = (event: React.MouseEvent<HTMLElement>) => {
//   setAnchorEl(anchorEl ? null : event.currentTarget);
// };
// const handleClose = () => {
//   setAnchorEl(null);
// };

// const open = Boolean(anchorEl);
// const id = open ? 'simple-popper' : undefined;
//   return (
//     <>
//       <SimpleMUIButton
//         isicon
//         onClick={handleClick}
//       >
//         <ThreeDots />
//       </SimpleMUIButton>
// <Popover
//   id={id}
//   open={open}
//   anchorEl={anchorEl}
//   onClose={handleClose}
//   anchorOrigin={{
//     vertical: 'bottom',
//     horizontal: 'right'
//   }}
//   PaperProps={{
//     sx: {
//       backgroundColor: 'transparent'
//     }
//   }}
// >
//   <Stack
//     flexDirection={'column'}
//     sx={{
//       width: '278px',
//       padding: '12px 0',
//       borderRadius: '10px',
//       backgroundColor: 'rgba(16, 22, 28)',
//       border: '1px solid rgba(255, 255, 255, 0.15)'
//     }}
//   >
//     {componentList.map((item, index) => (
//       <ModalItemWorking
//         selected={filter === item}
//         key={index}
//         onClick={(e) => {
//           setFilter(item);
//           handleClick(e);
//         }}
//         sx={{
//           cursor: 'pointer',
//           p: '10px 0px 10px 24px',
//           textTransform: 'capitalize'
//         }}
//       >
//         {item}
//       </ModalItemWorking>
//     ))}
//   </Stack>
// </Popover>
//     </>
//   );
// };
