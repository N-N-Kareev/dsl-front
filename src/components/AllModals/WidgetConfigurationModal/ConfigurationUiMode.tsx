import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';
import { Button } from '@mui/material';

const ConfigurationUiMode = () => {
  return (
    <Button
      sx={{
        width: '250px',
        height: '100px',
        borderRadius: '5px',
        background: '#10161C80',
        padding: '16px 20px',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '105px',
        marginBottom: '205px',
        '&:hover': { cursor: 'pointer' }
      }}
    >
      <TypographyMontserrat600 fontSize={'16px'}>
        {'Open in Modal'}
      </TypographyMontserrat600>
    </Button>
  );
};

export default ConfigurationUiMode;
