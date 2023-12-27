import { CrossIcon } from '@/public/icons/Cross.icon';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  TypographyMontserrat500,
  BlueButton
} from '@/src/styles/muiStyledGlobal';
import { Button, Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { title } from 'process';
import { ModalItem } from '../ProfileModal/style';
import { useState } from 'react';

interface InfoFormProps {
  title?: string;
}

export const InfoForm = (props: InfoFormProps) => {
  const componentList = ['Group 1', 'Group 2', 'Group 3'];
  const [inputValues, setInputValues] = useState({
    name: 'Name 1',
    description:
      'Korem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.',
    group: 'Group 1'
  });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '4px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {props.title}
        </TypographyMontserrat500>
      </Box>
      <Box sx={{ mt: '24px' }}>
        <Box sx={{ mb: '14px', width: '100%' }}>
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Name'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            sx={{ mt: '6px' }}
            variant='outlined'
            inputProps={{
              style: { minHeight: '34px', padding: '0 14px' }
            }}
            value={inputValues.name}
            onChange={(e) =>
              setInputValues((prev) => ({
                ...prev,
                name: e.target.value
              }))
            }
            size='small'
          />
        </Box>
        <Box sx={{ mb: '14px', width: '100%' }}>
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Description'}
          </TypographyMontserrat500>
          <TextFieldConfCustom
            sx={{ mt: '6px' }}
            variant='outlined'
            multiline
            inputProps={{
              style: { minHeight: '34px', padding: '0' }
            }}
            value={inputValues.description}
            onChange={(e) =>
              setInputValues((prev) => ({
                ...prev,
                description: e.target.value
              }))
            }
            size='small'
          />
        </Box>
        <Box sx={{ mb: '14px', width: '100%' }}>
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Group'}
          </TypographyMontserrat500>
          <Button
            onClick={(event) => handleClick(event)}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              borderRadius: '6px',
              color: '#FFF',
              background: 'rgba(255, 255, 255, 0.10)',
              width: '100%',
              height: '34px',
              p: '0 14px',
              textTransform: 'capitalize'
            }}
          >
            {inputValues.group}
            <OptionsOpenIcon />
          </Button>
        </Box>
        <Popover
          id={id}
          open={open}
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
              width: '278px',
              height: '145px',
              padding: '12px 0',
              borderRadius: '10px',
              backgroundColor: '#FFFFFF26',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            {componentList.map((item, index) => (
              <ModalItem
                index={index}
                onClick={(e) => {
                  setInputValues((prev) => ({
                    ...prev,
                    group: item
                  }));
                  handleClick(e);
                }}
                sx={{ cursor: 'pointer', p: '10px 0px 10px 24px' }}
              >
                {item}
              </ModalItem>
            ))}
            <Stack alignItems={'center'}>
              <MediumMUIButton
                sx={{
                  width: '250px',
                  height: '34px',
                  textTransform: 'initial'
                }}
              >
                <Stack
                  alignItems={'center'}
                  direction={'row'}
                  gap={'5px'}
                >
                  <PlusInCircle />
                  <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                    Add a new group
                  </TypographyMontserrat500>
                </Stack>
              </MediumMUIButton>
            </Stack>
          </Stack>
        </Popover>
      </Box>
    </>
  );
};
