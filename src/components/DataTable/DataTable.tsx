import { Widget } from '@/app/widgets/interfaces';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
} from '@/src/styles/muiStyledGlobal';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { fieldsTest } from './const';

const DataTable = ({ pageData }: { pageData: Widget[] }) => {
  // pageData.map((widget, key) => {
  //   console.log(Object.keys(widget));
  // });

  const [fieldsName, setFieldsName] = useState<string[]>([]);

  const getAvaliableFields = () => {
    let namesCalc: string[] = [];

    pageData.map((widget, key) => {
      Object.keys(widget).map((fieldKeyName, key) => {
        if (!namesCalc.includes(fieldKeyName)) {
          namesCalc.push(fieldKeyName);
        }
      });
    });

    setFieldsName(namesCalc);
  };

  useEffect(() => {
    getAvaliableFields();
    console.log(fieldsName);
  }, []);

  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              {fieldsName.map((field, key) => (
                <TableCellStyled key={key} align="center">
                  {field}
                </TableCellStyled>
              ))}
            </TableRowStyled>
          </TableHead>
          {/* <TableBody></TableBody> */}
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};

export default DataTable;
