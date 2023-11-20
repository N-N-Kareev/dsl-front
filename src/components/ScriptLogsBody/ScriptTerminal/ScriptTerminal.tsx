
import { Box } from "@mui/system";
// import {render, Text} from 'ink';
import { useEffect, useState } from "react";
import Terminal from "terminal-in-react";
import { logs } from "./Constants/Constants";

const ScriptTerminal = (props: any) => {
  const {state} = props
  const [counter, setCounter] = useState(0);
  const  showMsg = () => 'Hello World'

  useEffect(() => {
		const timer = setInterval(() => {
			setCounter(previousCounter => previousCounter + 1);
		}, 100);

		return () => {
			clearInterval(timer);
		};
	}, []);

  return (
    <Box sx={{
      width:'100%',
      height:'100%',
      background:'#10161C'
    }}>
       <Terminal
          color = {!state ? 'rgba(255, 255, 255, 0.15)' : '#BA584F'}
          backgroundColor='#10161C'
          barColor='#10161C'
          style={{ fontWeight: '500', fontSize: "14px", fontFamily: 'Montserrat' }}
          commands={{
            'open-google': () => window.open('google.com', '_blank'),
            showmsg: showMsg,
            popup: () => alert('Terminal in React')
          }}
          description={{
            'open-google': 'opens google.com',
            showmsg: 'shows a message',
            alert: 'alert', popup: 'alert'
          }}
          msg= {logs.map((log) => log.toString())}
        />
    </Box>
  )
}
// render(<ScriptTerminal/>)

export default ScriptTerminal;
