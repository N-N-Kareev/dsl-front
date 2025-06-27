import { Box, Button, MenuItem, TextField } from "@mui/material";
import { styled } from "@mui/material/styles";

const ButtonMediumRounded = styled(Button, {
  shouldForwardProp: (prop) => prop !== "primary" && prop !== "enabled",
})<{ primary?: boolean; enabled?: boolean }>(({ primary, enabled }) => ({
  backgroundColor:
    primary === true ? (enabled ? "#4170FF" : "#3D3AB8") : "#727170",
  width: "140px",
  height: "44px",
  borderRadius: "6px",
  textTransform: "capitalize",
  "&:hover": {
    backgroundColor: primary === true ? "#547FFF" : "#7d7c7b",
  },
  "&:active": {
    backgroundColor: primary ? "#6188FF" : "#878685",
  },
}));

const EditorWrapper = styled(Box)(({}) => ({
  backgroundColor: "red",
  margin: "40px",
}));

const OptionsMenuItem = styled(MenuItem)(({}) => ({
  justifyContent: "start",
  alignItems: "center",
  gap: "14px",
  width: "100%",
  height: "40px",
  "&:hover": {
    background: "#2A2B6B",
    backdropFilter: "blur(2px)",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      width: "8px",
      height: "100%",
      background: "#3D3AB8",
    },
  },
  "&:active": {
    background: "#2A2B6B",
    backdropFilter: "blur(2px)",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      width: "8px",
      height: "100%",
      background: "#3D3AB8",
    },
  },
}));

const TextFieldConfCustom = styled(TextField)(({}) => ({
  backgroundColor: "rgba(255, 255, 255, 0.10)",
  borderRadius: "6px",
  textAlign: "center",
  width: "100%",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "transparent",
    "&:hover": {
      borderColor: "#4170FF",
    },
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#4170FF",
  },
  "& .MuiOutlinedInput-input": {
    color: "#D3D6E7",
    fontFamily: "Montserrat",
    fontStyle: "normal",
    fontWeight: "500",
    fontSize: "13px",
    "&::-webkit-scrollbar": {
      width: "4px",
      height: "4px",
    },
    "&::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#D9D9D9",
      borderRadius: "8px",
    },
    "& textarea": {
      overflowY: "scroll",
      resize: "vertical",
      overflow: "-moz-hidden-unscrollable",
      msOverflowStyle: "none",
    },
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-input": {
    color: "white",
  },
  "& .MuiInputBase-root": {
    backgroundColor: "#FFFFFF1A",
    borderRadius: "6px",
    textAlign: "center",
    width: "100%",
  },
}));

const ConfigurationInnerButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected?: boolean }>(({ selected }) => ({
  height: "34px",
  backgroundColor: selected ? "#4170FF" : "transparent",
  borderRadius: "6px",
  "&:hover": {
    backgroundColor: selected ? "#6188FF" : "10161C80",
  },
}));

const SingleElementRounded = styled(Button)(({}) => ({
  padding: "6px 22px",
  border: "1px solid #D3D6E7",
  borderRadius: "20px",
}));

export {
  ButtonMediumRounded,
  EditorWrapper,
  OptionsMenuItem,
  ConfigurationInnerButton,
  TextFieldConfCustom,
  SingleElementRounded,
};
