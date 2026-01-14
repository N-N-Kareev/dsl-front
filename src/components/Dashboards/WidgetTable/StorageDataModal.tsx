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
  }, [storageId, databaseId, tableName, columnName]);

  const { storageData } = useAppSelector((state) => state.dashboard);

  const data = storageData?.content.flat();

  return (
    <Modal open={open} onClose={onClose}>
      <Stack
        flexDirection="column"
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          minWidth: "263px",
          maxWidth: "600px",
          minHeight: "100px",
          maxHeight: "392px",
          overflowY: "auto",
          overflowX: "hidden",
          padding: "30px 42px",
          borderRadius: "12px",
          background: "black",
          border: "2.5px solid #3D3AB8",
        }}
        gap="3px"
        className="custom-scroll"
        alignItems="stretch"
      >
        {data?.map((item, index) => (
          <Stack
            key={index}
            alignItems="center"
            justifyContent="center"
            sx={{
              height: "64px",
              width: "100%",
              flexShrink: 0,
              padding: "0 12px",
              background: "#10161C80",
            }}
          >
            <TypographyMontserrat500
              fontSize="14px"
              color="white"
              sx={{
                width: "100%",
                textAlign: "center",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {item}
            </TypographyMontserrat500>
          </Stack>
        ))}
      </Stack>
    </Modal>
  );
};

export default StorageDataModal;
