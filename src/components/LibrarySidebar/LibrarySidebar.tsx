import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack } from '@mui/material';
import { LibraryList } from '../LibraryList/LibraryList';
import { scriptsLibrary } from '@/app/scripts_library/const';

const LibrarySidebar = () => {
  return (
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
          boxSizing: 'border-box'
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

        <LibraryList libraryList={scriptsLibrary} />
      </Stack>
    </Grid>
  );
};

export default LibrarySidebar;
