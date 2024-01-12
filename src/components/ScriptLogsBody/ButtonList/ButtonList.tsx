import * as React from 'react';
import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import SendIcon from '@mui/icons-material/Send';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';
import { ScriptList } from '@/app/script_editor/page';

export default function ButtonList() {
  const [open, setOpen] = React.useState(true);

  const handleClick = () => {
    setOpen(!open);
  };
  interface FileItem {
    id: string;
    name: string;
    contentType: string;
    contentLength: number;
    path: string;
  }

  type TransformedResult = {
    [key: string]: FileItem[] | TransformedResult | undefined;
  };
  const transformArray = (arr: ScriptList[]) => {
    const result: TransformedResult = { '/': [] };

    arr.forEach((item: FileItem) => {
      if (item.path === '/') {
        result['/'].push(item);
        return;
      }
      const pathSegments = item.path.split('/').filter(Boolean);
      console.log(pathSegments);
      let currentObj: TransformedResult = result;
      pathSegments.forEach((segment, index) => {
        if (!currentObj[segment]) {
          // console.log(currentObj[segment]);
          currentObj[segment] = index === pathSegments.length - 1 ? [] : {};
          // console.log(currentObj[segment]);
        }
        currentObj = currentObj[segment] as TransformedResult;
        console.log({ currentObj });
      });

      const arrayObj = currentObj;
      if (Array.isArray(arrayObj)) {
        arrayObj.push({
          id: item.id,
          name: item.name,
          contentType: item.contentType,
          contentLength: item.contentLength,
          path: item.path
        });
      }
    });

    return result;
  };
  const arr = [
    {
      id: 'c7a00b4c-d030-49e1-ae66-9246b673b924',
      name: 'requirements.txt',
      contentType: 'text/plain',
      contentLength: 11,
      path: '/'
    },
    {
      id: '0a32e910-84b2-4f48-bb96-a6656980a628',
      name: 'run.py',
      contentType: 'text/x-python',
      contentLength: 92,
      path: '/'
    },
    {
      id: 'e10a10e4-a68a-488e-951b-c90066a6811d',
      name: 'asd.js',
      contentType: 'text/javascript',
      contentLength: 2,
      path: '/scripts/asd/'
    },
    {
      id: '066fa29d-0640-4807-a198-3e60d9152366',
      name: 'texts.js',
      contentType: 'text/javascript',
      contentLength: 417,
      path: '/scripts/asd/'
    },
    {
      id: 'f3512223-91f2-49f6-8657-2412910f21ce',
      name: 'qwe.js',
      contentType: 'text/javascript',
      contentLength: 13,
      path: '/scripts/asd/'
    }
  ];

  const transformed = transformArray(arr);
  console.log(JSON.stringify(transformed, null, 2));

  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      component='nav'
      aria-labelledby='nested-list-subheader'
    >
      <ListItemButton onClick={handleClick}>
        <ListItemIcon>
          <InboxIcon />
        </ListItemIcon>
        <ListItemText primary='Inbox' />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse
        in={open}
        timeout='auto'
        unmountOnExit
      >
        <List
          component='div'
          disablePadding
        >
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon>
              <StarBorder />
            </ListItemIcon>
            <ListItemText primary='Starred' />
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
}

const ButtonListNested = () => {
  const [open, setOpen] = React.useState(true);

  const handleClick = () => {
    setOpen(!open);
  };
  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      component='nav'
      aria-labelledby='nested-list-subheader'
    >
      <ListItemButton onClick={handleClick}>
        <ListItemIcon>
          <InboxIcon />
        </ListItemIcon>
        <ListItemText primary='Inbox' />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse
        in={open}
        timeout='auto'
        unmountOnExit
      >
        <List
          component='div'
          disablePadding
        >
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon>
              <StarBorder />
            </ListItemIcon>
            <ListItemText primary='Starred' />
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
};
