import {
  Box,
  Button,
  IconButton,
  Link,
  Pagination,
  Table,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import { createTheme, styled } from '@mui/material/styles';

const TypographyMontserrat400 = styled(Typography)(({}) => ({
  color: '#FFFFFF',
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: '400'
}));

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
  textTransform: 'initial'
}));

const WrapperBox = styled(Box)(({}) => ({
  display: 'flex',
  width: '100vw'
}));

const ContentWrapper = styled(Box)(({}) => ({
  width: '100vw',
  display: 'flex',
  flexDirection: 'column'
}));

const TableWrapperBox = styled(Box)(({}) => ({
  padding: '0 40px 24px 40px',
  overflow: 'hidden'
}));

const TableRowStyled = styled(TableRow)(({}) => ({
  backgroundColor: 'rgba(16, 22, 28, 0.5)',
  borderRadius: '6px',
  '&:last-child': {
    td: {
      borderBottom: 'none'
    }
  }
}));

const TableCellLeft = styled(TableCell)(({}) => ({
  borderRadius: '6px 0 0 0',
  borderColor: 'transparent',
  padding: '0 6px',
  paddingLeft: '37px',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: 500,
  color: '#FFF',
  height: 'calc(4.9vh)'
}));

const TableCellRight = styled(TableCell)(({}) => ({
  borderRadius: '0 6px 0 0',
  borderColor: 'transparent',
  padding: '0 6px',
  paddingLeft: '37px',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: 500,
  color: '#FFF',
  height: 'calc(4.9vh)'
}));

const TableCellStyled = styled(TableCell)(({}) => ({
  borderColor: 'transparent',
  height: 'calc(4.9vh)',
  padding: '0 6px',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: 500,
  color: '#FFF'
}));

const GridBox = styled(Box)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '5px'
}));

const NumberBox = styled(Box)(({}) => ({
  width: '24px',
  height: '22px',
  borderRadius: '3px',
  border: '2px solid #3D3AB8',
  textAlign: 'center',
  paddingTop: '2px',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '600',
  color: '#FFF'
}));

const IconButtonWithoutBackground = styled(IconButton)(({}) => ({
  width: '24px',
  height: '24px',
  padding: '0',
  backgroundColor: 'transparent',
  '&:hover': {
    backgroundColor: 'transparent'
  },
  '&:active': {
    backgroundColor: 'transparent'
  }
}));

const CenterBox = styled(Box)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}));

const PaginationStyled = styled(Pagination)(({}) => ({
  '& .MuiPagination-text': {
    fontFamily: 'Montserrat',
    fontSize: '16px',
    fontWeight: '500',
    color: '#FFF'
  },
  borderColor: '#FFF'
}));

const SmallIconButton = styled(IconButton)(({}) => ({
  width: '24px',
  height: '24px',
  borderRadius: '4px',
  backgroundColor: '#4170FF',
  '&:hover': {
    backgroundColor: '#547FFF'
  },
  '&:active': {
    backgroundColor: '#4170FF'
  },
  padding: 0
}));

const BlueLink = styled(Link)(({ padding }: { padding?: string }) => ({
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '500',
  color: '#4170FF',
  paddingLeft: padding,
  textDecoration: 'none'
}));

const TableStyled = styled(Table)(({}) => ({
  borderCollapse: 'separate',
  borderSpacing: '0 4px',
  overflow: 'hidden'
}));

const GreenButton = styled(IconButton)(({}) => ({
  width: '24px',
  height: '24px',
  borderRadius: '3px',
  backgroundColor: '#727170',
  padding: '0',
  '&:hover': {
    backgroundColor: '#898887'
  },
  '&:active': {
    backgroundColor: '#959595'
  }
}));

const BlueButton = styled(IconButton)(({}) => ({
  width: '24px',
  height: '24px',
  backgroundColor: '#3D3AB8',
  borderRadius: '3px',
  padding: '0',
  '&:hover': {
    backgroundColor: '#4441CC'
  },
  '&:active': {
    backgroundColor: '#504DE3'
  }
}));

const GrayButton = styled(IconButton)(({}) => ({
  width: '24px',
  height: '24px',
  backgroundColor: '#727170',
  borderRadius: '3px',
  padding: '0',
  '&:hover': {
    backgroundColor: '#898887'
  },
  '&:active': {
    backgroundColor: '#959595'
  }
}));

const BigGreyButton = styled(Button)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '140px',
  height: '44px',
  borderRadius: '6px',
  textTransform: 'initial',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '600',
  color: '#FFF',
  backgroundColor: '#727170',
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: '#898887'
    },
    '&:active': {
      backgroundColor: '#959595'
    }
  }
}));

const BigBlueButton = styled(Button)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '140px',
  height: '44px',
  borderRadius: '6px',
  textTransform: 'initial',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '600',
  color: '#FFF',
  backgroundColor: '#3D3AB8',
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: '#4441CC'
    },
    '&:active': {
      backgroundColor: '#504DE3'
    }
  }
}));

const ButtonStyled = styled(Button)(({}) => ({
  gap: '4px',
  width: '150px',
  height: '34px',
  borderRadius: '6px 6px 0px 0px',
  '&:hover': {
    backgroundColor: '#547FFF'
  },
  '&:active': {
    backgroundColor: '#547FFF'
  }
}));

const TitleStyled = styled(Typography)(({}) => ({
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontWeight: '500',
  color: 'white',
  textTransform: 'initial'
}));

const BigBlueIconButton = styled(IconButton)(({}) => ({
  width: '34px',
  height: '34px',
  borderRadius: '6px',
  backgroundColor: '#4170FF',
  '&:hover': {
    backgroundColor: '#547FFF'
  },
  '&:active': {
    backgroundColor: '#4170FF'
  }
}));

const BigLightBlueButton = styled(Button)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '140px',
  height: '44px',
  borderRadius: '6px',
  textTransform: 'initial',
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '600',
  color: '#FFF',
  backgroundColor: '#4170FF',
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: '#547FFF'
    },
    '&:active': {
      backgroundColor: '#6188FF'
    }
  }
}));

const ModaLBox = styled(Box)(({}) => ({
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '24px',
  border: '1px solid rgba(255, 255, 255, 0.15)',
  background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
  borderRadius: '12px'
}));

const WhiteIconButton = styled(IconButton)(({}) => ({
  width: '40px',
  height: '40px',
  borderRadius: '6px',
  backgroundColor: '#D3D6E7',
  '&:hover': {
    backgroundColor: '#D3D6E7'
  },
  '&:active': {
    backgroundColor: '#D3D6E7'
  }
}));

export {
  TypographyMontserrat400,
  TypographyMontserrat500,
  TypographyMontserrat600,
  WrapperBox,
  ContentWrapper,
  TableWrapperBox,
  TableRowStyled,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  GridBox,
  NumberBox,
  IconButtonWithoutBackground,
  CenterBox,
  PaginationStyled,
  SmallIconButton,
  BlueLink,
  TableStyled,
  GreenButton,
  BlueButton,
  BigBlueButton,
  BigGreyButton,
  ButtonStyled,
  TitleStyled,
  BigBlueIconButton,
  ModaLBox,
  GrayButton,
  BigLightBlueButton,
  WhiteIconButton
};

export const theme = createTheme({
  components: {
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          lineHeight: '48px',
          color: '#D3D6E7',
          fontFamily: 'Montserrat',
          fontSize: '16px',
          fontWeight: '500',
          borderColor: '#D3D6E7',
          margin: '0 4px',
          borderRadius: '3px',
          '&.Mui-selected': {
            backgroundColor: '#4170FF',
            color: '#FFF',
            border: 'none',
            '&:hover': {
              backgroundColor: '#547FFF',
              color: '#FFF',
              border: 'none'
            },
            '&:active': {
              backgroundColor: '#6188FF',
              color: '#FFF',
              border: 'none',
              transition: 'none'
            }
          },
          '&:hover': {
            backgroundColor: '#547FFF',
            color: '#FFF',
            border: 'none'
          },
          '&:active': {
            backgroundColor: '#6188FF',
            color: '#FFF',
            border: 'none',
            transition: 'none'
          }
        }
      }
    },
    MuiTouchRipple: {
      styleOverrides: {
        ripple: {
          display: 'none'
        }
      }
    }
  }
});
