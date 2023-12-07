'use client';

import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Grid, Typography } from '@mui/material';
import { LibraryList } from '../LibraryList/LibraryList';
import { library, otherList } from '@/app/widget_editor/const';
import { useEffect, useState } from 'react';
import { Stack } from '@mui/system';
import TabButton from '../CodeEditorLayout/TabButton';
import { Resizable } from 're-resizable';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { hrtime } from 'process';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { CloudIcon } from '@/public/icons/Cloud.icon';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
export const SideBarRedactor = ({ title }: { title?: string }) => {
  const [sidebarMode, setSidebarMode] = useState<string>('Current Script');
  const [width, setWidth] = useState(502);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    setHeight(window.innerWidth);
  }, []);

  return (
    <Grid
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateRows: '52px 1fr'
      }}
    >
      <Stack
        sx={{ padding: '14px 0 4px 0', position: 'absolute' }}
        flexDirection={'row'}
        gap={'4px'}
      >
        <TabMUIButton
          selected={sidebarMode === 'Current Script'}
          onClick={() => setSidebarMode('Current Script')}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Current Script
          </TypographyMontserrat500>
        </TabMUIButton>
        <TabMUIButton
          selected={sidebarMode === 'Library'}
          onClick={() => setSidebarMode('Library')}
        >
          <CloudIcon />
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Library
          </TypographyMontserrat500>
        </TabMUIButton>
        <TabMUIButton
          selected={sidebarMode === 'Other'}
          onClick={() => setSidebarMode('Other')}
        >
          <HousesIcon />
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Library
          </TypographyMontserrat500>
        </TabMUIButton>
        <TypographyMontserrat500
          fontSize={'16px'}
          sx={{ marginLeft: '42px' }}
        >
          {title}
        </TypographyMontserrat500>
      </Stack>
      <Resizable
        style={{
          border: '1px solid transparent',
          width: width + 'px',
          height: height,
          zIndex: 5,
          backgroundColor: 'transparent',
          marginTop: '50px'
        }}
        size={{ width, height }}
        onResize={(event, direction, ref, d) => {
          setWidth(width + d.width);
        }}
        minWidth={342}
        minHeight={height}
        maxWidth={502}
        maxHeight={height}
      >
        <Stack
          sx={{
            width: '100%',
            height: '100%',
            flexDirection: 'column',
            gap: '12px',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            borderRight: '1px solid rgba(255, 255, 255, 0.15)',
            marginBottom: '-10px',
            padding: '14px 22px',
            boxSizing: 'border-box'
          }}
        >
          {sidebarMode === 'Current Script' && (
            <Stack
              sx={{
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <Stack
                flexDirection={'row'}
                sx={{
                  justifyContent: 'start',
                  alignItems: 'center',
                  gap: '14px'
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
              </Stack>
              <Typography
                sx={{
                  fontFamily: 'Montserrat',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: 'rgba(255, 255, 255, 0.15)'
                }}
              >
                All unchecked elements will be skipped from loading into script
                runtime.
              </Typography>
            </Stack>
          )}
          {sidebarMode === 'Library' && <LibraryList libraryList={library} />}
          {sidebarMode === 'Other' && <LibraryList libraryList={otherList} />}
        </Stack>
      </Resizable>
    </Grid>
  );
};
