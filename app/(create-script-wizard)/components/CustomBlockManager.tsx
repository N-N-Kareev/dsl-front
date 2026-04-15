import * as React from 'react';
import { Box, Stack, useMediaQuery, useTheme } from '@mui/system';

import { MAIN_BG_COLOR, MAIN_TXT_COLOR, cx } from './common';
import { CustomBlockManagerProps } from './types';

const DISPLAY_CATEGORIES = ['Main', 'Script Wizard'];

export default function CustomBlockManager({
  mapCategoryBlocks,
  dragStart,
  dragStop
}: CustomBlockManagerProps) {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down(1700));

  const categorySections = Array.from(mapCategoryBlocks).filter(([category]) =>
    DISPLAY_CATEGORIES.includes(category)
  );

  if (!categorySections.length) {
    return null;
  }

  return (
    <Box
      className={cx('gjs-custom-block-manager p-0 w-[auto]', MAIN_TXT_COLOR)}
      sx={{
        height: '100%',
        overflowY: 'auto',
        padding: isSmallScreen ? '4px' : '0',
        background: 'transparent',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
        '-ms-overflow-style': 'none'
      }}
    >
      <Stack className={cx('flex-col gap-3 p-1')}>
        {categorySections.map(([category, blocks]) => (
          <Stack
            key={category}
            className={cx('flex-col gap-1')}
          >
            <Stack
              className={cx(
                'sticky top-0 z-10 py-2 px-4 text-sm font-semibold',
                MAIN_BG_COLOR,
                MAIN_TXT_COLOR
              )}
              sx={{
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(6px)'
              }}
            >
              {category}
            </Stack>

            <Stack className={cx('flex-col gap-1 px-1')}>
              {blocks.map((block) => (
                <Stack
                  flexDirection='row'
                  key={block.getId()}
                  draggable
                  className={cx(
                    'flex items-center rounded cursor-pointer transition-colors bg-[#10161C80] box-border',
                    isSmallScreen
                      ? 'justify-center p-2 w-12 h-12 min-h-12'
                      : 'px-5 h-10 w-full'
                  )}
                  onDragStart={(ev) => dragStart(block, ev.nativeEvent)}
                  onDragEnd={() => dragStop(false)}
                  title={isSmallScreen ? block.getLabel() : ''}
                >
                  <Stack
                    className={cx(
                      'flex items-center justify-center flex-shrink-0 overflow-hidden rounded',
                      'h-8 w-8'
                    )}
                    dangerouslySetInnerHTML={
                      block.getMedia()
                        ? { __html: block.getMedia()! }
                        : {
                            __html:
                              '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>'
                          }
                    }
                  />

                  {!isSmallScreen && (
                    <Stack
                      className={cx(
                        'text-sm ml-2 w-full truncate',
                        MAIN_TXT_COLOR
                      )}
                      title={block.getLabel()}
                    >
                      {block.getLabel()}
                    </Stack>
                  )}
                </Stack>
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>

      <style jsx>{`
        .gjs-custom-block-manager {
          max-height: calc(100vh - 180px);
          overflow-y: auto;
          margin-bottom: 100px;
          position: relative;
          contain: layout;
        }
        .gjs-custom-block-manager::-webkit-scrollbar {
          display: none;
        }
        .gjs-custom-block-manager {
          scrollbar-width: none;
        }
      `}</style>
    </Box>
  );
}
