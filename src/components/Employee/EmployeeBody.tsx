import { Stack } from '@mui/system';
import { EmployeeTable } from './Common/EmployeeTableUser';
import { EmployeeRoleList } from './Common/EmployeeRoleList';

export const EmployeeBody = () => {
  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <EmployeeTable />
      <EmployeeRoleList />
    </Stack>
  );
};
