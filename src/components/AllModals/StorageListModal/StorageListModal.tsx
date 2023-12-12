import { CardIcon } from '@/public/icons/Card.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { FlowChartIcon } from '@/public/icons/FlowChart.icon';
import { TableIcon } from '@/public/icons/Table.icon';
import { StyledBackdrop } from '@/public/style';
import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';
import { BlueButton, ModaLBox } from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';
import { StorageListModalItem } from './StorageListModalItem/StorageListModalItem';

export const StorageListModal = ({
  open,
  handleClose
}: {
  open: boolean;
  handleClose: () => void;
}): JSX.Element => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox sx={{ width: '598px' }}>
        <Stack
          direction={'row'}
          sx={{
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
            Choose storage structure
          </TypographyMontserrat600>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleClose}
          >
            <CrossIcon />
          </BlueButton>
        </Stack>
        <Stack
          direction={'column'}
          sx={{ width: '100%', height: '100%', gap: '14px', marginTop: '26px' }}
        >
          <StorageListModalItem
            icon={<TableIcon />}
            title='Table'
            text='Rorem ipsum dolor sit amet, consectetur adipiscing elit.'
            colorBlue={true}
          />
          <StorageListModalItem
            icon={<FlowChartIcon />}
            title='SQL Table'
            text='Rorem ipsum dolor sit amet, consectetur adipiscing elit.'
            colorBlue={false}
          />
          <StorageListModalItem
            icon={<CardIcon />}
            title='Card'
            text='Rorem ipsum dolor sit amet, consectetur adipiscing elit.'
            colorBlue={false}
          />
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
