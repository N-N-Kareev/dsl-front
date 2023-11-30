import { Box, Stack } from '@mui/material';
import TabButton from '../CodeEditorLayout/TabButton';
import CodeMirrorComponent from './CodeMirrorComponent';
import { SetStateAction } from 'react';

const CodeMirrorComponentTiled = ({
  language,
  setJsContent,
  setCssContent,
  setHtmlContent,
  jsContent,
  cssContent,
  htmlContent,
}: {
  language: string;
  setJsContent: React.Dispatch<SetStateAction<string>>;
  setCssContent: React.Dispatch<SetStateAction<string>>;
  setHtmlContent: React.Dispatch<SetStateAction<string>>;
  jsContent: string;
  cssContent: string;
  htmlContent: string;
}) => {
  return (
    <Stack
      sx={{
        backgroundColor: '#10161C80',
        borderRadius: '6px',
        overflow: 'hidden',
      }}
    >
      <CodeMirrorComponent
        language={language}
        tiled
        setJsContent={setJsContent}
        setCssContent={setCssContent}
        setHtmlContent={setHtmlContent}
        jsContent={jsContent}
        cssContent={cssContent}
        htmlContent={htmlContent}
      />
    </Stack>
  );
};

export default CodeMirrorComponentTiled;
