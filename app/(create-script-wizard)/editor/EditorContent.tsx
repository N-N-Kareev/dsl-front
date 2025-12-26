'use client';

import * as React from 'react';
import { useCallback, useEffect, useRef } from 'react';
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider
} from '@grapesjs/react';
import { ThemeProvider } from '@mui/material/styles';
import { useDispatch } from 'react-redux';
import 'grapesjs-plugin-forms';
import 'grapesjs-tabs';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@mui/material';

import CustomModal from '../components/CustomModal';
import CustomAssetManager from '../components/CustomAssetManager';
import Topbar from '../components/Topbar';
import RightSidebar from '../components/RightSidebar';
import LeftSidebar from '../components/LeftSidebar';
import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { AppDispatch } from '../store/store';
import { store } from '@/src/store/store';
import { gjsOptions, MAIN_BORDER_COLOR, theme } from './editorConfig';
import { useEditorState } from './hooks/useEditorState';
import { useEditorLogic } from './hooks/useEditorLogic';
import { useWidgetSave } from './hooks/useWidgetSave';
import { useCodeGeneration } from './hooks/useCodeGeneration';

import 'grapesjs/dist/css/grapes.min.css';
import CodeEditorModal from '../components/CodeEditorModal';

export default function EditorContent() {
  const dispatch = useDispatch<AppDispatch>();
  const editorState = useEditorState();
  const searchParams = useSearchParams();
  const router = useRouter();

  const draftStateRef = useRef({
    widgetTemplateDraftId: '',
    isDraftReady: false
  });

  const codeGeneration = useCodeGeneration();

  // --- UPDATED getEditorCode ---
  const getEditorCode = useCallback(() => {
    if (typeof window === 'undefined') {
      return { html: '', css: '', js: '', pages: [] };
    }

    const editor = (window as any)?.editor;
    if (!editor) return { html: '', css: '', js: '', pages: [] };

    // 1. Global CSS/JS (shared across all pages)
    const globalCss = editor.getCss({ avoidProtected: true });
    const globalJs = editor.getJs();

    // 2. HTML Generator for clean code
    const htmlGenerator = editor.CodeManager.getGenerator('htmljs');

    // 3. Iterate through ALL pages
    const pagesData = editor.Pages.getAll().map((page: any) => {
      const component = page.getMainComponent();
      const pageName = page.getName() || 'Untitled';

      // A. Get raw HTML for this page
      let rawPageHtml = '';
      try {
        rawPageHtml = htmlGenerator.build(component);
      } catch (e) {
        console.warn('HTML generation failed, fallback to toHTML', e);
        rawPageHtml = component.toHTML();
      }

      // B. PROCESS the HTML (Apply Charts normalization, CSS variables, etc.)
      // This ensures normalizeHTMLWithCharts runs for EVERY page
      const { html: processedHtml } = codeGeneration.processPageContent(
        editor,
        component,
        rawPageHtml,
        pageName
      );

      return {
        id: page.getId(),
        name: pageName,
        html: processedHtml // Use the processed version!
      };
    });

    return {
      html: editor.getHtml(), // Current view HTML (for fallback)
      css: globalCss,
      js: globalJs,
      pages: pagesData
    };
  }, [codeGeneration, editorState.name]);
  // -----------------------------

  const editorLogic = useEditorLogic({
    isDraftReady: editorState.isDraftReady,
    widgetTemplateDraftId: editorState.widgetTemplateDraftId,
    dispatch: editorState.dispatch,
    setSelectedTab: editorState.setSelectedTab,
    onOpenCode: editorState.handleOpenCodeModal
  });

  const widgetSave = useWidgetSave({
    departmentId: editorState.departmentId,
    widgetTemplateDraftId: editorState.widgetTemplateDraftId,
    name: editorState.name,
    description: editorState.description,
    widgetTemplateDraft: editorState.widgetTemplateDraft,
    widgetTemplateFiles: editorState.widgetTemplateFiles,
    groups: editorState.groups,
    getEditorCode,
    formatCode: codeGeneration.formatCode,
    setIsSaving: editorState.setIsSaving,
    router
  });

  useEffect(() => {
    draftStateRef.current = {
      widgetTemplateDraftId: editorState.widgetTemplateDraftId,
      isDraftReady: editorState.isDraftReady
    };
  }, [editorState.widgetTemplateDraftId, editorState.isDraftReady]);

  useEffect(() => {
    if (
      editorState.widgetTemplateDraft.draftId &&
      editorState.widgetTemplateDraft.draftId !==
        editorState.widgetTemplateDraftId
    ) {
      editorState.setWidgetTemplateDraftId(
        editorState.widgetTemplateDraft.draftId
      );

      editorState.setIsDraftReady(true);

      store.dispatch(
        getWidgetTemplateFiles(
          editorState.widgetTemplateDraft.draftId,
          editorState.widgetTemplateDraft.sourceId
        )
      );
    }
  }, [
    editorState.widgetTemplateDraft,
    editorState.widgetTemplateDraftId,
    dispatch
  ]);

  useEffect(() => {
    const depId = searchParams.get('departmentId');

    if (depId) {
      editorState.setDepartmentId(depId);
      store.dispatch(createWidgetTemplateDraft(depId));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (editorState.widgetTemplateFiles) {
      const fileTypes = editorState.widgetTemplateFiles.map(
        (f) => f.contentType
      );
      // Optional: Logic for missing types
    }
  }, [editorState.widgetTemplateFiles]);

  return (
    <ThemeProvider theme={theme}>
      <div
        id='gjs'
        style={{
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '100vh',
          height: '100vh',
          overflow: 'hidden'
        }}
      >
        <GjsEditor
          className='gjs-custom-editor'
          grapesjs='https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js'
          grapesjsCss='https://unpkg.com/grapesjs@0.21.8/dist/css/grapes.min.css'
          options={gjsOptions}
          onEditor={editorLogic.onEditor}
        >
          <Topbar
            onCreateWidgetTemplate={widgetSave.handleCreateWidgetTemplate}
            onOpenTitleModal={editorState.handleOpenTitleModal}
            departmentId={editorState.departmentId}
            isSaving={editorState.isSaving}
            widgetName={editorState.name}
            widgetDescription={editorState.description}
            className='min-h-[48px]'
          />
          <div
            className={`flex flex-grow ${MAIN_BORDER_COLOR} overflow-hidden`}
          >
            <LeftSidebar />
            <div className='gjs-column-m flex flex-col flex-grow h-full overflow-hidden relative min-w-0'>
              <Canvas className='flex-grow gjs-custom-editor-canvas h-full w-full' />
            </div>
            <RightSidebar
              className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
              activeTab={editorState.selectedTab}
              onTabChange={editorState.setSelectedTab}
            />
          </div>
          <ModalProvider>
            {({ open, title, content, close }) => (
              <CustomModal
                open={open}
                title={title as React.ReactNode}
                close={close}
              >
                {content as React.ReactNode}
              </CustomModal>
            )}
          </ModalProvider>
          <AssetsProvider>
            {({ assets, select, close, Container }) => (
              <Container>
                <CustomAssetManager
                  assets={assets.map((asset) =>
                    typeof asset === 'string'
                      ? asset
                      : (asset as any).getSrc?.() || ''
                  )}
                  select={select}
                  close={close}
                />
              </Container>
            )}
          </AssetsProvider>
          <CodeEditorModal
            open={editorState.isCodeModalOpen}
            onClose={editorState.handleCloseCodeModal}
          />
        </GjsEditor>

        <CustomModal
          open={editorState.isTitleModalOpen}
          title='Edit Widget Template'
          close={editorState.handleCloseTitleModal}
        >
          <div style={{ padding: '20px', minWidth: '400px' }}>
            <div style={{ marginBottom: '16px' }}>
              <label
                htmlFor='widget-name'
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#fff'
                }}
              >
                Title *
              </label>
              <input
                id='widget-name'
                type='text'
                value={editorState.tempName}
                onChange={(e) => editorState.setTempName(e.target.value)}
                placeholder='Enter widget template title'
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid #555',
                  backgroundColor: '#333',
                  color: '#fff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                htmlFor='widget-description'
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#fff'
                }}
              >
                Description
              </label>
              <textarea
                id='widget-description'
                value={editorState.tempDescription}
                onChange={(e) => editorState.setTempDescription(e.target.value)}
                placeholder='Enter widget template description'
                rows={3}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid #555',
                  backgroundColor: '#333',
                  color: '#fff',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '8px'
              }}
            >
              <Button
                onClick={editorState.handleCloseTitleModal}
                sx={{
                  color: '#fff',
                  border: '1px solid #555',
                  textTransform: 'none'
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={editorState.handleSaveTitleData}
                variant='contained'
                disabled={!editorState.tempName.trim()}
                sx={{
                  backgroundColor: '#4170FF',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#3155CC'
                  }
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </CustomModal>
      </div>
    </ThemeProvider>
  );
}
