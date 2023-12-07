'use client';

import { LibraryFakeInterface } from '@/app/scripts_library/const';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  IconButtonWithoutBackground,
  TitleStyled
} from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/material';
import { useMemo, useState } from 'react';
import LibraryItem from './LibraryItem';

export const LibraryList = ({
  libraryList
}: {
  libraryList: LibraryFakeInterface[];
}): JSX.Element => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [openSubItems, setOpenSubItems] = useState<number[]>([]);

  return (
    <Stack
      flexDirection={'column'}
      sx={{
        alignItems: 'center',
        justifyContent: 'left	',
        width: '100%',
        padding: '14px 22px',
        gap: '10px'
      }}
    >
      {libraryList.map((libraryItem, index) => (
        <Stack
          flexDirection={'column'}
          sx={{
            justifyContent: 'left',
            alignItems: 'center',
            width: '100%',
            gap: '10px'
            // backgroundColor: 'violet',
          }}
          key={index}
        >
          {libraryItem.children.length === 0 ? (
            <Stack
              flexDirection={'row'}
              gap={'4px'}
              sx={{
                marginLeft: '10px',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'start'
                // backgroundColor: 'red',
              }}
            >
              {libraryItem.icon}
              <TypographyMontserrat500 fontSize={'14px'}>
                {libraryItem.title}
              </TypographyMontserrat500>
            </Stack>
          ) : (
            <Stack
              flexDirection={'column'}
              sx={{ width: '100%' }}
              gap={'10px'}
            >
              <Stack
                flexDirection={'row'}
                gap={'4px'}
                sx={{
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'start'
                  //   backgroundColor: 'red',
                }}
              >
                <IconButtonWithoutBackground
                  onClick={() => {
                    if (openItems.includes(index)) {
                      const open = openItems.filter((i) => i !== index);
                      setOpenItems(open);
                    } else {
                      const open = [...openItems, index];
                      setOpenItems(open);
                    }
                  }}
                >
                  {openItems.includes(index) ? (
                    <Box>
                      <ArrowUpIcon />
                    </Box>
                  ) : (
                    <ArrowRightIcon />
                  )}
                </IconButtonWithoutBackground>
                {libraryItem.icon}
                <TypographyMontserrat500 fontSize={'14px'}>
                  {libraryItem.title}
                </TypographyMontserrat500>
              </Stack>
              {openItems.includes(index) ? (
                <Stack
                  flexDirection={'column'}
                  sx={{ marginLeft: '25px' }}
                >
                  {libraryItem.children.map((subItem, subIndex) => (
                    <LibraryItem
                      {...subItem}
                      key={subIndex}
                    />
                  ))}
                </Stack>
              ) : null}
            </Stack>
          )}
        </Stack>
      ))}
    </Stack>
  );
};
/////
