import ItalicIcon from "@/public/icons/Italic.icon";
import UnderlineIcon from "@/public/icons/Underline.icon";
import { ColorPicker } from "@/src/components/UI/ColorPicker/ColorPicker";
import { NumberInput } from "@/src/components/UI/NumberInput/NumberInput";
import CustomSelect from "@/src/components/WidgetSettingsBuilder/SettingsBuilderCSSUI/CustomSelect/CustomSelect";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { IconButton, SelectChangeEvent, Switch } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React from "react";
import { ButtonsProps } from "./interface";

const ButtonsModal = ({ buttonsProps }: { buttonsProps: ButtonsProps }) => {
  const {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    clickBlockColor,
    setClickBlockColor,
    showHeader,
    setShowHeader,
    showAll,
    setShowAll,
    multipleChoice,
    setMultipleChoice,
    fontStyle,
    setFontStyle,
    fontItalic,
    setFontItalic,
    fontUnderline,
    setFontUnderline,
    fontColor,
    setFontColor,
    fontSize,
    setFontSize,
  } = buttonsProps;
  const styleItems = ["normal", "italic", "oblique"];

  const handleChangeHeaderColor = (value: string) => {
    setHeaderColor(value);
  };
  const handleChangeBackgroundColor = (value: string) => {
    setBackgroundColor(value);
  };
  const handleChangeClickBlockColor = (value: string) => {
    setClickBlockColor(value);
  };
  const handleChangeFontStyle = (event: SelectChangeEvent<string>) => {
    setFontStyle(event.target.value);
  };
  const handleChangeFontColor = (value: string) => {
    setFontColor(value);
  };
  const handleIncrease = () => {
    setFontSize(fontSize + 1);
  };
  const handleDecrease = () => {
    setFontSize(fontSize - 1);
  };
  const handleShowHeader = () => {
    setShowHeader(!showHeader);
  };
  const handleShowAll = () => {
    setShowAll(!showAll);
  };
  const handleMultipleChoice = () => {
    setMultipleChoice(!multipleChoice);
  };
  return (
    <Stack
      width="100%"
      direction="row"
      justifyContent="center"
      gap="98px"
      marginTop="40px"
    >
      <Stack direction="column" gap="15px">
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Header Color
          </TypographyMontserrat500>
          <Box paddingLeft="24px">
            <ColorPicker
              value={headerColor}
              onChange={handleChangeHeaderColor}
            />
          </Box>
        </Stack>
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Background Color
          </TypographyMontserrat500>
          <Box paddingLeft="24px">
            <ColorPicker
              value={backgroundColor}
              onChange={handleChangeBackgroundColor}
            />
          </Box>
        </Stack>
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Click Color
          </TypographyMontserrat500>
          <Box paddingLeft="24px">
            <ColorPicker
              value={clickBlockColor}
              onChange={handleChangeClickBlockColor}
            />
          </Box>
        </Stack>
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Show Header
          </TypographyMontserrat500>
          <Box paddingLeft="24px">
            <Switch
              checked={showHeader}
              value={showHeader}
              onClick={handleShowHeader}
            />
          </Box>
        </Stack>
      </Stack>
      <Stack direction="column" gap="21px">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "start",
            gap: "7px",
            alignItems: "start",
          }}
        >
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "14px" }}>
            Font Style:
          </TypographyMontserrat500>
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
            <Box
              sx={{
                position: "relative",
              }}
            >
              <CustomSelect
                value={fontStyle}
                onChange={handleChangeFontStyle}
                items={styleItems}
              />
            </Box>
            <Box
              sx={{
                position: "relative",
              }}
            >
              <IconButton
                onClick={() => {
                  setFontItalic(!fontItalic);
                }}
                sx={{
                  width: "36px",
                  height: "34px",
                  backgroundColor: fontItalic
                    ? "rgba(65, 112, 255, 1)"
                    : "rgba(255, 255, 255, 0.15)",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: fontItalic
                      ? "rgba(65, 112, 255, 1)"
                      : "rgba(255, 255, 255, 0.15)",
                  },
                }}
              >
                <ItalicIcon />
              </IconButton>
            </Box>
            <Box
              sx={{
                position: "relative",
              }}
            >
              <IconButton
                onClick={() => {
                  setFontUnderline(!fontUnderline);
                }}
                sx={{
                  width: "36px",
                  height: "34px",
                  backgroundColor: fontUnderline
                    ? "rgba(65, 112, 255, 1)"
                    : "rgba(255, 255, 255, 0.15)",
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: fontUnderline
                      ? "rgba(65, 112, 255, 1)"
                      : "rgba(255, 255, 255, 0.15)",
                  },
                }}
              >
                <UnderlineIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Font Color:
          </TypographyMontserrat500>
          <ColorPicker value={fontColor} onChange={handleChangeFontColor} />
        </Stack>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            alignItems: "start",
          }}
        >
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "14px" }}>
            Font Size:
          </TypographyMontserrat500>
          <Box
            sx={{
              position: "relative",
            }}
          >
            <NumberInput
              value={fontSize}
              onIncreaseClick={handleIncrease}
              onDecreaseClick={handleDecrease}
            />
          </Box>
        </Box>
        <Stack direction="row" gap="140px">
          <Stack direction="column" gap="9px">
            <TypographyMontserrat500 fontSize="14px">
              Show All
            </TypographyMontserrat500>
            <Box paddingLeft="24px">
              <Switch
                checked={showAll}
                value={showAll}
                onClick={handleShowAll}
              />
            </Box>
          </Stack>
          <Stack direction="column" gap="9px">
            <TypographyMontserrat500 fontSize="14px">
              Multiple Choice
            </TypographyMontserrat500>
            <Box paddingLeft="24px">
              <Switch
                checked={multipleChoice}
                value={multipleChoice}
                onClick={handleMultipleChoice}
              />
            </Box>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ButtonsModal;
