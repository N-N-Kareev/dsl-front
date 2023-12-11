import { StyledBackdrop } from '@/public/style';
import { Button, Modal, Popover } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';
import { ModalItem } from '@/src/components/AllModals/ProfileModal/style';
import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import { useState } from 'react';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
interface ModalProps {
  openModal: boolean;
  handleCloseModal: () => void;
}

export const WidgetInfoModal = ({
  openModal,
  handleCloseModal
}: ModalProps) => {
  const componentList = ['Group 1', 'Group 2', 'Group 3'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [inputValues, setInputValues] = useState({
    name: 'Name 1',
    description:
      'Korem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.',
    group: 'Group 1'
  });
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '430px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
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
            Widget
          </TypographyMontserrat500>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleCloseModal}
          >
            <CrossIcon />
          </BlueButton>
        </Box>
        <Box sx={{ mt: '24px' }}>
          <Box sx={{ mb: '14px', width: '432px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Name'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              sx={{ mt: '6px' }}
              variant='outlined'
              // multiline={ false}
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
          <Box sx={{ mb: '14px', width: '432px' }}>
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
          <Box sx={{ mb: '14px', width: '432px' }}>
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
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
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
                    height: '34px'
                  }}
                >
                  <Stack
                    alignItems={'center'}
                    direction={'row'}
                    gap={'5px'}
                  >
                    <PlusInCircle />
                    <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                      Add new group
                    </TypographyMontserrat500>
                  </Stack>
                </MediumMUIButton>
              </Stack>
            </Stack>
          </Popover>
        </Box>
      </Box>
    </Modal>
  );
};
