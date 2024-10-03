import { useEffect, useState } from 'react';
import List from '@mui/material/List';
import {
  NestedStructure,
  convertToNestedStructure
} from './convertToNestedStructure';
import { ButtonListItem } from './components';
import { ButtonListNestedProps, ButtonListProps } from './interfaces';

export function ButtonList({
  scriptList,
  setCurrentId,
  setCurrentPath,
  currentPath,
  createFile,
  ...props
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
      {...props}
    />
  );
}

export const ButtonListNested = ({
  transformed,
  setCurrentId,
  arr,
  setCurrentPath,
  currentPath,
  createFile,
  ...props
}: ButtonListNestedProps) => {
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
      {...props}
    >
      <ButtonListItem
        setCurrentPath={setCurrentPath}
        arr={arr}
        currentPath={currentPath}
        transformed={transformed}
        setCurrentId={setCurrentId}
        createFile={createFile}
      />
    </List>
  );
};
