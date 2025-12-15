'use client';

// import EditStrategySubHeader from '@/src/components/AllSubHeaders/EditStrategySubHeader/EditStrategySubHeader';
// import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
// import EditStrategySettings from '@/src/components/EditStrategyComponents/EditStrategySettings/EditStrategySettings';
// import { SideBarRedactorScript } from '@/src/components/SideBarRedactor/SideBarRedactorScript';
// import { getCurrentScript } from '@/src/requests/getCurrentScript';
// import { createScriptDraft } from '@/src/store/actions/createScriptDraft';
// import { createScriptDraftById } from '@/src/store/actions/createScriptDraftById';
// import { createScriptFile } from '@/src/store/actions/createScriptFile';
// import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
// import { getScriptList } from '@/src/store/actions/getScriptList';
// import { getScriptListCurrentVersion } from '@/src/store/actions/getScriptListCurrentVersion';
// import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
// import { State } from '@/src/store/initialState';
// import { store } from '@/src/store/store';
// import { TabMUIButton } from '@/src/styles/muiButtonStyles';
// import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
// import { Grid } from '@mui/material';
// import { Box, Stack } from '@mui/system';
// import { useSearchParams } from 'next/navigation';
// import React, {
//   ChangeEvent,
//   useEffect,
//   useLayoutEffect,
//   useState
// } from 'react';
// import { useSelector } from 'react-redux';
// import { TabScriptItem } from '../create_script/interfaces';

const StrategyPage = () => {
  // const [jsContent, setJsContent] = useState('');
  // const [departmentId, setDepartmentId] = useState('');
  // const searchParams = useSearchParams();
  // const [currentId, setCurrentId] = useState('');
  // const scriptDraft = useSelector((state: State) => state.scriptDraft);
  // const [currentPath, setCurrentPath] = useState('/');
  // const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  // const scriptList = useSelector((state: State) => state.scriptList);
  // let scriptInfo = scriptList.find((item) => item.id === currentId);
  // const [openScripts, setOpenScript] = useState<TabScriptItem[]>([]);

  // useLayoutEffect(() => {
  //   if (currentId || scriptInfo) {
  //     let scriptInfo = scriptList.find((item) => item.name === 'run.py');
  //     if (scriptInfo) {
  //       setCurrentId(scriptInfo.id);
  //     }
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [scriptList]);

  // useEffect(() => {
  //   if (departmentId) {
  //     store.dispatch(getGroupsAction(departmentId, 'SCRIPT'));
  //   }
  // }, [departmentId]);

  // const getScript = async () => {
  //   const data = await getCurrentScript(currentId);
  //   const scriptExist = openScripts.find((item) => item.id === currentId);

  //   let scriptInfo = scriptList.find((item) => item.id === currentId);
  //   if (!scriptInfo) return;

  //   const findScriptByPath = openScripts.find(
  //     (item) => scriptInfo && item.path === scriptInfo.path + scriptInfo.name
  //   );

  //   if (!scriptExist) {
  //     setOpenScript((prev) => {
  //       const index = prev.findIndex(
  //         (item) =>
  //           scriptInfo && item.path === scriptInfo.path + scriptInfo.name
  //       );

  //       if (index !== -1) {
  //         return [
  //           ...prev.slice(0, index),
  //           {
  //             id: `${scriptInfo?.id}`,
  //             name: `${scriptInfo?.name}`,
  //             path: `${scriptInfo?.path}` + `${scriptInfo?.name}`
  //           },
  //           ...prev.slice(index + 1)
  //         ];
  //       } else {
  //         return [
  //           ...prev,
  //           {
  //             id: `${scriptInfo?.id}`,
  //             name: `${scriptInfo?.name}`,
  //             path: `${scriptInfo?.path}` + `${scriptInfo?.name}`
  //           }
  //         ];
  //       }
  //     });

  //     if (findScriptByPath) {
  //       const newScriptList = openScripts.map((item) => {
  //         if (scriptInfo && item.path === scriptInfo.path + scriptInfo.name) {
  //           return {
  //             ...item,
  //             id: `${scriptInfo?.id}`
  //           };
  //         }
  //         return item;
  //       });
  //       setOpenScript(newScriptList);
  //     }

  //     if (data !== null && data !== undefined) {
  //       if (
  //         scriptInfo.contentType.includes('image') &&
  //         !scriptInfo.contentType.includes('svg')
  //       ) {
  //         setJsContent('This type of file cannot be edited');
  //         return;
  //       }
  //       setJsContent(data);
  //     }
  //   }

  //   if (findScriptByPath) {
  //     const newScriptList = openScripts.map((item) => {
  //       if (scriptInfo && item.path === scriptInfo.path + scriptInfo.name) {
  //         return {
  //           ...item,
  //           id: `${scriptInfo?.id}`
  //         };
  //       }
  //       return item;
  //     });
  //     setOpenScript(newScriptList);
  //   }

  //   if (data !== null && data !== undefined) {
  //     if (
  //       scriptInfo.contentType.includes('image') &&
  //       !scriptInfo.contentType.includes('svg')
  //     ) {
  //       setJsContent('This type of file cannot be edited');
  //       return;
  //     }
  //     setJsContent(data);
  //   }
  // };

  // const handleFileInputChange = async (
  //   event: ChangeEvent<HTMLInputElement>
  // ) => {
  //   let fileContent: string | ArrayBuffer | null = '';
  //   if (event.target.files) {
  //     const file = event.target.files[0];
  //     store.dispatch(
  //       createScriptFile(
  //         file,
  //         scriptDraft.sourceId || scriptDraft.draftId,
  //         currentPath,
  //         setCurrentId,
  //         setOpenScript,
  //         scriptDraft.draftId
  //       )
  //     );
  //   }
  // };

  // useEffect(() => {
  //   if (!currentId) return;
  //   getScript();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [currentId]);

  // useEffect(() => {
  //   if (scriptData.id && scriptData.fileVersion) {
  //     const fetchData = async () => {
  //       try {
  //         store.dispatch(
  //           createScriptDraftById(scriptData.id, scriptData.groupId)
  //         );
  //         store.dispatch(
  //           getScriptListCurrentVersion(
  //             scriptData.id,
  //             setOpenScript,
  //             setCurrentId,
  //             openScripts,
  //             scriptData.fileVersion
  //           )
  //         );
  //       } catch (error) {
  //         console.error('Error fetching script files:', error);
  //       }
  //     };
  //     fetchData();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [scriptData.fileVersion, scriptData.lastModifiedTimestamp]);

  // useEffect(() => {
  //   const department = searchParams.get('departmentId');
  //   if (department) {
  //     setDepartmentId(department);
  //   }
  // }, [searchParams]);

  // const jsContentChange = (value: string) => {
  //   setJsContent(value);
  // };

  // useEffect(() => {
  //   if (departmentId) {
  //     store.dispatch(createScriptDraft(departmentId));
  //   }
  // }, [departmentId]);

  // useEffect(() => {
  //   if (scriptDraft.draftId) {
  //     store.dispatch(
  //       getScriptList(
  //         scriptDraft.draftId,
  //         setOpenScript,
  //         setCurrentId,
  //         openScripts,
  //         scriptDraft.sourceId
  //       )
  //     );
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [scriptDraft.createdTimestamp]);

  // return (
  //   <Box
  //     sx={{
  //       width: '100%',
  //       height: '100vh',
  //       overflowY: 'scroll'
  //     }}
  //   >
  //     <EditStrategySubHeader />
  //     {scriptDraft.scriptBlockDraftId && (
  //       <EditStrategySettings
  //         scriptBlockDraftId={scriptDraft.scriptBlockDraftId}
  //       />
  //     )}
  //     <Box
  //       sx={{
  //         display: 'flex',
  //         justifyContent: 'left',
  //         margin: '0 40px 40px 40px',
  //         backgroundColor: '#10161C80',
  //         borderRadius: '6px',
  //         width: 'calc(100% - 80px)',
  //         height: '100%',
  //         overflow: 'hidden'
  //       }}
  //     >
  //       <Grid
  //         sx={{
  //           display: 'inline-grid',
  //           width: '100%',
  //           gridTemplateColumns: '1fr 4fr',
  //           height: '100%'
  //         }}
  //       >
  //         <SideBarRedactorScript
  //           setCurrentId={setCurrentId}
  //           currentId={currentId}
  //           handleFileInputChange={() => void 0}
  //         />
  //         <Box
  //           sx={{
  //             height: '100%',
  //             width: '100%'
  //           }}
  //         >
  //           <Grid
  //             sx={{
  //               width: '100%',
  //               height: '100%',
  //               gridTemplateRows: '52px 38px 1fr',
  //               display: 'grid'
  //             }}
  //           >
  //             <Stack
  //               flexDirection={'row'}
  //               sx={{
  //                 alignItems: 'center'
  //               }}
  //             >
  //               <TypographyMontserrat500 fontSize={'16px'}>
  //                 Script source code
  //               </TypographyMontserrat500>
  //             </Stack>
  //             <Stack
  //               flexDirection={'row'}
  //               sx={{
  //                 height: '34px',
  //                 padding: '4px 4px 0px 4px',
  //                 gap: '4px',
  //                 overflowX: 'auto',
  //                 overflowY: 'hidden',
  //                 '&::-webkit-scrollbar': {
  //                   height: '4px'
  //                 },
  //                 '&::-webkit-scrollbar-track': {
  //                   background: 'transparent'
  //                 },
  //                 '&::-webkit-scrollbar-thumb': {
  //                   backgroundColor: '#D9D9D9',
  //                   borderRadius: '8px'
  //                 },
  //                 scrollbarWidth: 'thin',
  //                 scrollbarColor: 'rgba(0,0,0,.1) transparent'
  //               }}
  //             >
  //               {openScripts.map((item) => (
  //                 <TabMUIButton
  //                   selected={currentId === item.id}
  //                   key={item.id}
  //                   onClick={() => setCurrentId(item.id)}
  //                 >
  //                   <TypographyMontserrat500
  //                     sx={{ fontSize: '14px' }}
  //                     noWrap
  //                   >
  //                     {item.name}
  //                   </TypographyMontserrat500>
  //                 </TabMUIButton>
  //               ))}
  //             </Stack>
  //             <Stack
  //               sx={{
  //                 borderTop: '1px solid #FFFFFF26',
  //                 padding: '20px'
  //               }}
  //             >
  //               <Box
  //                 sx={{
  //                   width: '100%',
  //                   height: '100%',
  //                   backgroundColor: '#10161C',
  //                   borderRadius: '6px'
  //                 }}
  //               >
  //                 <CodeMirrorScriptComponent
  //                   jsContent={jsContent}
  //                   setJsContent={jsContentChange}
  //                   readOnly={
  //                     scriptInfo &&
  //                     scriptInfo.contentType.includes('image') &&
  //                     !scriptInfo.contentType.includes('svg')
  //                   }
  //                 />
  //               </Box>
  //             </Stack>
  //           </Grid>
  //         </Box>
  //       </Grid>
  //     </Box>
  //   </Box>
  // );
  return <div>The page is disabled, see the code</div>;
};

export default StrategyPage;
