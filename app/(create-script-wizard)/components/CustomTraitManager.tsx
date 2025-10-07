import * as React from 'react';
import { createPortal } from 'react-dom';
import { Editor, Trait } from 'grapesjs';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { cx, MAIN_TXT_COLOR } from './common';
import ColorElement from './ColorElement';
import { CustomSelect } from './Select';
import { IconPickerModal } from '@/src/components/CreateFlowchartBlock/IconPickerModal/IconPickerModal';
import { useEffect, useState } from 'react';
import { iconsStore } from '@/src/helpers/getIconsHelper';
import * as AllIcons from '../../../public/icons/flowchartBlock';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Box,
  InputAdornment,
  Select,
  MenuItem,
  Typography,
  Switch,
  FormControl,
  InputLabel
} from '@mui/material';

interface CustomTraitManagerProps {
  traits: Trait[];
}

type ChartLayer = {
  id: string;
  name: string;
  color: string;
  points: { label: string; value: number; color: string }[];
};

type RoadMapMilestone = {
  id: string;
  title: string;
  date: string;
  description: string;
  status: string;
};

type RoadMapData = RoadMapMilestone[];

const accordionIcon = (
  <svg
    width='12'
    height='7'
    viewBox='0 0 12 7'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    style={{ transition: 'transform 0.3s ease' }}
  >
    <path
      d='M1 1L6 6L11 1'
      stroke='#4170FF'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

export default function CustomTraitManager({
  traits
}: CustomTraitManagerProps) {
  const [chartData, setChartData] = useState<ChartLayer[]>([]);
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);
  const [newLayerName, setNewLayerName] = useState('');
  const [newLayerColor, setNewLayerColor] = useState('#ffffff');

  const parseUnitValue = (value: string) => {
    if (!value || typeof value !== 'string')
      return { numericValue: '', unitValue: 'px' };
    if (value === 'auto') return { numericValue: '', unitValue: 'auto' };
    const match = value.match(/^(\d*\.?\d+)([a-zA-Z%]*)$/);
    if (!match) return { numericValue: value, unitValue: 'px' };
    const [, numericValue, unitValue] = match;
    return { numericValue, unitValue: unitValue || 'px' };
  };

  const handleNumberCycle = (trait: Trait, direction: 'up' | 'down') => {
    const step = 1;
    const currentValue = parseFloat(trait.getValue()) || 0;
    const min = trait.attributes.min ?? -Infinity;
    const max = trait.attributes.max ?? Infinity;
    let newValue =
      direction === 'up' ? currentValue + step : currentValue - step;
    newValue = Math.max(min, Math.min(max, newValue));
    handleTraitChange(trait, newValue.toString());
  };

  const [traitStates, setTraitStates] = useState<{
    [key: string]: { value: string; unit: string };
  }>({});

  const handleNumberChange = (
    trait: Trait,
    ev: React.ChangeEvent<HTMLInputElement>
  ) => {
    const traitName = trait.getName();
    const newValue = ev.target.value;
    setTraitStates((prev) => ({
      ...prev,
      [traitName]: {
        ...prev[traitName],
        value: newValue,
        unit: newValue === '' ? 'auto' : prev[traitName]?.unit || 'px'
      }
    }));
    if (newValue === '') {
      handleTraitChange(trait, 'auto');
    } else if (traitStates[traitName]?.unit === 'auto') {
      handleTraitChange(trait, 'auto');
    } else {
      handleTraitChange(
        trait,
        newValue + (traitStates[traitName]?.unit || 'px')
      );
    }
  };

  const handleUnitChange = (
    trait: Trait,
    ev: React.ChangeEvent<{ value: unknown }>
  ) => {
    const traitName = trait.getName();
    const newUnit = ev.target.value as string;
    setTraitStates((prev) => ({
      ...prev,
      [traitName]: {
        ...prev[traitName],
        unit: newUnit,
        value: newUnit === 'auto' ? '' : prev[traitName]?.value || '0'
      }
    }));
    if (newUnit === 'auto') {
      handleTraitChange(trait, 'auto');
    } else if (traitStates[traitName]?.value) {
      handleTraitChange(trait, traitStates[traitName].value + newUnit);
    } else {
      handleTraitChange(trait, '0' + newUnit);
    }
  };

  const handleUnitCycle = (trait: Trait, direction: 'up' | 'down') => {
    const traitName = trait.getName();
    const step = 1;
    const currentValue = parseFloat(traitStates[traitName]?.value) || 0;
    let newValue =
      direction === 'up' ? currentValue + step : currentValue - step;
    setTraitStates((prev) => ({
      ...prev,
      [traitName]: {
        ...prev[traitName],
        value: newValue.toString()
      }
    }));
    if (traitStates[traitName]?.unit === 'auto') {
      handleTraitChange(trait, 'auto');
    } else {
      handleTraitChange(
        trait,
        newValue + (traitStates[traitName]?.unit || 'px')
      );
    }
  };

  const handleTraitChange = (trait: Trait, value: string | boolean) => {
    trait.setValue(value);
  };

  const handleFileChange = (
    trait: Trait,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      handleTraitChange(trait, fileUrl);
    }
  };

  const getIconDataUrl = (iconName: string) => {
    const IconComponent = AllIcons[iconName as keyof typeof AllIcons];
    if (!IconComponent) return null;
    const svgString = renderToStaticMarkup(<IconComponent />);
    return `data:image/svg+xml;base64,${btoa(svgString)}`;
  };

  const handleIconSelect = (iconId: string, trait: Trait) => {
    const iconMeta = iconsStore.find((icon) => icon.id === iconId);
    if (!iconMeta) {
      return;
    }
    const iconSrc = getIconDataUrl(iconMeta.name);
    if (!iconSrc) {
      return;
    }
    console.log(`Selected icon: ${iconSrc}`);
    handleTraitChange(trait, iconSrc);
    setIsIconPickerOpen(false);
  };

  const handleButtonClick = (trait: Trait, options = {}) => {
    if (!editor || typeof editor.getSelected !== 'function') {
      console.error(
        'Editor is not initialized or invalid in CustomTraitManager'
      );
      return;
    }

    const component = editor.getSelected() || trait.attributes.target;
    const command = trait.attributes.command;

    if (typeof command !== 'string') {
      console.warn(
        `Command is not a string for trait: ${trait.getName()}`,
        command
      );
      return;
    }

    if (!component) {
      console.warn(`No component selected or provided for command: ${command}`);
      return;
    }

    if (editor.Commands.get(command)) {
      try {
        console.log(
          `Running command ${command} for component`,
          component,
          'with options',
          options
        );
        editor.runCommand(command, { component, ...options });
      } catch (error) {
        console.error(`Error running command ${command}:`, error);
      }
    } else {
      console.warn(`Command ${command} not found, retrying after 100ms`);
      setTimeout(() => {
        if (editor.Commands.get(command)) {
          try {
            console.log(
              `Retrying command ${command} for component`,
              component,
              'with options',
              options
            );
            editor.runCommand(command, { component, ...options });
          } catch (error) {
            console.error(
              `Error running command ${command} after retry:`,
              error
            );
          }
        } else {
          console.error(`Command ${command} still not registered after retry`);
        }
      }, 100);
    }
  };

  const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);
  const [tableData, setTableData] = useState<string[][]>([]);
  const [cardsData, setCardsData] = useState<
    { title: string; description: string; image: string }[]
  >([]);
  const [roadMapData, setRoadMapData] = useState<RoadMapMilestone[]>([]);
  const [editor, setEditor] = useState<Editor>();

  const handleLayerColorChange = (
    trait: Trait,
    layerIndex: number,
    color: string
  ) => {
    const newData = [...chartData];
    newData[layerIndex] = { ...newData[layerIndex], color };
    setChartData(newData);
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleLayerNameChange = (
    trait: Trait,
    layerIndex: number,
    name: string
  ) => {
    const newData = [...chartData];
    newData[layerIndex] = { ...newData[layerIndex], name };
    setChartData(newData);
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleChartPointChange = (
    trait: Trait,
    layerIndex: number,
    pointIndex: number,
    field: 'label' | 'value' | 'color',
    value: string | number
  ) => {
    const newData = [...chartData];
    newData[layerIndex].points[pointIndex] = {
      ...newData[layerIndex].points[pointIndex],
      [field]: value
    };
    setChartData(newData);
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleTableCellChange = (
    trait: Trait,
    rowIndex: number,
    colIndex: number,
    value: string
  ) => {
    const newData = [...tableData];
    newData[rowIndex][colIndex] = value;
    setTableData(newData);
    console.log('Table cell updated:', {
      rowIndex,
      colIndex,
      value,
      tableData: newData
    });
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleClearCell = (
    trait: Trait,
    rowIndex: number,
    colIndex: number
  ) => {
    const newData = [...tableData];
    newData[rowIndex][colIndex] = '';
    setTableData(newData);
    console.log('Cell cleared:', { rowIndex, colIndex, tableData: newData });
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleRoadMapFieldChange = (
    trait: Trait,
    milestoneIndex: number,
    field: 'title' | 'date' | 'description' | 'status',
    value: string
  ) => {
    const newData = [...roadMapData];
    newData[milestoneIndex] = { ...newData[milestoneIndex], [field]: value };
    setRoadMapData(newData);
    console.log('Roadmap milestone updated:', {
      milestoneIndex,
      field,
      value,
      roadMapData: newData
    });
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleAddRow = (trait: Trait, editor: Editor) => {
    const newData = [...tableData];
    if (newData.length >= 20) {
      editor.Modal.open({
        title: 'Error',
        content: 'Maximum 20 rows allowed.'
      });
      return;
    }
    const newRow = Array(newData[0]?.length || 2).fill('New Cell');
    newData.push(newRow);
    setTableData(newData);
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleAddColumn = (trait: Trait, editor: Editor) => {
    const newData = [...tableData];
    if (newData[0]?.length >= 10) {
      editor.Modal.open({
        title: 'Error',
        content: 'Maximum 10 columns allowed.'
      });
      return;
    }
    newData.forEach((row, i) => {
      row.push(i === 0 ? 'New Header' : 'New Cell');
    });
    setTableData(newData);
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleCardFieldChange = (
    trait: Trait,
    cardIndex: number,
    field: 'title' | 'description' | 'image',
    value: string
  ) => {
    const newData = [...cardsData];
    newData[cardIndex] = { ...newData[cardIndex], [field]: value };
    setCardsData(newData);
    console.log('Card field updated:', {
      cardIndex,
      field,
      value,
      cardsData: newData
    });
    handleTraitChange(trait, JSON.stringify(newData));
  };

  const handleCardImageChange = (
    trait: Trait,
    cardIndex: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      handleCardFieldChange(trait, cardIndex, 'image', fileUrl);
    }
  };

  useEffect(() => {
    traits.forEach((trait) => {
      if (trait.getType() === 'json' && trait.getName() === 'table-data') {
        try {
          const parsedData = JSON.parse(trait.getValue() || '[]');
          setTableData(
            parsedData.length
              ? parsedData
              : [
                  ['Header 1', 'Header 2'],
                  ['Row 1, Col 1', 'Row 1, Col 2']
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in table-data trait:', e);
          setTableData([
            ['Header 1', 'Header 2'],
            ['Row 1, Col 1', 'Row 1, Col 2']
          ]);
        }
      } else if (
        trait.getType() === 'json' &&
        trait.getName() === 'chart-data'
      ) {
        try {
          const parsedData = JSON.parse(trait.getValue() || '[]');
          setChartData(
            parsedData.length
              ? parsedData
              : [
                  {
                    id: crypto.randomUUID(),
                    name: 'Layer 1',
                    color: '#4170FF1A',
                    points: [
                      { label: 'Jan', value: 40, color: '#4170FF1A' },
                      { label: 'Feb', value: 30, color: '#4170FF1A' },
                      { label: 'Mar', value: 50, color: '#4170FF1A' }
                    ]
                  }
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in chart-data trait:', e);
          setChartData([
            {
              id: crypto.randomUUID(),
              name: 'Layer 1',
              color: '#4170FF1A',
              points: [
                { label: 'Jan', value: 40, color: '#4170FF1A' },
                { label: 'Feb', value: 30, color: '#4170FF1A' },
                { label: 'Mar', value: 50, color: '#4170FF1A' }
              ]
            }
          ]);
        }
      } else if (trait.getType() === 'json' && trait.getName() === 'cards') {
        try {
          const parsedData = JSON.parse(trait.getValue() || '[]');
          setCardsData(
            parsedData.length
              ? parsedData
              : [
                  ...Array(6)
                    .fill()
                    .map((_, i) => ({
                      title: `Info ${i + 1}`,
                      description: 'Description',
                      image: 'https://via.placeholder.com/150'
                    }))
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in cards trait:', e);
          setCardsData([
            ...Array(6)
              .fill()
              .map((_, i) => ({
                title: `Info ${i + 1}`,
                description: 'Description',
                image: 'https://via.placeholder.com/150'
              }))
          ]);
        }
      } else if (trait.getType() === 'json' && trait.getName() === 'road-map') {
        try {
          const parsedData = JSON.parse(trait.getValue() || '[]');
          setRoadMapData(
            parsedData.length
              ? parsedData
              : [
                  {
                    id: crypto.randomUUID(),
                    title: 'Milestone 1',
                    date: '2025-07-10',
                    description: 'Description',
                    status: 'planned'
                  }
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in road-map trait:', e);
          setRoadMapData([
            {
              id: crypto.randomUUID(),
              title: 'Milestone 1',
              date: '2025-07-10',
              description: 'Description',
              status: 'planned'
            }
          ]);
        }
      }
    });
  }, [traits]);

  useEffect(() => {
    if (!editor) return;
    const handleTraitChangeEvent = (changedTrait) => {
      if (changedTrait.getName() === 'chart-data') {
        try {
          const newValue = changedTrait.getValue();
          const parsedData = JSON.parse(newValue || '[]');
          setChartData(
            parsedData.length
              ? parsedData
              : [
                  {
                    id: crypto.randomUUID(),
                    name: 'Layer 1',
                    color: '#4170FF1A',
                    points: [
                      { label: 'Jan', value: 40, color: '#4170FF1A' },
                      { label: 'Feb', value: 30, color: '#4170FF1A' },
                      { label: 'Mar', value: 50, color: '#4170FF1A' }
                    ]
                  }
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in chart-data trait:', e);
          setChartData([
            {
              id: crypto.randomUUID(),
              name: 'Layer 1',
              color: '#4170FF1A',
              points: [
                { label: 'Jan', value: 40, color: '#4170FF1A' },
                { label: 'Feb', value: 30, color: '#4170FF1A' },
                { label: 'Mar', value: 50, color: '#4170FF1A' }
              ]
            }
          ]);
        }
      } else if (changedTrait.getName() === 'cards') {
        try {
          const newValue = changedTrait.getValue();
          const parsedData = JSON.parse(newValue || '[]');
          setCardsData(
            parsedData.length
              ? parsedData
              : [
                  ...Array(6)
                    .fill()
                    .map((_, i) => ({
                      title: `Product ${i + 1}`,
                      description: 'Description',
                      image: 'https://via.placeholder.com/150'
                    }))
                ]
          );
        } catch (e) {
          console.error('Invalid JSON in cards trait:', e);
          setCardsData([
            ...Array(6)
              .fill()
              .map((_, i) => ({
                title: `Product ${i + 1}`,
                description: 'Description',
                image: 'https://via.placeholder.com/150'
              }))
          ]);
        }
      }
    };
    editor.on('trait:change', handleTraitChangeEvent);
    return () => {
      editor.off('trait:change', handleTraitChangeEvent);
    };
  }, [editor]);

  useEffect(() => {
    const editorInstance = (window as any).editor as Editor;
    setEditor(editorInstance);
  }, []);

  const isEditorReady = !!editor && typeof editor.getSelected === 'function';

  const generalTraits = traits.filter(
    (trait) =>
      !trait.getName().startsWith('row') &&
      !trait.getName().startsWith('remove-row-') &&
      trait.getName() !== 'add-row' &&
      trait.getName() !== 'addCard' &&
      trait.getName() !== 'removeLastCard' &&
      trait.getName() !== 'addItem' &&
      trait.getName() !== 'removeLastItem' &&
      trait.getName() !== 'add-milestone' &&
      trait.getName() !== 'remove-milestone'
  );
  const pointTraits = traits.filter((trait) =>
    trait.getName().startsWith('point')
  );
  const rowTraits = traits.filter((trait) => trait.getName().startsWith('row'));
  const addRowTrait = traits.find((trait) => trait.getName() === 'add-row');
  const removeRowTraits = traits.filter((trait) =>
    trait.getName().startsWith('remove-row-')
  );
  const addPointTrait = traits.find((trait) => trait.getName() === 'add-point');
  const removePointTrait = traits.find(
    (trait) => trait.getName() === 'remove-point'
  );
  const addCardTrait = traits.find((trait) => trait.getName() === 'addCard');
  const removeLastCardTrait = traits.find(
    (trait) => trait.getName() === 'removeLastCard'
  );
  const cardsTrait = traits.find((trait) => trait.getName() === 'cards');
  const cardsDataParsed = cardsTrait
    ? JSON.parse(cardsTrait.getValue() || '[]')
    : [];

  const pointGroups: { [key: string]: Trait[] } = {};
  pointTraits.forEach((trait) => {
    const match = trait.getName().match(/point(\d+)-/);
    if (match) {
      const pointNum = match[1];
      if (!pointGroups[pointNum]) {
        pointGroups[pointNum] = [];
      }
      pointGroups[pointNum].push(trait);
    }
  });

  return (
    <div
      className={cx(
        'gjs-custom-trait-manager text-left w-[350px] h-full',
        MAIN_TXT_COLOR
      )}
      style={{
        backgroundColor: 'rgba(16, 22, 28, 0.5)',
        color: 'rgba(65, 112, 255, 1)',
        height: '100%',
        fontFamily: 'Montserrat'
      }}
    >
      {traits.length > 0 && (
        <>
          {generalTraits.length > 0 && (
            <>
              <Accordion
                disableGutters
                defaultExpanded
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordion-root': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    color: 'rgba(65, 112, 255, 1)',
                    '&:before': {
                      display: 'none'
                    },
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  }
                }}
              >
                <AccordionSummary
                  expandIcon={accordionIcon}
                  sx={{
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.MuiAccordionSummary-root': {
                      color: 'rgba(65, 112, 255, 1)',
                      backgroundColor: 'rgba(16, 22, 28, 0.5)',
                      '&.Mui-expanded': {
                        backgroundColor: 'rgba(16, 22, 28, 0.5)'
                      }
                    }
                  }}
                >
                  <span
                    style={{
                      color: 'rgba(65, 112, 255, 1)',
                      fontSize: '16px',
                      fontWeight: 500
                    }}
                  >
                    Chart Data
                  </span>
                </AccordionSummary>
                <AccordionDetails>
                  {/* Вставьте сюда ВЕСЬ ваш существующий код из if (name === 'chart-data') */}
                  {/* Начиная от: */}
                  <Box
                    sx={{
                      color: 'rgba(255, 255, 255, 1)',
                      borderRadius: '6px',
                      height: '100%',
                      overflowY: 'auto',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                      background: 'transition'
                    }}
                  >
                    <Accordion defaultExpanded>
                      <AccordionSummary expandIcon={accordionIcon}>
                        <span
                          className={cx(
                            'text-sm font-semibold',
                            MAIN_TXT_COLOR
                          )}
                          style={{
                            fontSize: '16px',
                            fontFamily: 'Montserrat',
                            fontWeight: 500,
                            color: '#4170FF'
                          }}
                        >
                          Layers
                        </span>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                          }}
                        >
                          {/* New Layer Creation Field */}
                          <Box
                            sx={{
                              position: 'relative',
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              gap: '8px',
                              borderRadius: '6px',
                              transition: 'all 0.3s ease',
                              width: 'auto'
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px'
                              }}
                            >
                              <TextField
                                value={newLayerName || ''}
                                placeholder='New Layer'
                                onChange={(e) =>
                                  setNewLayerName(e.target.value)
                                }
                                sx={{
                                  width: 'auto',
                                  '& .MuiInputBase-root': {
                                    height: '34px',
                                    color: '#fff',
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '6px',
                                    border: 'none'
                                  },
                                  '& .MuiInputBase-input': {
                                    height: '34px',
                                    padding: '0 14px',
                                    boxSizing: 'border-box',
                                    border: 'none'
                                  },
                                  '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&:hover .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                    { border: 'none' }
                                }}
                              />
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px'
                              }}
                            >
                              <ColorElement
                                value={newLayerColor || '#ffffff'}
                                onChange={(color) => setNewLayerColor(color)}
                                mini
                              />
                            </div>
                            {addLayerTrait && (
                              <IconButton
                                onClick={() =>
                                  handleButtonClick(addLayerTrait, {
                                    name: newLayerName,
                                    color: newLayerColor
                                  })
                                }
                                title='Add Layer'
                                disabled={!isEditorReady}
                                sx={{
                                  backgroundColor: '#4170ff',
                                  width: '36px',
                                  height: '36px',
                                  borderRadius: '6px',
                                  '&:hover': {
                                    backgroundColor: '#365fd9'
                                  },
                                  '&:disabled': {
                                    backgroundColor: 'rgba(65, 112, 255, 0.5)'
                                  }
                                }}
                              >
                                <svg
                                  width='14'
                                  height='14'
                                  viewBox='0 0 14 14'
                                  fill='none'
                                  xmlns='http://www.w3.org/2000/svg'
                                >
                                  <path
                                    d='M7 0.75V13.25M13.25 7H0.75'
                                    stroke='white'
                                    strokeWidth='1.5'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                  />
                                </svg>
                              </IconButton>
                            )}
                          </Box>
                          {/* Existing Layers */}
                          {chartData.map((layer, layerIndex) => (
                            <Box
                              key={`layer-${layer.id}`}
                              sx={{
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: '8px',
                                borderRadius: '6px',
                                transition: 'all 0.3s ease',
                                width: 'auto'
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '4px'
                                }}
                              >
                                <TextField
                                  value={
                                    layer.name || `Layer ${layerIndex + 1}`
                                  }
                                  placeholder={`Layer ${layerIndex + 1}`}
                                  onChange={(e) =>
                                    handleLayerNameChange(
                                      trait,
                                      layerIndex,
                                      e.target.value
                                    )
                                  }
                                  sx={{
                                    width: 'auto',
                                    '& .MuiInputBase-root': {
                                      height: '34px',
                                      color: '#fff',
                                      backgroundColor:
                                        'rgba(255, 255, 255, 0.1)',
                                      borderRadius: '6px',
                                      border: 'none'
                                    },
                                    '& .MuiInputBase-input': {
                                      height: '34px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      border: 'none'
                                    },
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      border: 'none'
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline':
                                      { border: 'none' },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                      { border: 'none' }
                                  }}
                                />
                              </div>
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '4px'
                                }}
                              >
                                <ColorElement
                                  value={layer.color || '#ffffff'}
                                  onChange={(color) =>
                                    handleLayerColorChange(
                                      trait,
                                      layerIndex,
                                      color
                                    )
                                  }
                                  mini
                                />
                              </div>
                              {removeLayerTrait && (
                                <IconButton
                                  onClick={() =>
                                    handleButtonClick(removeLayerTrait, {
                                      layerIndex
                                    })
                                  }
                                  title='Remove Layer'
                                  disabled={
                                    !isEditorReady || chartData.length <= 1
                                  }
                                  sx={{
                                    backgroundColor: '#3D3AB8',
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '6px',
                                    '&:hover': {
                                      backgroundColor: '#3D3AB8'
                                    },
                                    '&:disabled': {
                                      backgroundColor: '#3D3AB8'
                                    }
                                  }}
                                >
                                  <svg
                                    width='12'
                                    height='12'
                                    viewBox='0 0 12 12'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                  >
                                    <path
                                      fillRule='evenodd'
                                      clipRule='evenodd'
                                      d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                      fill='white'
                                    />
                                  </svg>
                                </IconButton>
                              )}
                            </Box>
                          ))}
                        </Box>
                      </AccordionDetails>
                    </Accordion>

                    {/* Data Accordion */}
                    <Accordion defaultExpanded>
                      <AccordionSummary expandIcon={accordionIcon}>
                        <span
                          className={cx(
                            'text-sm font-semibold',
                            MAIN_TXT_COLOR
                          )}
                          style={{
                            fontSize: '16px',
                            fontFamily: 'Montserrat',
                            fontWeight: 500,
                            color: '#4170FF'
                          }}
                        >
                          Data
                        </span>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            position: 'relative'
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'flex-end',
                              gap: '8px'
                            }}
                          >
                            {addLayerTrait && (
                              <IconButton
                                onClick={() => handleButtonClick(addLayerTrait)}
                                title='Add Layer'
                                disabled={!isEditorReady}
                                sx={{
                                  backgroundColor: '#4170ff',
                                  width: '36px',
                                  height: '36px',
                                  borderRadius: '6px',
                                  '&:hover': {
                                    backgroundColor: '#365fd9'
                                  },
                                  '&:disabled': {
                                    backgroundColor: 'rgba(65, 112, 255, 0.5)'
                                  }
                                }}
                              >
                                <svg
                                  width='14'
                                  height='14'
                                  viewBox='0 0 14 14'
                                  fill='none'
                                  xmlns='http://www.w3.org/2000/svg'
                                >
                                  <path
                                    d='M7 0.75V13.25M13.25 7H0.75'
                                    stroke='white'
                                    strokeWidth='1.5'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                  />
                                </svg>
                              </IconButton>
                            )}
                            {removeLayerTrait && (
                              <IconButton
                                onClick={() =>
                                  handleButtonClick(removeLayerTrait, {
                                    layerIndex: selectedLayerIndex
                                  })
                                }
                                title='Remove Layer'
                                disabled={
                                  !isEditorReady || chartData.length <= 1
                                }
                                sx={{
                                  backgroundColor: '#3D3AB8',
                                  width: '36px',
                                  height: '36px',
                                  borderRadius: '6px',
                                  '&:hover': {
                                    backgroundColor: '#3D3AB8'
                                  },
                                  '&:disabled': {
                                    backgroundColor: '#3D3AB8'
                                  }
                                }}
                              >
                                <svg
                                  width='12'
                                  height='12'
                                  viewBox='0 0 12 12'
                                  fill='none'
                                  xmlns='http://www.w3.org/2000/svg'
                                >
                                  <path
                                    fillRule='evenodd'
                                    clipRule='evenodd'
                                    d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                    fill='white'
                                  />
                                </svg>
                              </IconButton>
                            )}
                          </Box>
                          <FormControl sx={{ width: '100%', maxWidth: 'auto' }}>
                            <Typography fontSize={14}>Choice Layer</Typography>
                            <Select
                              value={selectedLayerIndex}
                              onChange={(e) =>
                                setSelectedLayerIndex(e.target.value)
                              }
                              sx={{
                                height: '34px',
                                color: '#fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '6px',
                                '& .MuiSelect-icon': { color: '#fff' },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  { border: 'none' }
                              }}
                            >
                              {chartData.map((layer, index) => (
                                <MenuItem
                                  key={`layer-select-${layer.id}`}
                                  value={index}
                                  sx={{
                                    fontFamily: 'Montserrat',
                                    fontSize: '14px',
                                    color: '#fff'
                                  }}
                                >
                                  {layer.name || `Layer ${index + 1}`}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>

                          {/* Объединенная секция слоя с поинтами */}
                          <Box
                            sx={{
                              backgroundColor: '#2E3033',
                              borderRadius: '6px',
                              padding: '16px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px'
                            }}
                          >
                            {/* Заголовки X и Y только для первого поинта */}
                            {chartData[selectedLayerIndex]?.points.length >
                              0 && (
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  gap: '8px',
                                  alignItems: 'flex-end',
                                  marginBottom: '8px'
                                }}
                              >
                                <Box sx={{ width: '122px' }}>
                                  <span
                                    className={cx('text-xs', MAIN_TXT_COLOR)}
                                    style={{
                                      fontSize: '14px',
                                      fontFamily: 'Montserrat'
                                    }}
                                  >
                                    X
                                  </span>
                                </Box>
                                <Box sx={{ width: '122px' }}>
                                  <span
                                    className={cx('text-xs', MAIN_TXT_COLOR)}
                                    style={{
                                      fontSize: '14px',
                                      fontFamily: 'Montserrat'
                                    }}
                                  >
                                    Y
                                  </span>
                                </Box>
                                <Box sx={{ width: '36px' }}></Box>{' '}
                                {/* Пустое место для выравнивания */}
                              </Box>
                            )}

                            {/* Список существующих поинтов */}
                            {chartData[selectedLayerIndex]?.points.map(
                              (point, index) => (
                                <Box
                                  key={`point-${index}`}
                                  sx={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: '8px'
                                  }}
                                >
                                  <TextField
                                    value={point.label || ''}
                                    placeholder='Label'
                                    onChange={(e) =>
                                      handleChartPointChange(
                                        trait,
                                        selectedLayerIndex,
                                        index,
                                        'label',
                                        e.target.value
                                      )
                                    }
                                    sx={{
                                      width: '122px',
                                      '& .MuiInputBase-root': {
                                        height: '34px',
                                        color: '#fff',
                                        backgroundColor:
                                          'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '6px',
                                        border: 'none'
                                      },
                                      '& .MuiInputBase-input': {
                                        height: '34px',
                                        padding: '0 14px',
                                        boxSizing: 'border-box',
                                        border: 'none'
                                      },
                                      '& .MuiOutlinedInput-notchedOutline': {
                                        border: 'none'
                                      },
                                      '&:hover .MuiOutlinedInput-notchedOutline':
                                        { border: 'none' },
                                      '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                        { border: 'none' }
                                    }}
                                  />
                                  <TextField
                                    type='number'
                                    value={point.value || 0}
                                    placeholder='Value'
                                    onChange={(e) =>
                                      handleChartPointChange(
                                        trait,
                                        selectedLayerIndex,
                                        index,
                                        'value',
                                        parseFloat(e.target.value) || 0
                                      )
                                    }
                                    sx={{
                                      width: '122px',
                                      '& .MuiInputBase-root': {
                                        height: '34px',
                                        color: '#fff',
                                        backgroundColor:
                                          'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '6px',
                                        border: 'none'
                                      },
                                      '& .MuiInputBase-input': {
                                        height: '34px',
                                        padding: '0 14px',
                                        boxSizing: 'border-box',
                                        border: 'none'
                                      },
                                      '& .MuiOutlinedInput-notchedOutline': {
                                        border: 'none'
                                      },
                                      '&:hover .MuiOutlinedInput-notchedOutline':
                                        { border: 'none' },
                                      '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                        { border: 'none' }
                                    }}
                                  />
                                  {/* Кнопка удаления поинта */}
                                  {removePointTrait && (
                                    <IconButton
                                      onClick={() =>
                                        handleButtonClick(removePointTrait, {
                                          layerIndex: selectedLayerIndex,
                                          index
                                        })
                                      }
                                      title='Remove Point'
                                      disabled={
                                        !isEditorReady ||
                                        chartData[selectedLayerIndex].points
                                          .length <= 1
                                      }
                                      sx={{
                                        backgroundColor: '#d32f2f',
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '6px',
                                        '&:hover': {
                                          backgroundColor: '#b71c1c'
                                        },
                                        '&:disabled': {
                                          backgroundColor:
                                            'rgba(244, 67, 54, 0.5)'
                                        }
                                      }}
                                    >
                                      <svg
                                        width='12'
                                        height='12'
                                        viewBox='0 0 12 12'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                      >
                                        <path
                                          fillRule='evenodd'
                                          clipRule='evenodd'
                                          d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                          fill='white'
                                        />
                                      </svg>
                                    </IconButton>
                                  )}
                                </Box>
                              )
                            )}

                            {/* Форма для создания нового поинта */}
                            <Box
                              sx={{
                                display: 'flex',
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: '8px',
                                paddingTop: '8px',
                                borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                              }}
                            >
                              <TextField
                                placeholder='New X Label'
                                sx={{
                                  width: '122px',
                                  '& .MuiInputBase-root': {
                                    height: '34px',
                                    color: '#fff',
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '6px',
                                    border: 'none'
                                  },
                                  '& .MuiInputBase-input': {
                                    height: '34px',
                                    padding: '0 14px',
                                    boxSizing: 'border-box',
                                    border: 'none'
                                  },
                                  '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&:hover .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                    { border: 'none' }
                                }}
                              />
                              <TextField
                                type='number'
                                placeholder='New Y Value'
                                sx={{
                                  width: '122px',
                                  '& .MuiInputBase-root': {
                                    height: '34px',
                                    color: '#fff',
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '6px',
                                    border: 'none'
                                  },
                                  '& .MuiInputBase-input': {
                                    height: '34px',
                                    padding: '0 14px',
                                    boxSizing: 'border-box',
                                    border: 'none'
                                  },
                                  '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&:hover .MuiOutlinedInput-notchedOutline': {
                                    border: 'none'
                                  },
                                  '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                    { border: 'none' }
                                }}
                              />
                              {addPointTrait && (
                                <IconButton
                                  onClick={() =>
                                    handleButtonClick(addPointTrait, {
                                      layerIndex: selectedLayerIndex
                                    })
                                  }
                                  title={addPointTrait.getLabel()}
                                  disabled={!isEditorReady}
                                  sx={{
                                    backgroundColor: '#4170ff',
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '6px',
                                    '&:hover': {
                                      backgroundColor: '#365fd9'
                                    },
                                    '&:disabled': {
                                      backgroundColor: 'rgba(65, 112, 255, 0.5)'
                                    }
                                  }}
                                >
                                  <svg
                                    width='14'
                                    height='14'
                                    viewBox='0 0 14 14'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                  >
                                    <path
                                      d='M7 0.75V13.25M13.25 7H0.75'
                                      stroke='white'
                                      strokeWidth='1.5'
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                    />
                                  </svg>
                                </IconButton>
                              )}
                            </Box>
                          </Box>
                        </Box>
                      </AccordionDetails>
                    </Accordion>

                    {/* Points Accordion (Placeholder) */}
                    <Accordion>
                      <AccordionSummary expandIcon={accordionIcon}>
                        <span
                          className={cx(
                            'text-sm font-semibold',
                            MAIN_TXT_COLOR
                          )}
                          style={{
                            fontSize: '14px',
                            fontFamily: 'Montserrat'
                          }}
                        >
                          Points
                        </span>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                          }}
                        >
                          <span
                            className={cx('text-sm', MAIN_TXT_COLOR)}
                            style={{
                              fontSize: '14px',
                              fontFamily: 'Montserrat'
                            }}
                          >
                            Placeholder for Points section
                          </span>
                          {/* Здесь можно добавить содержимое для раздела Points, когда вы предоставите описание */}
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  </Box>
                </AccordionDetails>
              </Accordion>
              <Accordion
                disableGutters
                defaultExpanded
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordion-root': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    color: 'rgba(65, 112, 255, 1)',
                    '&:before': {
                      display: 'none'
                    },
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  }
                }}
              >
                <AccordionSummary
                  expandIcon={accordionIcon}
                  sx={{
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.MuiAccordionSummary-root': {
                      color: 'rgba(65, 112, 255, 1)',
                      backgroundColor: 'rgba(16, 22, 28, 0.5)',
                      '&.Mui-expanded': {
                        backgroundColor: 'rgba(16, 22, 28, 0.5)'
                      }
                    },
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      transition: 'transform 0.3s ease',
                      '&.Mui-expanded': {
                        transform: 'rotate(180deg)'
                      }
                    }
                  }}
                >
                  <span
                    style={{
                      color: 'rgba(65, 112, 255, 1)',
                      fontSize: '16px',
                      fontWeight: 500
                    }}
                  >
                    Main
                  </span>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  {generalTraits.map((trait) => {
                    const type = trait.getType();
                    const name = trait.getName();
                    const label = trait.getLabel();
                    const value = trait.getValue();
                    const hasUnits = !!trait.attributes.units;
                    const units = trait.attributes.units || [
                      'px',
                      '%',
                      'vw',
                      'vh',
                      'rem',
                      'em'
                    ];
                    const isRemoveTrait =
                      name.startsWith('remove-row-') || name === 'remove-point';

                    const { numericValue, unitValue } = hasUnits
                      ? parseUnitValue(value)
                      : { numericValue: value || '', unitValue: '' };

                    console.log('Trait:', {
                      name,
                      type,
                      hasUnits,
                      units,
                      value,
                      numericValue,
                      unitValue
                    });

                    switch (type) {
                      case 'mask':
                        return (
                          <Box
                            key={name}
                            sx={{
                              width: '100%',
                              '& .MuiFormControl-root': {
                                width: '100%'
                              }
                            }}
                          >
                            <Typography
                              className={cx(
                                'text-sm font-semibold',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                marginBottom: '8px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label || name}
                            </Typography>
                            <TextField
                              value={value || '+X (XXX) XXX-XXXX'}
                              onChange={(e) => {
                                const newValue = e.target.value;
                                if (/^[0-9+\-\(\) X]*$/.test(newValue)) {
                                  handleTraitChange(trait, newValue);
                                }
                              }}
                              placeholder='+X (XXX) XXX-XXXX'
                              sx={{
                                '& .MuiInputBase-root': {
                                  height: '34px',
                                  color: '#fff',
                                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                  borderRadius: '6px',
                                  border: 'none'
                                },
                                '& .MuiInputBase-input': {
                                  height: '34px',
                                  padding: '0 14px',
                                  boxSizing: 'border-box',
                                  border: 'none'
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  { border: 'none' }
                              }}
                            />
                          </Box>
                        );
                      case 'json':
                        if (name === 'table-data') {
                          return (
                            <Box
                              sx={{
                                color: 'rgba(255, 255, 255, 1)',
                                borderRadius: '6px',
                                height: '100%',
                                overflowY: 'auto'
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px'
                                }}
                              >
                                {tableData[0]?.map((_, colIndex) => (
                                  <Box
                                    key={`column-${colIndex}`}
                                    sx={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                      borderRadius: '6px',
                                      padding: '8px',
                                      backgroundColor: '#2E3134',
                                      transition: 'all 0.3s ease',
                                      width: '310px',
                                      maxWidth: '400px'
                                    }}
                                  >
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'left',
                                        flexDirection: 'row',
                                        justifyContent: 'space-between'
                                      }}
                                    >
                                      <div
                                        style={{
                                          display: 'flex',
                                          alignItems: 'left',
                                          flexDirection: 'column',
                                          gap: '14px'
                                        }}
                                      >
                                        <span
                                          className={cx(
                                            'text-sm font-semibold',
                                            MAIN_TXT_COLOR
                                          )}
                                          style={{
                                            fontSize: '14px',
                                            fontFamily: 'Montserrat'
                                          }}
                                        >
                                          Name
                                        </span>
                                        <TextField
                                          value={tableData[0][colIndex] || ''}
                                          placeholder={`Header ${colIndex + 1}`}
                                          onChange={(e) =>
                                            handleTableCellChange(
                                              trait,
                                              0,
                                              colIndex,
                                              e.target.value
                                            )
                                          }
                                          sx={{
                                            flex: 1,
                                            '& .MuiInputBase-root': {
                                              height: '34px',
                                              color: '#fff',
                                              backgroundColor:
                                                'rgba(255, 255, 255, 0.1)',
                                              borderRadius: '6px',
                                              border: 'none'
                                            },
                                            '& .MuiInputBase-input': {
                                              height: '34px',
                                              padding: '0 14px',
                                              boxSizing: 'border-box',
                                              border: 'none'
                                            },
                                            '& .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' },
                                            '&:hover .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' }
                                          }}
                                        />
                                      </div>
                                      <IconButton
                                        onClick={() =>
                                          handleAddColumn(trait, editor)
                                        }
                                        title='Add Column'
                                        disabled={!isEditorReady}
                                        sx={{
                                          backgroundColor: '#4170ff',
                                          width: '36px',
                                          height: '36px',
                                          borderRadius: '6px',
                                          '&:hover': {
                                            backgroundColor: '#365fd9'
                                          },
                                          '&:disabled': {
                                            backgroundColor:
                                              'rgba(65, 112, 255, 0.5)'
                                          }
                                        }}
                                      >
                                        <svg
                                          width='14'
                                          height='14'
                                          viewBox='0 0 14 14'
                                          fill='none'
                                          xmlns='http://www.w3.org/2000/svg'
                                        >
                                          <path
                                            d='M7 0.75V13.25M13.25 7H0.75'
                                            stroke='white'
                                            strokeWidth='1.5'
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                          />
                                        </svg>
                                      </IconButton>
                                    </div>
                                    <span
                                      className={cx(
                                        'text-sm font-semibold',
                                        MAIN_TXT_COLOR
                                      )}
                                      style={{
                                        fontSize: '14px',
                                        marginTop: '8px',
                                        fontFamily: 'Montserrat'
                                      }}
                                    >
                                      Cells
                                    </span>
                                    {tableData.slice(1).map((row, rowIndex) => (
                                      <div
                                        key={`cell-${rowIndex + 1}-${colIndex}`}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '8px'
                                        }}
                                      >
                                        <TextField
                                          value={row[colIndex] || ''}
                                          placeholder={`Cell ${rowIndex + 1}`}
                                          onChange={(e) =>
                                            handleTableCellChange(
                                              trait,
                                              rowIndex + 1,
                                              colIndex,
                                              e.target.value
                                            )
                                          }
                                          sx={{
                                            flex: 1,
                                            '& .MuiInputBase-root': {
                                              height: '34px',
                                              color: '#fff',
                                              backgroundColor:
                                                'rgba(255, 255, 255, 0.1)',
                                              borderRadius: '6px',
                                              border: 'none'
                                            },
                                            '& .MuiInputBase-input': {
                                              height: '34px',
                                              padding: '0 14px',
                                              boxSizing: 'border-box',
                                              border: 'none'
                                            },
                                            '& .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' },
                                            '&:hover .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                              { border: 'none' }
                                          }}
                                        />
                                        <IconButton
                                          onClick={() =>
                                            handleClearCell(
                                              trait,
                                              rowIndex + 1,
                                              colIndex
                                            )
                                          }
                                          title='Clear Cell'
                                          disabled={!isEditorReady}
                                          sx={{
                                            backgroundColor: '#3D3AB8',
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '6px',
                                            '&:hover': {
                                              backgroundColor: '#365fd9'
                                            },
                                            '&:disabled': {
                                              backgroundColor: 'transparent'
                                            }
                                          }}
                                        >
                                          <svg
                                            width='12'
                                            height='12'
                                            viewBox='0 0 12 12'
                                            fill='none'
                                            xmlns='http://www.w3.org/2000/svg'
                                          >
                                            <path
                                              fill-rule='evenodd'
                                              clip-rule='evenodd'
                                              d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                              fill='white'
                                            />
                                          </svg>
                                        </IconButton>
                                        {rowIndex === tableData.length - 2 && (
                                          <IconButton
                                            onClick={() =>
                                              handleAddRow(trait, editor)
                                            }
                                            title='Add Row'
                                            disabled={!isEditorReady}
                                            sx={{
                                              backgroundColor: '#4170ff',
                                              width: '36px',
                                              height: '36px',
                                              borderRadius: '6px',
                                              '&:hover': {
                                                backgroundColor: '#365fd9'
                                              },
                                              '&:disabled': {
                                                backgroundColor:
                                                  'rgba(65, 112, 255, 0.5)'
                                              }
                                            }}
                                          >
                                            <svg
                                              width='14'
                                              height='14'
                                              viewBox='0 0 14 14'
                                              fill='none'
                                              xmlns='http://www.w3.org/2000/svg'
                                            >
                                              <path
                                                d='M7 0.75V13.25M13.25 7H0.75'
                                                stroke='white'
                                                strokeWidth='1.5'
                                                strokeLinecap='round'
                                                strokeLinejoin='round'
                                              />
                                            </svg>
                                          </IconButton>
                                        )}
                                      </div>
                                    ))}
                                  </Box>
                                ))}
                              </div>
                            </Box>
                          );
                        } else if (name === 'cards') {
                          //   if (name === 'chart-data') {
                          //   const addLayerTrait = generalTraits.find(
                          //     (t) => t.getName() === 'add-layer'
                          //   );
                          //   const removeLayerTrait = generalTraits.find(
                          //     (t) => t.getName() === 'remove-layer'
                          //   );
                          //   const addPointTrait = generalTraits.find(
                          //     (t) => t.getName() === 'add-point'
                          //   );
                          //   const removePointTrait = generalTraits.find(
                          //     (t) => t.getName() === 'remove-point'
                          //   );

                          //   return (
                          //     <Box
                          //       sx={{
                          //         color: 'rgba(255, 255, 255, 1)',
                          //         borderRadius: '6px',
                          //         height: '100%',
                          //         overflowY: 'auto',
                          //         display: 'flex',
                          //         flexDirection: 'column',
                          //         gap: '16px',
                          //         background: 'transition'
                          //       }}
                          //     >
                          //       <Accordion defaultExpanded>
                          //         <AccordionSummary expandIcon={accordionIcon}>
                          //           <span
                          //             className={cx(
                          //               'text-sm font-semibold',
                          //               MAIN_TXT_COLOR
                          //             )}
                          //             style={{
                          //               fontSize: '16px',
                          //               fontFamily: 'Montserrat',
                          //               fontWeight: 500,
                          //               color: '#4170FF'
                          //             }}
                          //           >
                          //             Layers
                          //           </span>
                          //         </AccordionSummary>
                          //         <AccordionDetails>
                          //           <Box
                          //             sx={{
                          //               display: 'flex',
                          //               flexDirection: 'column',
                          //               gap: '16px'
                          //             }}
                          //           >
                          //             {/* New Layer Creation Field */}
                          //             <Box
                          //               sx={{
                          //                 position: 'relative',
                          //                 display: 'flex',
                          //                 flexDirection: 'row',
                          //                 alignItems: 'center',
                          //                 gap: '8px',
                          //                 borderRadius: '6px',
                          //                 transition: 'all 0.3s ease',
                          //                 width: 'auto'
                          //               }}
                          //             >
                          //               <div
                          //                 style={{
                          //                   display: 'flex',
                          //                   flexDirection: 'column',
                          //                   gap: '4px'
                          //                 }}
                          //               >
                          //                 <TextField
                          //                   value={newLayerName || ''}
                          //                   placeholder='New Layer'
                          //                   onChange={(e) =>
                          //                     setNewLayerName(e.target.value)
                          //                   }
                          //                   sx={{
                          //                     width: 'auto',
                          //                     '& .MuiInputBase-root': {
                          //                       height: '34px',
                          //                       color: '#fff',
                          //                       backgroundColor:
                          //                         'rgba(255, 255, 255, 0.1)',
                          //                       borderRadius: '6px',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiInputBase-input': {
                          //                       height: '34px',
                          //                       padding: '0 14px',
                          //                       boxSizing: 'border-box',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&:hover .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' }
                          //                   }}
                          //                 />
                          //               </div>
                          //               <div
                          //                 style={{
                          //                   display: 'flex',
                          //                   flexDirection: 'column',
                          //                   gap: '4px'
                          //                 }}
                          //               >
                          //                 <ColorElement
                          //                   value={newLayerColor || '#ffffff'}
                          //                   onChange={(color) =>
                          //                     setNewLayerColor(color)
                          //                   }
                          //                   mini
                          //                 />
                          //               </div>
                          //               {addLayerTrait && (
                          //                 <IconButton
                          //                   onClick={() =>
                          //                     handleButtonClick(addLayerTrait, {
                          //                       name: newLayerName,
                          //                       color: newLayerColor
                          //                     })
                          //                   }
                          //                   title='Add Layer'
                          //                   disabled={!isEditorReady}
                          //                   sx={{
                          //                     backgroundColor: '#4170ff',
                          //                     width: '36px',
                          //                     height: '36px',
                          //                     borderRadius: '6px',
                          //                     '&:hover': {
                          //                       backgroundColor: '#365fd9'
                          //                     },
                          //                     '&:disabled': {
                          //                       backgroundColor:
                          //                         'rgba(65, 112, 255, 0.5)'
                          //                     }
                          //                   }}
                          //                 >
                          //                   <svg
                          //                     width='14'
                          //                     height='14'
                          //                     viewBox='0 0 14 14'
                          //                     fill='none'
                          //                     xmlns='http://www.w3.org/2000/svg'
                          //                   >
                          //                     <path
                          //                       d='M7 0.75V13.25M13.25 7H0.75'
                          //                       stroke='white'
                          //                       strokeWidth='1.5'
                          //                       strokeLinecap='round'
                          //                       strokeLinejoin='round'
                          //                     />
                          //                   </svg>
                          //                 </IconButton>
                          //               )}
                          //             </Box>
                          //             {/* Existing Layers */}
                          //             {chartData.map((layer, layerIndex) => (
                          //               <Box
                          //                 key={`layer-${layer.id}`}
                          //                 sx={{
                          //                   position: 'relative',
                          //                   display: 'flex',
                          //                   flexDirection: 'row',
                          //                   alignItems: 'center',
                          //                   gap: '8px',
                          //                   borderRadius: '6px',
                          //                   transition: 'all 0.3s ease',
                          //                   width: 'auto'
                          //                 }}
                          //               >
                          //                 <div
                          //                   style={{
                          //                     display: 'flex',
                          //                     flexDirection: 'column',
                          //                     gap: '4px'
                          //                   }}
                          //                 >
                          //                   <TextField
                          //                     value={
                          //                       layer.name ||
                          //                       `Layer ${layerIndex + 1}`
                          //                     }
                          //                     placeholder={`Layer ${layerIndex + 1}`}
                          //                     onChange={(e) =>
                          //                       handleLayerNameChange(
                          //                         trait,
                          //                         layerIndex,
                          //                         e.target.value
                          //                       )
                          //                     }
                          //                     sx={{
                          //                       width: 'auto',
                          //                       '& .MuiInputBase-root': {
                          //                         height: '34px',
                          //                         color: '#fff',
                          //                         backgroundColor:
                          //                           'rgba(255, 255, 255, 0.1)',
                          //                         borderRadius: '6px',
                          //                         border: 'none'
                          //                       },
                          //                       '& .MuiInputBase-input': {
                          //                         height: '34px',
                          //                         padding: '0 14px',
                          //                         boxSizing: 'border-box',
                          //                         border: 'none'
                          //                       },
                          //                       '& .MuiOutlinedInput-notchedOutline':
                          //                         { border: 'none' },
                          //                       '&:hover .MuiOutlinedInput-notchedOutline':
                          //                         { border: 'none' },
                          //                       '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                         { border: 'none' }
                          //                     }}
                          //                   />
                          //                 </div>
                          //                 <div
                          //                   style={{
                          //                     display: 'flex',
                          //                     flexDirection: 'column',
                          //                     gap: '4px'
                          //                   }}
                          //                 >
                          //                   <ColorElement
                          //                     value={layer.color || '#ffffff'}
                          //                     onChange={(color) =>
                          //                       handleLayerColorChange(
                          //                         trait,
                          //                         layerIndex,
                          //                         color
                          //                       )
                          //                     }
                          //                     mini
                          //                   />
                          //                 </div>
                          //                 {removeLayerTrait && (
                          //                   <IconButton
                          //                     onClick={() =>
                          //                       handleButtonClick(
                          //                         removeLayerTrait,
                          //                         { layerIndex }
                          //                       )
                          //                     }
                          //                     title='Remove Layer'
                          //                     disabled={
                          //                       !isEditorReady ||
                          //                       chartData.length <= 1
                          //                     }
                          //                     sx={{
                          //                       backgroundColor: '#3D3AB8',
                          //                       width: '36px',
                          //                       height: '36px',
                          //                       borderRadius: '6px',
                          //                       '&:hover': {
                          //                         backgroundColor: '#3D3AB8'
                          //                       },
                          //                       '&:disabled': {
                          //                         backgroundColor: '#3D3AB8'
                          //                       }
                          //                     }}
                          //                   >
                          //                     <svg
                          //                       width='12'
                          //                       height='12'
                          //                       viewBox='0 0 12 12'
                          //                       fill='none'
                          //                       xmlns='http://www.w3.org/2000/svg'
                          //                     >
                          //                       <path
                          //                         fillRule='evenodd'
                          //                         clipRule='evenodd'
                          //                         d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                          //                         fill='white'
                          //                       />
                          //                     </svg>
                          //                   </IconButton>
                          //                 )}
                          //               </Box>
                          //             ))}
                          //           </Box>
                          //         </AccordionDetails>
                          //       </Accordion>

                          //       {/* Data Accordion */}
                          //       <Accordion defaultExpanded>
                          //         <AccordionSummary expandIcon={accordionIcon}>
                          //           <span
                          //             className={cx(
                          //               'text-sm font-semibold',
                          //               MAIN_TXT_COLOR
                          //             )}
                          //             style={{
                          //               fontSize: '16px',
                          //               fontFamily: 'Montserrat',
                          //               fontWeight: 500,
                          //               color: '#4170FF'
                          //             }}
                          //           >
                          //             Data
                          //           </span>
                          //         </AccordionSummary>
                          //         <AccordionDetails>
                          //           <Box
                          //             sx={{
                          //               display: 'flex',
                          //               flexDirection: 'column',
                          //               gap: '16px',
                          //               position: 'relative'
                          //             }}
                          //           >
                          //             <Box
                          //               sx={{
                          //                 display: 'flex',
                          //                 justifyContent: 'flex-end',
                          //                 gap: '8px'
                          //               }}
                          //             >
                          //               {addLayerTrait && (
                          //                 <IconButton
                          //                   onClick={() =>
                          //                     handleButtonClick(addLayerTrait)
                          //                   }
                          //                   title='Add Layer'
                          //                   disabled={!isEditorReady}
                          //                   sx={{
                          //                     backgroundColor: '#4170ff',
                          //                     width: '36px',
                          //                     height: '36px',
                          //                     borderRadius: '6px',
                          //                     '&:hover': {
                          //                       backgroundColor: '#365fd9'
                          //                     },
                          //                     '&:disabled': {
                          //                       backgroundColor:
                          //                         'rgba(65, 112, 255, 0.5)'
                          //                     }
                          //                   }}
                          //                 >
                          //                   <svg
                          //                     width='14'
                          //                     height='14'
                          //                     viewBox='0 0 14 14'
                          //                     fill='none'
                          //                     xmlns='http://www.w3.org/2000/svg'
                          //                   >
                          //                     <path
                          //                       d='M7 0.75V13.25M13.25 7H0.75'
                          //                       stroke='white'
                          //                       strokeWidth='1.5'
                          //                       strokeLinecap='round'
                          //                       strokeLinejoin='round'
                          //                     />
                          //                   </svg>
                          //                 </IconButton>
                          //               )}
                          //               {removeLayerTrait && (
                          //                 <IconButton
                          //                   onClick={() =>
                          //                     handleButtonClick(removeLayerTrait, {
                          //                       layerIndex: selectedLayerIndex
                          //                     })
                          //                   }
                          //                   title='Remove Layer'
                          //                   disabled={
                          //                     !isEditorReady ||
                          //                     chartData.length <= 1
                          //                   }
                          //                   sx={{
                          //                     backgroundColor: '#3D3AB8',
                          //                     width: '36px',
                          //                     height: '36px',
                          //                     borderRadius: '6px',
                          //                     '&:hover': {
                          //                       backgroundColor: '#3D3AB8'
                          //                     },
                          //                     '&:disabled': {
                          //                       backgroundColor: '#3D3AB8'
                          //                     }
                          //                   }}
                          //                 >
                          //                   <svg
                          //                     width='12'
                          //                     height='12'
                          //                     viewBox='0 0 12 12'
                          //                     fill='none'
                          //                     xmlns='http://www.w3.org/2000/svg'
                          //                   >
                          //                     <path
                          //                       fillRule='evenodd'
                          //                       clipRule='evenodd'
                          //                       d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                          //                       fill='white'
                          //                     />
                          //                   </svg>
                          //                 </IconButton>
                          //               )}
                          //             </Box>
                          //             <FormControl
                          //               sx={{ width: '100%', maxWidth: 'auto' }}
                          //             >
                          //               <Typography fontSize={14}>
                          //                 Choice Layer
                          //               </Typography>
                          //               <Select
                          //                 value={selectedLayerIndex}
                          //                 onChange={(e) =>
                          //                   setSelectedLayerIndex(e.target.value)
                          //                 }
                          //                 sx={{
                          //                   height: '34px',
                          //                   color: '#fff',
                          //                   backgroundColor:
                          //                     'rgba(255, 255, 255, 0.1)',
                          //                   borderRadius: '6px',
                          //                   '& .MuiSelect-icon': { color: '#fff' },
                          //                   '& .MuiOutlinedInput-notchedOutline': {
                          //                     border: 'none'
                          //                   },
                          //                   '&:hover .MuiOutlinedInput-notchedOutline':
                          //                     { border: 'none' },
                          //                   '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                     { border: 'none' }
                          //                 }}
                          //               >
                          //                 {chartData.map((layer, index) => (
                          //                   <MenuItem
                          //                     key={`layer-select-${layer.id}`}
                          //                     value={index}
                          //                     sx={{
                          //                       fontFamily: 'Montserrat',
                          //                       fontSize: '14px',
                          //                       color: '#fff'
                          //                     }}
                          //                   >
                          //                     {layer.name || `Layer ${index + 1}`}
                          //                   </MenuItem>
                          //                 ))}
                          //               </Select>
                          //             </FormControl>

                          //             {/* Объединенная секция слоя с поинтами */}
                          //             <Box
                          //               sx={{
                          //                 backgroundColor: '#2E3033',
                          //                 borderRadius: '6px',
                          //                 padding: '16px',
                          //                 display: 'flex',
                          //                 flexDirection: 'column',
                          //                 gap: '16px'
                          //               }}
                          //             >
                          //               {/* Заголовки X и Y только для первого поинта */}
                          //               {chartData[selectedLayerIndex]?.points
                          //                 .length > 0 && (
                          //                 <Box
                          //                   sx={{
                          //                     display: 'flex',
                          //                     flexDirection: 'row',
                          //                     gap: '8px',
                          //                     alignItems: 'flex-end',
                          //                     marginBottom: '8px'
                          //                   }}
                          //                 >
                          //                   <Box sx={{ width: '122px' }}>
                          //                     <span
                          //                       className={cx(
                          //                         'text-xs',
                          //                         MAIN_TXT_COLOR
                          //                       )}
                          //                       style={{
                          //                         fontSize: '14px',
                          //                         fontFamily: 'Montserrat'
                          //                       }}
                          //                     >
                          //                       X
                          //                     </span>
                          //                   </Box>
                          //                   <Box sx={{ width: '122px' }}>
                          //                     <span
                          //                       className={cx(
                          //                         'text-xs',
                          //                         MAIN_TXT_COLOR
                          //                       )}
                          //                       style={{
                          //                         fontSize: '14px',
                          //                         fontFamily: 'Montserrat'
                          //                       }}
                          //                     >
                          //                       Y
                          //                     </span>
                          //                   </Box>
                          //                   <Box sx={{ width: '36px' }}></Box>{' '}
                          //                   {/* Пустое место для выравнивания */}
                          //                 </Box>
                          //               )}

                          //               {/* Список существующих поинтов */}
                          //               {chartData[selectedLayerIndex]?.points.map(
                          //                 (point, index) => (
                          //                   <Box
                          //                     key={`point-${index}`}
                          //                     sx={{
                          //                       display: 'flex',
                          //                       flexDirection: 'row',
                          //                       alignItems: 'center',
                          //                       gap: '8px'
                          //                     }}
                          //                   >
                          //                     <TextField
                          //                       value={point.label || ''}
                          //                       placeholder='Label'
                          //                       onChange={(e) =>
                          //                         handleChartPointChange(
                          //                           trait,
                          //                           selectedLayerIndex,
                          //                           index,
                          //                           'label',
                          //                           e.target.value
                          //                         )
                          //                       }
                          //                       sx={{
                          //                         width: '122px',
                          //                         '& .MuiInputBase-root': {
                          //                           height: '34px',
                          //                           color: '#fff',
                          //                           backgroundColor:
                          //                             'rgba(255, 255, 255, 0.1)',
                          //                           borderRadius: '6px',
                          //                           border: 'none'
                          //                         },
                          //                         '& .MuiInputBase-input': {
                          //                           height: '34px',
                          //                           padding: '0 14px',
                          //                           boxSizing: 'border-box',
                          //                           border: 'none'
                          //                         },
                          //                         '& .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' },
                          //                         '&:hover .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' },
                          //                         '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' }
                          //                       }}
                          //                     />
                          //                     <TextField
                          //                       type='number'
                          //                       value={point.value || 0}
                          //                       placeholder='Value'
                          //                       onChange={(e) =>
                          //                         handleChartPointChange(
                          //                           trait,
                          //                           selectedLayerIndex,
                          //                           index,
                          //                           'value',
                          //                           parseFloat(e.target.value) || 0
                          //                         )
                          //                       }
                          //                       sx={{
                          //                         width: '122px',
                          //                         '& .MuiInputBase-root': {
                          //                           height: '34px',
                          //                           color: '#fff',
                          //                           backgroundColor:
                          //                             'rgba(255, 255, 255, 0.1)',
                          //                           borderRadius: '6px',
                          //                           border: 'none'
                          //                         },
                          //                         '& .MuiInputBase-input': {
                          //                           height: '34px',
                          //                           padding: '0 14px',
                          //                           boxSizing: 'border-box',
                          //                           border: 'none'
                          //                         },
                          //                         '& .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' },
                          //                         '&:hover .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' },
                          //                         '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                           { border: 'none' }
                          //                       }}
                          //                     />
                          //                     {/* Кнопка удаления поинта */}
                          //                     {removePointTrait && (
                          //                       <IconButton
                          //                         onClick={() =>
                          //                           handleButtonClick(
                          //                             removePointTrait,
                          //                             {
                          //                               layerIndex:
                          //                                 selectedLayerIndex,
                          //                               index
                          //                             }
                          //                           )
                          //                         }
                          //                         title='Remove Point'
                          //                         disabled={
                          //                           !isEditorReady ||
                          //                           chartData[selectedLayerIndex]
                          //                             .points.length <= 1
                          //                         }
                          //                         sx={{
                          //                           backgroundColor: '#d32f2f',
                          //                           width: '36px',
                          //                           height: '36px',
                          //                           borderRadius: '6px',
                          //                           '&:hover': {
                          //                             backgroundColor: '#b71c1c'
                          //                           },
                          //                           '&:disabled': {
                          //                             backgroundColor:
                          //                               'rgba(244, 67, 54, 0.5)'
                          //                           }
                          //                         }}
                          //                       >
                          //                         <svg
                          //                           width='12'
                          //                           height='12'
                          //                           viewBox='0 0 12 12'
                          //                           fill='none'
                          //                           xmlns='http://www.w3.org/2000/svg'
                          //                         >
                          //                           <path
                          //                             fillRule='evenodd'
                          //                             clipRule='evenodd'
                          //                             d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                          //                             fill='white'
                          //                           />
                          //                         </svg>
                          //                       </IconButton>
                          //                     )}
                          //                   </Box>
                          //                 )
                          //               )}

                          //               {/* Форма для создания нового поинта */}
                          //               <Box
                          //                 sx={{
                          //                   display: 'flex',
                          //                   flexDirection: 'row',
                          //                   alignItems: 'center',
                          //                   gap: '8px',
                          //                   paddingTop: '8px',
                          //                   borderTop:
                          //                     '1px solid rgba(255, 255, 255, 0.1)'
                          //                 }}
                          //               >
                          //                 <TextField
                          //                   placeholder='New X Label'
                          //                   sx={{
                          //                     width: '122px',
                          //                     '& .MuiInputBase-root': {
                          //                       height: '34px',
                          //                       color: '#fff',
                          //                       backgroundColor:
                          //                         'rgba(255, 255, 255, 0.1)',
                          //                       borderRadius: '6px',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiInputBase-input': {
                          //                       height: '34px',
                          //                       padding: '0 14px',
                          //                       boxSizing: 'border-box',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&:hover .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' }
                          //                   }}
                          //                 />
                          //                 <TextField
                          //                   type='number'
                          //                   placeholder='New Y Value'
                          //                   sx={{
                          //                     width: '122px',
                          //                     '& .MuiInputBase-root': {
                          //                       height: '34px',
                          //                       color: '#fff',
                          //                       backgroundColor:
                          //                         'rgba(255, 255, 255, 0.1)',
                          //                       borderRadius: '6px',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiInputBase-input': {
                          //                       height: '34px',
                          //                       padding: '0 14px',
                          //                       boxSizing: 'border-box',
                          //                       border: 'none'
                          //                     },
                          //                     '& .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&:hover .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' },
                          //                     '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                       { border: 'none' }
                          //                   }}
                          //                 />
                          //                 {addPointTrait && (
                          //                   <IconButton
                          //                     onClick={() =>
                          //                       handleButtonClick(addPointTrait, {
                          //                         layerIndex: selectedLayerIndex
                          //                       })
                          //                     }
                          //                     title={addPointTrait.getLabel()}
                          //                     disabled={!isEditorReady}
                          //                     sx={{
                          //                       backgroundColor: '#4170ff',
                          //                       width: '36px',
                          //                       height: '36px',
                          //                       borderRadius: '6px',
                          //                       '&:hover': {
                          //                         backgroundColor: '#365fd9'
                          //                       },
                          //                       '&:disabled': {
                          //                         backgroundColor:
                          //                           'rgba(65, 112, 255, 0.5)'
                          //                       }
                          //                     }}
                          //                   >
                          //                     <svg
                          //                       width='14'
                          //                       height='14'
                          //                       viewBox='0 0 14 14'
                          //                       fill='none'
                          //                       xmlns='http://www.w3.org/2000/svg'
                          //                     >
                          //                       <path
                          //                         d='M7 0.75V13.25M13.25 7H0.75'
                          //                         stroke='white'
                          //                         strokeWidth='1.5'
                          //                         strokeLinecap='round'
                          //                         strokeLinejoin='round'
                          //                       />
                          //                     </svg>
                          //                   </IconButton>
                          //                 )}
                          //               </Box>
                          //             </Box>
                          //           </Box>
                          //         </AccordionDetails>
                          //       </Accordion>
                          //       {/* <Accordion defaultExpanded>
                          //         <AccordionSummary expandIcon={accordionIcon}>
                          //           <span
                          //             className={cx(
                          //               'text-sm font-semibold',
                          //               MAIN_TXT_COLOR
                          //             )}
                          //             style={{
                          //               fontSize: '16px',
                          //               fontFamily: 'Montserrat',
                          //               fontWeight: 500,
                          //               color: '#4170FF'
                          //             }}
                          //           >
                          //             Data
                          //           </span>
                          //         </AccordionSummary>
                          //         <AccordionDetails>
                          //           <Box
                          //             sx={{
                          //               display: 'flex',
                          //               flexDirection: 'column',
                          //               gap: '16px',
                          //               position: 'relative'
                          //             }}
                          //           >
                          //             <Box
                          //               sx={{
                          //                 display: 'flex',
                          //                 justifyContent: 'flex-end',
                          //                 gap: '8px'
                          //               }}
                          //             >
                          //               {addLayerTrait && (
                          //                 <IconButton
                          //                   onClick={() =>
                          //                     handleButtonClick(addLayerTrait)
                          //                   }
                          //                   title='Add Layer'
                          //                   disabled={!isEditorReady}
                          //                   sx={{
                          //                     backgroundColor: '#4170ff',
                          //                     width: '36px',
                          //                     height: '36px',
                          //                     borderRadius: '6px',
                          //                     '&:hover': {
                          //                       backgroundColor: '#365fd9'
                          //                     },
                          //                     '&:disabled': {
                          //                       backgroundColor:
                          //                         'rgba(65, 112, 255, 0.5)'
                          //                     }
                          //                   }}
                          //                 >
                          //                   <svg
                          //                     width='14'
                          //                     height='14'
                          //                     viewBox='0 0 14 14'
                          //                     fill='none'
                          //                     xmlns='http://www.w3.org/2000/svg'
                          //                   >
                          //                     <path
                          //                       d='M7 0.75V13.25M13.25 7H0.75'
                          //                       stroke='white'
                          //                       strokeWidth='1.5'
                          //                       strokeLinecap='round'
                          //                       strokeLinejoin='round'
                          //                     />
                          //                   </svg>
                          //                 </IconButton>
                          //               )}
                          //               {removeLayerTrait && (
                          //                 <IconButton
                          //                   onClick={() =>
                          //                     handleButtonClick(removeLayerTrait, {
                          //                       layerIndex: selectedLayerIndex
                          //                     })
                          //                   }
                          //                   title='Remove Layer'
                          //                   disabled={
                          //                     !isEditorReady ||
                          //                     chartData.length <= 1
                          //                   }
                          //                   sx={{
                          //                     backgroundColor: '#3D3AB8',
                          //                     width: '36px',
                          //                     height: '36px',
                          //                     borderRadius: '6px',
                          //                     '&:hover': {
                          //                       backgroundColor: '#3D3AB8'
                          //                     },
                          //                     '&:disabled': {
                          //                       backgroundColor: '#3D3AB8'
                          //                     }
                          //                   }}
                          //                 >
                          //                   <svg
                          //                     width='12'
                          //                     height='12'
                          //                     viewBox='0 0 12 12'
                          //                     fill='none'
                          //                     xmlns='http://www.w3.org/2000/svg'
                          //                   >
                          //                     <path
                          //                       fillRule='evenodd'
                          //                       clipRule='evenodd'
                          //                       d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                          //                       fill='white'
                          //                     />
                          //                   </svg>
                          //                 </IconButton>
                          //               )}
                          //             </Box>
                          //             <FormControl
                          //               sx={{ width: '100%', maxWidth: 'auto' }}
                          //             >
                          //               <Typography fontSize={14}>
                          //                 Choice Layer
                          //               </Typography>
                          //               <Select
                          //                 value={selectedLayerIndex}
                          //                 onChange={(e) =>
                          //                   setSelectedLayerIndex(e.target.value)
                          //                 }
                          //                 sx={{
                          //                   height: '34px',
                          //                   color: '#fff',
                          //                   backgroundColor:
                          //                     'rgba(255, 255, 255, 0.1)',
                          //                   borderRadius: '6px',
                          //                   '& .MuiSelect-icon': { color: '#fff' },
                          //                   '& .MuiOutlinedInput-notchedOutline': {
                          //                     border: 'none'
                          //                   },
                          //                   '&:hover .MuiOutlinedInput-notchedOutline':
                          //                     { border: 'none' },
                          //                   '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                     { border: 'none' }
                          //                 }}
                          //               >
                          //                 {chartData.map((layer, index) => (
                          //                   <MenuItem
                          //                     key={`layer-select-${layer.id}`}
                          //                     value={index}
                          //                     sx={{
                          //                       fontFamily: 'Montserrat',
                          //                       fontSize: '14px',
                          //                       color: '#fff'
                          //                     }}
                          //                   >
                          //                     {layer.name || `Layer ${index + 1}`}
                          //                   </MenuItem>
                          //                 ))}
                          //               </Select>
                          //             </FormControl>
                          //             <Box
                          //               sx={{
                          //                 display: 'flex',
                          //                 flexDirection: 'column',
                          //                 gap: '16px'
                          //               }}
                          //             >
                          //               {chartData[selectedLayerIndex]?.points.map(
                          //                 (point, index) => (
                          //                   <Box
                          //                     key={`point-${index}`}
                          //                     sx={{
                          //                       position: 'relative',
                          //                       display: 'flex',
                          //                       flexDirection: 'row',
                          //                       alignItems: 'center',
                          //                       gap: '8px',
                          //                       borderRadius: '6px',
                          //                       backgroundColor: '#2E3134',
                          //                       transition: 'all 0.3s ease',
                          //                       width: 'auto'
                          //                     }}
                          //                   >
                          //                     <div
                          //                       style={{
                          //                         display: 'flex',
                          //                         flexDirection: 'column',
                          //                         gap: '4px'
                          //                       }}
                          //                     >
                          //                       <span
                          //                         className={cx(
                          //                           'text-xs',
                          //                           MAIN_TXT_COLOR
                          //                         )}
                          //                         style={{
                          //                           fontSize: '14px',
                          //                           fontFamily: 'Montserrat'
                          //                         }}
                          //                       >
                          //                         X
                          //                       </span>
                          //                       <TextField
                          //                         value={point.label || ''}
                          //                         placeholder='Label'
                          //                         onChange={(e) =>
                          //                           handleChartPointChange(
                          //                             trait,
                          //                             selectedLayerIndex,
                          //                             index,
                          //                             'label',
                          //                             e.target.value
                          //                           )
                          //                         }
                          //                         sx={{
                          //                           width: '122px',
                          //                           '& .MuiInputBase-root': {
                          //                             height: '34px',
                          //                             color: '#fff',
                          //                             backgroundColor:
                          //                               'rgba(255, 255, 255, 0.1)',
                          //                             borderRadius: '6px',
                          //                             border: 'none'
                          //                           },
                          //                           '& .MuiInputBase-input': {
                          //                             height: '34px',
                          //                             padding: '0 14px',
                          //                             boxSizing: 'border-box',
                          //                             border: 'none'
                          //                           },
                          //                           '& .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' },
                          //                           '&:hover .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' },
                          //                           '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' }
                          //                         }}
                          //                       />
                          //                     </div>
                          //                     <div
                          //                       style={{
                          //                         display: 'flex',
                          //                         flexDirection: 'column',
                          //                         gap: '4px'
                          //                       }}
                          //                     >
                          //                       <span
                          //                         className={cx(
                          //                           'text-xs',
                          //                           MAIN_TXT_COLOR
                          //                         )}
                          //                         style={{
                          //                           fontSize: '14px',
                          //                           fontFamily: 'Montserrat'
                          //                         }}
                          //                       >
                          //                         Y
                          //                       </span>
                          //                       <TextField
                          //                         type='number'
                          //                         value={point.value || 0}
                          //                         placeholder='Value'
                          //                         onChange={(e) =>
                          //                           handleChartPointChange(
                          //                             trait,
                          //                             selectedLayerIndex,
                          //                             index,
                          //                             'value',
                          //                             parseFloat(e.target.value) ||
                          //                               0
                          //                           )
                          //                         }
                          //                         sx={{
                          //                           width: 'auto',
                          //                           '& .MuiInputBase-root': {
                          //                             height: '34px',
                          //                             color: '#fff',
                          //                             backgroundColor:
                          //                               'rgba(255, 255, 255, 0.1)',
                          //                             borderRadius: '6px',
                          //                             border: 'none'
                          //                           },
                          //                           '& .MuiInputBase-input': {
                          //                             height: '34px',
                          //                             padding: '0 14px',
                          //                             boxSizing: 'border-box',
                          //                             border: 'none'
                          //                           },
                          //                           '& .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' },
                          //                           '&:hover .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' },
                          //                           '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                          //                             { border: 'none' }
                          //                         }}
                          //                       />
                          //                     </div>
                          //                     {index ===
                          //                       chartData[selectedLayerIndex].points
                          //                         .length -
                          //                         1 &&
                          //                       addPointTrait && (
                          //                         <IconButton
                          //                           onClick={() =>
                          //                             handleButtonClick(
                          //                               addPointTrait,
                          //                               {
                          //                                 layerIndex:
                          //                                   selectedLayerIndex
                          //                               }
                          //                             )
                          //                           }
                          //                           title={addPointTrait.getLabel()}
                          //                           disabled={!isEditorReady}
                          //                           sx={{
                          //                             backgroundColor: '#4170ff',
                          //                             width: '36px',
                          //                             height: '36px',
                          //                             borderRadius: '6px',
                          //                             '&:hover': {
                          //                               backgroundColor: '#365fd9'
                          //                             },
                          //                             '&:disabled': {
                          //                               backgroundColor:
                          //                                 'rgba(65, 112, 255, 0.5)'
                          //                             }
                          //                           }}
                          //                         >
                          //                           <svg
                          //                             width='14'
                          //                             height='14'
                          //                             viewBox='0 0 14 14'
                          //                             fill='none'
                          //                             xmlns='http://www.w3.org/2000/svg'
                          //                           >
                          //                             <path
                          //                               d='M7 0.75V13.25M13.25 7H0.75'
                          //                               stroke='white'
                          //                               strokeWidth='1.5'
                          //                               strokeLinecap='round'
                          //                               strokeLinejoin='round'
                          //                             />
                          //                           </svg>
                          //                         </IconButton>
                          //                       )}
                          //                     {removePointTrait && (
                          //                       <IconButton
                          //                         onClick={() =>
                          //                           handleButtonClick(
                          //                             removePointTrait,
                          //                             {
                          //                               layerIndex:
                          //                                 selectedLayerIndex,
                          //                               index
                          //                             }
                          //                           )
                          //                         }
                          //                         title='Remove Point'
                          //                         disabled={
                          //                           !isEditorReady ||
                          //                           chartData[selectedLayerIndex]
                          //                             .points.length <= 1
                          //                         }
                          //                         sx={{
                          //                           backgroundColor: '#3D3AB8',
                          //                           width: '36px',
                          //                           height: '36px',
                          //                           borderRadius: '6px',
                          //                           '&:hover': {
                          //                             backgroundColor: '#3D3AB8'
                          //                           },
                          //                           '&:disabled': {
                          //                             backgroundColor: '#3D3AB8'
                          //                           }
                          //                         }}
                          //                       >
                          //                         <svg
                          //                           width='12'
                          //                           height='12'
                          //                           viewBox='0 0 12 12'
                          //                           fill='none'
                          //                           xmlns='http://www.w3.org/2000/svg'
                          //                         >
                          //                           <path
                          //                             fillRule='evenodd'
                          //                             clipRule='evenodd'
                          //                             d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                          //                             fill='white'
                          //                           />
                          //                         </svg>
                          //                       </IconButton>
                          //                     )}
                          //                   </Box>
                          //                 )
                          //               )}
                          //             </Box>
                          //           </Box>
                          //         </AccordionDetails>
                          //       </Accordion> */}

                          //       {/* Points Accordion (Placeholder) */}
                          //       <Accordion>
                          //         <AccordionSummary expandIcon={accordionIcon}>
                          //           <span
                          //             className={cx(
                          //               'text-sm font-semibold',
                          //               MAIN_TXT_COLOR
                          //             )}
                          //             style={{
                          //               fontSize: '14px',
                          //               fontFamily: 'Montserrat'
                          //             }}
                          //           >
                          //             Points
                          //           </span>
                          //         </AccordionSummary>
                          //         <AccordionDetails>
                          //           <Box
                          //             sx={{
                          //               display: 'flex',
                          //               flexDirection: 'column',
                          //               gap: '16px'
                          //             }}
                          //           >
                          //             <span
                          //               className={cx('text-sm', MAIN_TXT_COLOR)}
                          //               style={{
                          //                 fontSize: '14px',
                          //                 fontFamily: 'Montserrat'
                          //               }}
                          //             >
                          //               Placeholder for Points section
                          //             </span>
                          //             {/* Здесь можно добавить содержимое для раздела Points, когда вы предоставите описание */}
                          //           </Box>
                          //         </AccordionDetails>
                          //       </Accordion>
                          //     </Box>
                          //   );
                          // } else
                          return (
                            <Box
                              key={name}
                              sx={{
                                color: 'rgba(255, 255, 255, 1)',
                                borderRadius: '6px',
                                height: '100%',
                                overflowY: 'auto',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                              }}
                            >
                              {cardsData.map((card, cardIndex) => (
                                <Box
                                  key={`card-${cardIndex}`}
                                  sx={{
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px',
                                    borderRadius: '6px',
                                    padding: '16px',
                                    backgroundColor: '#2E3134',
                                    transition: 'all 0.3s ease',
                                    width: '310px',
                                    maxWidth: '400px'
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px'
                                    }}
                                  >
                                    <span
                                      className={cx(
                                        'text-sm font-semibold',
                                        MAIN_TXT_COLOR
                                      )}
                                      style={{
                                        fontSize: '14px',
                                        fontFamily: 'Montserrat'
                                      }}
                                    >
                                      Card {cardIndex + 1}
                                    </span>
                                    <IconButton
                                      onClick={() => {
                                        const newData = [...cardsData];
                                        if (newData.length <= 1) {
                                          editor.Modal.open({
                                            title: 'Ошибка',
                                            content:
                                              'Должна остаться хотя бы одна карточка.'
                                          });
                                          return;
                                        }
                                        newData.splice(cardIndex, 1);
                                        handleTraitChange(
                                          trait,
                                          JSON.stringify(newData)
                                        );
                                      }}
                                      title='Remove Card'
                                      disabled={cardsData.length <= 1}
                                      sx={{
                                        backgroundColor: '#3D3AB8',
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '6px',
                                        '&:hover': {
                                          backgroundColor: '#d32f2f'
                                        },
                                        '&:disabled': {
                                          backgroundColor:
                                            'rgba(244, 67, 54, 0.5)'
                                        }
                                      }}
                                    >
                                      <svg
                                        width='12'
                                        height='12'
                                        viewBox='0 0 12 12'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                      >
                                        <path
                                          fillRule='evenodd'
                                          clipRule='evenodd'
                                          d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                          fill='white'
                                        />
                                      </svg>
                                    </IconButton>
                                  </Box>
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px'
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Title
                                      </span>
                                      <TextField
                                        value={card.title || ''}
                                        placeholder={`Product ${cardIndex + 1}`}
                                        onChange={(e) =>
                                          handleCardFieldChange(
                                            trait,
                                            cardIndex,
                                            'title',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          width: '100%',
                                          '& .MuiInputBase-root': {
                                            height: '34px',
                                            color: '#fff',
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '6px',
                                            border: 'none'
                                          },
                                          '& .MuiInputBase-input': {
                                            height: '34px',
                                            padding: '0 14px',
                                            boxSizing: 'border-box',
                                            border: 'none'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      />
                                    </Box>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Description
                                      </span>
                                      <TextField
                                        value={card.description || ''}
                                        placeholder='Description'
                                        onChange={(e) =>
                                          handleCardFieldChange(
                                            trait,
                                            cardIndex,
                                            'description',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          width: '100%',
                                          '& .MuiInputBase-root': {
                                            height: '34px',
                                            color: '#fff',
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '6px',
                                            border: 'none'
                                          },
                                          '& .MuiInputBase-input': {
                                            height: '34px',
                                            padding: '0 14px',
                                            boxSizing: 'border-box',
                                            border: 'none'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      />
                                    </Box>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px',
                                        position: 'relative'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Image
                                      </span>
                                      <label
                                        className={cx(
                                          'inline-flex items-center justify-center gap-2',
                                          'px-4 py-2 rounded border cursor-pointer',
                                          'hover:bg-opacity-30 transition-colors'
                                        )}
                                        style={{
                                          backgroundColor:
                                            'rgba(65, 112, 255, 0.2)',
                                          borderColor: 'rgba(65, 112, 255, 1)',
                                          color: '#fff'
                                        }}
                                      >
                                        <span className='flex items-center justify-center'>
                                          <svg
                                            width='18'
                                            height='22'
                                            viewBox='0 0 18 22'
                                            fill='none'
                                            xmlns='http://www.w3.org/2000/svg'
                                            style={{ display: 'inline-block' }}
                                          >
                                            <path
                                              d='M2.48585 0.714233C1.94027 0.714233 1.41702 0.930968 1.03123 1.31676C0.645445 1.70255 0.428711 2.22579 0.428711 2.77138V19.2285C0.428711 19.7741 0.645445 20.2973 1.03123 20.6831C1.41702 21.0689 1.94027 21.2857 2.48585 21.2857H15.5144C16.06 21.2857 16.5833 21.0689 16.969 20.6831C17.3548 20.2973 17.5716 19.7741 17.5716 19.2285V8.92395C17.5716 8.29909 17.323 7.69995 16.8816 7.25766L10.9407 1.3168C10.5549 0.93101 10.0317 0.714259 9.48614 0.714233H2.48585ZM1.71443 2.77138C1.71443 2.56678 1.7957 2.37056 1.94037 2.22589C2.08504 2.08122 2.28126 1.99995 2.48585 1.99995H9.00014V7.57138C9.00014 8.02603 9.18075 8.46207 9.50224 8.78356C9.82373 9.10505 10.2598 9.28566 10.7144 9.28566H16.2859V19.2285C16.2859 19.4331 16.2046 19.6293 16.0599 19.774C15.9152 19.9187 15.719 19.9999 15.5144 19.9999H2.48585C2.28126 19.9999 2.08504 19.9187 1.94037 19.774C1.7957 19.6293 1.71443 19.4331 1.71443 19.2285V2.77138ZM15.8059 7.99995H10.7144C10.6008 7.99995 10.4918 7.9548 10.4114 7.87442C10.331 7.79405 10.2859 7.68504 10.2859 7.57138V2.47995L15.8059 7.99995Z'
                                              fill='currentColor'
                                            />
                                          </svg>
                                        </span>
                                        <span>Choose Image</span>
                                        <input
                                          type='file'
                                          accept='image/*'
                                          onChange={(e) =>
                                            handleCardImageChange(
                                              trait,
                                              cardIndex,
                                              e
                                            )
                                          }
                                          className='hidden'
                                        />
                                      </label>
                                      {cardIndex === cardsData.length - 1 && (
                                        <IconButton
                                          onClick={() => {
                                            const newData = [...cardsData];
                                            if (newData.length >= 20) {
                                              editor.Modal.open({
                                                title: 'Ошибка',
                                                content: 'Максимум 20 карточек.'
                                              });
                                              return;
                                            }
                                            newData.push({
                                              title: `Product ${newData.length + 1}`,
                                              description: 'Description',
                                              image:
                                                'https://via.placeholder.com/150'
                                            });
                                            handleTraitChange(
                                              trait,
                                              JSON.stringify(newData)
                                            );
                                          }}
                                          title='Add Card'
                                          disabled={cardsData.length >= 20}
                                          sx={{
                                            alignSelf: 'end',
                                            backgroundColor: '#4170ff',
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '6px',
                                            '&:hover': {
                                              backgroundColor: '#365fd9'
                                            },
                                            '&:disabled': {
                                              backgroundColor:
                                                'rgba(65, 112, 255, 0.5)'
                                            }
                                          }}
                                        >
                                          <svg
                                            width='18'
                                            height='18'
                                            viewBox='0 0 14 14'
                                            fill='none'
                                            xmlns='http://www.w3.org/2000/svg'
                                          >
                                            <path
                                              d='M7 0.75V13.25M13.25 7H0.75'
                                              stroke='white'
                                              strokeWidth='1.5'
                                              strokeLinecap='round'
                                              strokeLinejoin='round'
                                            />
                                          </svg>
                                        </IconButton>
                                      )}
                                    </Box>
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          );
                        } else if (name === 'road-map') {
                          return (
                            <Box
                              key={name}
                              sx={{
                                color: 'rgba(255, 255, 255, 1)',
                                borderRadius: '6px',
                                height: '100%',
                                overflowY: 'auto',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                              }}
                            >
                              {roadMapData.map((milestone, milestoneIndex) => (
                                <Box
                                  key={`milestone-${milestone.id}`}
                                  sx={{
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px',
                                    borderRadius: '6px',
                                    padding: '16px',
                                    backgroundColor: '#2E3134',
                                    transition: 'all 0.3s ease',
                                    width: '310px',
                                    maxWidth: '400px'
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px'
                                    }}
                                  >
                                    <span
                                      className={cx(
                                        'text-sm font-semibold',
                                        MAIN_TXT_COLOR
                                      )}
                                      style={{
                                        fontSize: '14px',
                                        fontFamily: 'Montserrat'
                                      }}
                                    >
                                      Milestone {milestoneIndex + 1}
                                    </span>
                                    <IconButton
                                      onClick={() => {
                                        const newData = [...roadMapData];
                                        if (newData.length <= 1) {
                                          editor.Modal.open({
                                            title: 'Ошибка',
                                            content:
                                              'Должна остаться хотя бы одна веха.'
                                          });
                                          return;
                                        }
                                        newData.splice(milestoneIndex, 1);
                                        setRoadMapData(newData);
                                        handleTraitChange(
                                          trait,
                                          JSON.stringify(newData)
                                        );
                                      }}
                                      title='Remove Milestone'
                                      disabled={roadMapData.length <= 1}
                                      sx={{
                                        backgroundColor: '#3D3AB8',
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '6px',
                                        '&:hover': {
                                          backgroundColor: '#d32f2f'
                                        },
                                        '&:disabled': {
                                          backgroundColor:
                                            'rgba(244, 67, 54, 0.5)'
                                        }
                                      }}
                                    >
                                      <svg
                                        width='12'
                                        height='12'
                                        viewBox='0 0 12 12'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                      >
                                        <path
                                          fillRule='evenodd'
                                          clipRule='evenodd'
                                          d='M11.7099 1.37603C11.7811 1.30485 11.8377 1.22034 11.8763 1.12731C11.9149 1.03428 11.9348 0.934556 11.9348 0.833836C11.9349 0.733115 11.9151 0.633369 11.8766 0.540291C11.8381 0.447214 11.7817 0.362628 11.7105 0.291364C11.6393 0.2201 11.5548 0.163554 11.4618 0.124952C11.3688 0.086351 11.269 0.0664513 11.1683 0.0663894C11.0676 0.0663275 10.9679 0.0861046 10.8748 0.124591C10.7817 0.163078 10.6971 0.219521 10.6259 0.290698L6.00052 4.91603L1.37652 0.290698C1.2326 0.146774 1.03739 0.065918 0.833853 0.065918C0.630313 0.065918 0.43511 0.146774 0.291186 0.290698C0.147262 0.434622 0.0664063 0.629825 0.0664062 0.833364C0.0664062 1.0369 0.147262 1.23211 0.291186 1.37603L4.91652 6.00003L0.291186 10.624C0.219922 10.6953 0.163392 10.7799 0.124825 10.873C0.0862567 10.9661 0.0664062 11.0659 0.0664062 11.1667C0.0664062 11.2675 0.0862567 11.3673 0.124825 11.4604C0.163392 11.5535 0.219922 11.6381 0.291186 11.7094C0.43511 11.8533 0.630313 11.9341 0.833853 11.9341C0.934635 11.9341 1.03443 11.9143 1.12754 11.8757C1.22065 11.8372 1.30526 11.7806 1.37652 11.7094L6.00052 7.08403L10.6259 11.7094C10.7698 11.8531 10.9649 11.9338 11.1683 11.9337C11.3717 11.9335 11.5668 11.8526 11.7105 11.7087C11.8543 11.5648 11.935 11.3696 11.9348 11.1662C11.9347 10.9628 11.8538 10.7678 11.7099 10.624L7.08452 6.00003L11.7099 1.37603Z'
                                          fill='white'
                                        />
                                      </svg>
                                    </IconButton>
                                  </Box>
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px'
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Title
                                      </span>
                                      <TextField
                                        value={milestone.title || ''}
                                        placeholder={`Веха ${milestoneIndex + 1}`}
                                        onChange={(e) =>
                                          handleRoadMapFieldChange(
                                            trait,
                                            milestoneIndex,
                                            'title',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          width: '100%',
                                          '& .MuiInputBase-root': {
                                            height: '34px',
                                            color: '#fff',
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '6px',
                                            border: 'none'
                                          },
                                          '& .MuiInputBase-input': {
                                            height: '34px',
                                            padding: '0 14px',
                                            boxSizing: 'border-box',
                                            border: 'none'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      />
                                    </Box>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Date
                                      </span>
                                      <TextField
                                        type='date'
                                        value={milestone.date || ''}
                                        onChange={(e) =>
                                          handleRoadMapFieldChange(
                                            trait,
                                            milestoneIndex,
                                            'date',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          width: '100%',
                                          '& .MuiInputBase-root': {
                                            height: '34px',
                                            color: '#fff',
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '6px',
                                            border: 'none'
                                          },
                                          '& .MuiInputBase-input': {
                                            height: '34px',
                                            padding: '0 14px',
                                            boxSizing: 'border-box',
                                            border: 'none'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      />
                                    </Box>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Description
                                      </span>
                                      <TextField
                                        value={milestone.description || ''}
                                        placeholder='Описание'
                                        onChange={(e) =>
                                          handleRoadMapFieldChange(
                                            trait,
                                            milestoneIndex,
                                            'description',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          width: '100%',
                                          '& .MuiInputBase-root': {
                                            height: '34px',
                                            color: '#fff',
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '6px',
                                            border: 'none'
                                          },
                                          '& .MuiInputBase-input': {
                                            height: '34px',
                                            padding: '0 14px',
                                            boxSizing: 'border-box',
                                            border: 'none'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      />
                                    </Box>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                      }}
                                    >
                                      <span
                                        className={cx(
                                          'text-xs',
                                          MAIN_TXT_COLOR
                                        )}
                                        style={{
                                          fontSize: '14px',
                                          fontFamily: 'Montserrat'
                                        }}
                                      >
                                        Status
                                      </span>
                                      <Select
                                        value={milestone.status || 'planned'}
                                        onChange={(e) =>
                                          handleRoadMapFieldChange(
                                            trait,
                                            milestoneIndex,
                                            'status',
                                            e.target.value
                                          )
                                        }
                                        sx={{
                                          height: '34px',
                                          color: '#fff',
                                          backgroundColor:
                                            'rgba(255, 255, 255, 0.1)',
                                          borderRadius: '6px',
                                          border: 'none',
                                          '& .MuiSelect-select': {
                                            padding: '0 14px',
                                            height: '34px',
                                            boxSizing: 'border-box'
                                          },
                                          '& .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&:hover .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                            {
                                              border: 'none'
                                            }
                                        }}
                                      >
                                        <MenuItem value='planned'>
                                          Planned
                                        </MenuItem>
                                        <MenuItem value='in-progress'>
                                          In process{' '}
                                        </MenuItem>
                                        <MenuItem value='completed'>
                                          Completed
                                        </MenuItem>
                                      </Select>
                                    </Box>
                                    {milestoneIndex ===
                                      roadMapData.length - 1 && (
                                      <IconButton
                                        onClick={() => {
                                          const newData = [...roadMapData];
                                          if (newData.length >= 20) {
                                            editor.Modal.open({
                                              title: 'Error',
                                              content: 'Max 20 Milestones.'
                                            });
                                            return;
                                          }
                                          newData.push({
                                            id: crypto.randomUUID(),
                                            title: `Milestone ${newData.length + 1}`,
                                            date: '2025-07-10',
                                            description: 'Description',
                                            status: 'planned'
                                          });
                                          setRoadMapData(newData);
                                          handleTraitChange(
                                            trait,
                                            JSON.stringify(newData)
                                          );
                                        }}
                                        title='Add Milestone'
                                        disabled={roadMapData.length >= 20}
                                        sx={{
                                          alignSelf: 'end',
                                          backgroundColor: '#4170ff',
                                          width: '36px',
                                          height: '36px',
                                          borderRadius: '6px',
                                          '&:hover': {
                                            backgroundColor: '#365fd9'
                                          },
                                          '&:disabled': {
                                            backgroundColor:
                                              'rgba(65, 112, 255, 0.5)'
                                          }
                                        }}
                                      >
                                        <svg
                                          width='14'
                                          height='14'
                                          viewBox='0 0 14 14'
                                          fill='none'
                                          xmlns='http://www.w3.org/2000/svg'
                                        >
                                          <path
                                            d='M7 0.75V13.25M13.25 7H0.75'
                                            stroke='white'
                                            strokeWidth='1.5'
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                          />
                                        </svg>
                                      </IconButton>
                                    )}
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          );
                        }
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'text-sm capitalize mb-[11px]',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <TextField
                              size='small'
                              fullWidth
                              multiline
                              rows={4}
                              value={value || ''}
                              onChange={(e) =>
                                handleTraitChange(trait, e.target.value)
                              }
                              sx={{
                                '& .MuiInputBase-root': {
                                  color: '#fff',
                                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                  borderRadius: '6px',
                                  border: 'none'
                                },
                                '& .MuiInputBase-input': {
                                  padding: '8px 14px',
                                  boxSizing: 'border-box',
                                  border: 'none'
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  { border: 'none' }
                              }}
                            />
                          </div>
                        );

                      case 'number':
                        if (hasUnits) {
                          const traitName = trait.getName();
                          const currentValue =
                            traitStates[traitName]?.value || numericValue;
                          const currentUnit =
                            traitStates[traitName]?.unit || unitValue || 'px';

                          if (!traitStates[traitName]) {
                            setTraitStates((prev) => ({
                              ...prev,
                              [traitName]: {
                                value: numericValue || 0,
                                unit: unitValue || 'px'
                              }
                            }));
                          }

                          return (
                            <div
                              key={name}
                              className='w-full mb-2'
                            >
                              <label
                                className={cx(
                                  'block capitalize mb-[11px] text-sm',
                                  MAIN_TXT_COLOR
                                )}
                                style={{
                                  fontSize: '14px',
                                  fontFamily: 'Montserrat'
                                }}
                              >
                                {label}
                              </label>
                              <TextField
                                type='number'
                                value={currentValue || 0}
                                placeholder='Enter Value'
                                onChange={(e) => handleNumberChange(trait, e)}
                                style={{
                                  background: 'rgba(255, 255, 255, 0.1)',
                                  borderRadius: '6px',
                                  border: 'none'
                                }}
                                size='small'
                                fullWidth
                                sx={{
                                  background: 'rgba(255, 255, 255, 0.1)',
                                  '& .MuiOutlinedInput-root': {
                                    border: 'none',
                                    borderRadius: '6px',
                                    height: '34px',
                                    '& input': {
                                      border: 'none',
                                      padding: '0 14px',
                                      height: '34px'
                                    },
                                    '& fieldset': {
                                      border: 'none'
                                    },
                                    '&:hover fieldset': {
                                      border: 'none'
                                    },
                                    '&.Mui-focused fieldset': {
                                      border: 'none'
                                    }
                                  }
                                }}
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment
                                      position='end'
                                      sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        textAlign: 'center'
                                      }}
                                    >
                                      <Select
                                        value={currentUnit}
                                        onChange={(e) =>
                                          handleUnitChange(trait, e)
                                        }
                                        variant='standard'
                                        disableUnderline
                                        sx={{
                                          '& .MuiSelect-select': {
                                            fontSize: '8px',
                                            border:
                                              '1px solid rgba(255, 255, 255, 0.15)',
                                            borderRadius: '6px',
                                            width: '24px',
                                            height: '24px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center !important',
                                            padding: '0 !important',
                                            margin: '0 !important',
                                            boxSizing: 'border-box',
                                            textAlign: 'center !important',
                                            lineHeight: '24px',
                                            overflow: 'hidden'
                                          },
                                          '& .MuiSelect-icon': {
                                            display: 'none'
                                          },
                                          '& .MuiSelect-select.Mui-focused': {
                                            width: '24px',
                                            height: '24px',
                                            border:
                                              '1px solid rgba(255, 255, 255, 0.15)',
                                            borderRadius: '6px',
                                            padding: '0 !important',
                                            margin: '0 !important',
                                            lineHeight: '24px'
                                          },
                                          width: '24px',
                                          height: '24px',
                                          minWidth: '24px'
                                        }}
                                      >
                                        {units.map((unit: string) => (
                                          <MenuItem
                                            key={unit}
                                            value={unit}
                                            sx={{
                                              fontSize: '10px',
                                              width: 'auto',
                                              minHeight: '24px',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              textAlign: 'center'
                                            }}
                                          >
                                            {unit}
                                          </MenuItem>
                                        ))}
                                      </Select>
                                      <Box
                                        sx={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          ml: '4px'
                                        }}
                                      >
                                        <svg
                                          width='12'
                                          height='12'
                                          viewBox='0 0 12 12'
                                          fill='none'
                                          xmlns='http://www.w3.org/2000/svg'
                                          style={{ cursor: 'pointer' }}
                                          onClick={() =>
                                            handleUnitCycle(trait, 'up')
                                          }
                                        >
                                          <path
                                            d='M8.5 7L6 4.5L3.5 7'
                                            stroke='rgba(255, 255, 255, 0.5)'
                                            strokeWidth='2'
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                          />
                                        </svg>
                                        <svg
                                          width='12'
                                          height='12'
                                          viewBox='0 0 12 12'
                                          fill='none'
                                          xmlns='http://www.w3.org/2000/svg'
                                          style={{ cursor: 'pointer' }}
                                          onClick={() =>
                                            handleUnitCycle(trait, 'down')
                                          }
                                        >
                                          <path
                                            d='M3.5 5L6 7.5L8.5 5'
                                            stroke='rgba(255, 255, 255, 0.5)'
                                            strokeWidth='2'
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                          />
                                        </svg>
                                      </Box>
                                    </InputAdornment>
                                  )
                                }}
                              />
                            </div>
                          );
                        }
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <TextField
                              fullWidth
                              type='number'
                              value={value || ''}
                              onChange={(e) =>
                                handleTraitChange(trait, e.target.value)
                              }
                              sx={{
                                borderRadius: '6px !important',
                                background: 'rgba(255, 255, 255, 0.1)',
                                '& .MuiInputBase-root': {
                                  borderRadius: '6px !important',
                                  height: '34px',
                                  color: '#fff',
                                  background: 'transparent',
                                  border: 'none'
                                },
                                '& .MuiInputBase-input': {
                                  padding: '0 14px',
                                  height: '34px',
                                  boxSizing: 'border-box',
                                  border: 'none'
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  {
                                    border: 'none'
                                  }
                              }}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment
                                    position='end'
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      textAlign: 'center'
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        ml: '4px'
                                      }}
                                    >
                                      <svg
                                        width='12'
                                        height='12'
                                        viewBox='0 0 12 12'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                        style={{ cursor: 'pointer' }}
                                        onClick={() =>
                                          handleNumberCycle(trait, 'up')
                                        }
                                      >
                                        <path
                                          d='M8.5 7L6 4.5L3.5 7'
                                          stroke='rgba(255, 255, 255, 0.5)'
                                          strokeWidth='2'
                                          strokeLinecap='round'
                                          strokeLinejoin='round'
                                        />
                                      </svg>
                                      <svg
                                        width='12'
                                        height='12'
                                        viewBox='0 0 12 12'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                        style={{ cursor: 'pointer' }}
                                        onClick={() =>
                                          handleNumberCycle(trait, 'down')
                                        }
                                      >
                                        <path
                                          d='M3.5 5L6 7.5L8.5 5'
                                          stroke='rgba(255, 255, 255, 0.5)'
                                          strokeWidth='2'
                                          strokeLinecap='round'
                                          strokeLinejoin='round'
                                        />
                                      </svg>
                                    </Box>
                                  </InputAdornment>
                                )
                              }}
                            />
                          </div>
                        );
                      case 'text':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                borderRadius: '6px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <TextField
                              fullWidth
                              value={value || ''}
                              onChange={(e) =>
                                handleTraitChange(trait, e.target.value)
                              }
                              placeholder='Enter Value'
                              sx={{
                                height: '34px',
                                '& .MuiInputBase-root': {
                                  height: '34px',
                                  color: '#fff',
                                  background: 'rgba(255, 255, 255, 0.1)',
                                  borderRadius: '6px',
                                  border: 'none',
                                  fontFamily: 'Montserrat',
                                  fontSize: '14px'
                                },
                                '& .MuiInputBase-input': {
                                  height: '34px',
                                  padding: '0 14px',
                                  boxSizing: 'border-box',
                                  border: 'none',
                                  fontFamily: 'Montserrat',
                                  '&::placeholder': {
                                    fontSize: '14px',
                                    color: '#D3D6E7',
                                    opacity: 1
                                  }
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                  fontFamily: 'Montserrat'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                  fontFamily: 'Montserrat'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  {
                                    border: 'none',
                                    fontFamily: 'Montserrat'
                                  }
                              }}
                            />
                          </div>
                        );

                      case 'select':
                        if (name === 'minMax') {
                          return (
                            <div
                              key={name}
                              className='w-full mb-2'
                            >
                              <label
                                className={cx(
                                  'block capitalize mb-[11px] text-sm',
                                  MAIN_TXT_COLOR
                                )}
                                style={{
                                  fontSize: '14px',
                                  fontFamily: 'Montserrat'
                                }}
                              >
                                {label}
                              </label>
                              <div className='flex gap-2'>
                                {trait.getOptions().map((option) => (
                                  <button
                                    key={option.id || option.value}
                                    onClick={() =>
                                      handleTraitChange(trait, option.value)
                                    }
                                    style={{
                                      flex: '1',
                                      width: '153px',
                                      height: '34px',
                                      borderRadius: '6px',
                                      backgroundColor:
                                        value === option.value
                                          ? '#4170FF'
                                          : 'rgba(255, 255, 255, 0.1)',
                                      color: '#fff',
                                      border: 'none',
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontSize: '14px'
                                    }}
                                  >
                                    {option.name || option.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        }
                        if (
                          name === 'main-axis-alignment' ||
                          name === 'cross-axis-alignment'
                        ) {
                          const buttonWidth =
                            name === 'main-axis-alignment' ? '55px' : '73.5px';
                          return (
                            <div
                              key={name}
                              className='w-full mb-2'
                            >
                              <label
                                className={cx(
                                  'block capitalize mb-[11px] text-sm',
                                  MAIN_TXT_COLOR
                                )}
                                style={{
                                  fontSize: '14px',
                                  fontFamily: 'Montserrat'
                                }}
                              >
                                {label}
                              </label>
                              <div className='flex gap-2 flex-wrap'>
                                {trait.getOptions().map((option) => (
                                  <button
                                    key={option.id || option.value}
                                    onClick={() =>
                                      handleTraitChange(trait, option.value)
                                    }
                                    style={{
                                      flex: '1',
                                      minWidth: buttonWidth,
                                      height: '34px',
                                      borderRadius: '6px',
                                      backgroundColor:
                                        value === option.value
                                          ? '#4170FF'
                                          : 'rgba(255, 255, 255, 0.1)',
                                      color: '#fff',
                                      border: 'none',
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      padding: '5px'
                                    }}
                                    dangerouslySetInnerHTML={{
                                      __html: option.icon
                                    }}
                                    title={option.label}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <CustomSelect
                              maxWidth='100%'
                              options={trait.getOptions().map((option) => ({
                                value: option.value || option.id,
                                label: option.name || option.label
                              }))}
                              activeOption={
                                value
                                  ? trait
                                      .getOptions()
                                      .find(
                                        (option) =>
                                          (option.value || option.id) === value
                                      )
                                    ? {
                                        value: value,
                                        label:
                                          trait
                                            .getOptions()
                                            .find(
                                              (option) =>
                                                (option.value || option.id) ===
                                                value
                                            )?.name ||
                                          trait
                                            .getOptions()
                                            .find(
                                              (option) =>
                                                (option.value || option.id) ===
                                                value
                                            )?.label ||
                                          value
                                      }
                                    : undefined
                                  : undefined
                              }
                              onChange={(option) =>
                                handleTraitChange(trait, option.value)
                              }
                              placeholder={
                                value ? undefined : 'Select option...'
                              }
                              size='sm'
                              color='secondary'
                              truncateLength={20}
                            />
                          </div>
                        );
                      case 'switch':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <div className='flex flex-col items-start'>
                              <span
                                className={cx(MAIN_TXT_COLOR, 'block')}
                                style={{
                                  fontSize: '14px',
                                  fontFamily: 'Montserrat',
                                  marginBottom: '20px',
                                  lineHeight: '1.2'
                                }}
                              >
                                {label}
                              </span>
                              <Switch
                                checked={!!value}
                                onChange={(e) =>
                                  handleTraitChange(trait, e.target.checked)
                                }
                                sx={{
                                  '& .MuiSwitch-switchBase.Mui-checked': {
                                    color: '#4170ff',
                                    '&:hover': {
                                      backgroundColor:
                                        'rgba(65, 112, 255, 0.08)'
                                    }
                                  },
                                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':
                                    {
                                      backgroundColor: '#4170ff'
                                    }
                                }}
                              />
                            </div>
                          </div>
                        );
                      case 'checkbox':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={!!value}
                                  onChange={(e) =>
                                    handleTraitChange(trait, e.target.checked)
                                  }
                                  sx={{
                                    color: '#64748b',
                                    '&.Mui-checked': {
                                      color: '#4170ff'
                                    }
                                  }}
                                />
                              }
                              label={
                                <span
                                  className={cx(MAIN_TXT_COLOR)}
                                  style={{
                                    fontSize: '14px',
                                    fontFamily: 'Montserrat'
                                  }}
                                >
                                  {label}
                                </span>
                              }
                            />
                          </div>
                        );

                      case 'color':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <ColorElement
                              value={value || '#000000'}
                              onChange={(color) =>
                                handleTraitChange(trait, color)
                              }
                            />
                          </div>
                        );
                      case 'file':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <label
                              className={cx(
                                'inline-flex items-center justify-center gap-2',
                                'px-4 py-2 rounded border cursor-pointer',
                                'hover:bg-opacity-30 transition-colors'
                              )}
                              style={{
                                backgroundColor: 'rgba(65, 112, 255, 0.2)',
                                borderColor: 'rgba(65, 112, 255, 1)',
                                color: '#fff'
                              }}
                            >
                              <span className='flex items-center justify-center'>
                                <svg
                                  width='18'
                                  height='22'
                                  viewBox='0 0 18 22'
                                  fill='none'
                                  xmlns='http://www.w3.org/2000/svg'
                                  style={{ display: 'inline-block' }}
                                >
                                  <path
                                    d='M2.48585 0.714233C1.94027 0.714233 1.41702 0.930968 1.03123 1.31676C0.645445 1.70255 0.428711 2.22579 0.428711 2.77138V19.2285C0.428711 19.7741 0.645445 20.2973 1.03123 20.6831C1.41702 21.0689 1.94027 21.2857 2.48585 21.2857H15.5144C16.06 21.2857 16.5833 21.0689 16.969 20.6831C17.3548 20.2973 17.5716 19.7741 17.5716 19.2285V8.92395C17.5716 8.29909 17.323 7.69995 16.8816 7.25766L10.9407 1.3168C10.5549 0.93101 10.0317 0.714259 9.48614 0.714233H2.48585ZM1.71443 2.77138C1.71443 2.56678 1.7957 2.37056 1.94037 2.22589C2.08504 2.08122 2.28126 1.99995 2.48585 1.99995H9.00014V7.57138C9.00014 8.02603 9.18075 8.46207 9.50224 8.78356C9.82373 9.10505 10.2598 9.28566 10.7144 9.28566H16.2859V19.2285C16.2859 19.4331 16.2046 19.6293 16.0599 19.774C15.9152 19.9187 15.719 19.9999 15.5144 19.9999H2.48585C2.28126 19.9999 2.08504 19.9187 1.94037 19.774C1.7957 19.6293 1.71443 19.4331 1.71443 19.2285V2.77138ZM15.8059 7.99995H10.7144C10.6008 7.99995 10.4918 7.9548 10.4114 7.87442C10.331 7.79405 10.2859 7.68504 10.2859 7.57138V2.47995L15.8059 7.99995Z'
                                    fill='currentColor'
                                  />
                                </svg>
                              </span>
                              <span>Choose file</span>
                              <input
                                type='file'
                                accept='image/*'
                                onChange={(e) => handleFileChange(trait, e)}
                                className='hidden'
                              />
                            </label>
                          </div>
                        );
                      case 'select-icon':
                        return (
                          <>
                            <div
                              key={name}
                              className='w-full mb-2'
                            >
                              <label
                                className={cx(
                                  'block capitalize mb-[11px] text-sm',
                                  MAIN_TXT_COLOR
                                )}
                                style={{
                                  fontSize: '14px',
                                  fontFamily: 'Montserrat'
                                }}
                              >
                                {label}
                              </label>
                              <div className='flex items-center gap-2'>
                                <button
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '153px',
                                    height: '34px',
                                    backgroundColor: '#4170FF33',
                                    border: '1px solid #4170FF',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    padding: '0'
                                  }}
                                  onClick={() => setIsIconPickerOpen(true)}
                                  title='Select Icon'
                                >
                                  {value ? (
                                    <img
                                      src={value}
                                      alt='Selected Icon'
                                      style={{
                                        width: '24px',
                                        height: '24px',
                                        objectFit: 'contain'
                                      }}
                                    />
                                  ) : (
                                    <svg
                                      width='24'
                                      height='24'
                                      viewBox='0 0 24 24'
                                      fill='none'
                                      xmlns='http://www.w3.org/2000/svg'
                                    >
                                      <path
                                        d='M4 5C4 4.73478 4.10536 4.48043 4.29289 4.29289C4.48043 4.10536 4.73478 4 5 4H9C9.26522 4 9.51957 4.10536 9.70711 4.29289C9.89464 4.48043 10 4.73478 10 5V9C10 9.2652 9.89464 9.5196 9.70711 9.7071C9.51957 9.8946 9.26522 10 9 10H5C4.73478 10 4.48043 9.8946 4.29289 9.7071C4.10536 9.5196 4 9.2652 4 9V5ZM14 5C14 4.73478 14.1054 4.48043 14.2929 4.29289C14.4804 4.10536 14.7348 4 15 4H19C19.2652 4 19.5196 4.10536 19.7071 4.29289C19.8946 4.48043 20 4.73478 20 5V7C20 7.26522 19.8946 7.51957 19.7071 7.70711C19.5196 7.89464 19.2652 8 19 8H15C14.7348 8 14.4804 7.89464 14.2929 7.70711C14.1054 7.51957 14 7.26522 14 7V5ZM4 16C4 15.7348 4.10536 15.4804 4.29289 15.2929C4.48043 15.1054 4.73478 15 5 15H9C9.26522 15 9.51957 15.1054 9.70711 15.2929C9.89464 15.4804 10 15.7348 10 16V19C10 19.2652 9.89464 19.5196 9.70711 19.7071C9.51957 19.8946 9.26522 20 9 20H5C4.73478 20 4.48043 19.8946 4.29289 19.7071C4.10536 19.5196 4 19.2652 4 19V16ZM14 13C14 13.7348 14.1054 12.4804 14.2929 12.2929C14.4804 12.1054 14.7348 12 15 12H19C19.2652 12 19.5196 12.1054 19.7071 12.2929C19.8946 12.4804 20 12.7348 20 13V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H15C14.7348 20 14.4804 19.8946 14.2929 19.7071C14.1054 19.5196 14 19.2652 14 19V13Z'
                                        stroke='white'
                                        stroke-width='1.5'
                                      />
                                    </svg>
                                  )}
                                </button>
                              </div>
                            </div>
                            {isIconPickerOpen &&
                              createPortal(
                                <IconPickerModal
                                  open={isIconPickerOpen}
                                  onClose={() => setIsIconPickerOpen(false)}
                                  onSelect={(iconId) =>
                                    handleIconSelect(iconId, trait)
                                  }
                                  selectedId={value || null}
                                />,
                                document.body
                              )}
                          </>
                        );
                      case 'list':
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                              }}
                            >
                              {(() => {
                                let items = [];
                                try {
                                  items = JSON.parse(value || '[]');
                                } catch (e) {
                                  console.error(
                                    'Invalid JSON in list trait:',
                                    e
                                  );
                                }
                                return items.map((item, index) => (
                                  <div
                                    key={`${name}-${index}`}
                                    className='flex items-center gap-2'
                                  >
                                    <TextField
                                      fullWidth
                                      value={
                                        typeof item === 'object'
                                          ? item.label || ''
                                          : item
                                      }
                                      onChange={(e) => {
                                        const newItems = [...items];
                                        if (typeof item === 'object') {
                                          newItems[index] = {
                                            ...item,
                                            label: e.target.value,
                                            value:
                                              item.value || `option${index + 1}`
                                          };
                                        } else {
                                          newItems[index] = e.target.value;
                                          ascended;
                                        }
                                        handleTraitChange(
                                          trait,
                                          JSON.stringify(newItems)
                                        );
                                      }}
                                      sx={{
                                        height: '34px',
                                        '& .MuiInputBase-root': {
                                          height: '34px',
                                          color: '#fff',
                                          background:
                                            'rgba(255, 255, 255, 0.1)',
                                          borderRadius: '4px',
                                          border: 'none'
                                        },
                                        '& .MuiInputBase-input': {
                                          height: '34px',
                                          padding: '0 14px',
                                          boxSizing: 'border-box',
                                          border: 'none'
                                        },
                                        '& .MuiOutlinedInput-notchedOutline': {
                                          border: 'none'
                                        },
                                        '&:hover .MuiOutlinedInput-notchedOutline':
                                          { border: 'none' },
                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                          { border: 'none' }
                                      }}
                                    />
                                    <button
                                      style={{
                                        width: '36px',
                                        height: '36px',
                                        background: '#3D3AB8',
                                        borderRadius: '4px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        border: '0',
                                        padding: '0'
                                      }}
                                      onClick={() => {
                                        const newItems = items.filter(
                                          (_, i) => i !== index
                                        );
                                        handleTraitChange(
                                          trait,
                                          JSON.stringify(newItems)
                                        );
                                      }}
                                      title='Remove Item'
                                    >
                                      <svg
                                        width='20'
                                        height='20'
                                        viewBox='0 0 20 20'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                      >
                                        <path
                                          fill-rule='evenodd'
                                          clip-rule='evenodd'
                                          d='M15.7094 5.37603C15.7806 5.30485 15.8372 5.22034 15.8758 5.12731C15.9144 5.03428 15.9343 4.93456 15.9343 4.83384C15.9344 4.73312 15.9146 4.63337 15.8761 4.54029C15.8376 4.44721 15.7812 4.36263 15.71 4.29136C15.6389 4.2201 15.5543 4.16355 15.4613 4.12495C15.3683 4.08635 15.2686 4.06645 15.1678 4.06639C15.0671 4.06633 14.9674 4.0861 14.8743 4.12459C14.7812 4.16308 14.6966 4.21952 14.6254 4.2907L10 8.91603L5.37603 4.2907C5.23211 4.14677 5.0369 4.06592 4.83336 4.06592C4.62982 4.06592 4.43462 4.14677 4.2907 4.2907C4.14677 4.43462 4.06592 4.62982 4.06592 4.83336C4.06592 5.0369 4.14677 5.23211 4.2907 5.37603L8.91603 10L4.2907 14.624C4.21943 14.6953 4.1629 14.7799 4.12434 14.873C4.08577 14.9661 4.06592 15.0659 4.06592 15.1667C4.06592 15.2675 4.08577 15.3673 4.12434 15.4604C4.1629 15.5535 4.21943 15.6381 4.2907 15.7094C4.43462 15.8533 4.62982 15.9341 4.83336 15.9341C4.93415 15.9341 5.03394 15.9143 5.12705 15.8757C5.22016 15.8372 5.30477 15.7806 5.37603 15.7094L10 11.084L14.6254 15.7094C14.7693 15.8531 14.9644 15.9338 15.1678 15.9337C15.3713 15.9335 15.5663 15.8526 15.71 15.7087C15.8538 15.5648 15.9345 15.3696 15.9343 15.1662C15.9342 14.9628 15.8533 14.7678 15.7094 14.624L11.084 10L15.7094 5.37603Z'
                                          fill='white'
                                        />
                                      </svg>
                                    </button>
                                  </div>
                                ));
                              })()}
                              <button
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  background: '#4170FF',
                                  borderRadius: '4px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                  border: '0',
                                  padding: '0'
                                }}
                                onClick={() => {
                                  let items = [];
                                  try {
                                    items = JSON.parse(value || '[]');
                                  } catch (e) {
                                    console.error(
                                      'Invalid JSON in list trait:',
                                      e
                                    );
                                  }
                                  const newItem = {
                                    value: `option${items.length + 1}`,
                                    label: `Option ${items.length + 1}`
                                  };
                                  items.push(newItem);
                                  handleTraitChange(
                                    trait,
                                    JSON.stringify(items)
                                  );
                                }}
                                title='Add Item'
                              >
                                <svg
                                  width='20'
                                  height='20'
                                  viewBox='0 0 20 20'
                                  fill='none'
                                  xmlns='http://www.w3.org/2000/svg'
                                >
                                  <path
                                    fill-rule='evenodd'
                                    clip-rule='evenodd'
                                    d='M10 3C10.5523 3 11 3.44772 11 4V9H16C16.5523 9 17 9.44772 17 10C17 10.5523 16.5523 11 16 11H11V16C11 16.5523 10.5523 17 10 17C9.44772 17 9 16.5523 9 16V11H4C3.44772 11 3 10.5523 3 10C3 9.44772 3.44772 9 4 9H9V4C9 3.44772 9.44772 3 10 3Z'
                                    fill='white'
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        );
                      case 'button':
                        const addLayerTrait = generalTraits.find(
                          (t) => t.getName() === 'add-layer'
                        );
                        const removeLayerTrait = generalTraits.find(
                          (t) => t.getName() === 'remove-layer'
                        );
                        const addPointTrait = generalTraits.find(
                          (t) => t.getName() === 'add-point'
                        );
                        const removePointTrait = generalTraits.find(
                          (t) => t.getName() === 'remove-point'
                        );
                        return addLayerTrait ||
                          addPointTrait ||
                          removeLayerTrait ||
                          removePointTrait ? null : (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <IconButton
                              color={isRemoveTrait ? 'error' : 'primary'}
                              onClick={() => handleButtonClick(trait)}
                              title={label}
                              disabled={!isEditorReady}
                              sx={{
                                fontSize: '14px',
                                color: isRemoveTrait ? '#f44336' : '#4170ff',
                                '&:hover': {
                                  backgroundColor: isRemoveTrait
                                    ? 'rgba(244, 67, 54, 0.1)'
                                    : 'rgba(65, 112, 255, 0.1)'
                                }
                              }}
                            >
                              {isRemoveTrait ? <RemoveIcon /> : <AddIcon />}
                            </IconButton>
                          </div>
                        );

                      default:
                        return (
                          <div
                            key={name}
                            className='w-full mb-2'
                          >
                            <label
                              className={cx(
                                'block capitalize mb-[11px] text-sm',
                                MAIN_TXT_COLOR
                              )}
                              style={{
                                fontSize: '14px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              {label}
                            </label>
                            <TextField
                              size='small'
                              fullWidth
                              value={value || ''}
                              onChange={(e) =>
                                handleTraitChange(trait, e.target.value)
                              }
                              sx={{
                                height: '34px',
                                '& .MuiInputBase-root': {
                                  height: '34px',
                                  color: '#fff',
                                  backgroundColor: 'rgba(65, 112, 255, 0.2)',
                                  borderRadius: '6px',
                                  border: 'none'
                                },
                                '& .MuiInputBase-input': {
                                  height: '34px',
                                  padding: '0 14px',
                                  boxSizing: 'border-box',
                                  border: 'none'
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none'
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                  {
                                    border: 'none'
                                  }
                              }}
                            />
                          </div>
                        );
                    }
                  })}
                </AccordionDetails>
              </Accordion>
            </>
          )}

          {rowTraits.length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={{
                color: 'rgba(65, 112, 255, 1)',
                backgroundColor: 'rgba(16, 22, 28, 0.5)',
                '&.MuiAccordion-root': {
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&:before': {
                    display: 'none'
                  },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)'
                  }
                }
              }}
            >
              <AccordionSummary
                expandIcon={accordionIcon}
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordionSummary-root': {
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  },
                  '& .MuiAccordionSummary-expandIconWrapper': {
                    transition: 'transform 0.3s ease',
                    '&.Mui-expanded': {
                      transform: 'rotate(180deg)'
                    }
                  }
                }}
              >
                <span
                  style={{
                    color: 'rgba(65, 112, 255, 1)',
                    fontSize: '16px',
                    fontWeight: 500
                  }}
                >
                  Rows
                </span>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: 'rgba(255, 255, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                {rowTraits.map((trait) => {
                  const name = trait.getName();
                  const label = trait.getLabel();
                  const value = trait.getValue();
                  const rowNum = name.match(/row(\d+)/)?.[1];
                  const removeTrait = removeRowTraits.find(
                    (t) => t.getName() === `remove-row-${rowNum}`
                  );

                  return (
                    <div
                      key={name}
                      className='w-full flex items-end gap-2'
                    >
                      <div className='flex-1'>
                        <label
                          className={cx(
                            'block capitalize mb-[11px] text-sm',
                            MAIN_TXT_COLOR
                          )}
                          style={{ fontSize: '14px', fontFamily: 'Montserrat' }}
                        >
                          {label}
                        </label>
                        <TextField
                          fullWidth
                          value={value || ''}
                          onChange={(e) =>
                            handleTraitChange(trait, e.target.value)
                          }
                          sx={{
                            height: '34px',
                            '& .MuiInputBase-root': {
                              height: '34px',
                              color: '#fff',
                              backgroundColor: 'rgba(65, 112, 255, 0.2)',
                              borderRadius: '6px',
                              border: 'none'
                            },
                            '& .MuiInputBase-input': {
                              height: '34px',
                              padding: '0 14px',
                              boxSizing: 'border-box',
                              border: 'none'
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                              border: 'none'
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              border: 'none'
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              border: 'none'
                            }
                          }}
                        />
                      </div>
                      {removeTrait && (
                        <IconButton
                          color='error'
                          onClick={() => handleButtonClick(removeTrait)}
                          title='Remove Row'
                          disabled={rowTraits.length <= 1 || !isEditorReady}
                          sx={{
                            color: '#f44336',
                            '&:hover': {
                              backgroundColor: 'rgba(244, 67, 54, 0.1)'
                            }
                          }}
                        >
                          <RemoveIcon />
                        </IconButton>
                      )}
                    </div>
                  );
                })}
                {addRowTrait && (
                  <div className='w-full mt-2 flex gap-2'>
                    <IconButton
                      color='primary'
                      onClick={() => handleButtonClick(addRowTrait)}
                      title={addRowTrait.getLabel()}
                      disabled={!isEditorReady}
                      sx={{
                        color: '#4170ff',
                        '&:hover': {
                          backgroundColor: 'rgba(65, 112, 255, 0.1)'
                        }
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {Object.keys(pointGroups).length > 0 && (
            <Accordion
              disableGutters
              defaultExpanded
              sx={{
                color: 'rgba(65, 112, 255, 1)',
                backgroundColor: 'rgba(16, 22, 28, 0.5)',
                '&.MuiAccordion-root': {
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&:before': {
                    display: 'none'
                  },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(16, 22, 28, 0.5)'
                  }
                }
              }}
            >
              <AccordionSummary
                expandIcon={accordionIcon}
                sx={{
                  color: 'rgba(65, 112, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  '&.MuiAccordionSummary-root': {
                    color: 'rgba(65, 112, 255, 1)',
                    backgroundColor: 'rgba(16, 22, 28, 0.5)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(16, 22, 28, 0.5)'
                    }
                  },
                  '& .MuiAccordionSummary-expandIconWrapper': {
                    transition: 'transform 0.3s ease',
                    '&.Mui-expanded': {
                      transform: 'rotate(180deg)'
                    }
                  }
                }}
              >
                <span
                  className={cx(MAIN_TXT_COLOR)}
                  style={{ fontSize: '14px', fontWeight: 500 }}
                >
                  Points
                </span>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: 'rgba(255, 255, 255, 1)',
                  backgroundColor: 'rgba(16, 22, 28, 0.5)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                {Object.entries(pointGroups).map(([pointNum, traits]) => (
                  <div
                    key={`point-${pointNum}`}
                    className={cx('w-full pb-2 mb-2')}
                  >
                    <h4
                      className={cx(
                        'text-sm font-semibold mb-2',
                        MAIN_TXT_COLOR
                      )}
                      style={{
                        fontFamily: 'Montserrat'
                      }}
                    >
                      Point {pointNum}
                    </h4>
                    <div className='flex flex-col gap-2'>
                      {traits.map((trait) => {
                        const type = trait.getType();
                        const name = trait.getName();
                        const label = trait.getLabel();
                        const value = trait.getValue();

                        switch (type) {
                          case 'number':
                            return (
                              <div
                                key={name}
                                className='w-full'
                              >
                                <label
                                  className={cx(
                                    'block capitalize mb-[11px] text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                  style={{
                                    fontSize: '14px',
                                    fontFamily: 'Montserrat'
                                  }}
                                >
                                  {label}
                                </label>
                                <TextField
                                  size='small'
                                  placeholder='Enter Value'
                                  fullWidth
                                  type='number'
                                  value={value || 0}
                                  onChange={(e) =>
                                    handleTraitChange(trait, e.target.value)
                                  }
                                  sx={{
                                    height: '34px',
                                    '& .MuiInputBase-root': {
                                      height: '34px',
                                      color: '#fff',
                                      background: 'rgba(255, 255, 255, 0.1)',
                                      borderRadius: '0.375rem',
                                      border: 'none'
                                    },
                                    '& .MuiInputBase-input': {
                                      height: '34px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      border: 'none'
                                    },
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      border: 'none'
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline':
                                      {
                                        border: 'none'
                                      },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                                      {
                                        border: 'none'
                                      }
                                  }}
                                />
                              </div>
                            );
                          case 'color':
                            return (
                              <div
                                key={name}
                                className='w-full'
                              >
                                <label
                                  className={cx(
                                    'block capitalize mb-[11px] text-xs',
                                    MAIN_TXT_COLOR
                                  )}
                                  style={{ fontSize: '14px' }}
                                >
                                  {label}
                                </label>
                                <ColorElement
                                  value={value || '#000000'}
                                  onChange={(color) =>
                                    handleTraitChange(trait, color)
                                  }
                                />
                              </div>
                            );
                          default:
                            return null;
                        }
                      })}
                    </div>
                  </div>
                ))}
                {(addPointTrait || removePointTrait) && (
                  <div className='w-full mt-2 flex gap-2'>
                    {addPointTrait && (
                      <IconButton
                        color='primary'
                        onClick={() => handleButtonClick(addPointTrait)}
                        title={addPointTrait.getLabel()}
                        disabled={!isEditorReady}
                        sx={{
                          color: '#4170ff',
                          '&:hover': {
                            backgroundColor: 'rgba(65, 112, 255, 0.1)'
                          }
                        }}
                      >
                        <AddIcon />
                      </IconButton>
                    )}
                    {removePointTrait && (
                      <IconButton
                        color='error'
                        onClick={() => handleButtonClick(removePointTrait)}
                        title={removePointTrait.getLabel()}
                        disabled={!isEditorReady}
                        sx={{
                          color: '#f44336',
                          '&:hover': {
                            backgroundColor: 'rgba(244, 67, 54, 0.1)'
                          }
                        }}
                      >
                        <RemoveIcon />
                      </IconButton>
                    )}
                  </div>
                )}
              </AccordionDetails>
            </Accordion>
          )}
        </>
      )}
    </div>
  );
}
