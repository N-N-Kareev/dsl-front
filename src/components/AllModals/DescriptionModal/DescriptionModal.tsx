import {Box, Modal, Typography} from '@mui/material';

import {Props} from './interfaces';

import {CrossIcon} from '@/public/icons/Cross.icon';
import {PictureIcon} from '@/public/icons/Picture.icon';

import {StyledBackdrop} from '@/public/style';
import {BlueButton} from '@/src/styles/muiStyledGlobal';
import {Stack} from '@mui/system';

export const DescriptionModal = ({
                                   title,
                                   openDescriptionModal,
                                   logoUrl,
                                   handleDescriptionModal
                                 }: Props): JSX.Element => {
  return (
    <Modal
      open={openDescriptionModal}
      onClose={handleDescriptionModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        justifyContent={'center'}
        alignItems={'center'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '480px',
          height: '431px',
          justifyContent: 'space-between',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <Typography
            sx={{
              fontFamily: 'Montserrat',
              fontSize: '16px',
              fontWeight: '600',
              color: '#FFF'
            }}
          >
            Description
          </Typography>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleDescriptionModal}
          >
            <CrossIcon/>
          </BlueButton>
        </Box>
        {logoUrl ? <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '183px',
            borderRadius: '6px',
            backgroundImage: `url(${logoUrl})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'contain',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            margin: '34px 0 28px 0'
          }}
        >
        </Box> : null}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'start',
            padding: '14px',
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            width: '100%',
            height: '30%',
            boxSizing: 'border-box'
          }}
        >
          <Typography
            sx={{
              fontFamily: 'Montserrat',
              fontSize: '12px',
              fontWeight: '500',
              color: '#FFF'
            }}
          >
            {title}
          </Typography>
        </Box>
      </Stack>
    </Modal>
  );
};
