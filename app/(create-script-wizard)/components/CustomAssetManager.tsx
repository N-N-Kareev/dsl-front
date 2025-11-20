import * as React from 'react';
import { AssetsResultProps, useEditor } from '@grapesjs/react';
import { mdiClose } from '@mdi/js';
import Icon from '@mdi/react';
import type { Asset } from 'grapesjs';
import { BTN_CLS } from './common';
import { Box, Stack } from '@mui/system';
import Image from 'next/image';
import { Button } from '@mui/material';

export type CustomAssetManagerProps = Pick<
  AssetsResultProps,
  'assets' | 'close' | 'select'
>;

export default function CustomAssetManager({
  assets,
  select
}: CustomAssetManagerProps) {
  const editor = useEditor();

  const remove = (asset: Asset) => {
    editor.Assets.remove(asset);
  };

  return (
    <Box className='grid grid-cols-3 gap-2 pr-2'>
      {assets.map((asset) => (
        <Box
          key={asset.getSrc()}
          className='relative group rounded overflow-hidden'
        >
          <Image
            className='display-block'
            src={asset.getSrc()}
            alt={''}
          />
          <Stack className='flex flex-col items-center justify-end absolute top-0 left-0 w-full h-full p-5 bg-zinc-700/75 group-hover:opacity-100 opacity-0 transition-opacity'>
            <Button
              type='button'
              className={BTN_CLS}
              onClick={() => select(asset, true)}
            >
              Select
            </Button>
            <Button
              type='button'
              className='absolute top-2 right-2'
              onClick={() => remove(asset)}
            >
              <Icon
                size={1}
                path={mdiClose}
              />
            </Button>
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
