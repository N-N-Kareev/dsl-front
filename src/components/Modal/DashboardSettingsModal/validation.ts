import { number, object, string } from 'yup';

export const createDashboardSchema = object().shape({
  name: string().min(2).max(20).required('Name is required'),
  columns: number().min(1).max(25).required('Number of columns is required'),
  rows: number().min(1).max(100).required('Number of rows is required'),
});
