'use client';

import { GreenFileIcon } from '@/public/icons/GreenFile.icon';
import { OrangeFileIcon } from '@/public/icons/OrangeFile.icon';
import { RedFileIcon } from '@/public/icons/RedFile.icon';
import { ButtonStyled, TitleStyled } from '@/src/styles/muiStyledGlobal';
import { Box } from '@mui/material';
import { useState } from 'react';
import { RedactorWidgets } from '../RedactorWidgets/RedactorWidgets';
import { Props } from './interface';

export const TileWidgets = ({
  jsContent,
  cssContent,
  htmlContent,
  setJsContent,
  setCssContent,
  setHtmlContent,
}: Props): JSX.Element => {
  const [script, setScript] = useState<string>('HTML');

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
          width: '48%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'center',
            gap: '4px',
            width: '100%',
          }}
        >
          <ButtonStyled
            onClick={() => {
              setScript('Script1');
            }}
            sx={{
              backgroundColor:
                script === 'Script1' ? '#547FFF' : 'rgba(16, 22, 28, 1)',
            }}
          >
            <GreenFileIcon />
            <TitleStyled>Script1</TitleStyled>
          </ButtonStyled>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '340px',
            borderRadius: '6px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
          }}
        >
          <RedactorWidgets
            tile={true}
            value={htmlContent}
            openBar={false}
            language="html"
            setContent={setHtmlContent}
          />
        </Box>
      </Box>
      {/* fkf */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
          width: '48%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'center',
            gap: '4px',
            width: '100%',
          }}
        >
          <ButtonStyled
            onClick={() => {
              setScript('Script1');
            }}
            sx={{
              backgroundColor:
                script === 'Script1' ? '#547FFF' : 'rgba(16, 22, 28, 1)',
            }}
          >
            <OrangeFileIcon />
            <TitleStyled>Script1</TitleStyled>
          </ButtonStyled>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '340px',
            borderRadius: '6px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
          }}
        >
          <RedactorWidgets
            tile={true}
            openBar={false}
            value={jsContent}
            language="javascript"
            setContent={setJsContent}
          />
        </Box>
      </Box>
      {/* fkf */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
          width: '48%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'center',
            gap: '4px',
            width: '100%',
          }}
        >
          <ButtonStyled
            onClick={() => {
              setScript('Script1');
            }}
            sx={{
              backgroundColor:
                script === 'Script1' ? '#547FFF' : 'rgba(16, 22, 28, 1)',
            }}
          >
            <RedFileIcon />
            <TitleStyled>Script2</TitleStyled>
          </ButtonStyled>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '340px',
            borderRadius: '6px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
          }}
        >
          <RedactorWidgets
            tile={true}
            language="css"
            openBar={false}
            value={cssContent}
            setContent={setCssContent}
          />
        </Box>
      </Box>
      {/* fkf */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
          width: '48%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'center',
            gap: '4px',
            width: '100%',
          }}
        >
          <ButtonStyled
            sx={{
              backgroundColor: 'rgba(16, 22, 28, 1)',
            }}
          >
            <TitleStyled>Visualization</TitleStyled>
          </ButtonStyled>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '340px',
            borderRadius: '6px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
          }}
        >
          <Box
            dangerouslySetInnerHTML={{
              __html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};
