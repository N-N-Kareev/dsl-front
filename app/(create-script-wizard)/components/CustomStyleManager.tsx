import * as React from 'react';
import { StylesResultProps } from '@grapesjs/react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { MAIN_BG_COLOR } from './common';
import StylePropertyField from './StylePropertyField';
import { Box } from '@mui/material';

const accordionIcon = (
  <svg
    width='12'
    height='7'
    viewBox='0 0 12 7'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    style={{ transition: 'transform 0.3s ease' }}
  >
    <path
      d='M1 1L6 6L11 1'
      stroke='#4170FF'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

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
              },
              '& .MuiAccordionSummary-expandIconWrapper': {
                transition: 'transform 0.3s ease', // Плавная анимация вращения
                '&.Mui-expanded': {
                  transform: 'rotate(180deg)' // Вращение на 180 градусов при раскрытии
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
