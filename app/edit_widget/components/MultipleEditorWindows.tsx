// 'use client';

// import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
// import { WidgetTemplateDraft } from '@/src/store/counter/widgetTemplateDraftSlice';
// import { WidgetTemplateFile } from '@/src/store/counter/widgetTemplateFilesSlice';
// import { Box } from '@mui/system';

// interface Props {
//   widgetTemplateFiles: WidgetTemplateFile[];
//   widgetTemplateDraft: WidgetTemplateDraft;

//   htmlMap: Record<string, string>;
//   cssMap: Record<string, string>;
//   jsMap: Record<string, string>;

//   activeHtmlId: string | null;
//   activeCssId: string | null;
//   activeJsId: string | null;

//   setHtmlMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;
//   setCssMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;
//   setJsMap: React.Dispatch<React.SetStateAction<Record<string, string>>>;

//   setActiveHtmlId: (id: string | null) => void;
//   setActiveCssId: (id: string | null) => void;
//   setActiveJsId: (id: string | null) => void;

//   previewUrl: string;
// }

// export function MultipleEditorWindows({
//   widgetTemplateFiles,
//   htmlMap,
//   cssMap,
//   jsMap,
//   activeHtmlId,
//   activeCssId,
//   activeJsId,
//   setHtmlMap,
//   setCssMap,
//   setJsMap,
//   setActiveHtmlId,
//   setActiveCssId,
//   setActiveJsId,
//   previewUrl
// }: Props) {
//   const htmlFiles = widgetTemplateFiles.filter(
//     (f) => f.contentType === 'text/html'
//   );
//   const cssFiles = widgetTemplateFiles.filter(
//     (f) => f.contentType === 'text/css'
//   );
//   const jsFiles = widgetTemplateFiles.filter(
//     (f) => f.contentType === 'text/javascript'
//   );

//   return (
//     <Box
//       sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '80vh' }}
//     >
//       {/* HTML */}
//       <Box sx={{ borderRight: '1px solid #ddd' }}>
//         {htmlFiles.map((f) => (
//           <CodeMirrorComponent
//             key={f.id}
//             title={f.name}
//             value={htmlMap[f.id] ?? ''}
//             language='html'
//             isActive={activeHtmlId === f.id}
//             onFocus={() => setActiveHtmlId(f.id)}
//             onChange={(v) => setHtmlMap((p) => ({ ...p, [f.id]: v }))}
//           />
//         ))}
//       </Box>

//       {/* CSS + JS + Preview */}
//       <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//         <Box sx={{ flex: 1, borderBottom: '1px solid #ddd' }}>
//           {cssFiles.map((f) => (
//             <CodeMirrorComponent
//               key={f.id}
//               title={f.name}
//               value={cssMap[f.id] ?? ''}
//               language='css'
//               isActive={activeCssId === f.id}
//               onFocus={() => setActiveCssId(f.id)}
//               onChange={(v) => setCssMap((p) => ({ ...p, [f.id]: v }))}
//             />
//           ))}
//         </Box>

//         <Box sx={{ flex: 1, borderBottom: '1px solid #ddd' }}>
//           {jsFiles.map((f) => (
//             <CodeMirrorComponent
//               key={f.id}
//               title={f.name}
//               value={jsMap[f.id] ?? ''}
//               language='javascript'
//               isActive={activeJsId === f.id}
//               onFocus={() => setActiveJsId(f.id)}
//               onChange={(v) => setJsMap((p) => ({ ...p, [f.id]: v }))}
//             />
//           ))}
//         </Box>

//         <Box sx={{ flex: 1 }}>
//           <iframe
//             src={previewUrl}
//             style={{ width: '100%', height: '100%', border: 'none' }}
//           />
//         </Box>
//       </Box>
//     </Box>
//   );
// }
