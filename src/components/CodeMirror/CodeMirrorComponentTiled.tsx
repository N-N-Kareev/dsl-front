import { Stack } from '@mui/material';
import CodeMirrorComponent from './CodeMirrorComponent';
import { SetStateAction } from 'react';

const CodeMirrorComponentTiled = ({
  language,
  setJsContent,
  setCssContent,
  setHtmlContent,
  // jsContent,
  // cssContent,
  // htmlContent,
  visualistation,
  codeInFile,
  editorType
}: {
  language: string;
  setJsContent: React.Dispatch<SetStateAction<string>>;
  setCssContent: React.Dispatch<SetStateAction<string>>;
  setHtmlContent: React.Dispatch<SetStateAction<string>>;
  // jsContent: string;
  // cssContent: string;
  // htmlContent: string;
  visualistation: string;
  codeInFile: string;
  editorType: string;
}) => {
  return (
    <Stack
      sx={{
        backgroundColor: '#10161C80',
        borderRadius: '6px',
        overflow: 'hidden'
      }}
    >
      <CodeMirrorComponent
        language={language}
        tiled
        setJsContent={setJsContent}
        setCssContent={setCssContent}
        setHtmlContent={setHtmlContent}
        // jsContent={jsContent}
        // cssContent={cssContent}
        // htmlContent={htmlContent}
        visualistation={visualistation}
        codeInFile={codeInFile}
        editorType={editorType}
      />
    </Stack>
  );
};

export default CodeMirrorComponentTiled;
