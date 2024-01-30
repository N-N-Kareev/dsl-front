'use client';

import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Button, Popover } from '@mui/material';
import { Stack, Box } from '@mui/system';
import { useState } from 'react';
import { ModalItemWorking } from '../ProfileModal/style';

interface DefinitionsInputProps {
  title: string;
  items: string[];
  setValue: (item: string) => void;
}

export const DefinitionsInput = ({
  title,
  items,
  setValue
}: DefinitionsInputProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const openPopover = Boolean(anchorEl);
  const id = openPopover ? 'simple-popper' : undefined;
  return (
    <Stack
      flexDirection={'column'}
      sx={{
        width: '100%',
        gap: '6px'
      }}
    >
      <TypographyMontserrat500 fontSize={'14px'}>
        Language
      </TypographyMontserrat500>
      <Stack
        flexDirection={'row'}
        sx={{ height: '34px', width: '100%' }}
      >
        <Button
          disableTouchRipple={true}
          onClick={handleClick}
          sx={{
            height: '100%',
            width: '100%',
            backgroundColor: '#FFFFFF1A',
            borderRadius: '6px',
            alignItems: 'center',
            padding: '0 18px',
            justifyContent: 'space-between',
            '&:hover': {
              backgroundColor: '#FFFFFF26'
            },
            '&:active': {
              backgroundColor: '#FFFFFF26'
            }
          }}
        >
          <TypographyMontserrat500
            sx={{ fontSize: '14px', textTransform: 'initial' }}
          >
            {title || 'Choose language'}
          </TypographyMontserrat500>
          <Box sx={{ display: 'flex' }}>
            <ArrowUpIcon />
          </Box>
        </Button>{' '}
        <Popover
          id={id}
          open={openPopover}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          PaperProps={{
            sx: {
              backgroundColor: 'transparent'
            }
          }}
        >
          <Stack
            flexDirection={'column'}
            sx={{
              width: '480px',
              padding: '12px 0',
              borderRadius: '10px',
              backgroundColor: 'rgba(16, 22, 28)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            {items.map((item, index) => (
              <ModalItemWorking
                selected={false}
                key={index}
                onClick={(e) => {
                  setValue(item);
                  handleClick(e);
                }}
                sx={{
                  cursor: 'pointer',
                  p: '10px 0px 10px 24px',
                  textTransform: 'capitalize'
                }}
              >
                <TypographyMontserrat500
                  noWrap
                  sx={{ fontSize: '14px', lineHeight: 1 }}
                >
                  {item}
                </TypographyMontserrat500>
              </ModalItemWorking>
            ))}
          </Stack>
        </Popover>
      </Stack>
    </Stack>
  );
};
