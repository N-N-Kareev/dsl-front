import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import { Typography } from "@mui/material";

import ScriptSetupButton from "../ScriptSetupButton/ScriptSetupButton";

import { ActiveStyleButton, BodyWrapper, DataWrapper, DisableStyleButton, StyleTextButton, WrapperOfButtons } from "./Styles/Styles";
import ScriptActionTable from "./ScriptActionTable/ScriptActionTable";
import ScriptTerminal from "./ScriptTerminal/ScriptTerminal";
import { tableData } from "./Constants/Constants";

const ScriptLogsBody = (props:any): JSX.Element => {

  const {} = props
  const [state, setState] = useState('Logs')
  const [buttons, setButtons] = useState(['Logs','Action','Errors',])
 useEffect(() => {
  console.log('data', tableData);
 }, [])

  return (
    <Box sx={BodyWrapper}>
      <Box sx={WrapperOfButtons}>
        {buttons.map((button, index) => {
          return <ScriptSetupButton 
                    key={index}
                    children={<Typography sx={StyleTextButton}>{button}</Typography>}
                    action={() => setState(button)} 
                    styles={state !== button ? DisableStyleButton : ActiveStyleButton}
                  />
                })
        }
      </Box>
      <Box sx={DataWrapper}>
        {
          state === 'Action' ? tableData.map((table: any, index) => (
            <ScriptActionTable key={index} state= {state} tableName={table.name} data={table.array} subName={table.name}/>
          )) : state === 'Logs' ? <ScriptTerminal /> : <ScriptTerminal state={true} /> 
        }
      </Box>
    </Box>
  )
}

export default ScriptLogsBody;
