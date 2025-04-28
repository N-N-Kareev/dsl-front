import * as React from 'react';
import { useEditor } from '@grapesjs/react';
import {
  mdiArrowDownDropCircle,
  mdiArrowUpDropCircle,
  mdiClose,
  mdiDelete,
  mdiPlus
} from '@mdi/js';
import Icon from '@mdi/react';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select from '@mui/material/Select';
import Slider from '@mui/material/Slider';
import TextField from '@mui/material/TextField';
import type {
  Property,
  PropertyComposite,
  PropertyRadio,
  PropertySelect,
  PropertySlider,
  PropertyStack
} from 'grapesjs';
import { BTN_CLS, ROUND_BORDER_COLOR, cx } from './common';
import ColorElement from './ColorPicker';

interface StylePropertyFieldProps extends React.HTMLProps<HTMLDivElement> {
  prop: Property;
}

export default function StylePropertyField({
  prop,
  ...rest
}: StylePropertyFieldProps) {
  const editor = useEditor();

  const handleChange = (value: string | number) => {
    prop.upValue(value.toString());
  };

  const onChange = (
    ev:
      | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      | number
      | string
  ) => {
    let value: string | number;
    if (typeof ev === 'string' || typeof ev === 'number') {
      // Прямое значение (например, от ColorElement или Slider)
      value = ev;
    } else {
      // Событие от TextField, Select, или Radio
      value = ev.target.value;
    }
    handleChange(value);
  };

  const openAssets = () => {
    const { Assets } = editor;
    Assets.open({
      select: (asset, complete) => {
        prop.upValue(asset.getSrc(), { partial: !complete });
        complete && Assets.close();
      },
      types: ['image'],
      accept: 'image/*'
    });
  };

  const type = prop.getType();
  const defValue = prop.getDefaultValue();
  const canClear = prop.canClear();
  const hasValue = prop.hasValue();
  const value = prop.getValue() as string;
  const valueString = hasValue ? value : '';
  const valueWithDef = hasValue ? value : defValue;

  const units = prop.getUnits?.() || [];
  const hasUnits = units.length > 0;

  // Вспомогательные состояния для значения и единицы
  const extractValueAndUnit = (val: unknown) => {
    const str = String(val ?? ''); // Превращаем любое значение в строку
    const match = str.match(/^(-?\d*\.?\d*)(\D+)?$/);
    return {
      number: match?.[1] || '',
      unit: match?.[2] || units[0] || ''
    };
  };

  const { number: numberValue, unit: selectedUnit } =
    extractValueAndUnit(valueString);

  const [currentValue, setCurrentValue] = React.useState<string>(numberValue);
  const [currentUnit, setCurrentUnit] = React.useState<string>(selectedUnit);

  React.useEffect(() => {
    // Обновлять локальное состояние если prop поменялся снаружи
    const { number, unit } = extractValueAndUnit(valueString);
    setCurrentValue(number);
    setCurrentUnit(unit);
  }, [valueString]);

  const handleNumberChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = ev.target.value;
    setCurrentValue(newValue);
    handleChange(newValue + currentUnit);
  };

  const handleUnitChange = (ev: React.ChangeEvent<{ value: unknown }>) => {
    const newUnit = ev.target.value as string;
    setCurrentUnit(newUnit);
    handleChange(currentValue + newUnit);
  };

  let inputToRender = (
    <TextField
      placeholder={defValue}
      value={valueString}
      onChange={(e) => onChange(e)}
      size='small'
      fullWidth
    />
  );

  switch (type) {
    case 'radio':
      {
        const radioProp = prop as PropertyRadio;
        inputToRender = (
          <RadioGroup
            value={value}
            onChange={(e) => onChange(e)}
            row
          >
            {radioProp.getOptions().map((option) => (
              <FormControlLabel
                key={radioProp.getOptionId(option)}
                value={radioProp.getOptionId(option)}
                label={radioProp.getOptionLabel(option)}
                control={<Radio size='small' />}
              />
            ))}
          </RadioGroup>
        );
      }
      break;
    case 'select':
      {
        const selectProp = prop as PropertySelect;
        inputToRender = (
          <FormControl
            fullWidth
            size='small'
          >
            <Select
              value={value}
              onChange={(e) => onChange(e)}
            >
              {selectProp.getOptions().map((option) => (
                <MenuItem
                  key={selectProp.getOptionId(option)}
                  value={selectProp.getOptionId(option)}
                >
                  {selectProp.getOptionLabel(option)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );
      }
      break;
    case 'color':
      {
        inputToRender = (
          <ColorElement
            value={valueString}
            onChange={onChange}
          />
        );
      }
      break;
    case 'slider':
      {
        const sliderProp = prop as PropertySlider;
        inputToRender = (
          <Slider
            size='small'
            value={parseFloat(value) || sliderProp.getMin()}
            min={sliderProp.getMin()}
            max={sliderProp.getMax()}
            step={sliderProp.getStep()}
            onChange={(_, newValue) => onChange(newValue as number)}
            valueLabelDisplay='auto'
          />
        );
      }
      break;
    case 'file':
      {
        inputToRender = (
          <div className='flex flex-col items-center gap-3'>
            {value && value !== defValue && (
              <div
                className='w-[50px] h-[50px] rounded inline-block bg-cover bg-center cursor-pointer'
                style={{ backgroundImage: `url("${value}")` }}
                onClick={() => handleChange('')}
              />
            )}
            <button
              type='button'
              onClick={openAssets}
              className={BTN_CLS}
            >
              Select Image
            </button>
          </div>
        );
      }
      break;
    case 'composite':
      {
        const compositeProp = prop as PropertyComposite;
        inputToRender = (
          <div
            className={cx('flex flex-wrap p-2 bg-black/20', ROUND_BORDER_COLOR)}
          >
            {compositeProp.getProperties().map((prop) => (
              <StylePropertyField
                key={prop.getId()}
                prop={prop}
              />
            ))}
          </div>
        );
      }
      break;
    case 'stack':
      {
        const stackProp = prop as PropertyStack;
        const layers = stackProp.getLayers();
        const isTextShadow = stackProp.getName() === 'text-shadow';
        inputToRender = (
          <div
            className={cx(
              'flex flex-col p-2 gap-2 bg-black/20 min-h-[54px]',
              ROUND_BORDER_COLOR
            )}
          >
            {layers.map((layer) => (
              <div
                key={layer.getId()}
                className={ROUND_BORDER_COLOR}
              >
                <div className='flex gap-1 bg-slate-800 px-2 py-1 items-center'>
                  <IconButton
                    size='small'
                    onClick={() => layer.move(layer.getIndex() - 1)}
                  >
                    <Icon
                      size={0.7}
                      path={mdiArrowUpDropCircle}
                    />
                  </IconButton>
                  <IconButton
                    size='small'
                    onClick={() => layer.move(layer.getIndex() + 1)}
                  >
                    <Icon
                      size={0.7}
                      path={mdiArrowDownDropCircle}
                    />
                  </IconButton>
                  <button
                    className='flex-grow'
                    onClick={() => layer.select()}
                  >
                    {layer.getLabel()}
                  </button>
                  <div
                    className={cx(
                      'bg-white min-w-[17px] min-h-[17px] text-black text-sm flex justify-center',
                      ROUND_BORDER_COLOR
                    )}
                    style={layer.getStylePreview({
                      number: { min: -3, max: 3 },
                      camelCase: true
                    })}
                  >
                    {isTextShadow && 'T'}
                  </div>
                  <IconButton
                    size='small'
                    onClick={() => layer.remove()}
                  >
                    <Icon
                      size={0.7}
                      path={mdiDelete}
                    />
                  </IconButton>
                </div>
                {layer.isSelected() && (
                  <div className='p-2 flex flex-wrap'>
                    {stackProp.getProperties().map((prop) => (
                      <StylePropertyField
                        key={prop.getId()}
                        prop={prop}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      }
      break;
  }

  if (hasUnits) {
    inputToRender = (
      <TextField
        type='number'
        value={currentValue}
        onChange={handleNumberChange}
        size='small'
        fullWidth
        InputProps={{
          endAdornment: (
            <InputAdornment
              position='end'
              sx={{ marginRight: '10px' }}
            >
              <Select
                value={currentUnit}
                onChange={handleUnitChange}
                variant='standard'
                disableUnderline
                sx={{
                  '& .MuiSelect-select': {
                    padding: '0 5px',
                    fontSize: '0.8rem'
                  },
                  minWidth: '40px'
                }}
              >
                {units.map((unit: string) => (
                  <MenuItem
                    key={unit}
                    value={unit}
                  >
                    {unit}
                  </MenuItem>
                ))}
              </Select>
            </InputAdornment>
          )
        }}
      />
    );
  }

  return (
    <div
      {...rest}
      className={cx('mb-3 px-1', prop.isFull() ? 'w-full' : 'w-1/2')}
    >
      <div className={cx('flex mb-2 items-center', canClear && 'text-sky-300')}>
        <div className='flex-grow capitalize'>{prop.getLabel()}</div>
        {canClear && (
          <button onClick={() => prop.clear()}>
            <Icon
              path={mdiClose}
              size={0.7}
            />
          </button>
        )}
        {type === 'stack' && (
          <IconButton
            size='small'
            className='!ml-2'
            onClick={() => (prop as PropertyStack).addLayer({}, { at: 0 })}
          >
            <Icon
              size={1}
              path={mdiPlus}
            />
          </IconButton>
        )}
      </div>
      {inputToRender}
    </div>
  );
}
