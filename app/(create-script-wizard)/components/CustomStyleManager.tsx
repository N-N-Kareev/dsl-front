import * as React from 'react';
import { StylesResultProps } from '@grapesjs/react';
import { mdiMenuDown } from '@mdi/js';
import Icon from '@mdi/react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { MAIN_BG_COLOR } from './common';
import StylePropertyField from './StylePropertyField';

const accordionIcon = (
  <Icon
    path={mdiMenuDown}
    size={0.7}
  />
);

export default function CustomStyleManager({
  sectors
}: Omit<StylesResultProps, 'Container'>) {
  return (
    <div
      className='gjs-custom-style-manager text-left'
      style={{ height: '100%', overflowY: 'scroll' }}
    >
      {sectors.map((sector) => (
        <Accordion
          key={sector.getId()}
          disableGutters
        >
          <AccordionSummary
            className='!bg-slate-800'
            expandIcon={accordionIcon}
          >
            {sector.getName()}
          </AccordionSummary>
          <AccordionDetails className={`${MAIN_BG_COLOR} flex flex-wrap`}>
            {sector.getProperties().map((prop) => (
              <StylePropertyField
                key={prop.getId()}
                prop={prop}
              />
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

// import * as React from 'react';
// import { StylesResultProps } from '@grapesjs/react';
// import { mdiMenuDown } from '@mdi/js';
// import Icon from '@mdi/react';
// import Accordion from '@mui/material/Accordion';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import {
//   cx,
//   MAIN_BG_COLOR,
//   MAIN_TXT_COLOR,
//   ROUND_BORDER_COLOR
// } from './common';
// import StylePropertyField from './StylePropertyField';

// const accordionIcon = (
//   <Icon
//     path={mdiMenuDown}
//     size={0.7}
//     className={cx(MAIN_TXT_COLOR)}
//   />
// );

// export default function CustomStyleManager({
//   sectors
// }: Omit<StylesResultProps, 'Container'>) {
//   const boardStyles = {
//     backgroundColor: '#22272E',
//     color: '#fff',
//     border: '1px solid #64748b',
//     borderRadius: '0.375rem'
//   };

//   return (
//     <div
//       className={cx(
//         'gjs-custom-style-manager text-left p-2.5 w-[300px]',
//         MAIN_BG_COLOR,
//         MAIN_TXT_COLOR,
//         ROUND_BORDER_COLOR
//       )}
//       style={{ height: '100%', overflowY: 'scroll' }}
//     >
//       {sectors.map((sector) => (
//         <Accordion
//           key={sector.getId()}
//           disableGutters
//           sx={boardStyles}
//         >
//           <AccordionSummary
//             className={cx(MAIN_BG_COLOR)}
//             expandIcon={accordionIcon}
//           >
//             <span className={cx(MAIN_TXT_COLOR)}>{sector.getName()}</span>
//           </AccordionSummary>
//           <AccordionDetails
//             className={cx(MAIN_BG_COLOR, 'flex flex-wrap p-2.5 rounded')}
//           >
//             {sector.getProperties().map((prop) => (
//               <StylePropertyField
//                 key={prop.getId()}
//                 prop={prop}
//                 sx={{
//                   '& .MuiInputBase-input': {
//                     color: '#fff',
//                     backgroundColor: '#333',
//                     borderRadius: '0.375rem'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#64748b'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#4170ff'
//                   }
//                 }}
//               />
//             ))}
//           </AccordionDetails>
//         </Accordion>
//       ))}
//     </div>
//   );
// }
