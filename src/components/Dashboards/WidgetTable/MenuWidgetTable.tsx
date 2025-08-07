import { WidgetTemplateMappings } from "@/src/store/slices/dashboard.slice";
import { store } from "@/src/store/store";
import { Popover, Stack } from "@mui/material";
import React from "react";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
import { deleteComponentDraft } from "@/src/requests/Components/deleteComponent";

const MenuWidgetTable = ({
  setOpenStorageData,
  widgetTemplateMapping,
  widgetDraftId,
  openModal,
  anchorEl,
  setOpenModal,
  widgetTemplateId,
  setOpenEditConfigurationComponents,
  setWidgetTemplateDraftId,
  widgetMappingDraftId,
}: {
  setOpenStorageData: React.Dispatch<React.SetStateAction<boolean>>;
  widgetTemplateMapping: WidgetTemplateMappings;
  widgetDraftId: string | undefined;
  openModal: string;
  anchorEl: HTMLElement | null;
  setOpenModal: React.Dispatch<React.SetStateAction<string>>;
  widgetTemplateId: string;
  setOpenEditConfigurationComponents: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  setWidgetTemplateDraftId: React.Dispatch<React.SetStateAction<string>>;
  widgetMappingDraftId: string | undefined;
}) => {
  const modalButtons = [
    {
      name: "View Values",
      method: () => setOpenStorageData(true),
    },
    {
      name: "Add Component",
      method: () => {
        setOpenEditConfigurationComponents(true);
      },
    },
    // {
    //   name: "Remove Values",
    //   method: async () => {
    //     store.dispatch(
    //       deleteWidgetDraftMappingAction(widgetDraftId, widgetMappingDraftId),
    //     );
    //   },
    // },
    {
      name: "Remove Component",
      method: async () => {
        store.dispatch(
          deleteWidgetDraftMappingAction(widgetDraftId, widgetMappingDraftId),
        );
      },
    },
  ];

  return (
    <Popover
      open={openModal === widgetTemplateMapping.draftId}
      anchorEl={anchorEl}
      onClose={(e) => setOpenModal("")}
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
        {modalButtons.map((item, index) => {
          if (
            (item.name === "Remove Component" &&
              widgetTemplateMapping.required) ||
            (item.name === "Add Component" && widgetTemplateMapping.multiple)
          ) {
            return null;
          } else if (
            item.name === "Add Component" &&
            widgetTemplateMapping.multiple
          ) {
            return (
              <ModalItemWorking
                selected={false}
                key={index}
                onClick={() => item.method()}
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
                  {item.name}
                </TypographyMontserrat500>
              </ModalItemWorking>
            );
          } else {
            return (
              <ModalItemWorking
                selected={false}
                key={index}
                onClick={() => item.method()}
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
                  {item.name}
                </TypographyMontserrat500>
              </ModalItemWorking>
            );
          }
        })}
      </Stack>
    </Popover>
  );
};

export default MenuWidgetTable;
