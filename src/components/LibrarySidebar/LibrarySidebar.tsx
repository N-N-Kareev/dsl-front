import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack } from '@mui/material';
import { Resizable } from 're-resizable';
import { useEffect, useState } from 'react';
import { LibraryList } from '../LibraryList/LibraryList';
import { scriptsLibrary } from '@/app/scripts_library/const';

const LibrarySidebar = () => {
  const [width, setWidth] = useState(502);
  const [height, setHeight] = useState(0);

  console.log(height);
  useEffect(() => {
    setHeight(window.innerWidth);
  }, []);

  return (
    // <Resizable
    //   style={{
    //     width: width + 'px',
    //     height: height,
    //     zIndex: 5,
    //     backgroundColor: 'transparent',
    //   }}
    //   size={{ width, height }}
    //   onResize={(event, direction, ref, d) => {
    //     setWidth(width + d.width);
    //   }}
    //   minWidth={342}
    //   minHeight={height}
    //   maxWidth={502}
    //   maxHeight={height}
    // >

    // </Resizable>

    <Grid
      sx={{ gridTemplateRows: '52px 1fr', display: 'grid', height: '100%' }}
    >
      <Stack flexDirection={'row'}></Stack>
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
        <TypographyMontserrat500
          sx={{
            fontSize: '14px',
            color: 'rgba(255, 255, 255, 0.15)',
          }}
        >
          All unchecked elements will be skipped from loading into script
          runtime.
        </TypographyMontserrat500>
        <LibraryList libraryList={scriptsLibrary} />
      </Stack>
    </Grid>
  );
};

export default LibrarySidebar;
