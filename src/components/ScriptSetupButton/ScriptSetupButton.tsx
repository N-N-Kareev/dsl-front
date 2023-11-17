import { Button } from "@mui/material"
import { SetupButtonProps } from "../ScriptLogsSubHeader/Inteface"
import { SetupButtonStyle } from "../ScriptLogsSubHeader/Styles/Styles"

const ScriptSetupButton = (props: SetupButtonProps):JSX.Element => {
  const {children,styles, action} = props
  return (
    <Button
    sx={{
      ...SetupButtonStyle,
      ...styles
    }}
    onClick={() => action()}
    >
      {children}
    </Button> 
  )
}

export default ScriptSetupButton