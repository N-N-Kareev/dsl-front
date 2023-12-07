import { Button, IconButton } from '@mui/material';
import { ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

const simpleButtonColor = {
  normal: '#3D3AB8',
  hover: '#4441CC',
  active: '#504DE3'
};

const backButtonColor = {
  normal: '#727170',
  hover: '#898887',
  active: '#959595'
};

const lightButtonColor = {
  normal: '#4170FF',
  hover: '#547FFF',
  active: '#6188FF'
};

const tabButtonColor = {
  normal: 'rgba(16, 22, 28, 0.50)',
  hover: '#547FFF',
  active: '#6188FF'
};

const MyButton = styled(Button, {
  shouldForwardProp: (prop) =>
    prop !== 'isgray' &&
    prop !== 'isicon' &&
    prop !== 'verysmall' &&
    prop !== 'selected'
})<OtherProps>(({ isicon, isgray, verysmall, selected }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: isicon ? (verysmall ? '24px' : '44px') : '140px',
  height: isicon ? (verysmall ? '24px' : '44px') : '64px',
  minWidth: 0,
  padding: 0,
  textTransform: 'capitalize',
  // backgroundColor: isgray ? backButtonColor.normal : simpleButtonColor.normal,
  backgroundColor: selected
    ? isgray
      ? backButtonColor.active
      : backButtonColor.normal
    : selected
      ? backButtonColor.active
      : backButtonColor.normal,
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: isgray ? backButtonColor.hover : simpleButtonColor.hover
    },
    '&:active': {
      backgroundColor: isgray
        ? backButtonColor.active
        : simpleButtonColor.active
    }
  }
}));
interface OtherProps {
  isicon?: boolean;
  isgray?: boolean;
  verysmall?: boolean;
  selected?: boolean;
}
type BigBlueButtonProps = OtherProps & ButtonProps;
export const SimpleMUIButton = (props: BigBlueButtonProps) => (
  <MyButton
    disableTouchRipple
    {...props}
  />
);

const MediumButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'isgray'
})<{ selected?: boolean }>(({ selected }) => ({
  display: 'flex',
  width: '140px',
  height: '44px',
  justifyContent: 'center',
  alignItems: 'center',
  flexShrink: '0',
  textTransform: 'capitalize',
  backgroundColor: selected ? lightButtonColor.active : lightButtonColor.normal,
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: lightButtonColor.hover
    },
    '&:active': {
      backgroundColor: lightButtonColor.active
    }
  }
}));

export const MediumMUIButton = (
  props: { selected?: boolean } & ButtonProps
) => (
  <MediumButton
    disableTouchRipple
    {...props}
  />
);

type TabButtonProps = { selected?: boolean } & ButtonProps;

const TabButton = styled(Button)<{ selected?: boolean }>(({ selected }) => ({
  display: 'flex',
  width: '150px',
  borderRadius: '6px 6px 0px 0px',
  justifyContent: 'center',
  alignItems: 'center',
  textTransform: 'capitalize',
  gap: '4px',
  backgroundColor: selected ? tabButtonColor.active : tabButtonColor.normal,
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: selected ? tabButtonColor.active : tabButtonColor.hover
    },
    '&:active': {
      backgroundColor: tabButtonColor.active
    }
  }
}));
export const TabMUIButton = (props: TabButtonProps) => (
  <TabButton
    disableTouchRipple
    {...props}
  />
);

const SmallBlueButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'isgray'
})<{ selected?: boolean }>(({ selected }) => ({
  display: 'flex',
  width: '124px',
  height: '24px',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'var(--White, #FFF)',
  fontFamily: 'Montserrat',
  fontSize: '12px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: 'normal',
  textTransform: 'capitalize',
  backgroundColor: selected
    ? simpleButtonColor.active
    : simpleButtonColor.normal,
  '&.MuiButton-root': {
    '&:hover': {
      backgroundColor: simpleButtonColor.hover
    },
    '&:active': {
      backgroundColor: simpleButtonColor.active
    }
  }
}));

export const SmallMUIButton = (props: { selected?: boolean } & ButtonProps) => (
  <SmallBlueButton
    disableTouchRipple
    {...props}
  />
);
