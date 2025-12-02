"use client";

import React, { useEffect, useRef, useState } from "react";
import SettingsBuilderCSSUI from "../SettingsBuilderCSSUI/SettingsBuilderCSSUI";
import { MediumMUIButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Popover } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { deleteSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteSectionWidgetTemplateDraftConfigurationsAction";
import { getWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationsAction";
import { getWidgetTemplateConfigurationsAction } from "@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction";
import { updateWidgetTemplateDraft } from "@/src/store/actions/updateWidgetTemplateDraft";
import { useSearchParams } from "next/navigation";
import { createWidgetTemplateDraft } from "@/src/store/actions/createWidgetTemplateDraft";

const WidgetSettingsBuilderCSSUI = ({
  widgetTemplateId,
}: {
  widgetTemplateId: string;
}) => {
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft,
  );
  useEffect(() => {
    if (widgetTemplateDraft.draftId) {
      store.dispatch(
        getWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          "UI",
        ),
      );
    }
  }, [widgetTemplateDraft.draftId]);

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );
  const modalButtons = [
    {
      title: "Remove",
      method: async () => {
        for (const section of widgetTemplateDraftConfigurations.sections) {
          await store.dispatch(
            deleteSectionWidgetTemplateDraftConfigurationsAction(
              widgetTemplateDraft.draftId,
              section.draftId,
            ),
          );
        }

        await store.dispatch(
          updateWidgetTemplateDraft(
            widgetTemplateDraft.draftId,
            String(widgetTemplateDraft.name),
            String(widgetTemplateDraft.description),
            departmentId,
            String(widgetTemplateDraft.groupId),
            widgetTemplateDraft.publicAccess,
          ),
        );

        await store.dispatch(
          createWidgetTemplateDraft(String(departmentId), widgetTemplateId),
        );

        await store.dispatch(
          getWidgetTemplateConfigurationsAction(widgetTemplateId, "UI"),
        );
      },
    },
    { title: "Open Constructor", method: () => {} },
  ];
  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        position: "relative",
        gap: "10px",
        width: "100%",
      }}
    >
      <SettingsBuilderCSSUI isCSSUI widgetTemplateId={widgetTemplateId} />

      <MediumMUIButton
        ref={buttonRef}
        onClick={(event) => {
          setAnchorEl(event.currentTarget);
          setOpenModal(true);
        }}
      >
        <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
          ...
        </TypographyMontserrat500>
      </MediumMUIButton>
      <Popover
        open={openModal}
        anchorEl={anchorEl}
        onClose={() => setOpenModal(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          marginTop: "25px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "286px",
            padding: "12px 6px",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {modalButtons.map((item, index) => (
            <ModalItemWorking
              selected={false}
              key={index}
              onClick={item.method}
              sx={{
                cursor: "pointer",
                p: "10px 0px 10px 24px",
                textTransform: "capitalize",
              }}
            >
              <TypographyMontserrat500
                noWrap
                sx={{ fontSize: "14px", lineHeight: 1 }}
              >
                {item.title}
              </TypographyMontserrat500>
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </Box>
  );
};

export default WidgetSettingsBuilderCSSUI;
