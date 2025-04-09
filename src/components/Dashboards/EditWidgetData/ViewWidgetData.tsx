import React, { useState } from "react";
import { StorageTable } from "@/src/components/Dashboards/StorageTable/StorageTable";
import { databaseAPI } from "@/src/store/api/databaseAPI";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import WidgetTable from "@/src/components/Dashboards/WidgetTable/WidgetTable";
import { Box, Stack, Paper } from "@mui/material";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";

interface EditWidgetDataProps {
  widgetName: string;
}

export const EditWidgetData: React.FC<EditWidgetDataProps> = ({
  widgetName,
}) => {
  const { currentStorage, targetWidget } = useAppSelector(
    (state) => state.dashboard,
  );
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

  return (
    <Stack direction="row" height="100%" gap={1} sx={{ zIndex: 1000 }}>
      {currentStorage && (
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
            {targetWidget?.name}
          </TypographyMontserrat500>
          <TypographyMontserrat500 variant="body2" fontWeight={500}>
            Widget section
          </TypographyMontserrat500>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "start",
            width: "100%",
            height: "calc(100vh - 360px)",
            overflowY: "scroll",
            "&::-webkit-scrollbar": {
              display: "none",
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
      </Paper>
    </Stack>
  );
};
