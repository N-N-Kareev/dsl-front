import * as React from 'react';
import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { cx } from './common';
import TopbarButtons from './TopbarButtons';
import CustomPageManager from './CustomPageManager';

export default function Topbar({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx('gjs-top-sidebar flex items-center p-1', className)}>
      <PagesProvider>
        {(props) => <CustomPageManager {...props} />}
      </PagesProvider>
      <DevicesProvider>
        {({ selected, select, devices }) => (
          <FormControl size='small'>
            <Select
              value={selected}
              onChange={(ev) => select(ev.target.value)}
            >
              {devices.map((device) => (
                <MenuItem
                  value={device.id}
                  key={device.id}
                >
                  {device.getName()}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </DevicesProvider>
      <WithEditor>
        <TopbarButtons className='ml-auto px-2' />
      </WithEditor>
    </div>
  );
}
