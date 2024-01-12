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

export interface ScriptList {
  contentLength: number;
  contentType: string;
  id: string;
  name: string;
  path: string;
}

interface Cache {
  [key: string]: string;
}
const ScriptEditor = () => {
  const [editorMode, setEditorMode] = useState<string>('Startup Script');
  const [jsContent, setJsContent] = useState<string>('');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [scriptList, setScriptList] = useState<ScriptList[]>([]);
  const searchParams = useSearchParams();
  const [currentId, setCurrentId] = useState('');
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const cache: Cache = {};
  const handleFileInputChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    let response: ScriptList | null;
    if (event.target.files) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        if (!e.target) return;
        const fileContent = e.target.result;
        console.log(fileContent);
        setJsContent(fileContent as string);
      };
      reader.readAsText(file);
      response = await addScriptFile(file, scriptDraft.draftId);
    }
  };

  useEffect(() => {
    if (!currentId) return;
    const getScript = async () => {
      const data = await getCurrentScript(currentId);
      if (data) setJsContent(data);
    };
    getScript();
  }, [currentId]);

  const fetchData = async () => {
    try {
      const data = await getScriptFiles(scriptDraft.draftId);
      setScriptList(data.content);
    } catch (error) {
      console.error('Error fetching script files:', error);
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
    if (departmentId) {
      store.dispatch(createScriptDraft(departmentId));
    }
  }, [departmentId]);

  return (
    <>
      <ScriptEditorSubHeader
        fetchData={fetchData}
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
            handleFileInputChange={handleFileInputChange}
            fetchData={fetchData}
            scriptList={scriptList}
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
