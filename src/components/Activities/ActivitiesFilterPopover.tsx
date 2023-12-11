import { CrossIcon } from '@/public/icons/Cross.icon';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';
import { InputAdornment, SelectChangeEvent, TextField } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { SearchIcon } from '@/public/icons/Search.icon';
import { useState } from 'react';
import { ActivitiesCalendar } from './ActivitiesCalendar';
import { ActivitiesMenu } from './ActivitiesMenu';

export const searchProps = {
  width: '450px',
  height: '34px',
  background: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '5px',
  color: ' #D3D6E7',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  mt: '22px',
  '& input::placeholder': {
    color: ' #D3D6E7',
    fontFamily: 'Montserrat',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: '500',
    lineHeight: '8px'
  },
  '& input': {
    color: '#D3D6E7'
  }
};

export const ActivitiesFilterPopover = () => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('All');

  const handleChange = (event: SelectChangeEvent) => {
    setSelected(event.target.value as string);
  };
  return (
    <Stack
      sx={{
        padding: '24px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
        borderRadius: '12px',
        width: '450px'
      }}
      justifyContent={'center'}
      alignItems={'center'}
    >
      <Stack sx={{ width: '100%' }}>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
        >
          <TypographyMontserrat600>Filter</TypographyMontserrat600>
          <SimpleMUIButton
            isicon
            verysmall
          >
            <CrossIcon />
          </SimpleMUIButton>
        </Stack>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '14px',
              marginRight: 'auto'
            }}
          >
            <TextField
              id='input-with-icon-textfield'
              variant='standard'
              placeholder='Search'
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearch(e.target.value)
              }
              sx={searchProps}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    position='start'
                    sx={{ pl: '18px' }}
                  >
                    <SearchIcon />
                  </InputAdornment>
                ),
                disableUnderline: true
              }}
            />
          </Box>
        </Stack>
        <Stack
          direction={'row'}
          gap={'14px'}
          sx={{ mt: '24px' }}
        >
          <ActivitiesCalendar buttonName='Date from' />
          <ActivitiesCalendar buttonName='Date to' />
        </Stack>
        <Stack
          direction={'row'}
          sx={{ mt: '24px' }}
          justifyContent={'space-between'}
        >
          <Box>
            <ActivitiesMenu
              selected={selected}
              handleChange={handleChange}
            />
          </Box>

          <Box>
            <ActivitiesMenu
              selected={selected}
              handleChange={handleChange}
            />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};
