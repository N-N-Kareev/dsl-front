"use client";

import { data } from "@/src/components/FilterModal/constants";
import { Header } from "@/src/components/Header/Header";
import { MyProfileCard } from "@/src/components/MyProfile/MyProfileCard";
import { MyProfileLogs } from "@/src/components/MyProfile/MyProfileLogs";
import { MyProfileNotification } from "@/src/components/MyProfile/MyProfileNotification";
import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";
import { ScriptsTable } from "@/src/components/ScriptsTable/ScriptsTable";
import { ScriptTableRowInterface } from "@/src/components/ScriptsTable/constants";
import { SideBar } from "@/src/components/SideBar/SideBar";
import { WrapperBox, ContentWrapper } from "@/src/styles/muiStyledGlobal";
import { Pagination, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";

export default function MyProfile(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [dataPage, setDataPage] = useState<ScriptTableRowInterface[] | null>(
    null
  );
  const [filter, setFilter] = useState<string>("Deals");
  const [filteredData, setFilteredData] = useState<
    ScriptTableRowInterface[] | []
  >([]);

  useEffect(() => {
    const startIndex = (page - 1) * 8;
    const endIndex = startIndex + 8;
    setDataPage(filteredData.slice(startIndex, endIndex));
  }, [filteredData, page]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} useDepartmentMenu />
        <Box sx={{ height: "90vh", overflowY: "scroll" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "42px 40px 43px 40px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat",
                fontSize: "32px",
                fontWeight: "500",
                color: "#FFFFFF",
              }}
            >
              My profile
            </Typography>
          </Box>
          <MyProfileCard />
          <MyProfileLogs />
          <MyProfileNotification />
        </Box>
      </ContentWrapper>
    </WrapperBox>
  );
}
