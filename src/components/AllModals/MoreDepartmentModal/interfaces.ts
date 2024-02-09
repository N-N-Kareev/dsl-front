import { Department } from '@/src/store/counter/departmentsSlice';
import { Dispatch, SetStateAction } from 'react';

export interface Props {
  departmentId: string | null;
  setOpenAddDepartmentModal: Dispatch<SetStateAction<boolean>>;
  setOpenEditDepartmentModal: Dispatch<SetStateAction<boolean>>;
  setDepartmnetDraftId: Dispatch<SetStateAction<string | null>>;
  deletable: boolean;
  departments: Department[];
  setDepartmentId: React.Dispatch<React.SetStateAction<string | null>>;
}
