import { EllipceIcon } from '@/public/icons/Ellipse.icon';
import {
  TypographyMontserrat600,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Button } from '@mui/material';
import { Stack } from '@mui/system';

interface ChartButton {
  toggleData: (value: number) => void;
  percent: string;
  title: string;
  color: string;
  index: number;
  small?: boolean;
}

export const ChartButton = (props: ChartButton) => {
  const { small, toggleData, percent, title, color, index } = props;
  return (
    <Button
      sx={{
        background: 'transparent',
        width: small ? '120px' : '150px',
        height: small ? '90px' : '120px',
        textTransform: 'capitalize',
        '&:active, &:hover': {
          background: 'transparent'
        }
      }}
      disableRipple
      onClick={() => toggleData(index)}
    >
      <Stack
        alignItems={'center'}
        justifyContent={'space-between'}
        gap={'5px'}
      >
        <EllipceIcon color={color} />
        <TypographyMontserrat600>{percent}</TypographyMontserrat600>
        <TypographyMontserrat500 fontSize={'14px'}>
          {title}
        </TypographyMontserrat500>
      </Stack>
    </Button>
  );
};
