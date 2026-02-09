import React, { useState, useEffect } from 'react';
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
  const [selectedComponent, setSelectedComponent] = useState<any>(null);

  useEffect(() => {
    if (!editor) return;

    const updateSelected = () => {
      setSelectedComponent(editor.getSelected());
    };

    editor.on('component:selected', updateSelected);

    updateSelected();

    return () => {
      editor.off('component:selected', updateSelected);
    };
  }, [editor]);

  if (!editor || !selectedComponent) {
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
            title='No selection'
            placement='top'
          >
            <span>No selection</span>
          </Tooltip>
        </span>
      </Box>
    );
  }

  const blocks = editor.Blocks.getAll();
  const componentType = selectedComponent.get('type');

  const typeDef = editor.Components.getType(componentType);

  const possibleBlockIds = [
    selectedComponent.get('blockId'),
    selectedComponent.getAttributes()['data-block'],
    componentType
  ].filter(Boolean);

  let matchedBlock = null;
  for (const id of possibleBlockIds) {
    matchedBlock = blocks.find((block: any) => block.getId() === id);
    if (matchedBlock) break;
  }

  let blockMedia =
    '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/></svg>';

  if (selectedComponent.get('icon')) {
    blockMedia = selectedComponent.get('icon');
  } else if (matchedBlock && matchedBlock.getMedia()) {
    blockMedia = matchedBlock.getMedia();
  } else if (
    typeDef &&
    typeDef.model &&
    typeDef.model.prototype.defaults.icon
  ) {
    blockMedia = typeDef.model.prototype.defaults.icon;
  } else if (typeDef && typeDef.icon) {
    blockMedia = typeDef.icon;
  }

  let blockLabel = 'Unknown Component';

  const customName = selectedComponent.label;
  const defaultName = typeDef
    ? typeDef.model.prototype.defaults.label || typeDef.label
    : '';

  if (
    customName &&
    customName !== defaultName &&
    customName !== componentType
  ) {
    blockLabel = customName;
  } else if (matchedBlock && matchedBlock.getLabel()) {
    blockLabel = matchedBlock.getLabel();
  } else if (defaultName) {
    blockLabel = defaultName;
  } else {
    blockLabel = componentType || selectedComponent.get('tagName');
  }

  if (blockLabel) {
    blockLabel = blockLabel.charAt(0).toUpperCase() + blockLabel.slice(1);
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
      <Stack
        sx={{
          '& svg': {
            width: '24px',
            height: '24px',
            display: 'block'
          }
        }}
        dangerouslySetInnerHTML={{ __html: blockMedia }}
      />
      <span
        className='truncate font-medium'
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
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
