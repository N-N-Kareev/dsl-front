import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material"
import { BodyCellStyle, CancelButtonStyle, TableCellStyle, TableHeadStyle, TableNameStyle, TextButtonStyle } from "./Styles/Styles";
import { useEffect, useState } from "react";
import ScriptSetupButton from "../../ScriptSetupButton/ScriptSetupButton";
import { EyeButtonIcon } from "@/public/icons/EyeButton.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";

const ScriptActionTable = ({tableName, subName, data, state}: {tableName: string, subName: string, data: any[], state: any}) => {
const [content, setContent] = useState(data)
const [vue, setVue] = useState(true)
const [activateButton, setActivateButton] = useState(false)

const removeItem = (deleteItem: any) => {
  setContent(content.filter((item) => {return item !== deleteItem}))
}

useEffect(() => {
  if( content.length > 0 ) {
    return;
  }
  setVue(false)  
  setActivateButton(true)
},[content])

  return (
<Box sx={{marginBottom: '34px'}}>
  <Box sx={{display: 'flex', marginBottom:'16px', gap:'6px'}}>
    <Typography sx={TableNameStyle}>
      {tableName + 's'}
    </Typography>
    <ScriptSetupButton 
      children={vue ? ArrowUpIcon() : ArrowRightIcon()} 
      action={() => setVue(!vue)} 
      styles={{background:'none'}}
      disabled={activateButton}
    />
  </Box>
  {vue && content.length > 0 ? 
  <Table>
    <TableHead sx={{marginBottom: '4px'}}>
      <TableRow sx={TableHeadStyle}>
        <TableCell align="center" sx={TableCellStyle}>{subName} Name </TableCell>
        <TableCell align="center" sx={TableCellStyle}>Methods</TableCell>
        <TableCell align="center" sx={TableCellStyle}>Parameters</TableCell>
        <TableCell align="center" sx={TableCellStyle}>Credentials</TableCell>
        <TableCell align="center" sx={TableCellStyle}></TableCell>
      </TableRow>
    </TableHead>
      <TableBody>
        { content?.map((tableItem: any, index) => (
            <TableRow sx={TableHeadStyle} key={index}>
            <TableCell align="center" sx={BodyCellStyle}>{tableItem.name}</TableCell>
            <TableCell align="center" sx={BodyCellStyle}>{tableItem.method}</TableCell>
            <TableCell align="center"  sx={BodyCellStyle}>{tableItem.parameter}</TableCell>
            <TableCell align="center"  sx={BodyCellStyle}>{tableItem.credential}</TableCell>
            <TableCell sx={BodyCellStyle}>
              <Box sx={{display:'flex', gap: '6px',}}>
                <ScriptSetupButton 
                  action={() => console.log('item', tableItem)} 
                  children={EyeButtonIcon()}/>
                <ScriptSetupButton 
                  styles={CancelButtonStyle}
                    action={() => removeItem(tableItem)} 
                    children={
                    <Typography sx={TextButtonStyle}>
                      Cancel action
                    </Typography>}/>
              </Box>
            </TableCell>
          </TableRow>
          ))
        }
      </TableBody>
    </Table> : null}
  </Box>
  )
}

export default ScriptActionTable;
