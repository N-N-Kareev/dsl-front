import { Button } from '@mui/material';

interface Props {
  role: string;
}

export const EmployeeEditRole = ({ role }: Props) => {
  return (
    <>
      <Button>{role}</Button>
    </>
  );
};
