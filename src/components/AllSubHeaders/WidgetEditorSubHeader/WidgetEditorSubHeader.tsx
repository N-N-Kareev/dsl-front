"use client";

import CopyIcon from "@/public/icons/scriptEditor/Copy.icon";
import { RemoveModal } from "@/src/components/Modal/DashboardsModal/RemoveModal";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import { addWidgetMapping } from "@/src/requests/Components/addWidgetMapping";
import { deleteWidgetTemplateRequest } from "@/src/requests/deleteWidgetTemplateRequest";
import { uploadWidgetTemplateFileRequest } from "@/src/requests/uploadWidgetTemplateFileRequest";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { updateWidgetTemplateDraft } from "@/src/store/actions/updateWidgetTemplateDraft";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { State } from "@/src/store/initialState";
import { appActions } from "@/src/store/slices/app.slice";
import { store } from "@/src/store/store";
import {
  BackMUIButton,
  MediumMUIButton,
  SimpleMUIButton,
} from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { useSelector } from "react-redux";
import WidgetEditorOptions from "./WidgetEditorOptions/WidgetEditorOptions";
import { WidgetTemplateFile } from "@/src/store/counter/widgetTemplateFilesSlice";
import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";

type Props = {
  pageName: string;
  displaysOption: boolean;
  setDisplaysOption: Dispatch<SetStateAction<boolean>>;
  openMappingEditor: () => void;
  name: string;
  setName: Dispatch<SetStateAction<string>>;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  htmlMap: Record<string, string>;
  jsMap: Record<string, string>;
  cssMap: Record<string, string>;
  widgetTemplateId?: string;
  widgetTemplateDraft: WidgetTemplateDraft;
  widgetTemplateFiles: WidgetTemplateFile[];
  departmentId: string;
  openInfoModal: boolean;
  setOpenInfoModal: Dispatch<SetStateAction<boolean>>;
  isNew: boolean;
};

const WidgetEditorSubHeader = ({
  pageName,
  displaysOption,
  setDisplaysOption,
  openMappingEditor,
  name,
  setName,
  description,
  setDescription,
  htmlMap,
  jsMap,
  cssMap,
  widgetTemplateId,
  widgetTemplateDraft,
  widgetTemplateFiles,
  departmentId,
  openInfoModal,
  setOpenInfoModal,
  isNew,
}: Props) => {
  const [groupId, setGroupId] = useState<string>("");
  const [groupName, setGroupName] = useState<string>("");
  const [checkName, setCheckName] = useState<boolean>(false);
  const [publicOrAutorization, setPublicOrAutorization] =
    useState<boolean>(true);

  const searchParams = useSearchParams();
  const department = searchParams.get("departmentId");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { getValues } = useFormContext();
  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (groups.content?.length && !widgetTemplateDraft.groupId) {
      setGroupId(groups.content[0].id);
      setGroupName(groups.content[0].name);
    }
    if (groups.content?.length && widgetTemplateDraft.groupId) {
      setGroupId(widgetTemplateDraft.groupId);
      const foundGroup = groups.content.find(
        (group) => group.id === widgetTemplateDraft.groupId,
      );
      if (foundGroup) setGroupName(foundGroup.name);
    }
  }, [groups, widgetTemplateDraft]);

  const onDelete = async () => {
    if (!department) return;

    dispatch(
      appActions.setModalContent(
        <RemoveModal
          onSuccess={async () => {
            await deleteWidgetTemplateRequest(widgetTemplateId ?? null);
            router.push(sanitizePath(`/widgets?departmentId=${department}`));
          }}
        />,
      ),
    );
  };

  const handleSave = async () => {
    if (!name) {
      setCheckName(true);
      store.dispatch(
        openSnackBarAction(SnackType.warning, "Enter a widget name!", true),
      );
      return;
    }

    await Promise.all(
      widgetTemplateFiles.map(async (file) => {
        let content = "";

        if (file.contentType === "text/html") {
          content = htmlMap[file.id] ?? "";
        }

        if (file.contentType === "text/javascript") {
          content = jsMap[file.id] ?? "";
        }

        if (file.contentType === "text/css") {
          content = cssMap[file.id] ?? "";
        }

        await uploadWidgetTemplateFileRequest(
          content,
          widgetTemplateDraft.draftId,
          file.contentType,
          file.name,
          file.path,
          widgetTemplateDraft.sourceId,
        );
      }),
    );

    const items = getValues("items");
    if (items?.length) {
      for (const item of items) {
        await addWidgetMapping(widgetTemplateDraft.draftId, {
          name: item.name,
          multiple: item.multiple,
        });
      }
    }

    store.dispatch(
      updateWidgetTemplateDraft(
        widgetTemplateDraft.draftId,
        name,
        description,
        departmentId,
        groupId,
        publicOrAutorization,
      ),
    );

    setOpenInfoModal(false);

    if (!widgetTemplateId) {
      router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "42px 40px 43px 40px",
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
        <WidgetEditorOptions
          name={name}
          setName={setName}
          checkName={checkName}
          setCheckName={setCheckName}
          groupId={groupId}
          setGroupId={setGroupId}
          groups={groups}
          groupName={groupName}
          setGroupName={setGroupName}
          description={description}
          setDescription={setDescription}
          marginRight={"16px"}
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
          openInfoModal={openInfoModal}
          setOpenInfoModal={setOpenInfoModal}
          isNew={isNew}
          onDelete={onDelete}
          openMappingEditor={openMappingEditor}
          handleSave={handleSave}
          publicOrAutorization={publicOrAutorization}
          setPublicOrAutorization={setPublicOrAutorization}
        />
      </Stack>
      <Stack flexDirection="row" gap="14px">
        <SimpleMUIButton isicon>
          <CopyIcon />
        </SimpleMUIButton>
        <BackMUIButton
          onClick={() =>
            // router.push(sanitizePath(`/widgets?departmentId=${departmentId}`))
            router.back()
          }
        >
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <MediumMUIButton onClick={handleSave}>
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
            Save
          </TypographyMontserrat500>
        </MediumMUIButton>
      </Stack>
    </Box>
  );
};

export default WidgetEditorSubHeader;
