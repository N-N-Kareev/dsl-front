"use client";

import { Header } from "@/src/components/Header/Header";

import { WrapperBox, ContentWrapper } from "@/src/styles/muiStyledGlobal";
import { ReactNode, useState } from "react";
import { Stack } from "@mui/material";
import CustomizedSnackbars from "../Snackbar/Snackbar";
import { Sidebar } from "../SidebarTest/Sidebar";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { Modal } from "../Modal/Modal";
import { MainSidebar } from "../SideBarUPD/MainSidebar";

interface MainLayoutProps {
  children: ReactNode;
  pathname: string;
}

export const MainLayout = ({ children, pathname }: MainLayoutProps) => {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const { modalContent } = useAppSelector((state) => state.common);

  const openSearchPath = [
    "/activities",
    "/script_editor",
    "/script_editor/logs",
    "/scripts_library",
    "/my_profile/activities",
  ];

  const useDepartmentMenuPath = [
    "/employee",
    "/general",
    "/scripts",
    "/widgets",
    "/dashboards",
    "/storage_list",
    "/access_settings",
  ];

  const addDepartmentButtonPath = [
    "/general",
    "/dashboards",
    "/employee",
    "/scripts",
    "/widgets",
    "/storage_list",
    "/access_settings",
  ];

  return (
    <WrapperBox>
      {/* <Sidebar
        pathname={pathname}
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      /> */}
      <MainSidebar
        pathname={pathname}
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={openSearchPath.includes(pathname)}
          setBarOpen={setBarOpen}
          useDepartmentMenu={useDepartmentMenuPath.includes(pathname)}
          addDepartmentButton={addDepartmentButtonPath.includes(pathname)}
        />
        <Stack
          flexDirection={"column"}
          sx={{
            height: "calc(100vh - 81px)",
            width: "100%",
          }}
        >
          <CustomizedSnackbars>{children}</CustomizedSnackbars>
        </Stack>
      </ContentWrapper>
      {modalContent ? <Modal>{modalContent}</Modal> : null}
    </WrapperBox>
  );
};
