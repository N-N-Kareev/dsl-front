"use client";

import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { Button, Menu, Theme } from "@mui/material";
import { Box, SxProps } from "@mui/system";
import React, { useState } from "react";
import DisplaysOption from "./DisplaysOption/DisplaysOption";
import WidgetConfigurationModal from "../../../AllModals/WidgetConfigurationModal/WidgetConfigurationModal";
import { WidgetInfoModal } from "@/src/components/WidgetEditorSubHeader/WidgetEditorOptions/WidgetInfoModal/WidgetInfoModel";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Props } from "./interfaces";

type OptionsMenuItemType = {
  content: string;
  styles?: SxProps<Theme> | undefined;
  typographyStyles?: SxProps<Theme> | undefined;
  disabled?: boolean;
  displaedOptions?: boolean;
  action?: () => void;
};

const WidgetEditorOptions = ({
  openMappingEditor,
  marginRight,
  displaysOption,
  setDisplaysOption,
  name,
  setName,
  description,
  setDescription,
  groupId,
  setGroupId,
  groups,
  groupName,
  setGroupName,
  openInfoModal,
  setOpenInfoModal,
  isNew,
  handleSave,
  checkName,
  onDelete,
  setCheckName,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [optionsMenuItems, setOptionsMenuItems] = useState<
    OptionsMenuItemType[]
  >([
    {
      content: "Info",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      action: () => setOpenInfoModal(true),
    },
    {
      content: "Configuration",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      action: () => {
        setOpenedOption("Configuration");
      },
    },
    {
      content: "Versions",
      styles: undefined,
      disabled: true,
      typographyStyles: { fontSize: "14px" },
    },
    {
      content: "Displays",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      displaedOptions: true,
    },
    {
      content: "Remove",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      action: () => onDelete(),
    },
    {
      content: "Add Mapping Inputs",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      action: () => {
        handleClose();
        openMappingEditor();
      },
    },
    {
      content: "Create a Configuration",
      styles: undefined,
      typographyStyles: { fontSize: "14px" },
      action: () => {
        console.log("Click on Create a Configuration");
      },
    },
  ]);

  const [openedOption, setOpenedOption] = useState<string | null>(null);

  const handleOptionClose = () => {
    setOpenedOption(null);
  };

  const handleCloseInfoModal = () => {
    setOpenInfoModal(false);
  };

  return (
    <Box sx={{ marginRight: `${marginRight}` }}>
      {openedOption === "Configuration" ? (
        <WidgetConfigurationModal
          openModal={true}
          handleCloseModal={handleOptionClose}
        />
      ) : null}

      <WidgetInfoModal
        groupType="WIDGET_TEMPLATE"
        isScript={false}
        checkName={checkName}
        setCheckName={setCheckName}
        name={name}
        setName={setName}
        groupId={groupId}
        setGroupId={setGroupId}
        description={description}
        setDescription={setDescription}
        openModal={openInfoModal}
        handleCloseModal={handleCloseInfoModal}
        groups={groups}
        groupName={groupName}
        setGroupName={setGroupName}
        isNew={isNew}
        handleSave={handleSave}
      />
      <Button
        id="widgetEditorOptions-btn"
        onClick={handleClick}
        aria-controls={open ? "widgetEditorOptions-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        disableTouchRipple={true}
        sx={{
          backgroundColor: "rgba(16, 22, 28)",
          height: "44px",
          width: "202px",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          borderRadius: "6px",
          "&:hover": {
            backgroundColor: "rgba(16, 22, 28)",
          },
          "&:active": {
            backgroundColor: "rgba(16, 22, 28)",
          },
        }}
      >
        <TypographyMontserrat500
          sx={{ textTransform: "initial", fontSize: "14px" }}
        >
          Info
        </TypographyMontserrat500>
        <OptionsOpenIcon />
      </Button>
      <Menu
        id="widgetEditorOptions-menu"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={open}
        onClose={handleClose}
        MenuListProps={{ "aria-labelledby": "scriptEditorOptions-btn" }}
        sx={{
          "& .MuiPaper-root": {
            backgroundColor: "rgba(16, 22, 28)",
            width: "210px",
            borderRadius: "10px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "6px 6px",
          },
          fontStyle: "",
        }}
        elevation={0}
      >
        {optionsMenuItems.map(
          (optionsMenuItem: OptionsMenuItemType, index: number) => {
            return (
              <OptionsMenuItem
                key={index}
                onClick={optionsMenuItem.action}
                disabled={optionsMenuItem.disabled || false}
              >
                <TypographyMontserrat500 sx={optionsMenuItem.typographyStyles}>
                  {optionsMenuItem.content}
                </TypographyMontserrat500>
                {optionsMenuItem.displaedOptions && (
                  <DisplaysOption
                    displaysOption={displaysOption}
                    setDisplaysOption={setDisplaysOption}
                  />
                )}
              </OptionsMenuItem>
            );
          },
        )}
      </Menu>
    </Box>
  );
};

export default WidgetEditorOptions;
