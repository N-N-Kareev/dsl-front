import { Company } from './counter/companySlice';

export interface State {
  company: Company;
}

export const initialState: State = {
  company: {} as Company
};
