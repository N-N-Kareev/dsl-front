"use client";

import CopyIcon from "@/public/icons/scriptEditor/Copy.icon";
import { updateScriptDraft } from "@/src/requests/updateScriptDraft";
import { updateScriptFile } from "@/src/requests/updateScriptFile";
import { getScriptOne } from "@/src/store/actions/getScriptOne";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import {
  BackMUIButton,
  MediumMUIButton,
  SimpleMUIButton,
} from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ScriptEditorOptions from "./Buttons/ScriptEditorOptions/ScriptEditorOptions";
import { ScriptEditorSubHeaderProps } from "./interfaces";

const ScriptEditorSubHeader = ({
  pageName,
  content,
  editMode = false,
  openInfoModal,
  setOpenInfoModal,
  isNew,
  scriptInfo,
  scriptDraft,
  onBack,
}: ScriptEditorSubHeaderProps) => {
  const [name, setName] = useState<string>("");
  const [checkName, setCheckName] = useState<boolean>(false);

  const [description, setDescription] = useState<string>("");
  const scriptOne = useSelector((state: State) => state.scriptOne);

  useEffect(() => {
    if (scriptOne.name && !editMode) {
      if (scriptOne.description) {
        setDescription(scriptOne.description);
      }
      setName(scriptOne.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scriptOne]);

  const [groupId, setGroupId] = useState<string>("");
  const [groupName, setGroupName] = useState<string>("");

  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (groups.content?.length && !scriptDraft.groupId) {
      setGroupId(groups.content[0].id);
      setGroupName(groups.content[0].name);
    }
    if (groups.content?.length && scriptDraft.groupId) {
      setGroupId(scriptDraft.groupId);
      const foundGroup = groups.content.find(
        (group) => group.id === scriptDraft.groupId,
      );
      if (foundGroup) {
        setGroupName(foundGroup.name);
      }
    }
  }, [groups, scriptDraft]);

  const handleSaveName = async () => {
    if (!name) {
      setCheckName(true);
      store.dispatch(
        openSnackBarAction(SnackType.warning, "Enter a script name!", true),
      );
    } else {
      setOpenInfoModal(false);
    }
  };

  const [publicOrAutorization, setPublicOrAutorization] =
    useState<boolean>(true);

  console.log("publicOrAutorization", publicOrAutorization);

  const handleSave = async () => {
    if (!name) {
      setCheckName(true);
      store.dispatch(
        openSnackBarAction(SnackType.warning, "Enter a script name!", true),
      );
    } else {
      if (scriptDraft.draftId || scriptDraft.sourceId) {
        await updateScriptFile(
          content,
          scriptInfo?.name,
          scriptDraft.sourceId || scriptDraft.draftId,
          scriptInfo?.path,
          scriptDraft.draftId,
        );
        const id = await updateScriptDraft(
          name,
          scriptDraft.draftId,
          groupId,
          publicOrAutorization,
          description,
        );
        setOpenInfoModal(false);
        if (id?.sourceId) {
          store.dispatch(getScriptOne(id.sourceId));
        }
      }
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px 43px 40px",
        marginTop: "24px",
      }}
    >
      <Stack sx={{ flexDirection: "row" }}>
        <Typography
          sx={{
            fontFamily: "Montserrat",
            fontSize: "32px",
            fontWeight: "500",
            color: "#FFFFFF",
            marginRight: "42px",
          }}
        >
          {pageName}
        </Typography>
        <ScriptEditorOptions
          openInfoModal={openInfoModal}
          setOpenInfoModal={setOpenInfoModal}
          groupId={groupId}
          groupName={groupName}
          groups={groups}
          setGroupId={setGroupId}
          setGroupName={setGroupName}
          name={name}
          setName={setName}
          marginRight={"16px"}
          description={description}
          setDescription={setDescription}
          isNew={isNew}
          // handleSave={handleSave}
          handleSave={handleSaveName}
          checkName={checkName}
          setCheckName={setCheckName}
          publicOrAutorization={publicOrAutorization}
          setPublicOrAutorization={setPublicOrAutorization}
          scriptDraft={scriptDraft}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "14px",
          }}
        ></Box>
      </Stack>
      <Stack flexDirection={"row"} gap={"14px"}>
        <SimpleMUIButton isicon>
          <CopyIcon />
        </SimpleMUIButton>

        {onBack && (
          <BackMUIButton
            onClick={() => {
              onBack();
            }}
          >
            <TypographyMontserrat500
              sx={{
                color: "white",
                fontSize: "16px",
              }}
            >
              Back
            </TypographyMontserrat500>
          </BackMUIButton>
        )}
        <MediumMUIButton onClick={handleSave}>
          <TypographyMontserrat500
            sx={{
              color: "white",
              fontSize: "16px",
            }}
          >
            Save
          </TypographyMontserrat500>
        </MediumMUIButton>
      </Stack>
    </Box>
  );
};

export default ScriptEditorSubHeader;
