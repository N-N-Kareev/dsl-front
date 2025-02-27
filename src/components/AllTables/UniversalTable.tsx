import React, { ReactNode, useCallback } from "react";
import {
  TableWrapperBox,
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import {
  TableContainer,
  TableHead,
  TableBody,
  SxProps,
  Box,
} from "@mui/material";

interface Column {
  id: string;
  label: string;
  minWidth?: number;
  align?: "right" | "center" | "left";
  format?: (value: any) => string;
  render?: (value: any, row: any) => ReactNode;
}

interface UniversalTableProps {
  columns: Column[];
  rows: any[];
  rowKey: string;
  sx?: SxProps;
  onSelect?: (row: any) => void;
}

const UniversalTable = React.memo(
  ({ columns, rows, rowKey, sx, onSelect }: UniversalTableProps) => {
    const handleRowClick = useCallback(
      (row: any) => {
        if (onSelect) {
          onSelect(row);
        }
      },
      [onSelect],
    );

    return (
      <TableWrapperBox sx={sx}>
        <TableContainer sx={{ minHeight: 44 }}>
          <TableStyled sx={{ borderSpacing: "0", minHeight: 44 }}>
            <TableHead>
              <TableRowStyled sx={{ minHeight: 44 }}>
                {columns.map((column, index) => (
                  <TableCellStyled
                    // key={column.id}
                    key={index}
                    align={column.align}
                    sx={{
                      minWidth: column.minWidth,
                      pl: column.id === "name" ? "34px" : undefined,
                    }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "white" }}
                    >
                      {column.label}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                ))}
              </TableRowStyled>
            </TableHead>
          </TableStyled>
        </TableContainer>

        <TableContainer
          sx={{
            height: "calc(100vh - 387px)",
            overflow: "auto",
            "&::-webkit-scrollbar": { width: "4px" },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#D9D9D9",
              borderRadius: "8px",
            },
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(0,0,0,.1) transparent",
          }}
        >
          {rows.length === 0 ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <TypographyMontserrat500
                sx={{ fontSize: "16px", color: "#D3D6E7" }}
              >
                No data available
              </TypographyMontserrat500>
            </Box>
          ) : (
            <TableStyled>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRowStyled
                    // key={row[rowKey]}
                    key={index}
                    sx={{
                      height: "64px",
                      cursor: onSelect ? "pointer" : "default",
                    }}
                    onClick={() => handleRowClick(row)}
                  >
                    {columns.map((column, i) => {
                      const value = row[column.id];
                      return (
                        <TableCellStyled
                          // key={column.id}
                          key={i}
                          align={column.align}
                          sx={{ pl: column.id === "name" ? "34px" : undefined }}
                        >
                          {column.render ? (
                            column.render(value, row)
                          ) : (
                            <TypographyMontserrat500
                              sx={{ fontSize: "16px", color: "#D3D6E7" }}
                            >
                              {column.format ? column.format(value) : value}
                            </TypographyMontserrat500>
                          )}
                        </TableCellStyled>
                      );
                    })}
                  </TableRowStyled>
                ))}
              </TableBody>
            </TableStyled>
          )}
        </TableContainer>
      </TableWrapperBox>
    );
  },
);

UniversalTable.displayName = "UniversalTable";

export default UniversalTable;
