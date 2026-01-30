import ItalicIcon from "@/public/icons/Italic.icon";
import UnderlineIcon from "@/public/icons/Underline.icon";
import { ColorPicker } from "@/src/components/UI/ColorPicker/ColorPicker";
import { NumberInput } from "@/src/components/UI/NumberInput/NumberInput";
import CustomSelect from "@/src/components/WidgetSettingsBuilder/SettingsBuilderCSSUI/CustomSelect/CustomSelect";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Button, IconButton, SelectChangeEvent, Switch } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { useState } from "react";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { IconPickerModal } from "@/src/components/CreateFlowchartBlock/IconPickerModal/IconPickerModal";
import { SearchProps } from "./interface";

const SearchModal = ({ searchProps }: { searchProps: SearchProps }) => {
  const {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    icon,
    setIcon,
    showHeader,
    setShowHeader,
    searchByClickOnButton,
    setSearchByClickOnButton,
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
  } = searchProps;
  const styleItems = ["normal", "italic", "oblique"];
  const [isIconModalOpen, setIsIconModalOpen] = useState(false);

  const handleChangeHeaderColor = (value: string) => {
    setHeaderColor(value);
  };
  const handleChangeBackgroundColor = (value: string) => {
    setBackgroundColor(value);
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
  const handleSearchByClickOnButton = () => {
    setSearchByClickOnButton(!searchByClickOnButton);
  };
  const handleIcon = (iconId: string) => {
    setIcon(iconId);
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
        <Stack direction="column" gap="9px" height="65px">
          <TypographyMontserrat500 fontSize="14px">
            Select Icon
          </TypographyMontserrat500>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<InsertDriveFileIcon />}
            onClick={() => setIsIconModalOpen(true)}
            sx={{
              bgcolor: "#4170FF33",
              border: "1px dotted #4170FF",
              color: "#fff",
              borderRadius: 1,
              borderColor: "#4170FF",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#4170FF44",
              },
              marginBottom: 10,
              width: "200px",
            }}
          >
            Choose Icon
          </Button>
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
      <Stack direction="column" gap="15px">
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
        <Stack direction="column" gap="9px">
          <TypographyMontserrat500 fontSize="14px">
            Search by click on Button
          </TypographyMontserrat500>
          <Box paddingLeft="24px">
            <Switch
              checked={searchByClickOnButton}
              value={searchByClickOnButton}
              onClick={handleSearchByClickOnButton}
            />
          </Box>
        </Stack>
      </Stack>
      <IconPickerModal
        open={isIconModalOpen}
        selectedId={icon}
        onClose={() => setIsIconModalOpen(false)}
        onSelect={(iconId) => handleIcon(iconId)}
      />
    </Stack>
  );
};

export default SearchModal;
