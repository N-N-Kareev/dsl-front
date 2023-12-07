import { Box, Modal, Typography } from '@mui/material';

import { Props } from './interfaces';

import { CrossIcon } from '@/public/icons/Cross.icon';

import { ContainerData, Title } from './style';
import { StyledBackdrop } from '@/public/style';
import {
  BigBlueButton,
  BigGreyButton,
  BlueButton,
  ModaLBox,
  NumberBox
} from '@/src/styles/muiStyledGlobal';
import { TypographyMontserrat600 } from '@/src/styles/muiEditorStyles';

export const GridModal = ({
  x,
  y,
  openGridModal,
  handleGridModal
}: Props): JSX.Element => {
  return (
    <Modal
      open={openGridModal}
      onClose={handleGridModal}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox
        sx={{
          width: '480px',
          height: '501px'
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
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Grid
          </TypographyMontserrat600>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleGridModal}
          >
            <CrossIcon />
          </BlueButton>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: '24px',
            width: '100%',
            marginTop: '26px'
          }}
        >
          <ContainerData>
            <Title>x</Title>
            <Title>-</Title>
            <NumberBox>{x}</NumberBox>
          </ContainerData>
          <ContainerData>
            <Title>y</Title>
            <Title>-</Title>
            <NumberBox>{y}</NumberBox>
          </ContainerData>
        </Box>
        <Box
          sx={{
            width: '100%',
            height: '339px',
            backgroundColor: '#10161C',
            borderRadius: '12px',
            margin: '14px 0'
          }}
        />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            alignItems: 'center',
            width: '100%',
            gap: '4px'
          }}
        >
          <BigGreyButton
            onClick={handleGridModal}
            disableTouchRipple={true}
          >
            Back
          </BigGreyButton>
          <BigBlueButton
            onClick={handleGridModal}
            disableTouchRipple={true}
          >
            Save
          </BigBlueButton>
        </Box>
      </ModaLBox>
    </Modal>
  );
};
////
