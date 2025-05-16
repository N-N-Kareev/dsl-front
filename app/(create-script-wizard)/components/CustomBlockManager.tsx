import * as React from 'react';
import { BlocksResultProps } from '@grapesjs/react';
import { MAIN_BORDER_COLOR, cx } from './common';

export type CustomBlockManagerProps = Pick<
  BlocksResultProps,
  'mapCategoryBlocks' | 'dragStart' | 'dragStop'
>;

export default function CustomBlockManager({
  mapCategoryBlocks,
  dragStart,
  dragStop
}: CustomBlockManagerProps) {
  return (
    <div className='gjs-custom-block-manager'>
      {Array.from(mapCategoryBlocks).map(([category, blocks]) => (
        <div key={category}>
          <div className={cx('py-2 px-4 border-y', MAIN_BORDER_COLOR)}>
            {category}
          </div>
          <div className='flex flex-col gap-2 p-2'>
            {blocks.map((block) => (
              <div
                key={block.getId()}
                draggable
                className={cx(
                  'flex items-center border rounded cursor-pointer py-2 px-5 transition-colors',
                  MAIN_BORDER_COLOR
                )}
                onDragStart={(ev) => dragStart(block, ev.nativeEvent)}
                onDragEnd={() => dragStop(false)}
              >
                <div
                  className='h-10 w-10 flex-shrink-0'
                  dangerouslySetInnerHTML={
                    block.getMedia()
                      ? { __html: block.getMedia()! }
                      : {
                          __html:
                            '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>'
                        }
                  }
                />
                <div
                  className='text-sm ml-3 w-full truncate'
                  title={block.getLabel()}
                >
                  {block.getLabel()}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style jsx>{`
        .gjs-custom-block-manager {
          max-height: calc(100vh - 150px); /* Adjust based on your layout */
          overflow-y: auto;
          margin-bottom: 100px;
          position: relative;
          contain: layout;
          padding-right: 8px; /* Space for scrollbar */
        }

        /* Ensure scrollbar is visible and styled */
        .gjs-custom-block-manager::-webkit-scrollbar {
          width: 8px;
        }

        .gjs-custom-block-manager::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        .gjs-custom-block-manager::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }

        .gjs-custom-block-manager::-webkit-scrollbar-thumb:hover {
          background: #555;
        }

        /* Firefox scrollbar styling */
        .gjs-custom-block-manager {
          scrollbar-width: thin;
          scrollbar-color: #888 #f1f1f1;
        }
      `}</style>
    </div>
  );
}
// import * as React from 'react';
// import { BlocksResultProps } from '@grapesjs/react';
// import { MAIN_BORDER_COLOR, cx } from './common';

// export type CustomBlockManagerProps = Pick<
//   BlocksResultProps,
//   'mapCategoryBlocks' | 'dragStart' | 'dragStop'
// >;

// export default function CustomBlockManager({
//   mapCategoryBlocks,
//   dragStart,
//   dragStop
// }: CustomBlockManagerProps) {
//   return (
//     <div
//       className='gjs-custom-block-manager text-left'
//       style={{ marginBottom: '100px', overflowY: 'scroll' }}
//     >
//       {Array.from(mapCategoryBlocks).map(([category, blocks]) => (
//         <div key={category}>
//           <div className={cx('py-2 px-4 border-y', MAIN_BORDER_COLOR)}>
//             {category}
//           </div>
//           <div className='flex flex-col gap-2 p-2'>
//             {blocks.map((block) => (
//               <div
//                 key={block.getId()}
//                 draggable
//                 className={cx(
//                   'flex items-center border rounded cursor-pointer py-2 px-5 transition-colors',
//                   MAIN_BORDER_COLOR
//                 )}
//                 onDragStart={(ev) => dragStart(block, ev.nativeEvent)}
//                 onDragEnd={() => dragStop(false)}
//               >
//                 <div
//                   className='h-10 w-10 flex-shrink-0'
//                   dangerouslySetInnerHTML={
//                     block.getMedia()
//                       ? { __html: block.getMedia()! }
//                       : {
//                           __html:
//                             '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>'
//                         }
//                   }
//                 />
//                 <div
//                   className='text-sm ml-3 w-full truncate'
//                   title={block.getLabel()}
//                 >
//                   {block.getLabel()}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
