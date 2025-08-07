import { Modal } from "@mui/material";
import React from "react";
import { StyledBackdrop } from "@/public/style";
import { Stack } from "@mui/system";
import SliderModal from "./SliderModal";
import ButtonsModal from "./ButtonsModal";
import CheckboxModal from "./CheckboxModal";
import DateModal from "./DateModal";
import SelectModal from "./SelectModal";
import SearchModal from "./SearchModal";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { FilterProps } from "./interface";

const TypeModal = ({ props }: { props: FilterProps }) => {
  const {
    activeType,
    openModal,
    handleCloseModal,
    backgroundColor,
    fontColor,
    fontSize,
    headerColor,
    fontItalic,
    multipleChoice,
    searchByClickOnButton,
    setBackgroundColor,
    setFontColor,
    setFontSize,
    setHeaderColor,
    setFontItalic,
    setMultipleChoice,
    setSearchByClickOnButton,
    setShowAll,
    setShowHeader,
    setSliderColor,
    setFontStyle,
    setFontUnderline,
    showAll,
    showHeader,
    sliderColor,
    fontStyle,
    fontUnderline,
    clickBlockColor,
    setClickBlockColor,
    checkboxColor,
    setCheckboxColor,
    icon,
    setIcon,
    activeSelect,
    setActiveSelect,
  } = props;

  const sliderProps = {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    sliderColor,
    setSliderColor,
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
    showHeader,
    setShowHeader,
  };

  const buttonsProps = {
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
  };

  const checkboxProps = {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    checkboxColor,
    setCheckboxColor,
    showHeader,
    setShowHeader,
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
  };

  const dateProps = {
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
  };

  const selectProps = {
    headerColor,
    setHeaderColor,
    backgroundColor,
    setBackgroundColor,
    activeSelect,
    setActiveSelect,
    showHeader,
    setShowHeader,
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
  };

  const searchProps = {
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
  };

  const renderContent = () => {
    switch (activeType) {
      case "Slider":
        return <SliderModal sliderProps={sliderProps} />;
      case "Buttons":
        return <ButtonsModal buttonsProps={buttonsProps} />;
      case "Checkbox":
        return <CheckboxModal checkboxProps={checkboxProps} />;
      case "Date":
        return <DateModal dateProps={dateProps} />;
      case "Select":
        return <SelectModal selectProps={selectProps} />;
      case "Input":
        return <SearchModal searchProps={searchProps} />;
    }
  };
  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={"flex-start"}
        sx={{
          position: "absolute" as "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "21px 26px 14px 35px",
          background: "#43474F",
          width: "645px",
        }}
      >
        <Stack direction="row" justifyContent="space-between" width="100%">
          <TypographyMontserrat600 fontSize="14px">
            {activeType}
          </TypographyMontserrat600>
          <IconButtonWithoutBackground onClick={handleCloseModal}>
            <ArrowUpIcon />
          </IconButtonWithoutBackground>
        </Stack>
        {renderContent()}
      </Stack>
    </Modal>
  );
};

export default TypeModal;
