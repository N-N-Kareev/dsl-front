"use client";

import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { Button, Menu } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import DisplaysOption from "./DisplaysOption/DisplaysOption";
import WidgetConfigurationModal from "../../../AllModals/WidgetConfigurationModal/WidgetConfigurationModal";
import { WidgetInfoModal } from "@/src/components/WidgetEditorSubHeader/WidgetEditorOptions/WidgetInfoModal/WidgetInfoModel";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Props } from "./interfaces";
import { useRouter, useSearchParams } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";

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
  publicOrAutorization,
  setPublicOrAutorization,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const router = useRouter();
  const searchParams = useSearchParams();
  const widgetTemplateId = searchParams.get("widgetTemplateId");
  const departmentId = searchParams.get("departmentId");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [openedOption, setOpenedOption] = useState<string | null>(null);

  const handleOptionClose = () => {
    setOpenedOption(null);
  };

  const handleCloseInfoModal = () => {
    setOpenInfoModal(false);
  };

  const widgetTemplateConfigurations = useSelector(
    (state: State) => state.widgetTemplateConfigurations,
  );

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
        publicOrAutorization={publicOrAutorization}
        setPublicOrAutorization={setPublicOrAutorization}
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
        <OptionsMenuItem
          onClick={() => {
            setOpenInfoModal(true);
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Info
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            setOpenedOption("Configuration");
          }}
        >
          <Box
            sx={{
              justifyContent: "start",
              width: "100%",
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              Configuration
            </TypographyMontserrat500>
          </Box>
        </OptionsMenuItem>
        <OptionsMenuItem disabled>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Versions
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Displays
          </TypographyMontserrat500>
          <DisplaysOption
            displaysOption={displaysOption}
            setDisplaysOption={setDisplaysOption}
          />
        </OptionsMenuItem>
        <OptionsMenuItem onClick={onDelete}>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Remove
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            handleClose();
            openMappingEditor();
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Add Mapping Inputs
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            handleClose();
            router.push(
              sanitizePath(
                `/widget_configuration?widgetTemplateId=${widgetTemplateId}&departmentId=${departmentId}`,
              ),
            );
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            {widgetTemplateConfigurations.sections &&
            widgetTemplateConfigurations.sections.length > 0
              ? "Open Style UI"
              : "Create Style UI"}
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            router.push(
              sanitizePath(
                `/editor?departmentId=${departmentId}&widgetTemplateId=${widgetTemplateId}`,
              ),
            );
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Create Widget
          </TypographyMontserrat500>
        </OptionsMenuItem>
      </Menu>
    </Box>
  );
};

export default WidgetEditorOptions;
