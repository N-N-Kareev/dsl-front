import * as React from 'react';
import { useEditor } from '@grapesjs/react';
import { cx } from './common';
import { Box } from '@mui/material';

interface CustomComponentHeaderProps {
  className?: string;
}

export default function CustomComponentHeader({
  className
}: CustomComponentHeaderProps) {
  const editor = useEditor();
  const selectedComponent = editor.getSelected();
  const blocks = editor.Blocks.getAll();

  let blockLabel = 'No Component Selected';
  let blockMedia =
    '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="gray"/></svg>';

  if (selectedComponent) {
    // Отладка: выводим свойства компонента
    console.log('Selected Component Properties:', {
      blockId: selectedComponent.get('blockId'),
      gjs_type: selectedComponent.get('gjs_type'),
      type: selectedComponent.get('type'),
      tagName: selectedComponent.get('tagName'),
      name: selectedComponent.get('name'),
      attributes: selectedComponent.getAttributes(),
      components: selectedComponent
        .components()
        .map((c) => c.get('type') || c.get('tagName'))
    });

    // Отладка: выводим ID всех блоков
    console.log(
      'Available Blocks:',
      blocks.map((b) => ({
        id: b.getId(),
        label: b.getLabel(),
        media: b.getMedia()
      }))
    );

    // Проверяем различные свойства для поиска блока
    const possibleBlockIds = [
      selectedComponent.get('blockId'),
      selectedComponent.get('gjs_type'),
      selectedComponent.get('type'),
      selectedComponent.getAttributes()['data-block'],
      selectedComponent.get('tagName')
    ].filter(Boolean);

    let matchedBlock = null;
    for (const id of possibleBlockIds) {
      matchedBlock = blocks.find((block) => block.getId() === id);
      if (matchedBlock) break;
    }

    if (matchedBlock) {
      blockLabel = matchedBlock.getLabel();
      blockMedia = matchedBlock.getMedia() || blockMedia;
      console.log('Matched Block:', {
        id: matchedBlock.getId(),
        label: blockLabel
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
      <div
        className='h-8 w-8 flex items-center justify-center flex-shrink-0 overflow-hidden rounded'
        dangerouslySetInnerHTML={{ __html: blockMedia }}
      />
      <span className='truncate'>{blockLabel}</span>
    </Box>
  );
}
