import { Box } from "@mui/system";
import { useState } from "react";
import { Typography } from "@mui/material";

import ScriptSetupButton from "../ScriptSetupButton/ScriptSetupButton";

import { ActiveStyleButton, BodyWrapper, DataWrapper, DisableStyleButton, StyleTextButton, WrapperOfButtons } from "./Styles/Styles";

const ScriptLogsBody = (props:any): JSX.Element => {

  const {} = props
  const [state, setState] = useState('Logs')
  const [buttons, setButtons] = useState(['Logs','Action','Errors',])

  return (
    <Box sx={BodyWrapper}>
      <Box sx={WrapperOfButtons}>
        {
          buttons.map((button) => {
            return <ScriptSetupButton 
            children={<Typography sx={StyleTextButton}>{button}</Typography>}
            action={() => setState(button)} 
            styles={state !== button ? DisableStyleButton : ActiveStyleButton}
          />
          })
        }
      </Box>
      <Box sx={DataWrapper}>
        <Box>
          <Typography>
            {/* {sectionName} */}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default ScriptLogsBody;
