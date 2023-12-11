import { Button } from '@mui/material';
import { SetupButtonProps } from './Inteface';

const ScriptSetupButton = (props: SetupButtonProps): JSX.Element => {
  const { children, styles, disabled = false, action } = props;
  return (
    <Button
      sx={{
        display: 'flex',
        width: '24px',
        height: '24px',
        padding: '0px',
        color: '#FFF',
        background: '#727170',
        borderRadius: '3px',
        maxWidth: '24px',
        maxHeight: '24px',
        minWidth: '24px',
        minHeight: '24px',
        textTransform: 'initial',
        ...styles,
        '&:hover': {
          backgroundColor: '#4170FF'
        },
        '&:active': {
          backgroundColor: '#4170FF'
        }
      }}
      onClick={() => action()}
      disabled={disabled}
    >
      {children}
    </Button>
  );
};

export default ScriptSetupButton;
