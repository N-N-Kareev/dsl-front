'use client';
import { CloseCrossIcon } from '@/public/icons';
import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
import { SideBarRedactorScript } from '@/src/components/SideBarRedactor/SideBarRedactorScript';
import { getCurrentScript } from '@/src/requests/getCurrentScript';
import { createScriptDraftById } from '@/src/store/actions/createScriptDraftById';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import { getScriptListCurrentVersion } from '@/src/store/actions/getScriptListCurrentVersion';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { ScriptOne, scriptOneReset } from '@/src/store/counter/scriptOneSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Stack } from '@mui/material';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { TabScriptItem } from '../create_script/interfaces';
import EditStrategySettings from '@/src/components/EditStrategyComponents/EditStrategySettings/EditStrategySettings';
import { getScriptBlockDraftAction } from '@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction';

export default function EditScript() {
  const [jsContent, setJsContent] = useState<string>('');
  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [currentId, setCurrentId] = useState('');
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  const [openScripts, setOpenScript] = useState<TabScriptItem[]>([]);
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);
  const [groupId, setGroupId] = useState<string>('');
  console.log('scriptDraft', scriptDraft);
  const router = useRouter();

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, 'SCRIPT'));
    }
  }, [departmentId]);
  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);
  useEffect(() => {
    if (scriptId) {
      store.dispatch(getScriptOne(scriptId));
    }
  }, [scriptId]);

  useEffect(() => {
    if (scriptId && !scriptData) {
      console.log('Script не найден!!!!!!будет загружено');

      store.dispatch(getScriptOne(scriptId));
    }
  }, []);

  const getScript = async () => {
    const data = await getCurrentScript(currentId);
    const scriptExist = openScripts.find((item) => item.id === currentId);
    const findScriptByPath = openScripts.find(
      (item) => scriptInfo && item.path === scriptInfo?.path + scriptInfo?.name
    );
    if (!scriptExist && scriptInfo) {
      setOpenScript((prev) => [
        ...prev,
        {
          id: scriptInfo.id,
          name: scriptInfo.name,
          path: scriptInfo.path + scriptInfo.name
        }
      ]);
    }
    if (findScriptByPath && scriptInfo) {
      const newScriptList = openScripts.map((item) => {
        if (item.path === scriptInfo.path + scriptInfo.name) {
          return {
            ...item,
            id: scriptInfo.id
          };
        }
        return item;
      });
      setOpenScript(newScriptList);
    }

    if (data !== null && data !== undefined) {
      if (
        scriptInfo &&
        scriptInfo.contentType.includes('image') &&
        !scriptInfo.contentType.includes('svg')
      ) {
        setJsContent('This type of file cannot be edited');
        return;
      }
      setJsContent(data);
    }
  };
  // const handleFileInputChange = async (
  //   event: ChangeEvent<HTMLInputElement>
  // ) => {
  //   let fileContent: string | ArrayBuffer | null = '';
  //   if (event.target.files) {
  //     const file = event.target.files[0];
  //     const reader = new FileReader();
  //     reader.onload = (e) => {
  //       if (!e.target) return;
  //       fileContent = e.target.result;
  //       setJsContent(fileContent as string);
  //     };
  //     reader.readAsText(file);
  //     store.dispatch(
  //       createScriptFile(
  //         file,
  //         scriptDraft.sourceId,
  //         currentPath,
  //         setCurrentId,
  //         setOpenScript,
  //         scriptDraft.draftId
  //       )
  //     );
  //   }
  // };
  useEffect(() => {
    if (!currentId) return;
    getScript();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId]);

  useEffect(() => {
    if (scriptData.id && scriptData.fileVersion) {
      const fetchData = async () => {
        try {
          store.dispatch(
            createScriptDraftById(scriptData.id, scriptData.groupId)
          );
          store.dispatch(
            getScriptListCurrentVersion(
              scriptData.id,
              setOpenScript,
              setCurrentId,
              openScripts,
              scriptData.fileVersion
            )
          );
        } catch (error) {
          console.error('Error fetching script files:', error);
        }
      };
      fetchData();
    }
  }, [scriptData.fileVersion, scriptData.lastModifiedTimestamp]);

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);
  const scriptList = useSelector((state: State) => state.scriptList);

  const scriptInfo = scriptList.find((item) => item.id === currentId);

  const jsContentChange = (value: string) => {
    setJsContent(value);
  };

  useEffect(() => {
    return () => {
      store.dispatch(scriptOneReset());
    };
  }, []);

  useEffect(() => {
    if (scriptDraft.scriptBlockDraftId) {
      store.dispatch(getScriptBlockDraftAction(scriptDraft.scriptBlockDraftId));
    }
  }, [scriptDraft.scriptBlockDraftId]);

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft
  );

  return (
    <Box
      sx={{
        width: '100%',
        height: '100vh',
        overflowY: 'scroll'
      }}
    >
      <ScriptEditorSubHeader
        scriptName={scriptData.name}
        pageName={`Edit script "${scriptData.name}"`}
        groupDraftId={groupId}
        content={jsContent}
        openInfoModal={openInfoModal}
        setOpenInfoModal={setOpenInfoModal}
        isNew={false}
        scriptInfo={scriptInfo}
        scriptDraft={scriptDraft}
        onBack={() => router.back()}
      />
      {scriptDraft.scriptBlockDraftId && scriptBlockDraft && (
        <EditStrategySettings
          scriptBlockDraftId={scriptDraft.scriptBlockDraftId}
        />
      )}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'left',
          margin: '0 40px 40px 40px',
          backgroundColor: '#10161C80',
          borderRadius: '6px',
          width: 'calc(100% - 80px)',
          height: 'calc(100% - 90px)',
          overflow: 'hidden'
        }}
      >
        <Grid
          sx={{
            display: 'inline-grid',
            width: '100%',
            gridTemplateColumns: '1fr 4fr'
          }}
        >
          <SideBarRedactorScript
            setCurrentId={setCurrentId}
            currentId={currentId}
            handleFileInputChange={() => void 0}
          />
          <Box
            sx={{
              height: '100%',
              width: '100%'
            }}
          >
            <Grid
              sx={{
                width: '100%',
                height: '100%',
                gridTemplateRows: '52px 38px 1fr',
                display: 'grid'
              }}
            >
              <Stack
                flexDirection={'row'}
                sx={{
                  alignItems: 'center'
                }}
              >
                <TypographyMontserrat500 fontSize={'16px'}>
                  Script source code
                </TypographyMontserrat500>
              </Stack>
              <Stack
                flexDirection={'row'}
                sx={{
                  height: '34px',
                  padding: '4px 4px 0px 4px',
                  gap: '4px',
                  overflowX: 'auto',
                  overflowY: 'hidden',
                  '&::-webkit-scrollbar': {
                    height: '4px'
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'transparent'
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: '#D9D9D9',
                    borderRadius: '8px'
                  },
                  scrollbarWidth: 'thin',
                  scrollbarColor: 'rgba(0,0,0,.1) transparent'
                }}
              >
                {openScripts.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      position: 'relative',
                      width: 'fit-content'
                    }}
                  >
                    <TabMUIButton
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        gap: '10px'
                      }}
                      selected={currentId === item.id}
                      onClick={() => setCurrentId(item.id)}
                    >
                      <div />
                      <TypographyMontserrat500
                        sx={{ fontSize: '14px' }}
                        noWrap
                      >
                        {item.name}
                      </TypographyMontserrat500>
                      <div
                        onClick={() => {
                          setJsContent('');
                          setOpenScript(
                            openScripts.filter((s) => s.id !== item.id)
                          );
                        }}
                      >
                        <CloseCrossIcon />
                      </div>
                    </TabMUIButton>
                  </div>
                ))}
              </Stack>
              <Stack
                sx={{
                  borderTop: '1px solid #FFFFFF26',
                  width: 'calc(100% - 40px)',
                  padding: '20px'
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#10161C',
                    borderRadius: '6px'
                  }}
                >
                  <CodeMirrorScriptComponent
                    jsContent={jsContent}
                    setJsContent={jsContentChange}
                    readOnly={
                      scriptInfo &&
                      scriptInfo.contentType.includes('image') &&
                      !scriptInfo.contentType.includes('svg')
                    }
                  />
                </Box>
              </Stack>
            </Grid>
          </Box>
        </Grid>
      </Box>
    </Box>
  );
}
