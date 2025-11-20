import * as React from 'react';
import { BlocksResultProps } from '@grapesjs/react';
import { MAIN_BG_COLOR, MAIN_TXT_COLOR, cx } from './common';
import { Box, Stack } from '@mui/system';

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
    <Box
      className={cx(
        'gjs-custom-block-manager p-0 w-[auto]',
        MAIN_BG_COLOR,
        MAIN_TXT_COLOR
      )}
      style={{ height: 'calc(100% - 150px)', overflowY: 'auto' }}
    >
      {Array.from(mapCategoryBlocks).map(([category, blocks]) => (
        <Box key={category}>
          <Stack className={cx('py-2 px-4', MAIN_BG_COLOR, MAIN_TXT_COLOR)}>
            {category}
          </Stack>
          <Stack
            flexDirection={'row'}
            className='flex flex-col gap-[6px] p-2'
          >
            {blocks.map((block) => (
              <Stack
                flexDirection={'row'}
                key={block.getId()}
                draggable
                className={cx(
                  'flex items-center rounded cursor-pointer px-5 transition-colors bg-[#10161C80] h-10 box-border'
                )}
                onDragStart={(ev) => dragStart(block, ev.nativeEvent)}
                onDragEnd={() => dragStop(false)}
              >
                <Stack
                  className='h-8 w-8 flex items-center justify-center flex-shrink-0 overflow-hidden rounded'
                  dangerouslySetInnerHTML={
                    block.getMedia()
                      ? { __html: block.getMedia()! }
                      : {
                          __html:
                            '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>'
                        }
                  }
                />
                <Stack
                  className={cx('text-sm ml-2 w-full truncate', MAIN_TXT_COLOR)}
                  title={block.getLabel()}
                >
                  {block.getLabel()}
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Box>
      ))}
      <style jsx>{`
        .gjs-custom-block-manager {
          max-height: calc(100vh - 180px); /* Adjust based on your layout */
          overflow-y: auto;
          margin-bottom: 100px;
          position: relative;
          contain: layout;
        }

        /* Hide scrollbar for WebKit browsers */
        .gjs-custom-block-manager::-webkit-scrollbar {
          display: none;
        }

        /* Hide scrollbar for Firefox */
        .gjs-custom-block-manager {
          scrollbar-width: none;
        }
      `}</style>
    </Box>
  );
}
