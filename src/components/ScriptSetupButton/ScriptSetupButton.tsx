import { Button } from '@mui/material';
import { SetupButtonProps } from './Inteface';
import { SetupButtonStyle } from '../AllSubHeaders/ScriptLogsSubHeader/Styles/Styles';

const ScriptSetupButton = (props: SetupButtonProps): JSX.Element => {
  const { children, styles, disabled = false, action } = props;
  return (
    <Button
      sx={{
        ...SetupButtonStyle,
        ...styles,
      }}
      onClick={() => action()}
      disabled={disabled}
    >
      {children}
    </Button>
  );
};

export default ScriptSetupButton;
