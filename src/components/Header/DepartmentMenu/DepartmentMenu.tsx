"use client";

import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import { Department } from "@/src/store/counter/departmentsSlice";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Avatar, Button, Menu, Stack } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { sanitizePath } from "@/src/helpers/basePrefix";
const privateWritePath = [
  "/scripts",
  "/widgets",
  "/dashboards",
  "/create_widget",
  "/create_script",
];

const DepartmentMenu = ({
  departments,
  departmentId,
  setDepartmentId,
}: {
  departments: Department[];
  departmentId: string | null;
  setDepartmentId: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);
  const [path, setPath] = useState<string | null>(null);
  const openMenu = Boolean(anchorElMenu);

  const searchParams = useSearchParams();

  useEffect(() => {
    setPath(window.location.pathname);
    setDepartmentId(searchParams.get("departmentId"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const [menuOption, setMenuOption] = useState<string | undefined>("");
  const [optionLogoUrl, setOptionLogoUrl] = useState<string>("");

  useEffect(() => {
    if (departmentId) {
      const activeOption = departments.find((item) => item.id === departmentId);
      if (activeOption?.logoUrl) {
        setOptionLogoUrl(activeOption?.logoUrl);
      } else {
        setOptionLogoUrl("");
      }
      setMenuOption(activeOption?.name);
    } else {
      if (departments[0]?.logoUrl) {
        setOptionLogoUrl(departments[0].logoUrl);
      } else {
        setOptionLogoUrl("");
      }
      setMenuOption(departments[0]?.name);
    }
  }, [departmentId, departments, path]);

  useEffect(() => {
    if (path === "/employee" || path === "/access_settings") {
      if (!departmentId && departments) {
        const id = departments[0]?.id;
        router.push(sanitizePath(`${path}?departmentId=${id}`));
      }
    }
  }, [path, departmentId, departments]);

  const router = useRouter();

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElMenu(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorElMenu(null);
  };
  const userRole = useSelector((state: State) => state.userRole);

  const accessWritePath = departments.filter((item) => {
    if (userRole.name === "Administrator") return true;
    const hasRole = userRole.departmentDataAccess.find(
      (roleItem) => roleItem.id === item.id && roleItem.access === "WRITE",
    );
    return hasRole;
  });

  return (
    <Stack sx={{ height: "44px" }}>
      <Button
        id="optionsWidgetsMenu-btn"
        onClick={handleMenuOpen}
        aria-controls={openMenu ? "optionsWidgetsMenu-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={openMenu ? "true" : undefined}
        disableTouchRipple={true}
        sx={{
          height: "100%",
          width: "250px",
          backgroundColor: "#10161C66",
          borderRadius: "4px",
          alignItems: "center",
          padding: "0 18px",
          justifyContent: "space-between",
          "&:hover": { cursor: "pointer" },
          marginRight: "5px",
        }}
      >
        <Stack flexDirection={"row"} sx={{ gap: "8px" }}>
          {optionLogoUrl ? (
            <Avatar src={optionLogoUrl} sx={{ width: 20, height: 20 }} />
          ) : (
            <Box
              sx={{
                height: "18px",
                width: "18px",
                backgroundColor: "#D9D9D9",
                borderRadius: "9px",
              }}
            />
          )}

          <TypographyMontserrat500
            noWrap
            sx={{
              alignItems: "flex-start",
              fontSize: "14px",
              textTransform: "initial",
              maxWidth: "175px",
            }}
          >
            {menuOption}
          </TypographyMontserrat500>
        </Stack>

        <Box sx={{ display: "flex" }}>
          <OptionsOpenIcon />
        </Box>
      </Button>
      <Menu
        id="optionsWidgetsMenu-menu"
        anchorEl={anchorElMenu}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={openMenu}
        onClose={handleMenuClose}
        slotProps={{
          paper: {
            sx: {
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
            },
          },
        }}
        MenuListProps={{ "aria-labelledby": "optionsWidgetsMenu-btn" }}
        sx={{
          "& .MuiPaper-root": {
            backgroundColor: "#2c3138",
            width: "250px",
            maxHeight: "140px",
            borderRadius: "4px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          },

          fontStyle: "",
        }}
        elevation={0}
      >
        {departments.map((department) => (
          <OptionsMenuItem
            key={department.id}
            sx={{ height: "34px" }}
            onClick={() => {
              if (path) {
                setMenuOption(department.name);
                if (department.logoUrl) {
                  setOptionLogoUrl(department.logoUrl);
                }
                if (
                  privateWritePath.includes(path) &&
                  !accessWritePath.find((item) => item.id === department.id)
                ) {
                  router.push(
                    sanitizePath(`/storage_list?departmentId=${department.id}`),
                  );
                  handleMenuClose();
                  return;
                }
                router.push(
                  sanitizePath(`${path}?departmentId=${department.id}`),
                );
                handleMenuClose();
              }
            }}
          >
            {department.logoUrl ? (
              <Avatar
                src={department?.logoUrl}
                sx={{ width: 20, height: 20 }}
              />
            ) : (
              <Box
                sx={{
                  height: "18px",
                  width: "18px",
                  backgroundColor: "#D9D9D9",
                  borderRadius: "9px",
                }}
              />
            )}
            <TypographyMontserrat500 noWrap sx={{ fontSize: "14px" }}>
              {department.name}
            </TypographyMontserrat500>
          </OptionsMenuItem>
        ))}
      </Menu>
    </Stack>
  );
};

export default DepartmentMenu;
