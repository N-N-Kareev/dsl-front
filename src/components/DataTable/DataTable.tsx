import { Widget } from '@/app/widgets/interfaces';
import {
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useEffect } from 'react';

const DataTable = ({ pageData }: { pageData: Widget[] }) => {
  // pageData.map((widget, key) => {
  //   console.log(Object.keys(widget));
  // });

  let fieldsNames: string[] = [];
  const getAvaliableFields = () => {
    pageData.map((widget, key) => {
      Object.keys(widget).map((fieldKeyName, key) => {
        if (!fieldsNames.includes(fieldKeyName)) {
          fieldsNames.push(fieldKeyName);
        }
      });
    });
  };

  useEffect(() => {
    getAvaliableFields();
    console.log(fieldsNames);
  }, []);

  return (
    <TableContainer>
      <Table
        sx={{
          borderCollapse: 'separate',
          borderSpacing: '0 4px',
        }}
      >
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: 'rgba(16, 22, 28, 0.5)',
              borderRadius: '6px',
              '&:last-child': { td: { borderBottom: 'none' } },
            }}
          >
            {fieldsNames.map((field, key) => (
              <TableCell sx={{}}></TableCell>
            ))}
          </TableRow>
        </TableHead>
      </Table>
    </TableContainer>
  );
};

export default DataTable;
