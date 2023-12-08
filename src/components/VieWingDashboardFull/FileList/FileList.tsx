'use client';

import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { ListIcon } from '@/public/icons/List.icon';
import { SortIcon } from '@/public/icons/Sort.icon';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { files } from './constants';
import { WordIcon } from '@/public/icons/Word.icon';
import { DownloadIcon } from '@/public/icons/Download.icon';

export const FileList = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        height: '100%',
        gap: '4px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          backgroundColor: '#10161C',
          borderRadius: '6px 6px 0 0'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%',
            // height: '64px',
            gap: '12px',
            marginLeft: '30px'
          }}
        >
          <ListIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Список файлов
          </TypographyMontserrat500>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            // height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <EditIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            // height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <ArrowPatchIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            // height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '10px 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>
      <Stack
        direction={'column'}
        sx={{
          width: '100%',
          height: '100%',
          backgroundColor: '#10161C',
          borderRadius: '0 0 6px 6px'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            width: '100%',
            // height: '64px',
            // padding: '10px 0',
            borderBottom: '1px solid #FFFFFF26'
          }}
        >
          <Stack
            direction={'row'}
            sx={{
              padding: '10px 0',
              paddingLeft: '34px',
              borderRight: '1px solid #FFFFFF26',
              gap: '5px',
              justifyContent: 'start',
              alignItems: 'center',
              width: '100%'
            }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '16px', fontWeight: '700' }}
            >
              Общее кол-во файлов:
            </TypographyMontserrat500>
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              10
            </TypographyMontserrat500>
          </Stack>
          <Stack
            direction={'row'}
            sx={{
              width: '60%',
              gap: '8px',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              Сортировать по:
            </TypographyMontserrat500>
            <SortIcon />
          </Stack>
        </Stack>
        <Stack
          direction={'column'}
          sx={{
            width: '100%',
            minHeight: '100px',
            maxHeight: '325px',
            overflowY: 'auto',
            overflowX: 'hidden',
            '&::-webkit-scrollbar': {
              width: '4px'
            },
            '&::-webkit-scrollbar-thumb': {
              width: '4px',
              height: '96px',
              background: '#D3D6E726',
              borderRadius: '4px'
            },
            '&::-webkit-scrollbar-button': {
              backgroundColor: 'transparent',
              height: '0'
            }
          }}
        >
          {files.map((item, index) => (
            <Stack
              key={index}
              direction={'row'}
              sx={{
                width: '100%',
                height: '80px',
                padding: '0 22px 0 34px',
                borderBottom: '1px solid #FFFFFF26',
                '&:last-child': {
                  marginBottom: '10px'
                }
              }}
            >
              <Stack
                direction={'row'}
                sx={{ gap: '18px', alignItems: 'center', width: '100%' }}
              >
                <WordIcon />
                <Stack direction={'column'}>
                  <TypographyMontserrat500
                    sx={{ fontWeight: '700', fontSize: '16px' }}
                  >
                    {item.name}
                  </TypographyMontserrat500>
                  <TypographyMontserrat600
                    sx={{ fontSize: '12px', color: '#D3D6E7' }}
                  >
                    {item.date}
                  </TypographyMontserrat600>
                </Stack>
              </Stack>
              <Stack
                direction={'row'}
                sx={{
                  width: '80px',
                  height: '80px',
                  borderLeft: '1px solid #FFFFFF26',
                  borderRight: '1px solid #FFFFFF26',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: '44px',
                  padding: '0 10px'
                }}
              >
                <IconButtonWithoutBackground>
                  <DownloadIcon />
                </IconButtonWithoutBackground>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};
