import React, { useState, useEffect } from "react";
import { StorageTable } from "@/src/components/Dashboards/StorageTable/StorageTable";
import { databaseAPI } from "@/src/store/api/databaseAPI";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import WidgetTable from "@/src/components/Dashboards/WidgetTable/WidgetTable";
import { Box, Stack, Paper, Button } from "@mui/material";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { publishWidgetTemplateDraft } from "@/src/requests/Mapping/publishWidgetTemplateDraft";

export const EditWidgetData: React.FC<any> = () => {
  const { currentStorage, targetWidget, widgetTemplateMappings, view } =
    useAppSelector((state) => state.dashboard);
  const dispatch = useAppDispatch();
  const [draggedItem, setDraggedItem] = useState<any | null>(null);
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  const { data: tableData } = databaseAPI.useGetTableDataQuery(
    {
      databaseId: currentStorage?.databaseId as string,
      storageId: currentStorage?.id as string,
    },
    {
      skip: !currentStorage,
    },
  );

  // Логирование для отладки
  useEffect(() => {
    console.log("EditWidgetData - currentStorage:", currentStorage);
    console.log("EditWidgetData - targetWidget:", targetWidget);
  }, [currentStorage, targetWidget]);

  // Функция для сохранения данных
  const handleSaveData = async () => {
    if (targetWidget && widgetTemplateMappings?.length) {
      const widgetTemplateDraftId = widgetTemplateMappings[0]?.draftId;
      if (widgetTemplateDraftId) {
        await publishWidgetTemplateDraft(widgetTemplateDraftId);
        dispatch(dashboardActions.setView("DASHBOARD"));
        console.log("Data saved for widget:", targetWidget.id);
      }
    }
  };

  const handleBack = () => {
    dispatch(dashboardActions.setView("DASHBOARD"));
    dispatch(dashboardActions.setCurrentStorage(null));
    console.log("Returned to GRID view");
  };

  useEffect(() => {
    console.log("EditWidgetData - currentStorage:", currentStorage);
    console.log("EditWidgetData - targetWidget:", targetWidget);
    console.log("EditWidgetData - view:", view);
  }, [currentStorage, targetWidget, view]);

  return (
    <Stack direction="row" height="100%" gap={1} sx={{ zIndex: 1000 }}>
      {currentStorage ? (
        <Paper
          sx={{
            flexBasis: "50%",
            display: "flex",
            flexDirection: "column",
            p: 3,
            height: "100%",
            backgroundColor: "rgba(16, 22, 28, 0.5)",
            gap: 2,
          }}
        >
          <Box>
            <TypographyMontserrat500 variant="h6" fontWeight={500} mb={0.5}>
              {currentStorage.name}
            </TypographyMontserrat500>
            <TypographyMontserrat500 variant="body2" fontWeight={500}>
              Storage section
            </TypographyMontserrat500>
          </Box>
          <StorageTable
            // @ts-ignore
            type={currentStorage?.type || "Data"}
            currentStorage={currentStorage}
            draggedItem={draggedItem}
            setDraggedItem={setDraggedItem}
          />
        </Paper>
      ) : (
        <Box sx={{ flexBasis: "50%", p: 3 }}>
          <TypographyMontserrat500 variant="h6" fontWeight={500}>
            No Storage Selected
          </TypographyMontserrat500>
        </Box>
      )}
      <Paper
        sx={{
          flexBasis: "50%",
          display: "flex",
          flexDirection: "column",
          p: 3,
          height: "100%",
          backgroundColor: "rgba(16, 22, 28, 0.5)",
          overflowY: "auto",
          gap: 2,
        }}
      >
        <Box>
          <TypographyMontserrat500 variant="h6" fontWeight={500} mb={0.5}>
            {targetWidget?.name || "No Widget Selected"}
          </TypographyMontserrat500>
          <TypographyMontserrat500 variant="body2" fontWeight={500}>
            Widget section
          </TypographyMontserrat500>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "start",
            width: "100%",
            height: "calc(100vh - 360px)",
            overflowY: "auto",
            overflowX: "auto",
            "&::-webkit-scrollbar": {
              width: "8px",
              height: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              borderRadius: "4px",
            },
          }}
        >
          <WidgetTable
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            draggedItem={draggedItem}
            setDraggedItem={setDraggedItem}
            currentStorage={currentStorage}
          />
        </Box>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            marginTop: "16px",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={handleBack}
            sx={{ backgroundColor: "#3D3AB8" }}
          >
            Back
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSaveData}
            sx={{ backgroundColor: "#4170FF" }}
          >
            Save Data
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
};
