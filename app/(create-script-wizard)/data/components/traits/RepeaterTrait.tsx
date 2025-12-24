// components/traits/RepeaterTrait.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { useEditor } from '@grapesjs/react';
import { Box, TextField, IconButton, Button, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete'; // Или ваш SVG
import AddIcon from '@mui/icons-material/Add'; // Или ваш SVG

interface RepeaterItem {
  id: string;
  label: string;
}

export const RepeaterTrait = ({ trait }) => {
  const editor = useEditor();
  const selectedComponent = editor.getSelected();
  const [items, setItems] = useState<RepeaterItem[]>([]);

  // 1. Читаем конфигурацию из определения трейта
  // Пример: { type: 'repeater', itemId: 'child-type', itemLabel: 'text' }
  const childType = trait.get('itemId') || 'text'; // Тип компонента для создания (например, 'custom-button')
  const labelTraitName = trait.get('itemLabel') || 'content'; // Какой трейт/свойство редактировать (например, 'text')
  const defaultLabel = trait.get('defaultLabel') || 'New Item';

  // 2. Функция синхронизации: ищет детей и берет их данные
  const syncItems = useCallback(() => {
    if (!selectedComponent) return;

    // Фильтруем только нужные типы детей (или всех, если childType не задан жестко)
    // Если childType === '*', берем всех прямых потомков
    const children = selectedComponent.components();

    const mapped = children.map((child) => {
      // Пытаемся получить значение для отображения в инпуте
      // Сначала ищем в Traits (так как у вас логика завязана на traits)
      let val = '';
      const childTrait = child.getTrait(labelTraitName);

      if (childTrait) {
        val = childTrait.getValue();
      } else {
        // Если трейта нет, пробуем content или attributes
        val =
          child.get(labelTraitName) ||
          child.getAttributes()[labelTraitName] ||
          '';
      }

      return {
        id: child.getId(),
        label: val
      };
    });

    // Фильтруем, если нужно только определенный тип (опционально)
    const filtered =
      childType !== '*'
        ? mapped.filter((_, i) => children.at(i).get('type') === childType)
        : mapped;

    setItems(filtered);
  }, [selectedComponent, childType, labelTraitName]);

  // 3. Подписка на события редактора
  useEffect(() => {
    syncItems();
    // Слушаем изменения компонентов, чтобы список был актуален
    const upEvent = 'component:update';
    // Слушаем изменение структуры (удаление/добавление через канвас)
    const collEvent = 'component:collection';

    editor.on(upEvent, syncItems);
    editor.on(collEvent, syncItems);

    return () => {
      editor.off(upEvent, syncItems);
      editor.off(collEvent, syncItems);
    };
  }, [syncItems, editor]);

  // 4. Обработчик изменения текста
  const handleLabelChange = (id: string, newVal: string) => {
    // Обновляем локально для быстродействия
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, label: newVal } : item))
    );

    const child = selectedComponent
      ?.components()
      .models.find((c) => c.getId() === id);
    if (!child) return;

    // Пытаемся обновить трейт
    const childTrait = child.getTrait(labelTraitName);
    if (childTrait) {
      childTrait.setValue(newVal); // Это триггернет ваш скрипт updateButton
    } else {
      // Фолбек: обновляем свойство модели (например content)
      child.set(labelTraitName, newVal);
      // Или атрибут
      child.addAttributes({ [labelTraitName]: newVal });
    }
  };

  // 5. Обработчик добавления
  const handleAdd = () => {
    if (!selectedComponent) return;

    // Создаем новый компонент указанного типа
    selectedComponent.append({
      type: childType,
      // Можно передать начальные данные, если нужно
      [labelTraitName]: defaultLabel
    });
  };

  // 6. Обработчик удаления
  const handleRemove = (id: string) => {
    const child = selectedComponent
      ?.components()
      .models.find((c) => c.getId() === id);
    child?.remove();
  };

  return (
    <Box sx={{ p: 1, width: '100%' }}>
      <Typography
        variant='caption'
        sx={{ color: '#aaa', mb: 1, display: 'block' }}
      >
        {trait.getLabel()}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {items.map((item) => (
          <Box
            key={item.id}
            sx={{ display: 'flex', gap: 1, alignItems: 'center' }}
          >
            <TextField
              size='small'
              value={item.label}
              onChange={(e) => handleLabelChange(item.id, e.target.value)}
              fullWidth
              sx={{
                // Ваши стили инпута из common.ts или utils
                '& .MuiInputBase-root': { color: 'white', fontSize: '12px' },
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' }
              }}
            />
            <IconButton
              size='small'
              onClick={() => handleRemove(item.id)}
              sx={{ color: '#ff4d4f' }}
            >
              <svg
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='currentColor'
              >
                <path d='M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z' />
              </svg>
            </IconButton>
          </Box>
        ))}

        <Button
          variant='outlined'
          size='small'
          onClick={handleAdd}
          sx={{
            mt: 1,
            color: '#4170ff',
            borderColor: '#4170ff',
            textTransform: 'none'
          }}
        >
          + Add Item
        </Button>
      </Box>
    </Box>
  );
};
