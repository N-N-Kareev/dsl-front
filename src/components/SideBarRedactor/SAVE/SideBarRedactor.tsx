// 'use client';

// import { FileIcon } from '@/public/icons/File.icon';
// import { FolderIcon } from '@/public/icons/Folder.icon';
// import { PlusIcon } from '@/public/icons/Plus.icon';
// import {
//   ButtonStyled,
//   IconButtonWithoutBackground,
//   TitleStyled,
// } from '@/src/styles/muiStyledGlobal';
// import { Box, Typography } from '@mui/material';
// import { LibraryList } from '../LibraryList/LibraryList';
// import { library, otherList } from '@/app/widget_editor/constant';
// import { Resizable } from 're-resizable';
// import { Dispatch, SetStateAction, useState } from 'react';
// import { CloudIcon } from '@/public/icons/Cloud.icon';
// import { HousesIcon } from '@/public/icons/Houses.icon';

// export const SideBarRedactor = ({
//   activeButton,
//   setActiveButton,
// }: {
//   activeButton: string;
//   setActiveButton: Dispatch<SetStateAction<string>>;
// }): JSX.Element => {
//   const [width, setWidth] = useState(460);
//   const [height, setHeight] = useState(760);

//   return (
//     <Resizable
//       style={{
//         border: '1px solid transparent',
//         width: width + 'px',
//         height: height + 'px',
//         zIndex: 5,
//         backgroundColor: 'transparent',
//         // marginBottom: "-45px",
//         marginTop: '0px',
//       }}
//       size={{ width, height }}
//       onResize={(event, direction, ref, d) => {
//         setWidth(width + d.width);
//         setHeight(height + d.height);
//       }}
//       minWidth={300}
//       minHeight={760}
//       maxWidth={460}
//       maxHeight={760}
//     >
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'start',
//           justifyContent: 'center',
//           gap: '4px',
//           height: '100%',
//         }}
//       >
//         <Box
//           sx={{
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'start',
//             gap: '4px',
//           }}
//         >
//           <ButtonStyled
//             onClick={() => {
//               setActiveButton('Current Script');
//             }}
//             sx={{
//               backgroundColor:
//                 activeButton === 'Current Script'
//                   ? '#547FFF'
//                   : 'rgba(16, 22, 28, 1)',
//             }}
//           >
//             <TitleStyled>Current Script</TitleStyled>
//           </ButtonStyled>
//           <ButtonStyled
//             onClick={() => {
//               setActiveButton('Library');
//             }}
//             sx={{
//               backgroundColor:
//                 activeButton === 'Library' ? '#547FFF' : 'rgba(16, 22, 28, 1)',
//             }}
//           >
//             <CloudIcon />
//             <TitleStyled>Library</TitleStyled>
//           </ButtonStyled>
//           <ButtonStyled
//             onClick={() => {
//               setActiveButton('Other');
//             }}
//             sx={{
//               backgroundColor:
//                 activeButton === 'Other' ? '#547FFF' : 'rgba(16, 22, 28, 1)',
//             }}
//           >
//             <HousesIcon />
//             <TitleStyled>Other</TitleStyled>
//           </ButtonStyled>
//         </Box>
//         <Box
//           sx={{
//             width: '100%',
//             height: '100%',
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '12px',
//             borderTop: '1px solid rgba(255, 255, 255, 0.15)',
//             borderRight: '1px solid rgba(255, 255, 255, 0.15)',
//             marginBottom: '-10px',
//             padding: '14px 22px',
//             boxSizing: 'border-box',
//           }}
//         >
//           {activeButton === 'Current Script' && (
//             <Box
//               sx={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '12px',
//               }}
//             >
//               <Box
//                 sx={{
//                   display: 'flex',
//                   justifyContent: 'start',
//                   alignItems: 'center',
//                   gap: '14px',
//                 }}
//               >
//                 <IconButtonWithoutBackground>
//                   <FileIcon />
//                 </IconButtonWithoutBackground>
//                 <IconButtonWithoutBackground>
//                   <FolderIcon />
//                 </IconButtonWithoutBackground>
//                 <IconButtonWithoutBackground>
//                   <PlusIcon />
//                 </IconButtonWithoutBackground>
//               </Box>
//               <Typography
//                 sx={{
//                   fontFamily: 'Montserrat',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   color: 'rgba(255, 255, 255, 0.15)',
//                 }}
//               >
//                 All unchecked elements will be skipped from loading into script
//                 runtime.
//               </Typography>
//             </Box>
//           )}
//           {activeButton === 'Library' && <LibraryList data={library} />}
//           {activeButton === 'Other' && <LibraryList data={otherList} />}
//         </Box>
//       </Box>
//     </Resizable>
//   );
// };
