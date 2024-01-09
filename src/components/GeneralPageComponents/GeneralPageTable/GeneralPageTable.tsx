import { GeneralPageRowInterface } from '@/app/general/interfaces';
import { Cell } from '@/app/general/style';
import { FilterIcon } from '@/public/icons/Filter.icon';
import { IrelandIcon } from '@/public/icons/Ireland.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';

const GeneralPageTable = ({
  generalTableData
}: {
  generalTableData: GeneralPageRowInterface[];
}) => {
  return (
    <TableContainer
      sx={{
        msOverflowStyle: 'none',
        overflow: 'auto',

        '&::-webkit-scrollbar': {
          width: '4px'
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent'
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#D9D9D9',
          borderRadius: '8px'
        },
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(0,0,0,.1) transparent'
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <Cell
              align='left'
              sx={{
                backgroundColor: '#10161C80',
                borderLeft: 'none'
              }}
            >
              <Stack
                direction={'row'}
                sx={{ gap: '14px' }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  Language
                </TypographyMontserrat500>
                <FilterIcon />
              </Stack>
            </Cell>
            <Cell
              align='left'
              sx={{
                backgroundColor: '#10161C80'
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                Country
              </TypographyMontserrat500>
            </Cell>
            <Cell
              align='right'
              sx={{
                backgroundColor: '#10161C80'
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                Jan
              </TypographyMontserrat500>
            </Cell>
            <Cell
              align='right'
              sx={{
                backgroundColor: '#10161C80'
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                Feb
              </TypographyMontserrat500>
            </Cell>
            <Cell
              align='right'
              sx={{
                backgroundColor: '#10161C80',
                borderRight: 'none'
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                Mar
              </TypographyMontserrat500>
            </Cell>
          </TableRow>
        </TableHead>
        <TableBody>
          {generalTableData?.map((item, index) => (
            <TableRow key={index}>
              <Cell
                align='left'
                sx={{ borderLeft: 'none' }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item.language}
                </TypographyMontserrat500>
              </Cell>
              <Cell align='left'>
                <Stack
                  direction={'row'}
                  sx={{ gap: '4px' }}
                >
                  <IrelandIcon />
                  <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                    {item.country}
                  </TypographyMontserrat500>
                </Stack>
              </Cell>
              <Cell align='right'>
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item.jan}
                </TypographyMontserrat500>
              </Cell>
              <Cell align='right'>
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item.feb}
                </TypographyMontserrat500>
              </Cell>
              <Cell
                align='right'
                sx={{ borderRight: 'none' }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item.mar}
                </TypographyMontserrat500>
              </Cell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default GeneralPageTable;
