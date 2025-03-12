// import { isProduction } from "@/src/helpers/isProduction";
// import { Box, Stack } from "@mui/system";
// import { SidebarElementsInteraface } from "../SideBarUPD/components/SidebarElements";
// import Link from "next/link";
// import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
// import { Dispatch, SetStateAction, useEffect, useState } from "react";
// import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
// import { ArrowRightIcon } from "@mui/x-date-pickers";
// import { Button } from "@mui/material";
// import { sanitizePath } from "@/src/helpers/basePrefix";
// import { createDepartmentDraft } from "@/src/requests/createDepartmentDraft";
// interface SidebarSingleElementProps {
//   item: SidebarElementsInteraface;
//   padding?: number;
//   barOpen: boolean;
//   departmentId: string | null;
//   pathname: string;
//   setOpenDepartmentModal?: Dispatch<SetStateAction<boolean>>;
//   setDepartmentDraftId?: Dispatch<SetStateAction<string | null>>;
// }
// export const SidebarSingleElement = ({
//   item,
//   padding,
//   barOpen,
//   departmentId,
//   pathname,
//   setOpenDepartmentModal,
//   setDepartmentDraftId,
// }: SidebarSingleElementProps) => {
//   const disabledTabs = [
//     "Flowchart",
//     "Document flow",
//     "Documents",
//     "Tasks",
//     "Tags",
//     "Templates",
//     "List of template",
//     "Dashboard 1 (Agreements)",
//     "Dashboard 2 (Transacrion)",
//     "Create a template",
//     "Create storage",
//     "Library",
//   ];

//   useEffect(() => {
//     if (item.title !== "Document flow") {
//       setToggle(false);
//     }

//     if (departmentId === item.deparrmentId) {
//       setToggle(true);
//       return;
//     }
//   }, [departmentId, item]);
//   const [slicedPathName, setSlicedPathName] = useState<string>("");
//   useEffect(() => {
//     if (!isProduction()) {
//       setSlicedPathName(pathname);
//     }

//     if (isProduction()) {
//       setSlicedPathName(pathname.replace("/lowcode", ""));
//     }
//   }, [pathname, item]);
//   const [activeTab, setActiveTab] = useState(false);
//   useEffect(() => {
//     if (slicedPathName) {
//       setActiveTab(
//         item.href === slicedPathName ||
//           item.href === `${slicedPathName}/?departmentId=${departmentId}` ||
//           item.href === `${slicedPathName}?departmentId=${departmentId}`,
//       );
//     }
//   }, [item, slicedPathName, departmentId]);
//   const [toggle, setToggle] = useState(
//     item.title === "Document flow" ? true : false,
//   );
//   return (
//     <>
//       <Stack
//         flexDirection={"column"}
//         sx={{
//           gap: "1px",
//           width: "100%",
//         }}
//       >
//         {item.isDepartment ||
//         item.title === "Create a department" ||
//         item.title === "Document flow" ? (
//           <Button
//             disabled={disabledTabs.includes(item.title)}
//             disableTouchRipple
//             sx={{
//               display: "flex",
//               flexDirection: "row",
//               gap: "10px",
//               justifyContent: "start",
//               width: "100%",
//               height: "100%",
//               padding: "0",
//               color: "white",
//               "&.MuiButtonBase-root:hover": {
//                 bgcolor: "transparent",
//               },
//             }}
//             onClick={() => {
//               if (item.isDepartment) {
//                 setToggle((prev) => !prev);
//                 return;
//               }
//               if (
//                 setOpenDepartmentModal &&
//                 setDepartmentDraftId &&
//                 item.title === "Create a department"
//               ) {
//                 createDepartmentDraft(
//                   setOpenDepartmentModal,
//                   setDepartmentDraftId,
//                 );
//               }
//             }}
//           >
//             <Stack
//               flexDirection={"row"}
//               sx={{
//                 // width: '100%',
//                 gap: "10px",
//                 //   pr: `${padding}px`,
//                 color: "white",
//                 position: "relative",
//                 height: "34px",
//                 justifyContent: "start",
//                 alignItems: "center",
//               }}
//             >
//               <Stack
//                 sx={{
//                   pl: barOpen ? `${padding}px` : "",

//                   height: "100%",
//                   marginLeft: "30px",
//                   alignItems: "center",
//                   flexDirection: "row",
//                   color: "#FFFFFF60",
//                 }}
//               >
//                 {item.icon}
//               </Stack>
//               {barOpen && (
//                 <TypographyMontserrat400
//                   sx={{
//                     fontSize: "16px",
//                     color:
//                       item.title === "Document flow" ? "#FFFFFF80" : "#FFFFFF",
//                     textTransform: "none",
//                     whiteSpace: "nowrap",
//                     maxWidth: "200px",
//                   }}
//                   noWrap
//                 >
//                   {item.title}
//                 </TypographyMontserrat400>
//               )}
//             </Stack>
//             {item.isDepartment && (
//               <>{toggle ? <ArrowUpIcon /> : <ArrowRightIcon />}</>
//             )}
//           </Button>
//         ) : (
//           <Link
//             href={
//               item.href.includes("departmentId")
//                 ? sanitizePath(`${item.href}`)
//                 : sanitizePath(`${item.href}?departmentId=${departmentId}`)
//             }
//             aria-disabled={item.href === "/404"}
//             tabIndex={item.href === "/404" ? -1 : undefined}
//             style={{
//               textDecoration: "none",
//               cursor: disabledTabs.includes(item.title) ? "default" : "pointer",
//               pointerEvents: item.href === "/404" ? "none" : "auto",
//             }}
//           >
//             <Stack
//               flexDirection={"row"}
//               sx={{
//                 width: "100%",
//                 gap: "10px",
//                 //   pr: `${padding}px`,
//                 background:
//                   barOpen && activeTab ? "rgba(42, 43, 107, 0.6)" : "",

//                 position: "relative",
//                 height: "34px",
//                 justifyContent: "start",
//                 alignItems: "center",
//                 "&::before": activeTab
//                   ? {
//                       content: '""',
//                       position: "absolute",
//                       top: 0,
//                       left: 0,
//                       width: "8px",
//                       height: "34px",
//                       background: "#2A2B6B",
//                     }
//                   : {},
//               }}
//             >
//               <Stack
//                 sx={{
//                   pl: barOpen ? `${padding}px` : "",

//                   height: "100%",
//                   marginLeft: "30px",
//                   alignItems: "center",
//                   flexDirection: "row",
//                   color: "#FFFFFF60",
//                 }}
//               >
//                 {item.icon}
//               </Stack>
//               {barOpen && (
//                 <TypographyMontserrat400
//                   sx={{
//                     fontSize: "16px",
//                     color: item.href === "/404" ? "#FFFFFF70" : "#FFFFFF",
//                     textTransform: "none",
//                     whiteSpace: "nowrap",
//                     maxWidth: "200px",
//                   }}
//                   noWrap
//                 >
//                   {item.title}
//                 </TypographyMontserrat400>
//               )}
//             </Stack>
//           </Link>
//         )}
//       </Stack>

//       {toggle &&
//         item.children?.map((item, index) => (
//           <SidebarSingleElement
//             pathname={pathname}
//             padding={40}
//             item={item}
//             key={index}
//             barOpen={barOpen}
//             departmentId={departmentId}
//             setOpenDepartmentModal={setOpenDepartmentModal}
//             setDepartmentDraftId={setDepartmentDraftId}
//           />
//         ))}
//     </>
//   );
// };
