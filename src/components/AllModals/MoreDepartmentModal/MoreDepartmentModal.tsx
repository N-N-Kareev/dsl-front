"use client";

import { Stack } from "@mui/system";
import { Props } from "./interfaces";
import { ModalItemWorking } from "../ProfileModal/style";
import { data } from "./constants";
import { createDepartmentDraft } from "@/src/requests/createDepartmentDraft";
import { store } from "@/src/store/store";
import { deleteDepartmentAction } from "@/src/store/actions/deleteDepartmentAction";
import { useRouter } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";

export const MoreDepartmentModal = ({
  departmentId,
  setOpenAddDepartmentModal,
  setOpenEditDepartmentModal,
  setDepartmnetDraftId,
  deletable,
  setDepartmentId,
  departments,
}: Props): JSX.Element => {
  const router = useRouter();
  return (
    <Stack
      sx={{
        padding: "12px 6px",
        backgroundColor: "rgba(16, 22, 28)",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        borderRadius: "10px",
        width: "120px",
      }}
    >
      {data.map((item, index) => (
        <ModalItemWorking
          key={index}
          selected={false}
          onClick={() => {
            if (item === "Add") {
              createDepartmentDraft(
                setOpenAddDepartmentModal,
                setDepartmnetDraftId,
              );
            }
            if (item === "Edit" && departmentId) {
              createDepartmentDraft(
                setOpenEditDepartmentModal,
                setDepartmnetDraftId,
                departmentId,
              );
            }

            if (item === "Delete" && deletable && departmentId) {
              setDepartmentId("");
              router.push(
                sanitizePath(
                  `${window.location.pathname}?departmentId=${departments[0]?.id}`,
                ),
              );
              store.dispatch(deleteDepartmentAction(departmentId));
            }
          }}
        >
          {item}
        </ModalItemWorking>
      ))}
    </Stack>
  );
};
