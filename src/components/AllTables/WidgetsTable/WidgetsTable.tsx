"use client";

import { TextIcon } from "@/public/icons/Text.icon";
import {
  GridBox,
  NumberBox,
  SmallIconButton,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import {
  Popover,
  Stack,
  TableBody,
  TableContainer,
  TableHead,
} from "@mui/material";
import { useState } from "react";
import { ChartOutlinedIcon } from "@/public/icons/widgets/ChartOutlined.icon";
import { QuestionIcon } from "@/public/icons/Question.icon";
import { DescriptionModal } from "../../AllModals/DescriptionModal/DescriptionModal";
import { CustomTooltip } from "@/src/styles/muiTooltipStyles";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { WidgetTemplate } from "@/src/store/counter/widgetTemplatesSlice";
import { formatedDate, formatedTime } from "@/src/helpers/formatedDate";
import Link from "next/link";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";
import { useRouter } from "next/navigation";

const WidgetsTable = ({
  pageData,
  departmentId,
}: {
  pageData: WidgetTemplate[] | null;
  departmentId: string;
}) => {
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  const [modalPosition, setModalPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [openedConfigurationIndex, setOpenedConfigurationIndex] = useState<
    number | null
  >(null);

  const router = useRouter();

  const handleConfigurationOpen = (
    index: number,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setModalPosition({ top: rect.bottom, left: rect.left });
    setOpenedConfigurationIndex(index);
  };

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };

  const modalButtons = [
    { title: "Remove", method: () => {} },
    {
      title: "Open Constructor",
      method: (departmentId: string, widgetTemplateId: string) => {
        router.push(
          sanitizePath(
            `/widget_configuration?departmentId=${departmentId}&widgetTemplateId=${widgetTemplateId}`,
          ),
        );
      },
    },
  ];

  return (
    <TableWrapperBox>
      <TableContainer
        sx={{
          width: "calc(100%)",
        }}
      >
        <TableStyled sx={{ borderSpacing: "0" }}>
          <TableHead>
            <TableRowStyled sx={{ height: "44px" }}>
              <TableCellLeft
                sx={{
                  textTransform: "initial",
                  width: "15%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Name"}
                </TypographyMontserrat500>
              </TableCellLeft>
              <TableCellStyled
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "17%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Created date"}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "17%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Modified date"}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "15%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  Configuration
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellStyled
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "12%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Description"}
                </TypographyMontserrat500>
              </TableCellStyled>

              <TableCellStyled
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "12%",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Group"}
                </TypographyMontserrat500>
              </TableCellStyled>
              <TableCellRight
                align="center"
                sx={{
                  textTransform: "initial",
                  width: "12%",
                  pl: "0",
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  {"Components"}
                </TypographyMontserrat500>
              </TableCellRight>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>
      <TableContainer
        sx={{
          height: "calc(100vh - 387px)",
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
        <TableStyled>
          <TableBody>
            {pageData?.map((row, key) => (
              <TableRowStyled key={key}>
                <TableCellStyled
                  sx={{ width: "15%", height: "64px", maxWidth: "150px" }}
                >
                  <Stack
                    flexDirection={"row"}
                    sx={{
                      alignItems: "center",
                      gap: "12px",
                      marginLeft: "25px",
                    }}
                  >
                    <ChartOutlinedIcon className="text-white" />
                    <Link
                      href={sanitizePath(
                        `/edit_widget?widgetTemplateId=${row.id}&departmentId=${departmentId}`,
                      )}
                      style={{ textDecoration: "none" }}
                    >
                      <TypographyMontserrat500
                        sx={{
                          fontSize: "16px",
                          width: "100%",
                          color: "white",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          maxWidth: "150px",
                        }}
                        noWrap
                      >
                        {row.name}
                      </TypographyMontserrat500>
                    </Link>
                    <CustomTooltip
                      title="Виджет с бар-чартами (данные статичны)"
                      placement="right"
                    >
                      <Stack sx={{ "&:hover": { cursor: "pointer" } }}>
                        <QuestionIcon />
                      </Stack>
                    </CustomTooltip>
                  </Stack>
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "17%", height: "64px" }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: "16px", color: "#D3D6E7" }}
                  >
                    {formatedDate(row.createdTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{ fontSize: "16px", color: "#D3D6E7" }}
                  >
                    {formatedTime(row.createdTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "17%", height: "64px" }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: "16px", color: "#D3D6E7" }}
                  >
                    {formatedDate(row.lastModifiedTimestamp)}
                  </TypographyMontserrat500>
                  <TypographyMontserrat500
                    sx={{ fontSize: "16px", color: "#D3D6E7" }}
                  >
                    {formatedTime(row.lastModifiedTimestamp)}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "15%", height: "64px" }}
                >
                  <LightBlueIconButton
                    disableTouchRipple={true}
                    onClick={(event: React.MouseEvent<HTMLElement>) => {
                      handleConfigurationOpen(key, event);
                    }}
                  >
                    <TypographyMontserrat500
                      sx={{ fontSize: "16px", color: "#D3D6E7" }}
                    >
                      ...
                    </TypographyMontserrat500>
                  </LightBlueIconButton>
                  {openedConfigurationIndex === key && modalPosition && (
                    <Popover
                      open={true}
                      onClose={() => setOpenedConfigurationIndex(null)}
                      PaperProps={{
                        sx: {
                          backgroundColor: "transparent",
                        },
                      }}
                      style={{
                        position: "absolute",
                        top: modalPosition.top,
                        left: modalPosition.left,
                        zIndex: 1000,
                      }}
                    >
                      <Stack
                        flexDirection={"column"}
                        sx={{
                          width: "286px",
                          padding: "12px 6px",
                          borderRadius: "10px",
                          backgroundColor: "rgba(16, 22, 28)",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                        }}
                      >
                        {modalButtons.map((item, index) => (
                          <ModalItemWorking
                            selected={false}
                            key={index}
                            onClick={() => item.method(departmentId, row.id)}
                            sx={{
                              cursor: "pointer",
                              p: "10px 0px 10px 24px",
                              textTransform: "capitalize",
                            }}
                          >
                            <TypographyMontserrat500
                              noWrap
                              sx={{ fontSize: "14px", lineHeight: 1 }}
                            >
                              {item.title}
                            </TypographyMontserrat500>
                          </ModalItemWorking>
                        ))}
                      </Stack>
                    </Popover>
                  )}
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "12%", height: "64px" }}
                >
                  <SmallIconButton
                    disableTouchRipple={true}
                    onClick={() => {
                      handleDescriptionOpen(key);
                    }}
                  >
                    <TextIcon />
                  </SmallIconButton>
                  {openedDescriptionIndex === key && (
                    <DescriptionModal
                      title={row.description}
                      openDescriptionModal={true}
                      handleDescriptionModal={handleDescriptionClose}
                    />
                  )}
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "12%", height: "64px" }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: "16px", color: "#D3D6E7" }}
                  >
                    {row.groupName}
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  align="center"
                  sx={{ width: "12%", height: "64px" }}
                >
                  <GridBox>
                    <NumberBox>{row.componentCount}</NumberBox>
                  </GridBox>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};

export default WidgetsTable;
