import { AddCircleOutlineIcon, CrossIcon } from "@/assets/icons";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
import { getWidgetMappigsAction } from "@/src/store/actions/getWidgetMappigsAction";
import { store } from "@/src/store/store";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Modal } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect } from "react";

const WidgetMappingsModal = ({
  open,
  onClose,
  widgetDraftId,
}: {
  open: boolean;
  onClose: () => void;
  widgetDraftId: string | undefined;
}) => {
  useEffect(() => {
    if (widgetDraftId) {
      store.dispatch(getWidgetMappigsAction(widgetDraftId));
    }
  }, [widgetDraftId]);

  const { widgetMappings } = useAppSelector((state) => state.dashboard);

  return (
    <Modal open={open} onClose={onClose}>
      <Stack
        flexDirection={"column"}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "182px",
          padding: "12px 6px",
          borderRadius: "10px",
          backgroundColor: "rgba(16, 22, 28)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
        gap="6px"
      >
        {widgetMappings?.mappings.map((item, index) => (
          <Stack
            key={index}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <TypographyMontserrat500 fontSize={14}>
              {item.columnName}
            </TypographyMontserrat500>
            <LightBlueIconButton
              sx={{ width: "30px", height: "30px" }}
              onClick={() => {
                store.dispatch(
                  deleteWidgetDraftMappingAction(widgetDraftId, item.draftId),
                );
              }}
            >
              <CrossIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
        ))}
        <LightBlueIconButton sx={{ width: "100%", height: "30px", gap: "8px" }}>
          <AddCircleOutlineIcon color="rgba(255, 255, 255, 1)" />
          <TypographyMontserrat500 fontSize={14}>Key</TypographyMontserrat500>
        </LightBlueIconButton>
      </Stack>
    </Modal>
  );
};

export default WidgetMappingsModal;
