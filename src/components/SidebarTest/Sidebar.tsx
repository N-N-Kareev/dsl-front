// "use client";

// import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
// import { Department } from "@/src/store/counter/departmentsSlice";
// import {
//   TypographyMontserrat500,
//   TypographyMontserrat400,
// } from "@/src/styles/muiStyledGlobal";
// import { IconButton } from "@mui/material";
// import { Stack } from "@mui/system";
// import { useState, useEffect, SetStateAction } from "react";
// import { useSelector } from "react-redux";

// import { State } from "@/src/store/initialState";
// import { SidebarSingleElement } from "./SidebarSIngleElement";
// import { SidebarElementsInteraface, SidebarItems } from "./SidebarElements";
// import { getDashboardsForDepartment } from "@/src/requests/getDashboardsForDepartment";
// import { Dashboard } from "@/src/store/counter/dashboardsSlice";
// import { useSearchParams } from "next/navigation";
// import AddDepartmentModal from "../AllModals/AddDepartmentModal/AddDepartmentModal";
// export interface DashboardsWithDepartment {
//   departmentId: string;
//   content: Dashboard[];
// }
// export const Sidebar = ({
//   barOpen,
//   setBarOpen,
//   pathname,
// }: {
//   barOpen: boolean;
//   setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   pathname: string;
// }): JSX.Element => {
//   const departments: Department[] = useSelector(
//     (state: State) => state.departments,
//   );
//   const depParams = useSearchParams();
//   const depId = depParams.get("departmentId");
//   const role = useSelector((state: State) => state.userRole);
//   const [sidebarElements, setSidebarElements] = useState<
//     SidebarElementsInteraface[]
//   >([]);
//   const [dashboardsWithDepartment, setDashboardsWithDepartment] = useState<
//     DashboardsWithDepartment[]
//   >([]);
//   useEffect(() => {
//     setSidebarElements(
//       SidebarItems(departments, dashboardsWithDepartment, role),
//     );
//   }, [departments, dashboardsWithDepartment, role]);
//   console.log("sidebarElements", sidebarElements[8]);
//   useEffect(() => {
//     if (departments) {
//       getDashboardsForDepartment(departments).then((item) => {
//         if (item) {
//           setDashboardsWithDepartment(item);
//         }
//       });
//     }
//   }, [departments]);
//   const [openDepartmentModal, setOpenDepartmentModal] =
//     useState<boolean>(false);
//   const [departmnetDraftId, setDepartmentDraftId] = useState<string | null>(
//     null,
//   );
//   const handleCloseDepartmentModal = () => {
//     setOpenDepartmentModal(false);
//   };
//   if (!departments && !dashboardsWithDepartment && !role) {
//     return <>loading</>;
//   }

//   return (
//     <>
//       <AddDepartmentModal
//         title="Create a new department"
//         openModal={openDepartmentModal}
//         departmnetDraftId={departmnetDraftId}
//         handleCloseModal={handleCloseDepartmentModal}
//       />
//       <Stack
//         flexDirection={"column"}
//         sx={{
//           width: barOpen ? "310px" : "120px",
//           height: "100vh",
//           borderRight: barOpen ? "none" : "1px solid rgba(255, 255, 255, 0.15)",
//         }}
//       >
//         <Stack
//           flexDirection={barOpen ? "row" : "column"}
//           sx={{
//             justifyContent: "space-between",
//             alignItems: barOpen ? "center" : "flex-start",
//             padding: "40.52px 5px 47.16px 30px",
//             width: barOpen ? "271px" : "70px",
//           }}
//         >
//           <Stack
//             flexDirection={barOpen ? "row" : "column"}
//             sx={{
//               justifyContent: "center",
//               alignItems: barOpen ? "center" : "start",
//               gap: barOpen ? "15px" : "8px",
//             }}
//           >
//             <TypographyMontserrat500 sx={{ fontSize: "16px", color: "white" }}>
//               {"DSL"}
//             </TypographyMontserrat500>
//             <Stack
//               flexDirection={"row"}
//               sx={{
//                 justifyContent: "center",
//                 alignItems: "center",
//                 width: "67px",
//                 height: "19.122px",
//                 backgroundColor: "#4170FF",
//               }}
//             >
//               <TypographyMontserrat400
//                 sx={{ fontSize: "16px", color: "black" }}
//               >
//                 {"PANEL"}
//               </TypographyMontserrat400>
//             </Stack>
//           </Stack>

//           <IconButton
//             sx={{
//               position: barOpen ? "" : "absolute",
//               left: barOpen ? "" : "95px",
//               background: barOpen ? "" : "#090e17",
//               width: "35px",
//               height: "35px",
//               padding: "5px",
//               "&:hover": {
//                 background: barOpen ? "" : "#18191c",
//               },
//             }}
//             onClick={() => {
//               setBarOpen(!barOpen);
//             }}
//             disableTouchRipple={true}
//           >
//             <MenuOpenIcon barOpen={barOpen} />
//           </IconButton>
//         </Stack>
//         <Stack
//           flexDirection={"column"}
//           sx={{
//             overflowX: "auto",
//             overflowY: "auto",
//             "&::-webkit-scrollbar": {
//               display: "none",
//             },
//             gap: "1px",
//           }}
//         >
//           {/* {sidebarElements.map((item, index) => (
//             <SidebarSingleElement
//               departmentId={depId}
//               item={item}
//               barOpen={barOpen}
//               key={index}
//               pathname={pathname}
//               setDepartmentDraftId={setDepartmentDraftId}
//               setOpenDepartmentModal={setOpenDepartmentModal}
//             />
//           ))} */}
//         </Stack>
//       </Stack>
//     </>
//   );
// };
