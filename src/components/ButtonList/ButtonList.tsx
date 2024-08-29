import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useReactiveVar } from '@apollo/client';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { createNewFileVar, createNewFolderVar } from '@/src/cache';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { addScript } from '@/src/store/counter/scriptListSlice';
import { deleteScriptFile } from '@/src/requests';
import {
  NestedStructure,
  convertToNestedStructure
} from './convertToNestedStructure';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { YellowFolderIcon } from '@/public/icons/YellowFolder.ion';
import PythonFileIcon from '@/public/icons/scriptsLibrary/PythonFile.icon';
import { ButtonListNestedProps, ButtonListProps } from './interfaces';
import styles from './ButtonList.module.css';

export default function ButtonList({
  scriptList,
  setCurrentId,
  setCurrentPath,
  currentPath,
  createFile
}: ButtonListProps) {
  const [transformed, setTransformed] = useState<NestedStructure>([]);

  useEffect(() => {
    if (scriptList.length) {
      const array = [...scriptList];
      const trans = convertToNestedStructure(array.reverse());
      setTransformed(trans);
    }
  }, [scriptList]);

  return (
    <ButtonListNested
      arr={scriptList}
      setCurrentPath={setCurrentPath}
      transformed={transformed}
      setCurrentId={setCurrentId}
      currentPath={currentPath}
      createFile={createFile}
    />
  );
}

const ButtonListNested = ({
  transformed,
  setCurrentId,
  arr,
  setCurrentPath,
  currentPath,
  createFile
}: ButtonListNestedProps) => {
  const parentFolder = useReactiveVar(createNewFolderVar);
  const parentFile = useReactiveVar(createNewFileVar);

  return (
    <List
      sx={{
        width: '100%',

        display: 'flex',
        flexDirection: 'column',
        color: 'white'
      }}
      component='nav'
      aria-labelledby='nested-list-subheader'
    >
      <ButtonListItem
        setCurrentPath={setCurrentPath}
        arr={arr}
        currentPath={currentPath}
        transformed={transformed}
        setCurrentId={setCurrentId}
        createFile={createFile}
      />
      {parentFile && (
        <div
          className={styles.folderAction_item_inputContainer}
          onClick={(e) => e.stopPropagation()}
          style={{ marginLeft: '74px' }}
        >
          <PythonFileIcon />
          <input
            className={styles.fileInput}
            type='text'
            // onChange={(e) => setFileName(e.target.value)}
            // value={fileName}
            // onContextMenu={async (e) => {
            //   e.preventDefault();
            //   await createFile(fileName);
            //   setFileName('');
            //   setCreateNewFile(false);
            //   setOpenMenu(false);
            // }}
            // onKeyDown={async (e) => {
            //   if (e.code === 'Enter') {
            //     e.preventDefault();
            //     await createFile(fileName);
            //     setFileName('');
            //     setCreateNewFile(false);
            //     setOpenMenu(false);
            //   }
            // }}
          />
        </div>
      )}
      {parentFolder && (
        <div
          className={styles.folderAction_item_inputContainer}
          onClick={(e) => e.stopPropagation()}
          style={{ marginLeft: '74px' }}
        >
          <YellowFolderIcon />
          <input
            className={styles.fileInput}
            type='text'
            // onChange={(e) => setFileName(e.target.value)}
            // value={fileName}
            // onContextMenu={async (e) => {
            //   e.preventDefault();
            //   store.dispatch(
            //     addScript({
            //       isFolder: true,
            //       name: fileName,
            //       path: `${currentPath + fileName}/`,
            //       contentLength: 0,
            //       contentType: '',
            //       id: ''
            //     })
            //   );
            //   setFileName('');
            //   setCreateNewFolder(false);
            //   setOpenMenu(false);
            // }}
            // onKeyDown={async (e) => {
            //   if (e.code === 'Enter') {
            //     e.preventDefault();
            //     store.dispatch(
            //       addScript({
            //         isFolder: true,
            //         name: fileName,
            //         path: `${currentPath + fileName}/`,
            //         contentLength: 0,
            //         contentType: '',
            //         id: ''
            //       })
            //     );
            //     setFileName('');
            //     setCreateNewFolder(false);
            //     setOpenMenu(false);
            //   }
            // }}
          />
        </div>
      )}
    </List>
  );
};

const ButtonListItem = ({
  transformed,
  setCurrentId,
  arr,
  setCurrentPath,
  currentPath,
  createFile
}: ButtonListNestedProps) => {
  const [open, setOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState(false);
  const [createNewFile, setCreateNewFile] = useState(false);
  const [fileName, setFileName] = useState('');
  const [createNewFolder, setCreateNewFolder] = useState(false);

  const scriptDraft = useSelector((state: State) => state.scriptDraft);

  const handleClick = () => {
    setOpen(!open);
    setCurrentPath(transformed.breadСrumbs);
  };

  const deleteFile = async (transId: string) => {
    try {
      const response = await deleteScriptFile(
        scriptDraft.sourceId,
        scriptDraft.draftId,
        transId
      );

      if (response) {
      }
    } catch (error) {
      console.error(error);
    }
  };

  return Array.isArray(transformed) ? (
    transformed.map((item) => (
      <ButtonListItem
        key={item.id || item.name}
        setCurrentPath={setCurrentPath}
        arr={arr}
        currentPath={currentPath}
        transformed={item}
        setCurrentId={setCurrentId}
        createFile={createFile}
      />
    ))
  ) : transformed.type ? (
    <div style={{ position: 'relative' }}>
      <ListItemButton
        onClick={handleClick}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpenMenu(!openMenu);
          setCurrentPath(transformed.breadСrumbs);
        }}
        disableTouchRipple
        sx={{
          position: 'relative',
          background:
            currentPath === transformed.breadСrumbs ? '#10161C90' : '',
          pt: 0,
          pb: 0
        }}
      >
        {open ? (
          <ExpandLess sx={{ pr: '34px' }} />
        ) : (
          <ExpandMore sx={{ pr: '34px' }} />
        )}

        <YellowFolderIcon />

        <TypographyMontserrat500
          sx={{
            ml: '4px',
            fontSize: '14px',
            background:
              currentPath === transformed.breadСrumbs ? '#10161C90' : ''
          }}
        >
          {transformed.name}
        </TypographyMontserrat500>
        <ListItemIcon></ListItemIcon>
      </ListItemButton>
      <Collapse
        in={open}
        timeout='auto'
        unmountOnExit
        sx={{
          pt: 0,
          pb: 0,
          '& nav': {
            p: 0
          }
        }}
      >
        <List
          disablePadding
          sx={{ pt: 0, pb: 0 }}
        >
          <ListItemButton
            disableTouchRipple
            sx={{
              '&:hover': { backgroundColor: 'transparent' },
              pt: 0,
              pb: 0,
              flexDirection: 'column',
              alignItems: 'flex-start'
            }}
          >
            <ButtonListNested
              setCurrentPath={setCurrentPath}
              arr={arr}
              currentPath={currentPath}
              transformed={transformed.children}
              setCurrentId={setCurrentId}
              createFile={createFile}
            />
            {createNewFile && (
              <div
                className={styles.folderAction_item_inputContainer}
                onClick={(e) => e.stopPropagation()}
                style={{ marginLeft: '74px' }}
              >
                <PythonFileIcon />
                <input
                  className={styles.fileInput}
                  type='text'
                  onChange={(e) => setFileName(e.target.value)}
                  value={fileName}
                  onContextMenu={async (e) => {
                    e.preventDefault();
                    await createFile(fileName);
                    setFileName('');
                    setCreateNewFile(false);
                    setOpenMenu(false);
                  }}
                  onKeyDown={async (e) => {
                    if (e.code === 'Enter') {
                      e.preventDefault();
                      await createFile(fileName);
                      setFileName('');
                      setCreateNewFile(false);
                      setOpenMenu(false);
                    }
                  }}
                />
              </div>
            )}
            {createNewFolder && (
              <div
                className={styles.folderAction_item_inputContainer}
                onClick={(e) => e.stopPropagation()}
                style={{ marginLeft: '74px' }}
              >
                <YellowFolderIcon />
                <input
                  className={styles.fileInput}
                  type='text'
                  onChange={(e) => setFileName(e.target.value)}
                  value={fileName}
                  onContextMenu={async (e) => {
                    e.preventDefault();
                    store.dispatch(
                      addScript({
                        isFolder: true,
                        name: fileName,
                        path: `${currentPath + fileName}/`,
                        contentLength: 0,
                        contentType: '',
                        id: ''
                      })
                    );
                    setFileName('');
                    setCreateNewFolder(false);
                    setOpenMenu(false);
                  }}
                  onKeyDown={async (e) => {
                    if (e.code === 'Enter') {
                      e.preventDefault();
                      store.dispatch(
                        addScript({
                          isFolder: true,
                          name: fileName,
                          path: `${currentPath + fileName}/`,
                          contentLength: 0,
                          contentType: '',
                          id: ''
                        })
                      );
                      setFileName('');
                      setCreateNewFolder(false);
                      setOpenMenu(false);
                    }
                  }}
                />
              </div>
            )}
          </ListItemButton>
        </List>
      </Collapse>
      {openMenu && (
        <div
          style={{
            position: 'absolute',
            display: 'flex',
            flexFlow: 'column nowrap',
            maxWidth: '150px',
            top: '0px',
            left: '440px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
            color: '#fff',
            zIndex: 10,
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '8px',
            padding: '12px 6px',
            boxSizing: 'border-box'
          }}
        >
          <div
            className={styles.folderAction_item}
            role='button'
            onClick={() => setCreateNewFile(!createNewFile)}
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Add script</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
            onClick={() => setCreateNewFolder(!createNewFolder)}
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Add folder</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Remove</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Rename</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
            onClick={() => {
              setCreateNewFolder(false);
              setCreateNewFile(false);
              setOpenMenu(false);
            }}
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Cancel</p>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : (
    <div style={{ position: 'relative' }}>
      <ListItemButton
        disableTouchRipple
        onClick={() => {
          setCurrentId(transformed.id), setCurrentPath(transformed.path);
        }}
        sx={{
          '&:hover': { backgroundColor: 'transparent' },
          pt: 0,
          pl: '74px',
          pb: 0
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpenMenu(!openMenu);
          setCurrentPath(transformed.breadСrumbs);
        }}
      >
        <ListItemIcon>
          <PythonFileIcon />
          <TypographyMontserrat500 sx={{ fontSize: '14px', ml: '4px' }}>
            {transformed.name}
          </TypographyMontserrat500>
        </ListItemIcon>
      </ListItemButton>
      {openMenu && (
        <div
          style={{
            position: 'absolute',
            display: 'flex',
            flexFlow: 'column nowrap',
            maxWidth: '150px',
            top: '0px',
            left: '440px',
            backgroundColor: 'rgba(16, 22, 28, 1)',
            color: '#fff',
            zIndex: 10,
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '8px',
            padding: '12px 6px',
            boxSizing: 'border-box'
          }}
        >
          <div
            className={styles.folderAction_item}
            role='button'
            onClick={async () => await deleteFile(transformed.id)}
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Remove</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Rename</p>
            </div>
          </div>
          <div
            className={styles.folderAction_item}
            role='button'
            onClick={() => setOpenMenu(false)}
          >
            <div className={styles.folderAction_item_left}></div>
            <div className={styles.folderAction_item_right}>
              <p>Cancel</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
