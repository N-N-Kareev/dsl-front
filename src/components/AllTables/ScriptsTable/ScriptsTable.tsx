"use client";

import {
  TableCellLeft,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Stack, TableBody, TableContainer, TableHead } from "@mui/material";
import { GroupIcon } from "@/public/icons/Group.icon";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { ScriptInterface } from "@/src/store/counter/scriptsSlice";
import { formatedDate, formatedTime } from "@/src/helpers/formatedDate";
import Link from "next/link";

export const ScriptsTable = ({
  departmentId,
  scriptsPageData,
}: {
  departmentId: string;
  scriptsPageData: ScriptInterface[] | null;
}): JSX.Element => {
  return (
    <TableWrapperBox sx={{ width: "calc(100% - 80px)" }}>
      <TableContainer
        sx={{
          width: "calc(100%)",
        }}
      >
        <TableStyled sx={{ borderSpacing: "0", width: "100%" }}>
          <TableHead sx={{ width: "100%" }}>
            <TableRowStyled
              sx={{
                width: "100%",
                height: "44px",
              }}
            >
              <TableCellLeft sx={{ width: "20%" }}>
                <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                  Scripts (Name)
                </TypographyMontserrat500>
              </TableCellLeft>
              <TableCellStyled align="center" sx={{ width: "15%" }}>
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Group
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled align="center" sx={{ width: "15%" }}>
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Started Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled align="center" sx={{ width: "15%" }}>
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Completed Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled align="center" sx={{ width: "15%" }}>
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Modified Date
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled align="center" sx={{ width: "15%" }}>
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Modified By
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align="center"
                sx={{ width: "5%", paddingRight: "50px" }} // Увеличен правый маржин для хедера
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  #instances
                </TypographyMontserrat500>
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>
      <TableContainer
        sx={{
          height: "calc(100vh - 376px)",
          width: "100%",
          overflow: "auto",

          "&::-webkit-scrollbar": {
            width: "4px",
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#D9D9D9",
            borderRadius: "8px",
          },
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0,0,0,.1) transparent",
        }}
      >
        <TableStyled sx={{ width: "100%" }}>
          <TableBody
            sx={{
              width: "100%",
            }}
          >
            {scriptsPageData?.map((scriptItem, index) => {
              return (
                <TableRowStyled
                  key={index}
                  sx={{ height: "64px", width: "100%" }}
                >
                  <TableCellStyled
                    align="left"
                    sx={{
                      width: "20%",
                      overflowX: "clip",
                    }}
                  >
                    <Stack
                      flexDirection={"row"}
                      sx={{
                        width: "100%",
                        justifyContent: "start",
                        alignItems: "center",
                        gap: "8px",
                        paddingLeft: "32px",
                      }}
                    >
                      <GroupIcon />
                      <Link
                        href={sanitizePath(
                          `/create_script/logs?scriptId=${scriptItem.id}&departmentId=${departmentId}`,
                        )}
                        style={{ textDecoration: "none" }}
                      >
                        <TypographyMontserrat500
                          sx={{
                            fontSize: "16px",
                            width: "100%",
                            color: "#4170FF",
                          }}
                          noWrap
                        >
                          {scriptItem.name}
                        </TypographyMontserrat500>
                      </Link>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "15%", paddingRight: "20px" }}
                  >
                    <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                      {scriptItem.groupName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "15%", paddingRight: "20px" }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedDate(scriptItem.createdTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedTime(scriptItem.createdTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "15%", paddingRight: "48px" }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedDate(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedTime(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "15%", paddingRight: "48px" }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedDate(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {formatedTime(scriptItem.lastModifiedTimestamp)}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "15%", paddingRight: "48px" }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      {scriptItem.lastModifiedByName}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                  <TableCellStyled
                    align="center"
                    sx={{ width: "5%", paddingRight: "80px" }} // Увеличен правый маржин
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#4170FF" }}
                    >
                      {scriptItem.instances?.length || 0}
                    </TypographyMontserrat500>
                  </TableCellStyled>
                </TableRowStyled>
              );
            })}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
