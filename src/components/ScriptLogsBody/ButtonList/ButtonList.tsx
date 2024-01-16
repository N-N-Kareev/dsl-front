import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { ScriptList } from '@/app/script_editor/page';
import { NestedStructure, convertToNestedStructure } from './test';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { YellowFolderIcon } from '@/public/icons/YellowFolder.ion';
import PythonFileIcon from '@/public/icons/scriptsLibrary/PythonFile.icon';
import { useEffect, useState } from 'react';

interface ButtonListProps {
  scriptList: ScriptList[];
  setCurrentId: (value: string) => void;
  setCurrentPath: (value: string) => void;
  currentPath: string;
}
interface Props {
  transformed: any;
  setCurrentId: (value: string) => void;
  arr: ScriptList[];
  currentPath: string;
  setCurrentPath: (value: string) => void;
}
export default function ButtonList({
  scriptList,
  setCurrentId,
  setCurrentPath,
  currentPath
}: ButtonListProps) {
  const [transformed, setTransformed] = useState<NestedStructure>([]);

  useEffect(() => {
    if (scriptList.length) {
      const array = [...scriptList];
      const trans = convertToNestedStructure(array.reverse());
      setTransformed(trans);
    }

    // {type: 'folder', name: 'asd', children: Array(3)}
  }, [scriptList]);

  return (
    <ButtonListNested
      arr={scriptList}
      setCurrentPath={setCurrentPath}
      transformed={transformed}
      setCurrentId={setCurrentId}
      currentPath={currentPath}
    />
  );
}

const ButtonListNested = ({
  transformed,
  setCurrentId,
  arr,
  setCurrentPath,
  currentPath
}: Props) => {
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
      />
    </List>
  );
};

const ButtonListItem = ({
  transformed,
  setCurrentId,
  arr,
  setCurrentPath,
  currentPath
}: Props) => {
  const [open, setOpen] = useState(true);

  const handleClick = () => {
    setOpen(!open);
    setCurrentPath(transformed.breadСrumbs);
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
      />
    ))
  ) : transformed.type ? (
    <>
      <ListItemButton
        onClick={handleClick}
        disableTouchRipple
        sx={{
          background:
            currentPath === transformed.breadСrumbs ? '#10161C90' : '',
          // '&:hover': { backgroundColor: 'transparent' },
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
            sx={{ '&:hover': { backgroundColor: 'transparent' }, pt: 0, pb: 0 }}
          >
            <ButtonListNested
              setCurrentPath={setCurrentPath}
              arr={arr}
              currentPath={currentPath}
              transformed={transformed.children}
              setCurrentId={setCurrentId}
            />
          </ListItemButton>
        </List>
      </Collapse>
    </>
  ) : (
    <>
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
      >
        <ListItemIcon>
          <PythonFileIcon />
          <TypographyMontserrat500 sx={{ fontSize: '14px', ml: '4px' }}>
            {transformed.name}
          </TypographyMontserrat500>
        </ListItemIcon>
      </ListItemButton>
    </>
  );
};
