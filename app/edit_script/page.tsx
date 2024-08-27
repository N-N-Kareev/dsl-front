'use client';
import { ChangeEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { Box, Grid, Stack } from '@mui/material';
import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { store } from '@/src/store/store';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { ScriptOne, scriptOneReset } from '@/src/store/counter/scriptOneSlice';
import { State } from '@/src/store/initialState';
import { SideBarRedactorScript } from '@/src/components/SideBarRedactor/SideBarRedactorScript';
import { addScriptFile } from '@/src/requests/addScriptFile';
import { getCurrentScript } from '@/src/requests/getCurrentScript';
import { updateScriptFile } from '@/src/requests/updateScriptFile';
import { createScriptFile } from '@/src/store/actions/createScriptFile';
import { getScriptListCurrentVersion } from '@/src/store/actions/getScriptListCurrentVersion';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { addScript } from '@/src/store/counter/scriptListSlice';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import { createScriptDraftById } from '@/src/store/actions/createScriptDraftById';
import { TabScriptItem } from '../script_editor/interfaces';

export default function EditScript() {
  const [jsContent, setJsContent] = useState<string>('');
  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [currentId, setCurrentId] = useState('');
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const [currentPath, setCurrentPath] = useState('/');
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [openScripts, setOpenScript] = useState<TabScriptItem[]>([]);
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);

  const [groupId, setGroupId] = useState<string>('');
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
  const handleFileInputChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    let fileContent: string | ArrayBuffer | null = '';
    if (event.target.files) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        if (!e.target) return;
        fileContent = e.target.result;
        setJsContent(fileContent as string);
      };
      reader.readAsText(file);
      store.dispatch(
        createScriptFile(
          file,
          scriptDraft.sourceId,
          currentPath,
          setCurrentId,
          setOpenScript,
          scriptDraft.draftId
        )
      );
    }
  };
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scriptData.fileVersion, scriptData.lastModifiedTimestamp]);

  const createFile = async (name: string) => {
    try {
      const emptyFile = new File([], name, { type: 'text/javascript' });
      const response = await addScriptFile(
        emptyFile,
        scriptDraft.sourceId,
        currentPath,
        scriptDraft.draftId
      );
      store.dispatch(addScript(response.content[0]));
    } catch (error) {
      console.error(error);
    }
  };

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
    if (!scriptInfo?.name) return;

    if (timerId) {
      clearTimeout(timerId);
    }
    const newTimerId = setTimeout(() => {
      updateScriptFile(
        jsContent,
        scriptInfo?.name,
        scriptDraft.sourceId,
        scriptInfo?.path,
        scriptDraft.draftId
      );

      store.dispatch(
        openSnackBarAction(SnackType.success, 'File updated', true)
      );
    }, 500);

    setTimerId(newTimerId);
  };
  useEffect(() => {
    return () => {
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [timerId]);

  useEffect(() => {
    return () => {
      store.dispatch(scriptOneReset());
    };
  }, []);
  return (
    <>
      <ScriptEditorSubHeader
        scriptName={scriptData.name}
        pageName={`Edit script "${scriptData.name}"`}
        groupDraftId={groupId}
        content={jsContent}
        openInfoModal={openInfoModal}
        setOpenInfoModal={setOpenInfoModal}
        isNew={false}
      />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'left',
          margin: '0 40px 40px 40px',
          backgroundColor: '#10161C80',
          borderRadius: '6px',
          width: 'calc(100% - 80px)',
          height: '100%',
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
            handleFileInputChange={handleFileInputChange}
            createFile={createFile}
            setCurrentPath={setCurrentPath}
            currentPath={currentPath}
            title='Script source code'
          />
          <Box sx={{ height: '100%', width: '100%' }}>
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
                    style={{ position: 'relative' }}
                  >
                    <div
                      onClick={() => {
                        setJsContent('');
                        setOpenScript(
                          openScripts.filter((s) => s.id !== item.id)
                        );
                      }}
                      style={{
                        position: 'absolute',
                        backgroundColor: '#10161C',
                        color: '#fff',
                        width: '16px',
                        height: '16px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 10,
                        borderRadius: '50%',
                        top: '-3px',
                        left: 'auto',
                        right: '-3px',
                        cursor: 'pointer',
                        border: '1px solid #fff',
                        boxSizing: 'border-box'
                      }}
                    >
                      <p
                        style={{
                          lineHeight: 0.5,
                          padding: 0,
                          margin: 0,
                          paddingBottom: '3px',
                          fontSize: '12px'
                        }}
                      >
                        x
                      </p>
                    </div>
                    <TabMUIButton
                      selected={currentId === item.id}
                      onClick={() => setCurrentId(item.id)}
                    >
                      <TypographyMontserrat500
                        sx={{ fontSize: '14px' }}
                        noWrap
                      >
                        {item.name}
                      </TypographyMontserrat500>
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
    </>
  );
}
