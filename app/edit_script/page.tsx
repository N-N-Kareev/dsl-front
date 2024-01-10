'use client';

import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { Box, Grid, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { createScriptDraftById } from '@/src/store/actions/createScriptDraftById';

export default function EditScript() {
  const [editorMode, setEditorMode] = useState<string>('Startup Script');
  const [jsContent, setJsContent] = useState<string>('');

  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');

  const [departmentId, setDepartmentId] = useState<string>('');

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

  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);

  console.log(scriptData);

  useEffect(() => {
    if (scriptData) {
      setJsContent(scriptData.content);
    }
  }, [scriptData]);

  useEffect(() => {
    if (departmentId && scriptId) {
      store.dispatch(createScriptDraftById(departmentId, scriptId));
    }
  }, [departmentId, scriptId]);

  return (
    <>
      <ScriptEditorSubHeader
        scriptName={scriptData.name}
        pageName={`Edit script "${scriptData.name}"`}
        createScript={false}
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
          <SideBarRedactor title='Script source code' />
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
}
