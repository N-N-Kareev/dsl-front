import { Box, Stack } from '@mui/material';
import TabButton from '../CodeEditorLayout/TabButton';
import CodeMirrorComponent from './CodeMirrorComponent';

const CodeMirrorComponentTiled = ({
  setNothing,
  language,
  IconName,
}: {
  setNothing: React.Dispatch<React.SetStateAction<string>>;
  language: string;
  IconName: string;
}) => {
  return (
    <Box>
      <Stack>
        <TabButton
          IconName={IconName}
          TabName="File"
          selected={false}
          setEditorMode={setNothing}
        />
      </Stack>
      <Stack sx={{ backgroundColor: 'blue' }}>
        <CodeMirrorComponent language={language} tiled />
      </Stack>
    </Box>
  );
};

export default CodeMirrorComponentTiled;
