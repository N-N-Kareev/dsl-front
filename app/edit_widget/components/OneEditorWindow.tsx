import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { INode } from '@/src/components';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import { WidgetTemplateDraft } from '@/src/store/counter/widgetTemplateDraftSlice';
import {
  addWidgetTemplateFiles,
  removeWidgetTemplateFiles,
  setWidgetTemplateFiles,
  WidgetTemplateFile
} from '@/src/store/counter/widgetTemplateFilesSlice';
import { store } from '@/src/store/store';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { EAssetResourceType } from '@/types/apiTypes';
import { Grid } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { Dispatch, SetStateAction, useMemo } from 'react';

export const OneEditorWindow = ({
  setEditorMode,
  editorMode,
  widgetTemplateFiles,
  widgetTemplateDraft,
  setEditorType,
  editorType,
  htmlMap,
  cssMap,
  jsMap,
  setHtmlMap,
  setCssMap,
  setJsMap,
  previewUrl // КРИТИЧНО: Добавляем prop для preview URL
}: {
  setEditorMode: Dispatch<SetStateAction<string>>;
  editorMode: string;
  widgetTemplateFiles: WidgetTemplateFile[];
  widgetTemplateDraft: WidgetTemplateDraft;
  setEditorType: Dispatch<SetStateAction<string>>;
  editorType: string;
  htmlMap: Record<string, string>;
  cssMap: Record<string, string>;
  jsMap: Record<string, string>;
  setHtmlMap: Dispatch<SetStateAction<Record<string, string>>>;
  setCssMap: Dispatch<SetStateAction<Record<string, string>>>;
  setJsMap: Dispatch<SetStateAction<Record<string, string>>>;
  previewUrl?: string; // КРИТИЧНО: Новый prop
}) => {
  const currentFileId = editorMode !== 'Visualization' ? editorMode : null;

  const codeInFile = useMemo(() => {
    if (!currentFileId) return '';

    switch (editorType) {
      case 'text/html':
        return htmlMap[currentFileId] ?? '';
      case 'text/css':
        return cssMap[currentFileId] ?? '';
      case 'text/javascript':
        return jsMap[currentFileId] ?? '';
      default:
        return '';
    }
  }, [currentFileId, editorType, htmlMap, cssMap, jsMap]);

  return (
    <Box
      sx={{
        display: 'flex',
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
          gridTemplateColumns: '1fr 5fr'
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <SideBarRedactor
            setCurrentId={setEditorMode}
            currentId={editorMode}
            handleFileInputChange={() => void 0}
            assetList={(widgetTemplateFiles as INode[]) || []}
            instanceInfo={{
              draftId: widgetTemplateDraft.draftId,
              sourceId: widgetTemplateDraft.sourceId,
              type: EAssetResourceType.WIDGET_TEMPLATE
            }}
            addItemToList={(item) =>
              store.dispatch(addWidgetTemplateFiles(item))
            }
            removeItemsFromList={(itemsIds) =>
              store.dispatch(removeWidgetTemplateFiles(itemsIds))
            }
            setAssetList={(newList) =>
              store.dispatch(setWidgetTemplateFiles(newList))
            }
          />
        </Box>
        <Box sx={{ height: '100%' }}>
          <Grid
            sx={{
              height: '100%',
              gridTemplateRows: '52px 38px 1fr',
              display: 'grid'
            }}
          >
            <Stack
              flexDirection='row'
              sx={{ padding: '0 12px', alignItems: 'center' }}
            >
              <TypographyMontserrat500 fontSize='16px'>
                Widget code
              </TypographyMontserrat500>
            </Stack>

            {/* TABS WITH SCROLL */}
            <Stack
              flexDirection='row'
              sx={{
                height: '40px',
                padding: '4px 4px 4px 4px',
                gap: '4px',
                width: '100%',
                overflowX: 'auto',
                whiteSpace: 'nowrap',
                '&::-webkit-scrollbar': { height: '4px' },
                '&::-webkit-scrollbar-track': {
                  background: 'transparent'
                },
                '&::-webkit-scrollbar-thumb': {
                  background: '#444',
                  borderRadius: '4px'
                },
                '&::-webkit-scrollbar-thumb:hover': { background: '#666' }
              }}
            >
              {widgetTemplateFiles?.map((file) => (
                <Box
                  key={file.id}
                  sx={{ flexShrink: 0 }}
                >
                  <TabMUIButton
                    selected={editorMode === file.id}
                    onClick={() => {
                      setEditorMode(file.id);
                      setEditorType(file.contentType);
                    }}
                  >
                    {file.contentType === 'text/html' && <HtmlIcon />}
                    {file.contentType === 'text/javascript' && (
                      <JavascriptIcon />
                    )}
                    {file.contentType === 'text/css' && <CssIcon />}
                    <TypographyMontserrat500
                      sx={{ fontSize: '14px', whiteSpace: 'nowrap' }}
                    >
                      {file.name}
                    </TypographyMontserrat500>
                  </TabMUIButton>
                </Box>
              ))}

              <Box
                sx={{
                  flexShrink: 0,
                  position: 'sticky',
                  right: 0,
                  zIndex: 2,
                  backgroundColor: '#10161C',
                  borderLeft: '1px solid #FFFFFF26'
                }}
              >
                <TabMUIButton
                  selected={editorMode === 'Visualization'}
                  onClick={() => {
                    setEditorMode('Visualization');
                    setEditorType('Visualization');
                  }}
                >
                  <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                    Visualization
                  </TypographyMontserrat500>
                </TabMUIButton>
              </Box>
            </Stack>

            <Stack
              sx={{
                borderTop: '1px solid #FFFFFF26',
                width: '100%',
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
                {editorMode === 'Visualization' ? (
                  // КРИТИЧНО: Используем previewUrl вместо htmlRootUrl
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#10161C',
                      borderRadius: '6px'
                    }}
                  >
                    <iframe
                      height='100%'
                      width='100%'
                      src={previewUrl || widgetTemplateDraft.htmlRootUrl}
                      style={{ border: 'none' }}
                      title='Widget Preview'
                    />
                  </Box>
                ) : currentFileId ? (
                  <CodeMirrorComponent
                    key={currentFileId}
                    fileId={currentFileId}
                    visualistation={
                      previewUrl || widgetTemplateDraft.htmlRootUrl
                    }
                    language={editorType}
                    editorType={editorType}
                    tiled={false}
                    codeInFile={codeInFile}
                    setHtmlContent={(v) =>
                      setHtmlMap((prev) => ({
                        ...prev,
                        [currentFileId]: v as string
                      }))
                    }
                    setCssContent={(v) =>
                      setCssMap((prev) => ({
                        ...prev,
                        [currentFileId]: v as string
                      }))
                    }
                    setJsContent={(v) =>
                      setJsMap((prev) => ({
                        ...prev,
                        [currentFileId]: v as string
                      }))
                    }
                    widgetTemplateDraft={widgetTemplateDraft}
                    widgetTemplateFiles={widgetTemplateFiles}
                  />
                ) : null}
              </Box>
            </Stack>
          </Grid>
        </Box>
      </Grid>
    </Box>
  );
};
