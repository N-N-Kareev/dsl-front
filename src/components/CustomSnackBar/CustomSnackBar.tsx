import { Alert, Snackbar } from '@mui/material';

export const CustomSnackBar = ({
  title,
  handleClose
}: {
  title: string;
  handleClose: () => void;
}) => {
  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      open={true}
      autoHideDuration={5000}
      onClose={handleClose}
    >
      <Alert severity='error'>{title}</Alert>
    </Snackbar>
  );
};
