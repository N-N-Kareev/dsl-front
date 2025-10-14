"use client";

import InfoIcon from "@/public/icons/scriptEditor/Info.icon";
import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";

import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { Button, Box, Menu } from "@mui/material";
import { useEffect, useState } from "react";
import ScriptConfigurationModal from "../../../../AllModals/ScriptConfigurationModal/ScriptConfigurationModal";
import { WidgetInfoModal } from "@/src/components/WidgetEditorSubHeader/WidgetEditorOptions/WidgetInfoModal/WidgetInfoModel";
import { GroupData } from "@/src/store/counter/groupSlice";
import { useSearchParams, useRouter } from "next/navigation";
import { ScriptDraft } from "@/src/store/counter/scriptDraft";
import { sanitizePath } from "@/src/helpers/basePrefix";

const ScriptEditorSelect = ({
  marginRight,
  name,
  setName,
  setGroupName,
  setGroupId,
  groupId,
  groups,
  groupName,
  openInfoModal,
  setOpenInfoModal,
  description,
  setDescription,
  isNew,
  handleSave,
  checkName,
  setCheckName,
  publicOrAutorization,
  setPublicOrAutorization,
  scriptDraft,
}: {
  name: string;
  marginRight: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  groupId: string;
  setGroupId: React.Dispatch<React.SetStateAction<string>>;
  groups: GroupData;
  groupName: string;
  setGroupName: React.Dispatch<React.SetStateAction<string>>;
  openInfoModal: boolean;
  setOpenInfoModal: React.Dispatch<React.SetStateAction<boolean>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  isNew: boolean;
  checkName: boolean;
  setCheckName: React.Dispatch<React.SetStateAction<boolean>>;
  handleSave: () => void;
  publicOrAutorization: boolean;
  setPublicOrAutorization: React.Dispatch<React.SetStateAction<boolean>>;
  scriptDraft: ScriptDraft;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [departmentId, setDepartmentId] = useState<string>("");
  const [scriptId, setScriptId] = useState<string>("");
  const open = Boolean(anchorEl);
  const router = useRouter();

  const searchParams = useSearchParams();

  useEffect(() => {
    const depId = searchParams.get("departmentId");
    const scriptId = searchParams.get("scriptId");
    if (depId) {
      setDepartmentId(depId);
    }
    if (scriptId) {
      setScriptId(scriptId);
    }
  }, [searchParams]);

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

  return (
    <Box sx={{ marginRight: `${marginRight}` }}>
      {openedOption === "Configuration" && (
        <ScriptConfigurationModal
          openModal={true}
          handleCloseModal={handleOptionClose}
        />
      )}
      <WidgetInfoModal
        groupType="SCRIPT"
        groupId={groupId}
        groups={groups}
        groupName={groupName}
        setGroupId={setGroupId}
        setGroupName={setGroupName}
        isScript={true}
        name={name}
        setName={setName}
        description={description}
        setDescription={setDescription}
        openModal={openInfoModal}
        handleCloseModal={handleCloseInfoModal}
        isNew={isNew}
        handleSave={handleSave}
        checkName={checkName}
        setCheckName={setCheckName}
        publicOrAutorization={publicOrAutorization}
        setPublicOrAutorization={setPublicOrAutorization}
      />
      <Button
        id="scriptEditorOptions-btn"
        onClick={handleClick}
        aria-controls={open ? "scriptEditorOptions-menu" : undefined}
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
        id="scriptEditorOptions-menu"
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
            width: "260px",
            borderRadius: "10px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "6px 6px",
          },
        }}
        elevation={0}
      >
        <OptionsMenuItem
          onClick={() => {
            // setOpenedOption('Info');
            setOpenInfoModal(true);
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Info
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            setOpenedOption("Configuration");
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Configuration
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem disabled>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Versions
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem disabled>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Remove
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            if (scriptDraft.scriptBlockDraftId) {
              router.push(
                sanitizePath(
                  `/create_a_flowchart_block?scriptDraftId=${scriptDraft.draftId}&scriptBlockDraftId=${scriptDraft.scriptBlockDraftId}&departmentId=${departmentId}`,
                ),
              );
            } else {
              router.push(
                sanitizePath(
                  `/create_a_flowchart_block?scriptDraftId=${scriptDraft.draftId}&departmentId=${departmentId}`,
                ),
              );
            }
          }}
        >
          <TypographyMontserrat500
            sx={{
              fontSize: "14px",
            }}
          >
            {scriptDraft.scriptBlockDraftId
              ? "Open a Flowchart Block"
              : "Create a Flowchart Block"}
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            router.push(sanitizePath(`/editor`));
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Create Widget
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            router.push(
              sanitizePath(
                `/script_wizard?scriptDraftId=${scriptDraft.draftId}&blockDraftId=${scriptDraft.scriptBlockDraftId}`,
              ),
            );
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Create Script Wizard
          </TypographyMontserrat500>
          <InfoIcon />
        </OptionsMenuItem>
      </Menu>
    </Box>
  );
};

export default ScriptEditorSelect;
