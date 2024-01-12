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
  arr: ScriptList[];
  setCurrentId: (value: string) => void;
}
interface Props {
  transformed: any;
  setCurrentId: (value: string) => void;
}
export default function ButtonList({ arr, setCurrentId }: ButtonListProps) {
  const [transformed, setTransformed] = useState<NestedStructure>([]);

  useEffect(() => {
    console.log(1);
    if (arr.length) {
      const trans = convertToNestedStructure(arr.reverse());
      setTransformed(trans);
      console.log(1);
    }
  }, [arr.length]);

  return (
    <ButtonListNested
      transformed={transformed}
      setCurrentId={setCurrentId}
    />
  );
}

const ButtonListNested = ({ transformed, setCurrentId }: Props) => {
  console.log(transformed);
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
        transformed={transformed}
        setCurrentId={setCurrentId}
      />
    </List>
  );
};

const ButtonListItem = ({ transformed, setCurrentId }: Props) => {
  const [open, setOpen] = useState(true);

  const handleClick = () => {
    setOpen(!open);
  };
  console.log(transformed);
  return Array.isArray(transformed) ? (
    transformed.map((item) => (
      <ButtonListItem
        transformed={item}
        setCurrentId={setCurrentId}
      />
    ))
  ) : transformed.type ? (
    <>
      <ListItemButton
        onClick={handleClick}
        disableTouchRipple
        sx={{ '&:hover': { backgroundColor: 'transparent' }, pt: 0 }}
      >
        {open ? <ExpandLess /> : <ExpandMore />}
        <YellowFolderIcon />
        <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
          {transformed.name}
        </TypographyMontserrat500>
        <ListItemIcon></ListItemIcon>
      </ListItemButton>
      <Collapse
        in={open}
        timeout='auto'
        unmountOnExit
      >
        <List disablePadding>
          <ListItemButton
            disableTouchRipple
            sx={{ '&:hover': { backgroundColor: 'transparent' }, pt: 0 }}
          >
            <ButtonListNested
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
        onClick={() => setCurrentId(transformed.id)}
        sx={{ '&:hover': { backgroundColor: 'transparent' }, pt: 0 }}
      >
        <ListItemIcon>
          <PythonFileIcon />
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {transformed.name}
          </TypographyMontserrat500>
        </ListItemIcon>
      </ListItemButton>
    </>
  );
};
