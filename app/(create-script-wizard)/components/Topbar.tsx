import * as React from 'react';
import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
import { CustomSelect } from './Select'; // Импортируем ваш кастомный Select
import Button from '@mui/material/Button';
import { cx } from './common';
import TopbarButtons from './TopbarButtons';
import CustomPageManager from './CustomPageManager';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';
interface TopbarProps extends React.HTMLAttributes<HTMLDivElement> {
  onCreateWidgetTemplate?: () => void;
  departmentId?: string;
  isSaving?: boolean;
}

export default function Topbar({
  children,
  onCreateWidgetTemplate,
  departmentId,
  isSaving = false,
  ...props
}: TopbarProps) {
  const handleSave = async () => {
    if (onCreateWidgetTemplate) {
      await onCreateWidgetTemplate();
    } else {
      console.warn('Save function not implemented');
    }
  };

  const handleBack = () => {
    window.history.back();
  };
  return (
    <div
      className={cx(
        'gjs-top-sidebar flex items-center  justify-between px-[8px] py-[6px] bg-gradient-to-r from-[#0A0F18] to-[#373B44]'
      )}
    >
      <Stack sx={{ width: '298px', gap: '4px' }}>
        <Typography fontSize={20}>Title</Typography>
        <Typography>Description</Typography>
      </Stack>

      <div className='flex items-center justify-center gap-[6px]'>
        <PagesProvider>
          {(props) => (
            <div className='flex items-center h-[44px]'>
              <CustomPageManager {...props} />
            </div>
          )}
        </PagesProvider>

        <div className='flex items-center gap-[6px] h-[44px]'>
          <DevicesProvider>
            {({ selected, select, devices }) => {
              const options = devices.map((device) => ({
                value: device.id,
                label: device.getName()
              }));

              const activeOption = options.find(
                (option) => option.value === selected
              );

              return (
                <CustomSelect
                  maxWidth='200px'
                  options={options}
                  activeOption={activeOption}
                  onChange={(option) => select(option.value)}
                  size='md'
                  color='secondary'
                  mainStyles={{
                    width: '200px',
                    height: '44px'
                  }}
                  className='h-full'
                />
              );
            }}
          </DevicesProvider>
        </div>

        <WithEditor>
          <div className='flex items-center h-[44px] gap-[4px]'>
            <TopbarButtons className='gap-[6px]' />
          </div>
        </WithEditor>
      </div>

      <div className='flex-shrink-0'>
        <div className='flex items-center gap-[4px]'>
          <Button
            variant='contained'
            onClick={handleBack}
            sx={{
              width: '120px',
              height: '44px',
              backgroundColor: 'rgba(114, 113, 112, 1)',
              color: '#fff',
              borderRadius: '0.375rem',
              textTransform: 'none',
              fontSize: 16,
              border: 'none',
              '&:hover': {
                backgroundColor: 'rgba(114, 113, 112, 0.8)',
                border: 'none'
              },
              minWidth: '80px'
            }}
          >
            Back
          </Button>
          <Button
            variant='contained'
            onClick={handleSave}
            disabled={!departmentId || isSaving}
            sx={{
              width: '120px',
              height: '44px',
              backgroundColor: departmentId
                ? 'rgba(65, 112, 255, 1)'
                : 'rgba(65, 112, 255, 0.5)',
              color: '#fff',
              borderRadius: '0.375rem',
              textTransform: 'none',
              fontSize: 16,
              border: 'none',
              '&:hover':
                departmentId && !isSaving
                  ? {
                      backgroundColor: 'rgba(65, 112, 255, 0.8)',
                      border: 'none'
                    }
                  : {},
              minWidth: '80px'
            }}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
          <Button
            variant='contained'
            sx={{
              width: '44px',
              height: '44px',
              minWidth: '44px',
              background: '#4441CC',
              '&:hover': {
                backgroundColor: 'rgba(65, 112, 255, 0.8)',
                border: 'none'
              }
            }}
          >
            <svg
              width='14'
              height='4'
              viewBox='0 0 14 4'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M3.45817 2.0013C3.45817 2.80672 2.80525 3.45963 1.99984 3.45963C1.19442 3.45963 0.541504 2.80672 0.541504 2.0013C0.541504 1.19589 1.19442 0.542969 1.99984 0.542969C2.80525 0.542969 3.45817 1.19589 3.45817 2.0013ZM8.45817 2.0013C8.45817 2.80672 7.80525 3.45963 6.99984 3.45963C6.19442 3.45963 5.5415 2.80672 5.5415 2.0013C5.5415 1.19589 6.19442 0.542969 6.99984 0.542969C7.80525 0.542969 8.45817 1.19589 8.45817 2.0013ZM11.9998 3.45963C12.8053 3.45963 13.4582 2.80672 13.4582 2.0013C13.4582 1.19589 12.8053 0.542969 11.9998 0.542969C11.1944 0.542969 10.5415 1.19589 10.5415 2.0013C10.5415 2.80672 11.1944 3.45963 11.9998 3.45963Z'
                fill='white'
              />
            </svg>
          </Button>
        </div>
      </div>

      {children}
    </div>
  );
}
