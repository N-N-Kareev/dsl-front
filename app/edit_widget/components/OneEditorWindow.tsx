// 'use client';

// import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
// import { WidgetTemplateDraft } from '@/src/store/counter/widgetTemplateDraftSlice';
// import { WidgetTemplateFile } from '@/src/store/counter/widgetTemplateFilesSlice';
// import { Box, MenuItem, Select } from '@mui/material';
// import { useMemo, useState } from 'react';

// interface Props {
//   widgetTemplateFiles: WidgetTemplateFile[];
//   widgetTemplateDraft: WidgetTemplateDraft;

//   htmlMap: Record<string, string>;
//   cssMap: Record<string, string>;
//   jsMap: Record<string, string>;

//   setHtmlMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;
//   setCssMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;
//   setJsMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;

//   editorMode: string;
//   setEditorMode: (v: string) => void;

//   editorType: string;
//   setEditorType: (v: string) => void;
// }

// export function OneEditorWindow({
//   widgetTemplateFiles,
//   htmlMap,
//   cssMap,
//   jsMap,
//   setHtmlMap,
//   setCssMap,
//   setJsMap
// }: Props) {
//   const files = useMemo(() => {
//     return widgetTemplateFiles.filter((f) =>
//       ['text/html', 'text/css', 'text/javascript'].includes(f.contentType)
//     );
//   }, [widgetTemplateFiles]);

//   const [activeFileId, setActiveFileId] = useState<string | null>(
//     files[0]?.id ?? null
//   );

//   const activeFile = files.find((f) => f.id === activeFileId);

//   const value =
//     activeFile?.contentType === 'text/html'
//       ? (htmlMap[activeFile.id] ?? '')
//       : activeFile?.contentType === 'text/css'
//         ? (cssMap[activeFile.id] ?? '')
//         : activeFile?.contentType === 'text/javascript'
//           ? (jsMap[activeFile.id] ?? '')
//           : '';

//   const onChange = (v: string) => {
//     if (!activeFile) return;

//     if (activeFile.contentType === 'text/html') {
//       setHtmlMap((p) => ({ ...p, [activeFile.id]: v }));
//     }
//     if (activeFile.contentType === 'text/css') {
//       setCssMap((p) => ({ ...p, [activeFile.id]: v }));
//     }
//     if (activeFile.contentType === 'text/javascript') {
//       setJsMap((p) => ({ ...p, [activeFile.id]: v }));
//     }
//   };

//   return (
//     <Box sx={{ height: '80vh', display: 'flex', flexDirection: 'column' }}>
//       <Box sx={{ p: 1 }}>
//         <Select
//           size='small'
//           value={activeFileId ?? ''}
//           onChange={(e) => setActiveFileId(e.target.value)}
//         >
//           {files.map((f) => (
//             <MenuItem
//               key={f.id}
//               value={f.id}
//             >
//               {f.name}
//             </MenuItem>
//           ))}
//         </Select>
//       </Box>

//       <Box sx={{ flex: 1 }}>
//         {activeFile && (
//           <CodeMirrorComponent
//             title={activeFile.name}
//             value={value}
//             language={
//               activeFile.contentType === 'text/html'
//                 ? 'html'
//                 : activeFile.contentType === 'text/css'
//                   ? 'css'
//                   : 'javascript'
//             }
//             onChange={onChange}
//           />
//         )}
//       </Box>
//     </Box>
//   );
// }
