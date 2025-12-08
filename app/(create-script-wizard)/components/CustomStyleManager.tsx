import * as React from 'react';
import { StylesResultProps } from '@grapesjs/react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { Box } from '@mui/material';

import StylePropertyField from './StylePropertyField';
import { AccordionIcon } from './icons/AccordionIcon';

// Интерфейс пропсов
interface CustomStyleManagerProps extends Omit<StylesResultProps, 'Container'> {
  activeViewMode: string;
}

export default function CustomStyleManager({
  sectors,
  activeViewMode = 'Basic'
}: CustomStyleManagerProps) {
  const SPECIAL_SECTOR_IDS = [
    'flex-children',
    'layout-grid',
    'layout-position'
  ];

  return (
    <Box
      className='gjs-custom-style-manager text-left'
      sx={{
        height: 'auto',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(16, 22, 28, 0.5)',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none'
        },
        '-ms-overflow-style': 'none'
      }}
    >
      {sectors.map((sector) => {
        const sectorId = sector.getId();

        // --- ЛОГИКА ФИЛЬТРАЦИИ ---

        if (activeViewMode === 'Flex') {
          // В режиме Flex показываем ТОЛЬКО сектор Flex
          if (sectorId !== 'flex-children') return null;
        } else if (activeViewMode === 'Grid') {
          // В режиме Grid показываем ТОЛЬКО сектор Grid
          if (sectorId !== 'layout-grid') return null;
        } else if (activeViewMode === 'Position') {
          // В режиме Position показываем ТОЛЬКО сектор Position
          if (sectorId !== 'layout-position') return null;
        } else {
          // Режим Basic (или любой другой):
          // Показываем всё (Style, Size, Text...), КРОМЕ специальных секторов
          if (SPECIAL_SECTOR_IDS.includes(sectorId)) return null;
        }

        // --- СПЕЦИАЛЬНЫЙ РЕНДЕР ДЛЯ LAYOUT-POSITION ---
        // Если это сектор layout-position, мы не оборачиваем его в Accordion,
        // а просто рендерим список свойств.
        if (sectorId === 'layout-position') {
          return (
            <Box
              key={sectorId}
              className='flex flex-wrap'
              sx={{
                color: 'rgba(255, 255, 255, 1)',
                background: 'rgba(16, 22, 28, 0)',
                padding: '8px'
              }}
            >
              {sector.getProperties().map((prop) => (
                <StylePropertyField
                  key={prop.getId()}
                  prop={prop}
                />
              ))}
            </Box>
          );
        }

        // --- СТАНДАРТНЫЙ РЕНДЕР (ACCORDION) ---
        return (
          <Accordion
            key={sectorId}
            disableGutters
            // Автоматически раскрываем аккордеон, если мы в спец. режиме (хотя для Position это уже не актуально, но для Flex/Grid может пригодиться)
            defaultExpanded={activeViewMode !== 'Basic'}
            sx={{
              fontSize: '16px',
              fontWeight: '500',
              color: 'rgba(65, 112, 255, 1)',
              background: 'rgba(16, 22, 28, 0.5)',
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
                background: 'rgba(16, 22, 28, 0.5)',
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
        );
      })}
    </Box>
  );
}
