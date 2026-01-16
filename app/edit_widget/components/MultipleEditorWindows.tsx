'use client';

import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import TabSign from '@/src/components/CodeEditorLayout/TabSign';
import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';
import { WidgetTemplateDraft } from '@/src/store/counter/widgetTemplateDraftSlice';
import { WidgetTemplateFile } from '@/src/store/counter/widgetTemplateFilesSlice';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack, Box } from '@mui/material';
import { Dispatch, SetStateAction } from 'react';

export const MultipleEditorWindows = ({
  widgetTemplateFiles,
  widgetTemplateDraft,
  htmlMap,
  cssMap,
  jsMap,
  activeHtmlId,
  activeCssId,
  activeJsId,
  setHtmlMap,
  setCssMap,
  setJsMap,
  setActiveHtmlId,
  setActiveCssId,
  setActiveJsId,
  previewUrl
}: {
  widgetTemplateFiles: WidgetTemplateFile[];
  widgetTemplateDraft: WidgetTemplateDraft;
  htmlMap: Record<string, string>;
  cssMap: Record<string, string>;
  jsMap: Record<string, string>;
  activeHtmlId: string | null;
  activeCssId: string | null;
  activeJsId: string | null;
  setHtmlMap: Dispatch<SetStateAction<Record<string, string>>>;
  setCssMap: Dispatch<SetStateAction<Record<string, string>>>;
  setJsMap: Dispatch<SetStateAction<Record<string, string>>>;
  setActiveHtmlId: Dispatch<SetStateAction<string | null>>;
  setActiveCssId: Dispatch<SetStateAction<string | null>>;
  setActiveJsId: Dispatch<SetStateAction<string | null>>;
  previewUrl: string;
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'left',
        margin: '0 40px 40px 40px',
        width: 'calc(100% - 80px)',
        height: '100%',
        overflow: 'hidden'
      }}
    >
      <Grid
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          width: '100%',
          gap: '14px'
        }}
      >
        <Grid sx={{ display: 'grid', gridTemplateRows: '1fr 1fr' }}>
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '34px 1fr',
              width: '100%',
              height: '96.5%',
              gap: '4px'
            }}
          >
            <Stack
              flexDirection='row'
              gap='2px'
            >
              {widgetTemplateFiles
                .filter((f) => f.contentType === 'text/html')
                .map((f) => (
                  <TabMUIButton
                    key={f.id}
                    selected={activeHtmlId === f.id}
                    onClick={() => setActiveHtmlId(f.id)}
                  >
                    <HtmlIcon />
                    <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                      {f.name}
                    </TypographyMontserrat500>
                  </TabMUIButton>
                ))}
            </Stack>
            <CodeMirrorComponentTiled
              fileId={activeHtmlId ?? ''}
              language='HTML'
              visualistation={widgetTemplateDraft.htmlRootUrl}
              editorType='text/html'
              codeInFile={htmlMap[activeHtmlId ?? ''] || ''}
              setHtmlContent={(v) =>
                setHtmlMap((prev) => ({
                  ...prev,
                  [activeHtmlId!]: v as string
                }))
              }
              setCssContent={() => {}}
              setJsContent={() => {}}
            />
          </Grid>
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '34px 1fr',
              width: '100%',
              height: '96.5%',
              gap: '4px'
            }}
          >
            <Stack
              flexDirection='row'
              gap='2px'
            >
              {widgetTemplateFiles
                .filter((f) => f.contentType === 'text/css')
                .map((f) => (
                  <TabMUIButton
                    key={f.id}
                    selected={activeCssId === f.id}
                    onClick={() => setActiveCssId(f.id)}
                  >
                    <CssIcon />
                    <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                      {f.name}
                    </TypographyMontserrat500>
                  </TabMUIButton>
                ))}
            </Stack>
            <CodeMirrorComponentTiled
              fileId={activeCssId ?? ''}
              language='CSS'
              visualistation={widgetTemplateDraft.htmlRootUrl}
              editorType='text/css'
              codeInFile={cssMap[activeCssId ?? ''] || ''}
              setCssContent={(v) =>
                setCssMap((prev) => ({ ...prev, [activeCssId!]: v as string }))
              }
              setHtmlContent={() => {}}
              setJsContent={() => {}}
            />
          </Grid>
        </Grid>
        <Grid sx={{ display: 'grid', gridTemplateRows: '1fr 1fr' }}>
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '34px 1fr',
              width: '100%',
              height: '96.5%',
              gap: '4px'
            }}
          >
            <Stack
              flexDirection='row'
              gap='2px'
            >
              {widgetTemplateFiles
                .filter((f) => f.contentType === 'text/javascript')
                .map((f) => (
                  <TabMUIButton
                    key={f.id}
                    selected={activeJsId === f.id}
                    onClick={() => setActiveJsId(f.id)}
                  >
                    <JavascriptIcon />
                    <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                      {f.name}
                    </TypographyMontserrat500>
                  </TabMUIButton>
                ))}
            </Stack>
            <CodeMirrorComponentTiled
              fileId={activeJsId ?? ''}
              language='JavaScript'
              visualistation={widgetTemplateDraft.htmlRootUrl}
              editorType='text/javascript'
              codeInFile={jsMap[activeJsId ?? ''] || ''}
              setJsContent={(v) =>
                setJsMap((prev) => ({ ...prev, [activeJsId!]: v as string }))
              }
              setHtmlContent={() => {}}
              setCssContent={() => {}}
            />
          </Grid>
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '34px 1fr',
              width: '100%',
              height: '96.5%',
              gap: '4px'
            }}
          >
            <Stack flexDirection='row'>
              <TabSign
                TabName='Visualization'
                useInTile
              />
            </Stack>
            <Stack
              flexDirection='row'
              sx={{
                backgroundColor: '#10161C80',
                borderRadius: '6px',
                overflow: 'hidden'
              }}
            >
              <iframe
                height='100%'
                width='100%'
                src={previewUrl}
                style={{ border: 'none' }}
              />
            </Stack>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};
