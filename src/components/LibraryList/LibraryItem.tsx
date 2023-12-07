import { LibraryFakeInterface } from '@/app/scripts_library/const';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/material';
import { useMemo, useState } from 'react';

const LibraryItem = ({ icon, title, children }: LibraryFakeInterface) => {
  const [isChilderOpened, setIsChildrenOpened] = useState<boolean>(false);

  return (
    <Stack
      flexDirection={'row'}
      sx={{ marginBottom: '10px' }}
    >
      {children.length === 0 ? (
        <Stack
          flexDirection={'row'}
          gap={'4px'}
          sx={{
            marginLeft: '5px',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'start'
            // backgroundColor: 'red',
          }}
        >
          {icon}
          <TypographyMontserrat500 fontSize={'14px'}>
            {title}
          </TypographyMontserrat500>
        </Stack>
      ) : isChilderOpened ? (
        <Stack
          flexDirection={'column'}
          gap={'4px'}
          sx={{
            width: '100%',
            alignItems: 'start',
            justifyContent: 'start'
            // backgroundColor: 'blue',
          }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'start',
              //   backgroundColor: 'orange',
              width: '100%',
              gap: '10px'
            }}
          >
            <IconButtonWithoutBackground
              onClick={() => {
                setIsChildrenOpened(false);
              }}
            >
              <Stack>
                <ArrowUpIcon />
              </Stack>
            </IconButtonWithoutBackground>

            {icon}
            <TypographyMontserrat500 fontSize={'14px'}>
              {title}
            </TypographyMontserrat500>
          </Stack>
          <Stack marginLeft={'32px'}>
            {children.map((libraryItem, index) => (
              <LibraryItem
                icon={libraryItem.icon}
                title={libraryItem.title}
                children={libraryItem.children}
              />
            ))}
          </Stack>
        </Stack>
      ) : (
        <Stack
          flexDirection={'column'}
          sx={{ width: '100%' }}
          gap={'10px'}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'start',
              //   backgroundColor: 'yellow',
              width: '100%'
            }}
            gap={'4px'}
          >
            <IconButtonWithoutBackground
              onClick={() => {
                setIsChildrenOpened(true);
              }}
            >
              <Stack>
                <ArrowRightIcon />
              </Stack>
            </IconButtonWithoutBackground>

            {icon}
            <TypographyMontserrat500 fontSize={'14px'}>
              {title}
            </TypographyMontserrat500>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

export default LibraryItem;
