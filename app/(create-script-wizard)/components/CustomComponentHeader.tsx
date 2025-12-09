import * as React from 'react';
import { useEditorMaybe } from '@grapesjs/react';
import { Box, Tooltip } from '@mui/material';
import { Stack } from '@mui/system';

import { cx } from './common';

interface CustomComponentHeaderProps {
  className?: string;
}

export default function CustomComponentHeader({
  className
}: CustomComponentHeaderProps) {
  const editor = useEditorMaybe();

  if (!editor) {
    return (
      <Box
        className={cx('flex items-center gap-2 p-4', className)}
        sx={{
          background: 'rgba(16, 22, 28, 0.5)',
          color: 'white',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}
      >
        <div
          className='h-8 w-8 flex items-center justify-center flex-shrink-0 overflow-hidden rounded'
          dangerouslySetInnerHTML={{
            __html:
              '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>'
          }}
        />
        <span className='truncate'>
          <Tooltip
            title='Editor not loaded'
            placement='top'
          >
            <span>Editor not loaded</span>
          </Tooltip>
        </span>
      </Box>
    );
  }

  const selectedComponent = editor.getSelected();
  const blocks = editor.Blocks.getAll();

  let blockLabel = 'No Component Selected';
  let blockMedia =
    '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>';

  if (selectedComponent) {
    console.log('Selected Component Properties:', {
      blockId: selectedComponent.get('blockId'),
      gjs_type: selectedComponent.get('gjs_type'),
      type: selectedComponent.get('type'),
      tagName: selectedComponent.get('tagName'),
      name: selectedComponent.get('name'),
      attributes: selectedComponent.getAttributes(),
      components: selectedComponent
        .components()
        .map(
          (c: { get: (arg0: string) => any }) =>
            c.get('type') || c.get('tagName')
        )
    });

    console.log(
      'Available Blocks:',
      blocks.map(
        (b: {
          getId: () => any;
          getLabel: () => any;
          getMedia: () => any;
          get: (arg0: string) => any;
        }) => ({
          id: b.getId(),
          label: b.getLabel(),
          media: b.getMedia(),
          icon: b.get('icon')
        })
      )
    );

    const possibleBlockIds = [
      selectedComponent.get('blockId'),
      selectedComponent.get('gjs_type'),
      selectedComponent.get('type'),
      selectedComponent.getAttributes()['data-block'],
      selectedComponent.getAttributes()['data-component-id'],
      selectedComponent.get('tagName')
    ].filter(Boolean);

    let matchedBlock = null;
    for (const id of possibleBlockIds) {
      matchedBlock = blocks.find(
        (block: { getId: () => any }) => block.getId() === id
      );
      if (matchedBlock) break;
    }

    if (matchedBlock) {
      blockLabel = matchedBlock.getLabel() || 'Unnamed Block';
      blockMedia = matchedBlock.getMedia() || blockMedia;
      console.log('Matched Block:', {
        id: matchedBlock.getId(),
        label: blockLabel,
        media: blockMedia
      });
    } else {
      blockLabel =
        selectedComponent.get('name') ||
        selectedComponent.get('tagName') ||
        'Unknown Component';
      console.log('No matching block found, using fallback:', blockLabel);
    }
  }

  return (
    <Box
      className={cx('flex items-center gap-2 p-4', className)}
      sx={{
        background: 'rgba(16, 22, 28, 0.5)',
        color: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}
    >
      <Stack dangerouslySetInnerHTML={{ __html: blockMedia }} />
      <span className='truncate'>
        <Tooltip
          title={blockLabel}
          placement='top'
        >
          <span>{blockLabel}</span>
        </Tooltip>
      </span>
    </Box>
  );
}
