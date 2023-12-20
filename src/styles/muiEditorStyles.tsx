import {
  Box,
  Button,
  IconButton,
  MenuItem,
  TextField,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';

const TypographyMontserrat500 = styled(Typography)(({}) => ({
  color: '#FFFFFF',
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: '500'
}));

const TypographyMontserrat600 = styled(Typography)(({}) => ({
  color: '#FFFFFF',
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: '600',
  textTransform: 'capitalize'
}));

const ButtonMediumRounded = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'primary' && prop !== 'enabled'
})<{ primary?: boolean; enabled?: boolean }>(({ primary, enabled }) => ({
  backgroundColor:
    primary === true ? (enabled ? '#4170FF' : '#3D3AB8') : '#727170',
  width: '140px',
  height: '44px',
  borderRadius: '6px',
  textTransform: 'capitalize',
  '&:hover': {
    backgroundColor: primary === true ? '#547FFF' : '#7d7c7b'
  },
  '&:active': {
    backgroundColor: primary ? '#6188FF' : '#878685'
  }
}));

const EditorWrapper = styled(Box)(({}) => ({
  backgroundColor: 'red',
  margin: '40px'
}));

const OptionsMenuItem = styled(MenuItem)(({}) => ({
  justifyContent: 'start',
  alignItems: 'center',
  gap: '14px',
  //   padding: '8px 16px',
  height: '40px',
  '&:hover': {
    background: '#2A2B6B',
    backdropFilter: 'blur(2px)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '8px',
      height: '100%',
      background: '#3D3AB8'
    }
  },
  '&:active': {
    background: '#2A2B6B',
    backdropFilter: 'blur(2px)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '8px',
      height: '100%',
      background: '#3D3AB8'
    }
  }
}));

const TextFieldConfCustom = styled(TextField)(({}) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.10)',
  borderRadius: '6px',
  textAlign: 'center',
  width: '100%',
  input: {
    color: 'white',
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: '13px'
  },
  '&:hover': {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#4170FF'
    },
    backgroundColor: '#FFFFFF26'
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'transparent'
  },
  '& .MuiInputBase-input': {
    color: '#D3D6E7',
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: '13px',
    '& textarea': {
      scrollbarWidth: 'none',
      overflow: '-moz-hidden-unscrollable',
      msOverflowStyle: 'none',
      scrollbarColor: 'transparent',
      '&::-webkit-scrollbar': {
        width: '0px',
        height: ' 0px'
      }
    }
  },
  '& .MuiInputBase-root': {
    backgroundColor: '#FFFFFF1A',
    borderRadius: '6px',
    textAlign: 'center',
    width: '100%'
  }
}));

const ConfigurationInnerButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'selected'
})<{ selected?: boolean }>(({ selected }) => ({
  //   width: '108px',
  height: '34px',
  backgroundColor: selected ? '#4170FF' : 'transparent',
  borderRadius: '6px',
  '&:hover': {
    backgroundColor: selected ? '#6188FF' : '10161C80'
  }
}));

const SingleElementRounded = styled(Button)(({}) => ({
  padding: '6px 22px',
  border: '1px solid #D3D6E7',
  borderRadius: '20px'
}));

// const FilterListItem = styled(Button)

export {
  ButtonMediumRounded,
  TypographyMontserrat500,
  TypographyMontserrat600,
  EditorWrapper,
  OptionsMenuItem,
  ConfigurationInnerButton,
  TextFieldConfCustom,
  SingleElementRounded
};
