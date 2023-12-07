'use client';

import { FilterIcon } from '@/public/icons/Filter.icon';
import { GeneralSubHeader } from '@/src/components/GeneralSubHeader/GeneralSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  ContentWrapper,
  TableStyled,
  WrapperBox
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { useState } from 'react';
import { tableData } from './constants';
import { IrelandIcon } from '@/public/icons/Ireland.icon';
import { Cell } from './style';

export default function GeneralPage(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setOpenBar={setOpenBar}
          useDepartmentMenu={true}
        />
        <GeneralSubHeader
          name='Nikita'
          companyName='RedLight'
        />
        <Grid
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            width: '100%',
            height: '100%',
            padding: '0 40px',
            paddingBottom: '53px',
            gap: '7px'
          }}
        >
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '1fr 1fr',
              width: '100%',
              height: '100%',
              gap: '4px'
            }}
          >
            <Box
              sx={{
                // width: "100%",
                height: '100%',
                backgroundColor: '#10161C80',
                borderRadius: '12px'
              }}
            ></Box>
            <Stack
              direction={'column'}
              sx={{
                width: '100%',
                // height: "100%",
                backgroundColor: '#10161C80',
                borderRadius: '12px',
                alignItems: 'center'
              }}
            >
              <Stack
                direction={'row'}
                sx={{
                  width: '100%',
                  padding: '14px 0 6px 0',
                  justifyContent: 'center'
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
                  Table
                </TypographyMontserrat500>
              </Stack>
              <TableContainer>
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
                    {tableData?.map((item, index) => (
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
            </Stack>
          </Grid>
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '1fr 1fr',
              width: '100%',
              height: '100%',
              gap: '4px'
            }}
          >
            <Stack
              direction={'column'}
              sx={{
                width: '100%',
                // height: "100%",
                backgroundColor: '#10161C80',
                borderRadius: '12px',
                alignItems: 'center'
              }}
            >
              {/* <Stack
								direction={"row"}
								sx={{
									width: "100%",
									padding: "14px 0 6px 0",
									justifyContent: "center",
								}}
							>
								<TypographyMontserrat500 sx={{ fontSize: "20px" }}>
									Table
								</TypographyMontserrat500>
							</Stack> */}
            </Stack>
            <Box
              sx={{
                width: '100%'
                //  height: "100%"
              }}
            ></Box>
          </Grid>
        </Grid>
      </ContentWrapper>
    </WrapperBox>
  );
}
///
