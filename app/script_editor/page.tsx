'use client';

import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { Box, Grid, Stack } from '@mui/material';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { createScriptDraft } from '@/src/store/actions/createScriptDraft';
import { addScriptFile } from '@/src/requests/addScriptFile';
import { getScriptFiles } from '@/src/requests/getScriptFiles';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getCurrentScript } from '@/src/requests/getCurrentScript';
import { createScriptDraftRequest } from '@/src/requests/createScriptDraftRequest';
import { createCurrentScriptDraftRequest } from '@/src/requests/createCurrentScriptDraft';
import { getScriptById } from '@/src/requests/getScriptById';
import { getCurrentVerion } from '@/src/requests/getCurrentVersion';
import { getScriptList } from '@/src/store/actions/getScriptList';

export interface ScriptList {
  contentLength: number;
  contentType: string;
  id: string;
  name: string;
  path: string;
}

export interface ScriptListWithFolder extends ScriptList {
  isFolder?: boolean;
}
interface Cache {
  [key: string]: string;
}
// let cache: Cache = {};
const ScriptEditor = () => {
  const [editorMode, setEditorMode] = useState('Startup Script');
  const [jsContent, setJsContent] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [scriptList, setScriptList] = useState<ScriptListWithFolder[]>([]);
  const searchParams = useSearchParams();
  const [currentId, setCurrentId] = useState('');
  const [readOnly, setReadOnly] = useState('');
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const scriptListRe = useSelector((state: State) => state.scriptList);
  console.log({ scriptListRe });
  const [currentPath, setCurrentPath] = useState('/');
  const [currentDraft, setCurrentDraft] = useState('');
  const [sourceId, setSourceId] = useState('');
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
      const response = await addScriptFile(
        file,

        scriptDraft.draftId,
        currentPath,
        currentDraft
      );
      if (!response && !fileContent) return;
      // cache[response.content[0].id] = fileContent as string;
      setScriptList((prev) => [...prev, response.content[0]]);
    }
  };
  useEffect(() => {
    if (!currentId) return;
    // if (cache[currentId]) {
    //   setJsContent(cache[currentId]);
    //   return;
    // }
    const getScript = async () => {
      const data = await getCurrentScript(currentId);
      if (data !== null && data !== undefined) {
        setJsContent(data);
      }
    };
    getScript();
  }, [currentId]);

  const fetchData = async (sourceId: string) => {
    try {
      console.log(sourceId);
      let script;
      if (sourceId) {
        script = await getScriptById(sourceId);
      }
      const draft = await createCurrentScriptDraftRequest(
        // departmentId,
        script.id
      );
      console.log({ draft });
      const data = await getCurrentVerion(script.id, script.version);
      setScriptList(data.content);
      // getCurrentVerion
      setCurrentDraft(draft.draftId);
    } catch (error) {
      console.error('Error fetching script files:', error);
    }
  };

  const createFile = async (name: string) => {
    try {
      const emptyFile = new File([], name, { type: 'text/javascript' });
      const response = await addScriptFile(
        emptyFile,
        scriptDraft.draftId,
        currentPath,
        currentDraft
      );
      console.log(response);
      // cache[response.content[0].id] = fileContent as string;
      setScriptList((prev) => [...prev, response.content[0]]);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    setTimeout(() => {
      alert(
        'Add the name of the script, the input field is in the info drop-down list, info item.'
      );
    }, 1000);
  }, []);

  useEffect(() => {
    if (departmentId && !scriptDraft.draftId) {
      store.dispatch(createScriptDraft(departmentId));
    }
  }, [departmentId, scriptDraft.draftId]);

  useEffect(() => {
    if (scriptDraft.draftId) {
      const fetchData = async () => {
        const data = await getScriptFiles(scriptDraft.draftId);
        store.dispatch(getScriptList(scriptDraft.draftId));
        setScriptList(data.content);
      };
      fetchData();
    }
  }, [scriptDraft.draftId]);
  return (
    <>
      <ScriptEditorSubHeader
        currentDraft={currentDraft}
        fetchData={fetchData}
        setSourceId={setSourceId}
        pageName='Create new script'
        createScript={true}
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
          <SideBarRedactor
            setCurrentId={setCurrentId}
            currentId={currentId}
            handleFileInputChange={handleFileInputChange}
            fetchData={fetchData}
            scriptList={scriptList}
            setScriptList={setScriptList}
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
                    setJsContent={setJsContent}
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
