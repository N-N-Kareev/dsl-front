'use client';

import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import {
  ButtonStyled,
  IconButtonWithoutBackground,
  TitleStyled,
} from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Typography } from '@mui/material';
import { LibraryList } from '../LibraryList/LibraryList';
import { library, otherList } from '@/app/widget_editor/constant';
import { Dispatch, SetStateAction, useState } from 'react';
import { CloudIcon } from '@/public/icons/Cloud.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import { Stack } from '@mui/system';
import TabButton from '../CodeEditorLayout/TabButton';

export const SideBarRedactor = ({
  activeButton,
  setActiveButton,
}: {
  activeButton: string;
  setActiveButton: Dispatch<SetStateAction<string>>;
}) => {
  const [sidebarMode, setSidebarMode] = useState<string>('Current Script');

  return (
    <Grid
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateRows: '52px 1fr',
      }}
    >
      <Stack sx={{ padding: '14px 0 4px 0' }} flexDirection={'row'} gap={'4px'}>
        <TabButton
          TabName="Current Script"
          selected={sidebarMode === 'Current Script' ? true : false}
          setEditorMode={setSidebarMode}
        />
        <TabButton
          TabName="Library"
          IconName="cloud"
          selected={sidebarMode === 'Library' ? true : false}
          setEditorMode={setSidebarMode}
        />
        <TabButton
          TabName="Other"
          IconName="houses"
          selected={sidebarMode === 'Other' ? true : false}
          setEditorMode={setSidebarMode}
        />
      </Stack>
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
          boxSizing: 'border-box',
        }}
      >
        {sidebarMode === 'Current Script' && (
          <Stack
            sx={{
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <Stack
              flexDirection={'row'}
              sx={{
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
            </Stack>
            <Typography
              sx={{
                fontFamily: 'Montserrat',
                fontSize: '14px',
                fontWeight: '500',
                color: 'rgba(255, 255, 255, 0.15)',
              }}
            >
              All unchecked elements will be skipped from loading into script
              runtime.
            </Typography>
          </Stack>
        )}
        {sidebarMode === 'Library' && <LibraryList data={library} />}
        {sidebarMode === 'Other' && <LibraryList data={otherList} />}
      </Stack>
    </Grid>
  );
};
