'use client';

import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { Box, Grid, Stack } from '@mui/material';
import { ChangeEvent, useEffect, useState } from 'react';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { createScriptDraft } from '@/src/store/actions/createScriptDraft';
import { addScriptFile } from '@/src/requests/addScriptFile';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getCurrentScript } from '@/src/requests/getCurrentScript';
import { createCurrentScriptDraftRequest } from '@/src/requests/createCurrentScriptDraft';
import { getScriptList } from '@/src/store/actions/getScriptList';
import { addScript } from '@/src/store/counter/scriptListSlice';
import { SideBarRedactorScript } from '@/src/components/SideBarRedactor/SideBarRedactorScript';
import { getScriptListCurrentVersion } from '@/src/store/actions/getScriptListCurrentVersion';
import { createScriptFile } from '@/src/store/actions/createScriptFile';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { updateScriptFile } from '@/src/requests/updateScriptFile';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import { createScriptDraftById } from '@/src/store/actions/createScriptDraftById';

const ScriptEditor = () => {
  const [editorMode, setEditorMode] = useState('Startup Script');
  const [jsContent, setJsContent] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const searchParams = useSearchParams();
  const [currentId, setCurrentId] = useState('');
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const [currentPath, setCurrentPath] = useState('/');
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, 'SCRIPT'));
    }
  }, [departmentId]);
  const getScript = async () => {
    const data = await getCurrentScript(currentId);
    if (data !== null && data !== undefined) {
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
          scriptDraft.sourceId || scriptDraft.draftId,
          currentPath,
          scriptDraft.draftId
        )
      );
    }
  };
  useEffect(() => {
    if (!currentId) return;
    getScript();
  }, [currentId]);

  useEffect(() => {
    if (scriptData.id && scriptData.fileVersion) {
      const fetchData = async () => {
        try {
          store.dispatch(
            createScriptDraftById(scriptData.id, scriptData.groupId)
          );
          store.dispatch(
            getScriptListCurrentVersion(scriptData.id, scriptData.fileVersion)
          );
        } catch (error) {
          console.error('Error fetching script files:', error);
        }
      };
      fetchData();
    }
  }, [scriptData.fileVersion, scriptData.lastModifiedTimestamp]);

  const createFile = async (name: string) => {
    try {
      const emptyFile = new File([], name, { type: 'text/javascript' });
      const response = await addScriptFile(
        emptyFile,
        scriptDraft.sourceId || scriptDraft.draftId,
        currentPath,
        scriptDraft.draftId
      );
      store.dispatch(addScript(response.content[0]));
    } catch (error) {
      return console.log(error);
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
        scriptDraft.sourceId || scriptDraft.draftId,
        scriptInfo?.path,
        scriptDraft.draftId
      );
      store.dispatch(
        openSnackBarAction(SnackType.success, 'Файл обновился', true)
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
    if (departmentId) {
      store.dispatch(createScriptDraft(departmentId));
    }
  }, [departmentId]);

  useEffect(() => {
    if (scriptDraft.draftId) {
      store.dispatch(getScriptList(scriptDraft.draftId, scriptDraft.sourceId));
    }
  }, [scriptDraft.createdTimestamp]);

  return (
    <>
      <ScriptEditorSubHeader
        editMode
        pageName='Create new script'
        content={jsContent}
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
              ></Stack>
              <Stack
                flexDirection={'row'}
                sx={{
                  height: '34px',
                  padding: '4px 4px 0px 4px',
                  gap: '4px'
                }}
              >
                <TabMUIButton
                  selected={editorMode === 'Startup Script'}
                  onClick={() => setEditorMode('Startup Script')}
                >
                  <DocumentRegularIcon />
                  <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                    Startup Script
                  </TypographyMontserrat500>
                </TabMUIButton>
                <TabMUIButton
                  selected={editorMode === 'No errors'}
                  onClick={() => setEditorMode('No errors')}
                  sx={{}}
                >
                  <TypographyMontserrat500
                    sx={{
                      fontSize: '14px',
                      color: editorMode === 'No errors' ? '#FFF' : '#4170FF',
                      '&:hover': {
                        color: '#FFF'
                      },
                      width: '100%',
                      height: '100%'
                    }}
                  >
                    No errors
                  </TypographyMontserrat500>
                </TabMUIButton>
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
                    // readOnly={}
                    jsContent={jsContent}
                    setJsContent={jsContentChange}
                  />
                </Box>
              </Stack>
            </Grid>
          </Box>
        </Grid>
      </Box>
    </>
  );
};

export default ScriptEditor;
