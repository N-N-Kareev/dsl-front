import { Dispatch, SetStateAction } from "react";

export interface Props {
  departmentId: string | null;
  setOpenAddDepartmentModal:Dispatch<SetStateAction<boolean>>;
  setOpenEditDepartmentModal: Dispatch<SetStateAction<boolean>>;
  setDepartmnetDraftId:Dispatch<SetStateAction<string | null>>;
  deletable: boolean
}
