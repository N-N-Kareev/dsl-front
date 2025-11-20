import * as React from 'react';
import { StylesResultProps } from '@grapesjs/react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import StylePropertyField from './StylePropertyField';
import { Box } from '@mui/material';
import { AccordionIcon } from './icons/AccordionIcon';

export default function CustomStyleManager({
  sectors
}: Omit<StylesResultProps, 'Container'>) {
  return (
    <Box
      className='gjs-custom-style-manager text-left'
      style={{
        height: 'auto',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        scrollbarWidth: 'none',
        background: 'rgba(16, 22, 28, 0.5)'
      }}
      sx={{
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none'
        },
        '-ms-overflow-style': 'none'
      }}
    >
      {sectors.map((sector) => (
        <Accordion
          key={sector.getId()}
          disableGutters
          sx={{
            fontSize: '16px',
            fontWeight: '500',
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
            expandIcon={AccordionIcon}
            sx={{
              backgroundColor: 'rgba(16, 22, 28, 0.5)',
              '&.MuiAccordionSummary-root': {
                backgroundColor: 'rgba(16, 22, 28, 0.5)'
              },
              '& .MuiAccordionSummary-expandIconWrapper': {
                transition: 'transform 0.3s ease',
                '&.Mui-expanded': {
                  transform: 'rotate(180deg)'
                }
              }
            }}
          >
            {sector.getName()}
          </AccordionSummary>
          <AccordionDetails
            className='flex flex-wrap'
            sx={{
              color: 'rgba(255, 255, 255, 1)',
              backgroundColor: 'rgba(16, 22, 28, 0.5)',
              padding: '8px'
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
    </Box>
  );
}
