import { Button, Checkbox, IconButton } from "@mui/material";
import { ButtonProps } from "@mui/material";
import { styled } from "@mui/material/styles";

const simpleButtonColor = {
  normal: "#3D3AB8",
  hover: "#4441CC",
  active: "#504DE3",
};

const backButtonColor = {
  normal: "#727170",
  hover: "#898887",
  active: "#959595",
};

const lightButtonColor = {
  normal: "#4170FF",
  hover: "#547FFF",
  active: "#6188FF",
};

const tabButtonColor = {
  normal: "#10161C",
  hover: "#547FFF",
  active: "#4170FF",
};

const MyButton = styled(Button, {
  shouldForwardProp: (prop) =>
    prop !== "isicon" && prop !== "verysmall" && prop !== "selected",
})<OtherProps>(({ isicon, verysmall, selected }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: isicon ? (verysmall ? "24px" : "44px") : "140px",
  height: isicon ? (verysmall ? "24px" : "44px") : "64px",
  minWidth: 0,
  padding: 0,
  textTransform: "capitalize",
  backgroundColor: selected
    ? simpleButtonColor.active
    : simpleButtonColor.normal,
  "&.MuiButton-root": {
    "&:hover": {
      backgroundColor: simpleButtonColor.hover,
    },
    "&:active": {
      backgroundColor: simpleButtonColor.active,
    },
  },
}));
interface OtherProps {
  isicon?: boolean;
  verysmall?: boolean;
  selected?: boolean;
}
type BigBlueButtonProps = OtherProps & ButtonProps;
export const SimpleMUIButton = (props: BigBlueButtonProps) => (
  <MyButton disableTouchRipple {...props} />
);

const GrayButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "selected",
})<OtherProps>(({ selected }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "140px",
  height: "44px",
  minWidth: 0,
  padding: 0,
  textTransform: "capitalize",
  backgroundColor: selected ? backButtonColor.active : backButtonColor.normal,

  "&.MuiButton-root": {
    "&:hover": {
      backgroundColor: backButtonColor.hover,
    },
    "&:active": {
      backgroundColor: backButtonColor.active,
    },
  },
}));

export const BackMUIButton = (props: { selected?: boolean } & ButtonProps) => (
  <GrayButton disableTouchRipple {...props} />
);

const MediumButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isgray",
})<{ selected?: boolean }>(({ selected }) => ({
  display: "flex",
  width: "140px",
  height: "44px",
  justifyContent: "center",
  alignItems: "center",
  flexShrink: "0",
  textTransform: "initial",
  backgroundColor: selected ? lightButtonColor.active : lightButtonColor.normal,
  "&.MuiButton-root": {
    "&:hover": {
      backgroundColor: lightButtonColor.hover,
    },
    "&:active": {
      backgroundColor: lightButtonColor.active,
    },
  },
}));

export const MediumMUIButton = (
  props: { selected?: boolean } & ButtonProps,
) => <MediumButton disableTouchRipple {...props} />;

type TabButtonProps = { selected?: boolean } & ButtonProps;

const TabButton = styled(Button)<{ selected?: boolean }>(({ selected }) => ({
  display: "flex",
  borderRadius: "6px 6px 0px 0px",
  justifyContent: "center",
  alignItems: "center",
  textTransform: "initial",
  minWidth: "150px",
  gap: "4px",
  backgroundColor: selected ? tabButtonColor.active : tabButtonColor.normal,
  "&.MuiButton-root": {
    "&:hover": {
      backgroundColor: selected ? tabButtonColor.active : tabButtonColor.hover,
    },
    "&:active": {
      backgroundColor: tabButtonColor.active,
    },
  },
}));
export const TabMUIButton = (props: TabButtonProps) => (
  <TabButton disableTouchRipple {...props} />
);

const SmallBlueButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isgray",
})<{ selected?: boolean }>(({ selected }) => ({
  display: "flex",
  width: "24px",
  height: "24px",
  justifyContent: "center",
  alignItems: "center",
  color: "var(--White, #FFF)",
  fontFamily: "Montserrat",
  fontSize: "12px",
  fontStyle: "normal",
  fontWeight: "500",
  lineHeight: "normal",
  textTransform: "initial",
  minWidth: 0,
  padding: 0,
  backgroundColor: selected ? lightButtonColor.active : lightButtonColor.normal,
  "&.MuiButton-root": {
    "&:hover": {
      backgroundColor: lightButtonColor.hover,
    },
    "&:active": {
      backgroundColor: lightButtonColor.active,
    },
  },
}));

export const SmallMUIButton = (props: { selected?: boolean } & ButtonProps) => (
  <SmallBlueButton disableTouchRipple {...props} />
);

export const CustomCheckbox = styled(Checkbox)({
  "&.MuiCheckbox-root": {
    color: "#FFFFFF26",
  },
  "&.Mui-checked": {
    color: "#4170FF",
  },
  "&:hover": {
    backgroundColor: "transparent",
  },
});

export const LightBlueIconButton = styled(IconButton)(({}) => ({
  width: "34px",
  height: "34px",
  borderRadius: "6px",
  backgroundColor: "#4170FF",
  padding: 0,
  "&:hover": {
    backgroundColor: "#547FFF",
  },
  "&:active": {
    backgroundColor: "#6188FF",
  },
  "&.Mui-disabled": {
    backgroundColor: "#A8BFFF",
    color: "#E3E9FF",
    opacity: 1,
  },
}));
