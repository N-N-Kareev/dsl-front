import { GridTrackGroup } from '../types';

export const truncateText = (text: string, maxLength: number): string => {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const splitSafe = (str: string): string[] => {
  const result: string[] = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char === '(') depth++;
    if (char === ')') depth--;
    if (char === ' ' && depth === 0) {
      if (current) result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) result.push(current);
  return result;
};

export const parseUnitValue = (val: string) => {
  const match = val.match(/^(-?\d*\.?\d*)(\D+)?$/);
  const v = match?.[1] === '' || !match?.[1] ? '' : match[1];
  const u = match?.[2] || val;
  if (
    !match?.[1] &&
    (u === 'auto' || u === 'min-content' || u === 'max-content')
  ) {
    return { val: '', unit: u };
  }
  return { val: v, unit: u || 'fr' };
};

export const parseValueToGroups = (cssValue: string): GridTrackGroup[] => {
  if (!cssValue)
    return [{ value: '1', unit: 'fr', count: '1', id: Date.now().toString() }];

  const items = splitSafe(cssValue);
  const groups: GridTrackGroup[] = [];

  let currentVal = '';
  let currentUnit = '';
  let currentMin = '';
  let currentMinUnit = 'px';
  let currentMax = '';
  let currentMaxUnit = 'fr';
  let currentCount = 0;

  const processItem = (item: string) => {
    if (item.startsWith('calc(') && item.endsWith(')')) {
      const val = item.slice(5, -1);
      return { val, unit: 'calc' };
    }
    if (item.startsWith('minmax(') && item.endsWith(')')) {
      const content = item.slice(7, -1);
      const parts = content.split(',').map((s) => s.trim());
      const minPart = parts[0] || '100px';
      const maxPart = parts[1] || '1fr';
      const pMin = parseUnitValue(minPart);
      const pMax = parseUnitValue(maxPart);
      return {
        val: '',
        unit: 'minmax',
        min: pMin.val,
        minUnit: pMin.unit,
        max: pMax.val,
        maxUnit: pMax.unit
      };
    }
    const p = parseUnitValue(item);
    return { val: p.val, unit: p.unit };
  };

  items.forEach((item, index) => {
    const parsed = processItem(item);
    const { val, unit } = parsed;
    const min = parsed.min;
    const minUnit = parsed.minUnit;
    const max = parsed.max;
    const maxUnit = parsed.maxUnit;

    if (index === 0) {
      currentVal = val;
      currentUnit = unit;
      if (unit === 'minmax') {
        currentMin = min || '100';
        currentMinUnit = minUnit || 'px';
        currentMax = max || '1';
        currentMaxUnit = maxUnit || 'fr';
      }
      currentCount = 1;
    } else {
      const isSameSimple =
        unit !== 'minmax' && val === currentVal && unit === currentUnit;
      const isSameMinmax =
        unit === 'minmax' &&
        currentUnit === 'minmax' &&
        min === currentMin &&
        minUnit === currentMinUnit &&
        max === currentMax &&
        maxUnit === currentMaxUnit;

      if (isSameSimple || isSameMinmax) {
        currentCount++;
      } else {
        groups.push({
          value: currentVal,
          unit: currentUnit,
          count: String(currentCount),
          min: currentMin,
          minUnit: currentMinUnit,
          max: currentMax,
          maxUnit: currentMaxUnit,
          id: `${Date.now()}-${index}`
        });
        currentVal = val;
        currentUnit = unit;
        if (unit === 'minmax') {
          currentMin = min || '100';
          currentMinUnit = minUnit || 'px';
          currentMax = max || '1';
          currentMaxUnit = maxUnit || 'fr';
        }
        currentCount = 1;
      }
    }
  });

  groups.push({
    value: currentVal,
    unit: currentUnit,
    count: String(currentCount),
    min: currentMin,
    minUnit: currentMinUnit,
    max: currentMax,
    maxUnit: currentMaxUnit,
    id: `${Date.now()}-last`
  });
  return groups;
};

// --- Хелперы для форматирования ---

export const formatVal = (v: string, u: string) => {
  if (u === 'auto' || u === 'min-content' || u === 'max-content') return u;
  return (v || '0') + u;
};

export const groupsToCss = (currentGroups: GridTrackGroup[]) => {
  return currentGroups
    .map((g) => {
      const count = parseInt(g.count) || 1;
      let valStr = '';
      if (g.unit === 'calc') {
        valStr = `calc(${g.value})`;
      } else if (g.unit === 'minmax') {
        valStr = `minmax(${formatVal(g.min!, g.minUnit!)}, ${formatVal(
          g.max!,
          g.maxUnit!
        )})`;
      } else {
        if (
          g.unit === 'auto' ||
          g.unit === 'min-content' ||
          g.unit === 'max-content'
        )
          valStr = g.unit;
        else valStr = g.value + g.unit;
      }
      return Array(count).fill(valStr).join(' ');
    })
    .join(' ');
};

// --- Математические хелперы для стрелок ---

export const cycleValue = (valStr: string, direction: 'up' | 'down') => {
  let val = parseFloat(valStr) || 0;
  val = direction === 'up' ? val + 1 : val - 1;
  return String(val);
};

export const cycleCount = (countStr: string, direction: 'up' | 'down') => {
  let val = parseInt(countStr) || 0;
  if (direction === 'up') val += 1;
  else val = val > 1 ? val - 1 : 1;
  return String(val);
};
