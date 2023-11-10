import { Table, TableContainer, TableHead, TableRow } from '@mui/material';

const DataTable = () => {
  return (
    <TableContainer>
      <Table sx={{ borderCollapse: 'separate', borderSpacing: '0 4px' }}>
        <TableHead>
          <TableRow
            sx={{ backgroundColor: 'rgba(16, 22, 28, 0.5)' }}
          ></TableRow>
        </TableHead>
      </Table>
    </TableContainer>
  );
};

export default DataTable;
