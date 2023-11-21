'use client';

import { CloudIcon } from '@/public/icons/Cloud.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import { Header } from '@/src/components/Header/Header';
import ScriptEditorSubHeader from '@/src/components/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import {
  ContentWrapper,
  IconButtonWithoutBackground,
  WrapperBox,
} from '@/src/styles/muiStyledGlobal';
import { Box, Typography } from '@mui/material';
import { useState } from 'react';
import { ButtonStyled, TitleStyled } from './style.module';
import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { Redactor } from '@/src/components/Redactor/Redactor';

const ScriptEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [activeButton, setActiveButton] = useState<string>('Curren Script');
  const [activeButtonTwo, setActiveButtonTwo] =
    useState<string>('Startup Script');
  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} />
        <ScriptEditorSubHeader pageName="Create new script" />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '0 40px 40px 40px',
            backgroundColor: 'rgba(16, 22, 28, 0.5)',
            borderRadius: '6px',
            width: 'calc(100% - 80px)',
            height: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              height: '100%',
              paddingTop: '14px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
                justifyContent: 'center',
                gap: '4px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'start',
                  gap: '4px',
                }}
              >
                <ButtonStyled
                  onClick={() => {
                    setActiveButton('Curren Script');
                  }}
                  sx={{
                    backgroundColor:
                      activeButton === 'Curren Script'
                        ? '#547FFF'
                        : 'rgba(16, 22, 28, 1)',
                  }}
                >
                  <TitleStyled>Curren Script</TitleStyled>
                </ButtonStyled>
                <ButtonStyled
                  onClick={() => {
                    setActiveButton('Library');
                  }}
                  sx={{
                    backgroundColor:
                      activeButton === 'Library'
                        ? '#547FFF'
                        : 'rgba(16, 22, 28, 1)',
                  }}
                >
                  <CloudIcon />
                  <TitleStyled>Library</TitleStyled>
                </ButtonStyled>
                <ButtonStyled
                  onClick={() => {
                    setActiveButton('Other');
                  }}
                  sx={{
                    backgroundColor:
                      activeButton === 'Other'
                        ? '#547FFF'
                        : 'rgba(16, 22, 28, 1)',
                  }}
                >
                  <HousesIcon />
                  <TitleStyled>Other</TitleStyled>
                </ButtonStyled>
              </Box>
              <Box
                sx={{
                  width: '460px',
                  height: '703px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRight: '1px solid rgba(255, 255, 255, 0.15)',
                  marginBottom: '-10px',
                  padding: '14px 22px',
                }}
              >
                {activeButton === 'Curren Script' && (
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'start',
                        alignItems: 'center',
                        gap: '14px',
                      }}
                    >
                      <IconButtonWithoutBackground>
                        <FileIcon />
                      </IconButtonWithoutBackground>
                      <IconButtonWithoutBackground>
                        <FolderIcon />
                      </IconButtonWithoutBackground>
                      <IconButtonWithoutBackground>
                        <PlusIcon />
                      </IconButtonWithoutBackground>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: 'Montserrat',
                        fontSize: '14px',
                        fontWeight: '500',
                        color: 'rgba(255, 255, 255, 0.15)',
                      }}
                    >
                      All unchecked elements will be skipped from loading into
                      script runtime.
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '5px',
                width: '100%',
                marginTop: '0px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'start',
                  alignItems: 'center',
                  gap: '4px',
                  paddingLeft: '10px',
                  width: '100%',
                }}
              >
                <ButtonStyled
                  sx={{
                    backgroundColor:
                      activeButtonTwo === 'Startup Script'
                        ? '#547FFF'
                        : 'rgba(16, 22, 28, 1)',
                  }}
                >
                  <DocumentRegularIcon />
                  <TitleStyled>Startup Script</TitleStyled>
                </ButtonStyled>
                <ButtonStyled
                  sx={{ backgroundColor: 'rgba(16, 22, 28, 1)' }}
                  disabled
                >
                  <TitleStyled sx={{ color: '#4170FF' }}>No errors</TitleStyled>
                </ButtonStyled>
              </Box>
              <Box
                sx={{
                  width: 'calc(100% - 29px)',
                  height: 'calc(100% - 29px)',
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                  padding: '14px',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#10161C',
                    borderRadius: '6px',
                    marginBottom: '-50px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Redactor openBar={openBar} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptEditor;
