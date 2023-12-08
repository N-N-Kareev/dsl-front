import { FilterTwoIcon } from '@/public/icons/FilterTwo.icon';
import { SearchIcon } from '@/public/icons/Search.icon';
import { TextField, InputAdornment } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { FilterButton } from '../Header/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiEditorStyles';

const seacrProps = {
  width: '550px',
  height: '38px',
  background: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '5px',
  color: ' #D3D6E7',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '8px',
  '& input::placeholder': {
    color: ' #D3D6E7',
    fontFamily: 'Montserrat',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: '500',
    lineHeight: '8px'
  }
};

export const EmployeeSearchBar = () => {
  return (
    <Stack sx={{ pl: '40px', gap: '12px' }}>
      <TypographyMontserrat500 fontSize={'20px'}>
        Employee
      </TypographyMontserrat500>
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
          sx={seacrProps}
          inputProps={{
            style: {
              padding: '8px 0'
            }
          }}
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
        <FilterButton>
          <FilterTwoIcon />
        </FilterButton>
      </Box>
    </Stack>
  );
};
