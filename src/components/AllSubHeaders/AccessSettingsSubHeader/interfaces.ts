import { Access, Role } from '@/src/store/counter/roleSlice';

export interface UpdatedRole {
  name: string;
  departmentAccess?: boolean;
  dashboardAccess?: boolean;
  departmentDataAccess?: Access[] | null;
  dashboardDataAccess?: Access[] | null;
  widgetDataAccess?: Access[] | null;
}

export interface Props {
  companyName: string;
  activeRole: Role;
  updatedRole: UpdatedRole;
}
