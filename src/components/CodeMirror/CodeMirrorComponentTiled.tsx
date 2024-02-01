import { Stack } from '@mui/material';
import CodeMirrorComponent from './CodeMirrorComponent';
import { SetStateAction } from 'react';

const CodeMirrorComponentTiled = ({
  language,
  setJsContent,
  setCssContent,
  setHtmlContent,
  visualistation,
  codeInFile,
  editorType
}: {
  language: string;
  setJsContent: React.Dispatch<SetStateAction<string>>;
  setCssContent: React.Dispatch<SetStateAction<string>>;
  setHtmlContent: React.Dispatch<SetStateAction<string>>;
  visualistation: string;
  codeInFile: string;
  editorType?: string;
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
        visualistation={visualistation}
        codeInFile={codeInFile}
        editorType={editorType}
      />
    </Stack>
  );
};

export default CodeMirrorComponentTiled;
