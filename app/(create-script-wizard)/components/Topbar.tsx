import * as React from 'react';
import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { cx, MAIN_TXT_COLOR, ROUND_BORDER_COLOR } from './common';
import TopbarButtons from './TopbarButtons';
import CustomPageManager from './CustomPageManager';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';

export default function Topbar({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  const [width, setWidth] = React.useState('100%');
  const [height, setHeight] = React.useState('100%');

  const handleWidthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setWidth(event.target.value);
  };

  const handleHeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHeight(event.target.value);
  };

  return (
    <div
      className={cx(
        'gjs-top-sidebar flex items-center p-2.5 bg-gradient-to-r from-[#0A0F18] to-[#373B44]',
        MAIN_TXT_COLOR,
        ROUND_BORDER_COLOR,
        className
      )}
    >
      <Stack sx={{ width: '298px' }}>
        <Typography fontSize={20}>Title</Typography>
        <Typography>Description</Typography>
      </Stack>
      <PagesProvider>
        {(props) => <CustomPageManager {...props} />}
      </PagesProvider>
      <div className='flex items-center gap-1'>
        <DevicesProvider>
          {({ selected, select, devices }) => (
            <FormControl size='small'>
              <Select
                value={selected}
                onChange={(ev) => select(ev.target.value)}
                sx={{
                  color: '#fff',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '0.375rem',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.1)'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#4170ff'
                  },
                  '& .MuiSelect-icon': {
                    color: '#fff'
                  }
                }}
              >
                {devices.map((device) => (
                  <MenuItem
                    value={device.id}
                    key={device.id}
                    sx={{ color: '#fff', backgroundColor: '#333' }}
                  >
                    {device.getName()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </DevicesProvider>
        <FormControl size='small'>
          <TextField
            // label='Width'
            value={width}
            onChange={handleWidthChange}
            size='small'
            sx={{
              '& .MuiInputBase-input': {
                color: '#fff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '0.375rem'
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.1)'
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#4170ff'
              },
              '& .MuiInputLabel-root': {
                color: '#fff'
              }
            }}
          />
        </FormControl>
        <FormControl size='small'>
          <TextField
            // label='Height'
            value={height}
            onChange={handleHeightChange}
            size='small'
            sx={{
              '& .MuiInputBase-input': {
                color: '#fff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '0.375rem'
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.1)'
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#4170ff'
              },
              '& .MuiInputLabel-root': {
                color: '#fff'
              }
            }}
          />
        </FormControl>
      </div>
      <WithEditor>
        <TopbarButtons className='px-1' />
      </WithEditor>
      <div className='ml-auto flex items-center gap-1'>
        <Button
          variant='contained'
          sx={{
            width: '120px',
            height: '44px',
            backgroundColor: 'rgba(114, 113, 112, 1)',
            color: '#fff',
            borderRadius: '0.375rem',
            textTransform: 'none',
            fontSize: 16,
            '&:hover': {
              backgroundColor: 'rgba(114, 113, 112, 0.8)'
            },
            minWidth: '80px'
          }}
        >
          Back
        </Button>
        <Button
          variant='contained'
          sx={{
            width: '120px',
            height: '44px',
            backgroundColor: 'rgba(65, 112, 255, 1)',
            color: '#fff',
            borderRadius: '0.375rem',
            textTransform: 'none',
            fontSize: 16,
            '&:hover': {
              backgroundColor: 'rgba(65, 112, 255, 0.8)'
            },
            minWidth: '80px'
          }}
        >
          Save
        </Button>
      </div>
      {children}
    </div>
  );
}
