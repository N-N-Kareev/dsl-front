'use client';
import { ChangeEvent, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useReactiveVar } from '@apollo/client';
import { Grid, Typography } from '@mui/material';
import { createNewFileVar, createNewFolderVar } from '@/src/cache';
import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { LibraryList } from '../LibraryList/LibraryList';
import { library, otherList } from '@/app/widget_editor/const';
import { Stack } from '@mui/system';
import { Resizable } from 're-resizable';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { CloudIcon } from '@/public/icons/Cloud.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import ButtonList from '../ButtonList/ButtonList';
import { State } from '@/src/store/initialState';
import { addScript } from '@/src/store/counter/scriptListSlice';
import { store } from '@/src/store/store';

interface SideBarRedactorProps {
  title?: string;
  handleFileInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  setCurrentId: (value: string) => void;
  createFile: (value: string) => void;
  setCurrentPath: (value: string) => void;
  currentPath: string;
}

export const SideBarRedactorScript = ({
  title,
  handleFileInputChange,
  setCurrentId,
  createFile,
  setCurrentPath,
  currentPath
}: SideBarRedactorProps) => {
  const [sidebarMode, setSidebarMode] = useState<string>('Current Script');
  const [width, setWidth] = useState(502);
  const [height, setHeight] = useState(0);
  const [createFolder, setCreateFolder] = useState(false);
  const [value, setValue] = useState('');
  const [createNewFile, setCreateNewFile] = useState(false);
  const [fileName, setFileName] = useState('');
  const parentFolder = useReactiveVar(createNewFolderVar);
  const parentFile = useReactiveVar(createNewFileVar);

  useEffect(() => {
    setHeight(window.innerWidth);
  }, []);

  const scriptList = useSelector((state: State) => state.scriptList);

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
        {/* <TabMUIButton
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
            Other
          </TypographyMontserrat500>
        </TabMUIButton> */}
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
                <IconButtonWithoutBackground
                  onClick={() => {
                    setCreateNewFile((prev) => !prev);
                    createNewFileVar(!parentFile);
                  }}
                >
                  <FileIcon />
                </IconButtonWithoutBackground>

                <IconButtonWithoutBackground
                  onClick={() => {
                    setCreateFolder((prev) => !prev);
                    createNewFolderVar(!parentFolder);
                  }}
                >
                  <FolderIcon />
                </IconButtonWithoutBackground>

                <label
                  htmlFor='jsFile'
                  style={{ cursor: 'pointer' }}
                >
                  <PlusIcon />
                </label>

                <input
                  style={{ display: 'none' }}
                  onChange={handleFileInputChange}
                  type='file'
                  id='jsFile'
                  name='jsFile'
                  accept='image/*, text/*'
                />
                {createFolder && (
                  <>
                    <input
                      type='text'
                      onChange={(e) => setValue(e.target.value)}
                      value={value}
                    />
                    <button
                      onClick={() => {
                        store.dispatch(
                          addScript({
                            isFolder: true,
                            name: value,
                            path: `${currentPath + value}/`,
                            contentLength: 0,
                            contentType: '',
                            id: ''
                          })
                        );
                      }}
                    >
                      Папка
                    </button>
                  </>
                )}
                {createNewFile && (
                  <>
                    <input
                      type='text'
                      onChange={(e) => setFileName(e.target.value)}
                      value={fileName}
                    />
                    <button
                      onClick={() => {
                        createFile(fileName);
                      }}
                    >
                      Файл
                    </button>
                  </>
                )}
              </Stack>

              <ButtonList
                scriptList={scriptList}
                setCurrentId={setCurrentId}
                setCurrentPath={setCurrentPath}
                currentPath={currentPath}
                createFile={createFile}
              />
            </Stack>
          )}

          {sidebarMode === 'Library' && <LibraryList libraryList={library} />}
          {sidebarMode === 'Other' && <LibraryList libraryList={otherList} />}
        </Stack>
      </Resizable>
    </Grid>
  );
};
