import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Popover, IconButton } from '@mui/material';
import { Stack } from '@mui/system';
import { useState } from 'react';
import { ActivitiesFilterPopover } from './ActivitiesFilterPopover';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { FilterIcon } from '@/public/icons/Filter.icon';
import { ActivatesButtonList } from './ActivatesButtonList';

interface ActivitiesHeaderProps {
  name: string;
  filter: string;
  isAllActivities?: boolean;
  componentList: string[];
  setFilter: (value: string) => void;
}

export const ActivitiesHeader = ({
  isAllActivities,
  name,
  filter,
  setFilter,
  componentList
}: ActivitiesHeaderProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // console.log(subTitle);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  return (
    <Stack
      direction={'row'}
      justifyContent={'space-between'}
    >
      <Stack>
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          {isAllActivities ? 'All Activities' : `${name} Activities`}
        </TypographyMontserrat500>
        <TypographyMontserrat500
          sx={{
            fontSize: '16px',
            color: '#D3D6E7',
            textTransform: 'capitalize'
          }}
        >
          {filter === 'All' || filter === 'pages'
            ? `${filter} `
            : `${filter} Activities`}
        </TypographyMontserrat500>
      </Stack>
      <Stack
        direction={'row'}
        gap={'24px'}
      >
        <ActivatesButtonList
          setFilter={setFilter}
          componentList={componentList}
          filter={filter}
        />

        <IconButton
          onClick={(e) => handleClick(e)}
          disableTouchRipple
          sx={{
            width: '80px',
            height: '44px',
            borderRadius: '4px',
            backgroundColor: '#4170FF',
            '&:hover': {
              backgroundColor: '#547FFF'
            },
            '&:active': {
              backgroundColor: '#6188FF'
            },
            gap: '8px'
          }}
        >
          <FilterIcon />
          <ArrowUpIcon />
        </IconButton>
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
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ActivitiesFilterPopover
              closePopover={handleClose}
              filter={filter}
              isAllActivities={isAllActivities}
            />
          </LocalizationProvider>
        </Popover>
      </Stack>
    </Stack>
  );
};
