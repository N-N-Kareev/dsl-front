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
      style={{
        height: 'auto',
        overflowY: 'scroll',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(16, 22, 28, 0.5)'
      }}
    >
      {sectors.map((sector) => (
        <Accordion
          key={sector.getId()}
          disableGutters
          sx={{
            fontSize: '16px',
            fontWeight: '700',
            color: 'rgba(65, 112, 255, 1)',
            backgroundColor: 'rgba(16, 22, 28, 0.5)',
            '&.MuiAccordion-root': {
              backgroundColor: 'rgba(16, 22, 28, 0.5)',
              '&:before': {
                display: 'none'
              }
            }
          }}
        >
          <AccordionSummary
            expandIcon={accordionIcon}
            sx={{
              backgroundColor: 'rgba(16, 22, 28, 0.5)',
              '&.MuiAccordionSummary-root': {
                backgroundColor: 'rgba(16, 22, 28, 0.5)'
              }
            }}
          >
            {sector.getName()}
          </AccordionSummary>
          <AccordionDetails
            className={` flex flex-wrap`}
            sx={{
              color: 'rgba(255, 255, 255, 1)',
              backgroundColor: 'rgba(16, 22, 28, 0.5)'
            }}
          >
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
