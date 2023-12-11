import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { SelectChangeEvent, Popover, IconButton } from '@mui/material';
import { Stack } from '@mui/system';
import { useState } from 'react';
import { ActivitiesMenu } from './ActivitiesMenu';
import { ActivitiesFilterPopover } from './ActivitiesFilterPopover';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { FilterIcon } from '@/public/icons/Filter.icon';

interface ActivitiesHeaderProps {
  name: string;
}

export const ActivitiesHeader = ({ name }: ActivitiesHeaderProps) => {
  // const [currentFields, setCurrentFields] = useState(selectedItem);
  const [selected, setSelected] = useState('All');

  const handleChange = (event: SelectChangeEvent) => {
    setSelected(event.target.value as string);
  };
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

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
          {name}'s Activities
        </TypographyMontserrat500>
        <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
          Widget Activities
        </TypographyMontserrat500>
      </Stack>
      <Stack
        direction={'row'}
        gap={'24px'}
      >
        <ActivitiesMenu
          selected={selected}
          handleChange={handleChange}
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
            <ActivitiesFilterPopover />
          </LocalizationProvider>
        </Popover>
      </Stack>
    </Stack>
  );
};
