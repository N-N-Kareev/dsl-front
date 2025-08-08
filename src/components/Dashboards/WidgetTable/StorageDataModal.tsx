import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { getStorageDataAction } from "@/src/store/actions/getStorageDataAction";
import { store } from "@/src/store/store";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Modal } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect } from "react";

const StorageDataModal = ({
  open,
  onClose,
  storageId,
  databaseId,
  tableName,
  columnName,
}: {
  open: boolean;
  onClose: () => void;
  storageId: string | undefined;
  databaseId: string | undefined;
  tableName: string | undefined;
  columnName: string | undefined;
}) => {
  useEffect(() => {
    if (storageId && databaseId && tableName && columnName) {
      store.dispatch(
        getStorageDataAction(storageId, databaseId, tableName, columnName),
      );
    }
  }, [storageId, databaseId, tableName]);

  const { storageData } = useAppSelector((state) => state.dashboard);

  console.log("storageData", storageData);

  const data = storageData?.content.flat();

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
        {data?.map((item, index) => (
          <TypographyMontserrat500 key={index}>{item}</TypographyMontserrat500>
        ))}
      </Stack>
    </Modal>
  );
};

export default StorageDataModal;
