import { Company } from './counter/companySlice';
import { Department } from './counter/departmentsSlice';
import { User } from './counter/userSlice';

export interface State {
  company: Company;
  user: User;
  departments: Department[];
}

export const initialState: State = {
  company: {} as Company,
  user: {} as User,
  departments: []
};
