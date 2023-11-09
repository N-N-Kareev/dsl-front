'use client';

import { useEffect, useState } from "react";

import { Box, Button, IconButton, Link, Pagination, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, ThemeProvider, Typography } from "@mui/material";

import { Data } from "./interfaces";
import { data, theme } from "./constants";

import { PlusIcon } from "@/public/icons/Plus.icon";
import { TextIcon } from "@/public/icons/Text.icon";
import { FilterIcon } from "@/public/icons/Filter.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { QuestionIcon } from "@/public/icons/Question.icon";

import { GridModal } from "@/src/components/GridModal/GridModal";
import { FilterModal } from "@/src/components/FilterModal/FilterModal";
import { HeaderDashboard } from "@/src/components/HeaderDashboard/HeaderDashboard";
import { SideBarDashboard } from "@/src/components/SideBarDashboard/SideBarDashboard"
import { DescriptionModal } from "@/src/components/DescriptionModal/DescriptionModal";

import { style } from "./style"

export default function ListOfDashboards(): JSX.Element {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<boolean>(false);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Data[] | null>(null);
  const [filteredData, setFilteredData] = useState<Data[] | []>([]);
  const [openedGridIndex, setOpenedGridIndex] = useState<number | null>(null);
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<number | null>(null);

  useEffect(() => {
    setFilteredData(data.filter((item) => item.group === filter));
  }, [filter]);

  useEffect(() => {
    setDataPage(page === 1 ? filteredData.slice(page - 1, page + 9) : filteredData.slice((page - 1) * 10, page + 9));
  }, [filteredData]);


  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    setDataPage(value === 1 ? filteredData.slice(value - 1, value + 9) : filteredData.slice((value - 1) * 10, value * 10));
  };

  const handleOpen = () => setOpen(true);

  const handleGridOpen = (index: number) => {
    setOpenedGridIndex(index);
  };

  const handleGridClose = () => {
    setOpenedGridIndex(null);
  };

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  }

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  }

  return (
    <Box sx={style.wrapper}>
      <SideBarDashboard />
      <Box sx={style.contentWrapper}>
        <HeaderDashboard />
        <Box sx={style.wrapperHead}>
          <Typography sx={style.title}>
            Dashboard
          </Typography>
          <Box sx={style.buttonsWrapper}>
            <Button
              onClick={handleOpen}
              disableTouchRipple={true}
              sx={style.filterButton}
            >
              <Box sx={style.iconWrapper}>
                <FilterIcon />
                <ArrowUpIcon />
              </Box>
            </Button>
            <IconButton
              sx={style.plusButton}
              disableTouchRipple={true}
            >
              <PlusIcon />
            </IconButton>
          </Box>
          <FilterModal
            open={open}
            filter={filter}
            setOpen={setOpen}
            setFilter={setFilter}
          />
        </Box>
        <Box sx={style.wrapperTable}>
          <TableContainer>
            <Table sx={style.table}>
              <TableHead>
                <TableRow sx={style.tableRow}>
                  <TableCell
                    sx={{ ...style.tableCellLeft, ...style.text }}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Description
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Created date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Modified date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Modified by
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Group
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ ...style.tableCell, ...style.text }}
                  >
                    Grid
                  </TableCell>
                  <TableCell
                    sx={{ ...style.tableCellRight, ...style.text }}
                    align="center"
                  >
                    Number of  widgets
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {
                  dataPage?.map((row: any, index: number) => (
                    <TableRow
                      key={index}
                      sx={style.tableRow}
                    >
                      <TableCell sx={style.tableCell}>
                        <Link sx={style.name}>
                          {row.name}
                        </Link>
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={style.tableCell}
                      >
                        <IconButton
                          disableTouchRipple={true}
                          sx={style.descriptionButton}
                          onClick={() => {
                            handleDescriptionOpen(index);
                          }}
                        >
                          <TextIcon />
                        </IconButton>
                        {
                          openedDescriptionIndex === index && (
                            <DescriptionModal
                              openDescriptionModal={true}
                              handleDescriptionModal={handleDescriptionClose}
                            />
                          )
                        }
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        {row.createdDate}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        {row.modifiedDate}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        {row.modifiedBy}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        {row.group}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        <Box sx={style.grid}>
                          <Box sx={style.number}>
                            {row.grid.x}
                          </Box>
                          x
                          <Box sx={style.number}>
                            {row.grid.y}
                          </Box>
                          <IconButton
                            onClick={() => {
                              handleGridOpen(index);
                            }}
                            sx={style.questionButton}
                            disableTouchRipple={true}
                          >
                            <QuestionIcon />
                          </IconButton>
                          {
                            openedGridIndex === index && (
                              <GridModal
                                x={row.grid.x}
                                y={row.grid.y}
                                openGridModal={true}
                                handleGridModal={handleGridClose}
                              />
                            )
                          }
                        </Box>
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ ...style.tableCell, ...style.text }}
                      >
                        <Box sx={style.grid}>
                          <Box sx={{ ...style.number }}>
                            {row.numberOfWidgets}
                          </Box>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box sx={style.paginationWrapper}>
          <ThemeProvider theme={theme}>
            <Pagination
              count={Math.ceil(filteredData.length / 10)}
              variant="outlined"
              shape="rounded"
              sx={style.pagination}
              onChange={handleChange}
            />
          </ThemeProvider>
        </Box>
      </Box>
    </Box>
  )
}