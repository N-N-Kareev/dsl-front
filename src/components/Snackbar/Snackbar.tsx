import { SnackBar } from '@/src/store/counter/snackBarSlice';
import { State } from '@/src/store/initialState';
import {
  MaterialDesignContent,
  SnackbarProvider,
  enqueueSnackbar,
  useSnackbar
} from 'notistack';
import { ReactNode, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { styled } from '@mui/system';

interface CustomizedSnackbars {
  children: ReactNode;
}
export default function CustomizedSnackbars({ children }: CustomizedSnackbars) {
  const snackBar: SnackBar = useSelector((state: State) => state.snackBar);

  useEffect(() => {
    if (snackBar.isOpen) {
      enqueueSnackbar(snackBar.text || '', { variant: snackBar.type });
    }
  }, [snackBar]);

  const StyledMaterialDesignContent = styled(MaterialDesignContent)(() => ({
    '&.notistack-MuiContent-success': {
      fontFamily: 'Montserrat, sans-serif',
      background: '#B0FE9D',
      color: 'black'
    },
    '&.notistack-MuiContent-error': {
      fontFamily: 'Montserrat, sans-serif',
      background: '#FF7179',
      color: 'black'
    },
    '&.notistack-MuiContent-info': {
      fontFamily: 'Montserrat, sans-serif'
    },
    '&.notistack-MuiContent-warning': {
      fontFamily: 'Montserrat, sans-serif'
    }
  }));
  return (
    <SnackbarProvider
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      Components={{
        success: StyledMaterialDesignContent,
        error: StyledMaterialDesignContent,
        info: StyledMaterialDesignContent,
        warning: StyledMaterialDesignContent
      }}
    >
      {children}
    </SnackbarProvider>
  );
}
