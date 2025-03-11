// 'use client';

// import { isProduction } from '@/src/helpers/isProduction';
// import { TypographyMontserrat400 } from '@/src/styles/muiStyledGlobal';
// import { Button, Stack } from '@mui/material';
// import { SidebarElementInterface } from './interfaces';
// import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
// import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
// import { useEffect, useState } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { sanitizePath } from '@/src/helpers/basePrefix';
// import AddDepartmentModal from '../AllModals/AddDepartmentModal/AddDepartmentModal';
// import { createDepartmentDraft } from '@/src/requests/createDepartmentDraft';

// export const SidebarSingleElement = ({
//   sidebarElement,
//   barOpen,
//   setBarOpen,
//   pathname
// }: {
//   sidebarElement: SidebarElementInterface;
//   barOpen: boolean;
//   setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   pathname: string;
// }) => {
//   const disabledTabs = [
//     'Flowchart',
//     'Document flow',
//     'Documents',
//     'Tasks',
//     'Tags',
//     'Templates',
//     'List of template',
//     'Dashboard 1 (Agreements)',
//     'Dashboard 2 (Transacrion)',
//     'Create a template',
//     'Create storage',
//     'Library'
//   ];
//   const [openDepartmentModal, setOpenDepartmentModal] =
//     useState<boolean>(false);
//   const [departmnetDraftId, setDepartmentDraftId] = useState<string | null>(
//     null
//   );
//   const handleCloseDepartmentModal = () => {
//     setOpenDepartmentModal(false);
//   };

//   const [containsTree, setContainsTree] = useState<boolean>(
//     sidebarElement.subElements.length > 0
//   );
//   const depParams = useSearchParams();
//   const depId = depParams.get('departmentId');
//   const [slicedPathName, setSlicedPathName] = useState<string>('');

//   useEffect(() => {
//     setContainsTree(sidebarElement.subElements.length > 0);
//   }, []);

//   useEffect(() => {
//     if (sidebarElement.department && depId) {
//       sidebarElement.id === depId
//         ? (sidebarElement.opened = true)
//         : (sidebarElement.opened = false);
//       setExpanded(
//         containsTree
//           ? sidebarElement.opened !== undefined && sidebarElement.opened
//           : null
//       );
//     }
//   }, [depParams]);
//   const [expanded, setExpanded] = useState<boolean | null>(
//     !!containsTree
//       ? sidebarElement.opened !== undefined && sidebarElement.opened
//       : null
//   );

//   const toggleExpanded = (currentExpand: boolean) => {
//     if (!currentExpand) {
//       setExpanded(true);
//     } else {
//       setExpanded(false);
//     }
//   };
//   const router = useRouter();

//   useEffect(() => {
//     if (!isProduction()) {
//       setSlicedPathName(pathname);
//     }

//     if (isProduction()) {
//       setSlicedPathName(pathname.replace('/lowcode', ''));
//     }
//   }, [pathname, sidebarElement]);

//   const [activePoint, setActivePoint] = useState<boolean>(
//     sidebarElement.path === slicedPathName ||
//       sidebarElement.path === `${slicedPathName}/?departmentId=${depId}`
//   );

//   useEffect(() => {
//     if (slicedPathName) {
//       setActivePoint(
//         sidebarElement.path === slicedPathName ||
//           sidebarElement.path === `${slicedPathName}/?departmentId=${depId}`
//       );
//     }
//   }, [sidebarElement, slicedPathName, depId]);

//   return (
//     <Stack
//       flexDirection={'column'}
//       sx={{
//         gap: '1px',
//         width: '100%'
//       }}
//     >
//       <AddDepartmentModal
//         title='Create a new department'
//         openModal={openDepartmentModal}
//         departmnetDraftId={departmnetDraftId}
//         handleCloseModal={handleCloseDepartmentModal}
//       />

//       {barOpen ? (
//         <Stack
//           flexDirection={'row'}
//           sx={{
//             justifyContent: 'start',
//             height: '34px'
//           }}
//         >
//           <Stack
//             flexDirection={'row'}
//             sx={{
//               position: 'relative',
//               height: '34px',
//               justifyContent: 'start',
//               alignItems: 'center',
//               '&::before': activePoint
//                 ? {
//                     content: '""',
//                     position: 'absolute',
//                     top: 0,
//                     left: 0,
//                     width: '8px',
//                     height: '34px',
//                     background: '#2A2B6B'
//                   }
//                 : {}
//             }}
//           ></Stack>
//           <Stack
//             flexDirection={'row'}
//             sx={{
//               position: 'relative',
//               alignItems: 'center',
//               width: '100%',
//               height: '100%',
//               '&::before': activePoint
//                 ? {
//                     content: '""',
//                     position: 'absolute',
//                     left: 0,
//                     width: barOpen ? '310px' : '120px',
//                     height: '34px',
//                     background: 'rgba(42, 43, 107, 0.6)'
//                   }
//                 : {},
//               gap: '10px'
//             }}
//           >
//             <Button
//               disabled={disabledTabs.includes(sidebarElement.title)}
//               sx={{
//                 display: 'flex',
//                 flexDirection: 'row',
//                 gap: '10px',
//                 justifyContent: 'start',
//                 width: '100%',
//                 height: '100%',
//                 padding: '0',
//                 '&.MuiButtonBase-root:hover': {
//                   bgcolor: 'transparent'
//                 },

//                 cursor: disabledTabs.includes(sidebarElement.title)
//                   ? 'default'
//                   : 'pointer',
//                 paddingLeft:
//                   sidebarElement.position === 1
//                     ? 0
//                     : sidebarElement.position === 3
//                       ? '68px'
//                       : '40px'
//               }}
//               disableTouchRipple
//               onClick={
//                 sidebarElement.title === 'Create a department'
//                   ? () => {
//                       createDepartmentDraft(
//                         setOpenDepartmentModal,
//                         setDepartmentDraftId
//                       );
//                     }
//                   : expanded !== null
//                     ? () => {
//                         toggleExpanded(expanded);
//                       }
//                     : () => {
//                         sidebarElement.path !== '/404'
//                           ? sidebarElement.path.includes('departmentId')
//                             ? router.push(
//                                 sanitizePath(`${sidebarElement.path}`)
//                               )
//                             : router.push(
//                                 sanitizePath(
//                                   `${sidebarElement.path}?departmentId=${depId}`
//                                 )
//                               )
//                           : {};
//                       }
//               }
//             >
//               <Stack
//                 sx={{
//                   height: '100%',
//                   marginLeft: '30px',
//                   alignItems: 'center',
//                   flexDirection: 'row',
//                   color: '#FFFFFF60'
//                 }}
//               >
//                 {sidebarElement.icon}
//               </Stack>
//               <TypographyMontserrat400
//                 sx={{
//                   fontSize: '16px',
//                   color: disabledTabs.includes(sidebarElement.title)
//                     ? '#FFFFFF80'
//                     : '#FFFFFF',
//                   textTransform: 'none',
//                   whiteSpace: 'nowrap',
//                   maxWidth: '200px'
//                 }}
//                 noWrap
//               >
//                 {sidebarElement.title}
//               </TypographyMontserrat400>
//               {sidebarElement.title !== 'Document flow' && expanded !== null ? (
//                 expanded ? (
//                   <ArrowUpIcon />
//                 ) : (
//                   <ArrowRightIcon />
//                 )
//               ) : null}
//             </Button>
//           </Stack>
//         </Stack>
//       ) : (
//         <Stack
//           flexDirection={'row'}
//           sx={{
//             justifyContent: 'start',
//             height: '34px'
//           }}
//         >
//           <Stack
//             flexDirection={'row'}
//             sx={{
//               position: 'relative',
//               height: '34px',
//               justifyContent: 'start',
//               alignItems: 'center',
//               '&::before': activePoint
//                 ? {
//                     content: '""',
//                     position: 'absolute',
//                     top: 0,
//                     left: 0,
//                     width: '8px',
//                     height: '34px',
//                     background: '#2A2B6B'
//                   }
//                 : {}
//             }}
//           ></Stack>
//           <Stack
//             flexDirection={'row'}
//             sx={{
//               position: 'relative',
//               alignItems: 'center',
//               width: '100%',
//               height: '100%',
//               '&::before': activePoint
//                 ? {
//                     content: '""',
//                     position: 'absolute',
//                     left: 0,
//                     width: barOpen ? '310px' : '120px',
//                     height: '34px'
//                   }
//                 : {},
//               gap: '10px'
//             }}
//           >
//             <Button
//               sx={{
//                 display: 'flex',
//                 flexDirection: 'row',
//                 gap: '10px',
//                 justifyContent: 'start',
//                 width: '100%',
//                 height: '100%',
//                 padding: '0',
//                 '&.MuiButtonBase-root:hover': {
//                   bgcolor: 'transparent'
//                 }
//               }}
//               disableTouchRipple
//               onClick={
//                 sidebarElement.title === 'Create a department'
//                   ? () => {
//                       createDepartmentDraft(
//                         setOpenDepartmentModal,
//                         setDepartmentDraftId
//                       );
//                     }
//                   : expanded !== null
//                     ? () => {
//                         toggleExpanded(expanded);
//                       }
//                     : () => {
//                         sidebarElement.path !== '/404'
//                           ? sidebarElement.path.includes('departmentId')
//                             ? router.push(
//                                 sanitizePath(`${sidebarElement.path}`)
//                               )
//                             : router.push(
//                                 sanitizePath(
//                                   `${sidebarElement.path}?departmentId=${depId}`
//                                 )
//                               )
//                           : {};
//                       }
//               }
//             >
//               <Stack
//                 sx={{
//                   height: '100%',
//                   marginLeft: '30px',
//                   alignItems: 'center',
//                   flexDirection: 'row'
//                 }}
//               >
//                 {sidebarElement.icon}
//               </Stack>
//               {sidebarElement.title !== 'Document flow' && expanded !== null ? (
//                 expanded ? (
//                   <ArrowUpIcon />
//                 ) : (
//                   <ArrowRightIcon />
//                 )
//               ) : null}
//             </Button>
//           </Stack>
//         </Stack>
//       )}
//       {expanded
//         ? sidebarElement.subElements.map((subElement, subElementKey) => {
//             return (
//               <Stack
//                 key={subElementKey}
//                 flexDirection={'column'}
//                 sx={{
//                   width: '100%'
//                 }}
//               >
//                 <SidebarSingleElement
//                   pathname={pathname}
//                   sidebarElement={subElement}
//                   barOpen={barOpen}
//                   setBarOpen={setBarOpen}
//                 />
//               </Stack>
//             );
//           })
//         : null}
//     </Stack>
//   );
// };
