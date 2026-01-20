import { Editor } from 'grapesjs';

import { Container } from './components/container';
import { Section } from './components/section';
import { Row } from './components/row';
import { Column } from './components/column';
import { Grid } from './components/grid';
import { Button, SingleButtonConfig } from './components/button';
import { ChoiceChips } from './components/choice-chips';
import { Select } from './components/select';
import { Number } from './components/number';
import { Link } from './components/link';
import { Download } from './components/download';
import { Upload } from './components/upload';
import { ViewDocument } from './components/view-document';
import { Chart } from './components/chart';
import { Table } from './components/table';
import { PieChart } from './components/pie-chart';
import { BarChart } from './components/bar-chart';
import { Counter } from './components/counter';
import { Icon } from './components/icon';
import { Password } from './components/password';
import { Email } from './components/email';
import { Phone } from './components/phone';
import { Range } from './components/range';
import { Radio } from './components/radio';
import { Checkbox } from './components/checkbox';
import { Switch } from './components/switch';
import { CircleImage } from './components/circle-image';
import { ButtonIcon } from './components/button-icon';
import { Iframe } from './components/iframe';
import { DragElement } from './components/drag-element';
import { DragArea } from './components/drag-area';
import { News } from './components/news';
import { Form } from './components/form';
import { Chat } from './components/chat';
import { List } from './components/list';
import { Tree } from './components/tree';
import { Carousel } from './components/carousel';
import { Drawer } from './components/drawer';
import { Panel } from './components/panel';
import { Badge } from './components/badge';
import { LabelText } from './components/label-text';
import { TextInput } from './components/text-input';
import { TextRedactor } from './components/text-redactor';
import { Grouper } from './components/grouper';
import { Tabs } from './components/tabs';
import { Calendar } from './components/calendar';
import { CheckboxGroup } from './components/checkbox-group';
import { mappableTypes } from '../editor/utils/codeGenerators';

interface BaseStyleProperty {
  id: string;
  name: string;
  property: string;
  selector?: string;
  media?: {
    name: string;
    maxWidth: string | null;
    default?: number | string;
  }[];
}

interface ColorProperty extends BaseStyleProperty {
  type: 'color';
  default?: string;
}

interface NumberProperty extends BaseStyleProperty {
  type: 'number';
  units?: string[];
  default?: number | string;
}

interface CompositeProperty extends BaseStyleProperty {
  type: 'composite';
  properties: StyleProperty[];
  default?: string;
}

interface SelectProperty extends BaseStyleProperty {
  type: 'select';
  options: {
    id: string;
    name: string;
    value: string;
    label?: string;
    icon?: string;
  }[];
  default?: string;
}

interface TextProperty extends BaseStyleProperty {
  type: 'text';
  default?: string;
}

interface RadioStylePropety extends BaseStyleProperty {
  type: 'radio';
  options: {
    id: string;
    name: string;
    value: string;
    label?: string;
    icon?: string;
  }[];
  default?: string;
}

export type StyleProperty =
  | ColorProperty
  | NumberProperty
  | CompositeProperty
  | SelectProperty
  | TextProperty
  | RadioStylePropety;

export interface StyleSector {
  id: string;
  name: string;
  open?: boolean;
  properties: StyleProperty[];
}

interface BaseTrait {
  id: string;
  name: string;
  label: string;
  changeProp?: boolean;
  placeholder?: string;
  default?: string;
}

interface Points extends BaseTrait {
  type: 'custom-points';
}

interface TextTrait extends BaseTrait {
  type: 'text';
  value?: string;
}

interface NumberTrait extends BaseTrait {
  type: 'number';
  value?: number;
  min?: number;
  step?: number;
  max?: number;
  units?: string[];
}

interface CheckboxTrait extends BaseTrait {
  type: 'checkbox';
  value?: boolean;
}

interface SwitchTrait extends BaseTrait {
  type: 'switch';
  value?: boolean;
}

interface SelectTrait extends BaseTrait {
  type: 'select';
  options: {
    id: string;
    name: string;
    value: string;
    label?: string;
    icon?: string;
    item?: any[];
  }[];
  value?: string;
}

interface FileTrait extends BaseTrait {
  type: 'file';
  value?: string;
  accept?: string;
}

interface ListTrait extends BaseTrait {
  type: 'list';
  value?: string;
  options?: {
    id: string;
    name: string;
    value: string;
    label?: string;
    item?: Trait[];
  }[];
  default?: string;
}

interface IconTrait extends BaseTrait {
  type: 'select-icon';
  value?: string;
}

interface ColorTrait extends BaseTrait {
  type: 'color';
  value?: string;
}

interface ButtonTrait extends BaseTrait {
  type: 'button';
  command: string;
}

interface JSONTrait extends BaseTrait {
  type: 'json';
  value?: string;
}

export type Trait =
  | TextTrait
  | NumberTrait
  | CheckboxTrait
  | SelectTrait
  | FileTrait
  | ColorTrait
  | ButtonTrait
  | IconTrait
  | SwitchTrait
  | ListTrait
  | JSONTrait
  | Points;

export interface ComponentContent {
  type?: string;
  tagName?: string;
  attributes?: Record<string, string>;
  content?: string;
  styles?: string;
  droppable?: boolean;
  draggable?: boolean | string;
  components?: ComponentContent[];
  editable?: boolean;
  selectable?: boolean;
  hidden?: boolean;
  hoverable?: boolean;
  resizable?: {
    tl?: boolean;
    tc?: boolean;
    tr?: boolean;
    cl?: boolean;
    cr?: boolean;
    bl?: boolean;
    bc?: boolean;
    br?: boolean;
    minDim?: number;
    maxDim?: number;
    updateTarget?: (
      el: HTMLElement,
      rect: {
        w: string;
        h: string;
        width: number;
        height: number;
      },
      options: any
    ) => void;
  };
}

export interface ComponentConfig {
  id: string;
  label: string;
  category: string;
  type: string;
  content: ComponentContent;
  styleConfig: {
    target?: string;
    sectors: StyleSector[];
  };
  traits: Trait[];
  styles?: string;
  tagName?: string;
  block?: boolean;
  icon?: string;
  script?: string;
  attributes?: Record<string, string>;
}

export function isComponentContent(
  content: unknown
): content is ComponentContent {
  if (!content || typeof content !== 'object') {
    return false;
  }

  const obj = content as Record<string, unknown>;

  return (
    (typeof obj.tagName === 'string' && obj.tagName !== '') ||
    (Array.isArray(obj.components) &&
      obj.components.every((item) => isComponentContent(item)))
  );
}

export const components: ComponentConfig[] = [
  SingleButtonConfig,
  Calendar,
  Container,
  Section,
  Row,
  Column,
  Grid,
  Button,
  ChoiceChips,
  Select,
  Number,
  Link,
  Download,
  Upload,
  ViewDocument,
  Chart,
  Table,
  PieChart,
  BarChart,
  Counter,
  Icon,
  Password,
  Email,
  Phone,
  Range,
  Radio,
  Checkbox,
  CheckboxGroup,
  Switch,
  CircleImage,
  ButtonIcon,
  Iframe,
  DragElement,
  DragArea,
  News,
  Form,
  Chat,
  List,
  Tree,
  Carousel,
  Drawer,
  Panel,
  Badge,
  LabelText,
  TextInput,
  TextRedactor,
  Grouper,
  Tabs
];

const executeScript = (model: any, script: any, context = model.view.el) => {
  if (!script) return;
  try {
    new Function('model', script).call(context, model);
  } catch (error) {
    console.error(`Script error in ${model.get('type')}:`, error);
    alert(`Failed to execute script for ${model.get('type')}. Check console.`);
  }
};

export function registerComponents(editor: Editor) {
  const registeredTypes = new Set();

  const updateStyleTarget = (
    componentId: string,
    selector: string,
    styleProp: string,
    value: any,
    defaultTarget?: string
  ) => {
    const cssComposer = editor.Css;

    if (typeof styleProp !== 'string') {
      console.error(
        '❌ updateStyleTarget error: styleProp is not a string!',
        styleProp
      );
      return;
    }

    const isRoot =
      !selector ||
      (defaultTarget && selector === defaultTarget) ||
      selector === '';

    const finalSelector = isRoot
      ? `#${componentId}`
      : `#${componentId} ${selector}`;

    let rule = cssComposer.getRule(finalSelector);
    if (!rule) {
      rule = cssComposer.setRule(finalSelector, {});
    }

    rule.addStyle({ [styleProp]: value });

    console.log(`🎨 Applied to ${finalSelector}: ${styleProp} = ${value}`);
    editor.refresh();
  };

  const applyDefaults = (model: any, config: any) => {
    if (!config.styleConfig) return;
    const id = model.getId();

    config.styleConfig.sectors.forEach((sector: any) => {
      sector.properties.forEach((prop: any) => {
        if (prop.default === undefined) return;

        if (!prop.property || typeof prop.property !== 'string') {
          console.error('🚨 НАЙДЕНА ОШИБКА В КОНФИГЕ! Свойство сломано:', prop);
          console.error('Сектор:', sector.name);
          return;
        }

        let val = prop.default;
        if (prop.type === 'number' && prop.units && typeof val === 'number') {
          val = val + prop.units[0];
        }

        const selector = prop.selector || config.styleConfig.target;

        updateStyleTarget(
          id,
          selector,
          prop.property,
          val,
          config.styleConfig.target
        );
      });
    });
  };

  // ✅ НОВОЕ: Функция создания компонентов слоёв для chart
  const createChartLayerComponents = (model: any, chartId: string) => {
    const attributes = model.getAttributes();
    const chartDataAttr = attributes['data-chart-data'];

    if (!chartDataAttr) return;

    try {
      const chartData = JSON.parse(chartDataAttr);
      const existingComponents = model.components();

      if (Array.isArray(chartData) && chartData.length > 0) {
        chartData.forEach((layer: any, index: number) => {
          const layerId = layer.id || `layer-${index + 1}`;
          const layerName = layer.name || `Layer ${index + 1}`;

          // Проверяем что компонент для этого слоя ещё не создан
          const hasLayerComponent = existingComponents.find(
            (c: any) => c.getAttributes()['data-layer-id'] === layerId
          );

          if (!hasLayerComponent) {
            model.append({
              type: 'chart-layer',
              tagName: 'div',
              attributes: {
                'data-chart-id': chartId,
                'data-layer-id': layerId,
                'data-layer-name': layerName,
                'data-component-type': 'chart-layer',
                class: `chart-layer-virtual chart-layer-${layerId}`,
                style: 'display: none;'
              },
              draggable: false,
              droppable: false,
              selectable: false,
              layerable: false,
              hoverable: false
            });

            console.log(
              `✅ [Chart] Created layer component: ${layerName} (${layerId})`
            );
          }
        });
      }
    } catch (e) {
      console.warn('⚠️ [Chart] Failed to parse data-chart-data:', e);
    }
  };

  // ✅ КРИТИЧНО: Генерация data-component-type при добавлении компонента
  editor.on('component:add', (model) => {
    const componentType = model.get('type');
    const attributes = model.getAttributes();

    // ✅ ОБНОВЛЕНО: Для chart создаём дочерние компоненты для осей и слоёв
    if (componentType === 'chart') {
      const chartId = model.getId();
      const existingComponents = model.components();

      // Проверяем что X и Y компоненты ещё не созданы
      const hasXComponent = existingComponents.find(
        (c: any) => c.get('type') === 'chart-axis-x'
      );
      const hasYComponent = existingComponents.find(
        (c: any) => c.get('type') === 'chart-axis-y'
      );

      if (!hasXComponent) {
        model.append({
          type: 'chart-axis-x',
          tagName: 'div',
          attributes: {
            'data-chart-id': chartId,
            'data-axis': 'X',
            'data-component-type': 'chart-axis-x',
            class: 'chart-axis-x-virtual',
            style: 'display: none;'
          },
          draggable: false,
          droppable: false,
          selectable: false,
          layerable: false,
          hoverable: false
        });

        console.log('✅ [Chart] Created X axis component for:', chartId);
      }

      if (!hasYComponent) {
        model.append({
          type: 'chart-axis-y',
          tagName: 'div',
          attributes: {
            'data-chart-id': chartId,
            'data-axis': 'Y',
            'data-component-type': 'chart-axis-y',
            class: 'chart-axis-y-virtual',
            style: 'display: none;'
          },
          draggable: false,
          droppable: false,
          selectable: false,
          layerable: false,
          hoverable: false
        });

        console.log('✅ [Chart] Created Y axis component for:', chartId);
      }

      // ✅ НОВОЕ: Создаём компоненты для слоёв
      createChartLayerComponents(model, chartId);

      // Добавляем data-component-type для самого chart
      if (!attributes['data-component-type']) {
        model.addAttributes({
          'data-component-type': 'chart'
        });
      }
    }
    // Проверяем что это компонент для WZ маппинга
    else if (mappableTypes.includes(componentType)) {
      if (!attributes['data-component-type']) {
        model.addAttributes({
          'data-component-type': componentType
        });

        console.log('🏷️ [WZ] Added data-component-type:', componentType);
      }
    }

    // Стандартная проверка ID
    if (!attributes.id) {
      model.addAttributes({ id: model.getId() });
    }
  });

  // ✅ НОВОЕ: Отслеживаем изменения в data-chart-data для обновления слоёв
  editor.on('component:update', (model) => {
    const componentType = model.get('type');

    if (componentType === 'chart') {
      const chartId = model.getId();
      const attributes = model.getAttributes();
      const chartDataAttr = attributes['data-chart-data'];

      if (!chartDataAttr) return;

      try {
        const chartData = JSON.parse(chartDataAttr);
        const existingComponents = model.components();

        // Получаем существующие layer компоненты
        const existingLayers = existingComponents.filter(
          (c: any) => c.get('type') === 'chart-layer'
        );

        const existingLayerIds = existingLayers.map(
          (c: any) => c.getAttributes()['data-layer-id']
        );

        // Добавляем новые слои
        if (Array.isArray(chartData)) {
          chartData.forEach((layer: any, index: number) => {
            const layerId = layer.id || `layer-${index + 1}`;
            const layerName = layer.name || `Layer ${index + 1}`;

            if (!existingLayerIds.includes(layerId)) {
              model.append({
                type: 'chart-layer',
                tagName: 'div',
                attributes: {
                  'data-chart-id': chartId,
                  'data-layer-id': layerId,
                  'data-layer-name': layerName,
                  'data-component-type': 'chart-layer',
                  class: `chart-layer-virtual chart-layer-${layerId}`,
                  style: 'display: none;'
                },
                draggable: false,
                droppable: false,
                selectable: false,
                layerable: false,
                hoverable: false
              });

              console.log(
                `✅ [Chart] Added NEW layer: ${layerName} (${layerId})`
              );
            }
          });

          // Удаляем слои которых больше нет в data-chart-data
          const currentLayerIds = chartData.map(
            (l: any, idx: number) => l.id || `layer-${idx + 1}`
          );

          existingLayers.forEach((layerComp: any) => {
            const layerId = layerComp.getAttributes()['data-layer-id'];

            if (!currentLayerIds.includes(layerId)) {
              layerComp.remove();
              console.log(`🗑️ [Chart] Removed layer: ${layerId}`);
            }
          });
        }
      } catch (e) {
        console.warn('⚠️ [Chart] Failed to update layers:', e);
      }
    }
  });

  editor.on('component:hover', (cmp) => {
    const el = cmp.getEl() as HTMLElement | null;
    if (!el) return;

    const cs = getComputedStyle(el);
    const gap = cs.gap || cs.rowGap || '0px';
    const rowGap = cs.rowGap || '0px';
    const colGap = cs.columnGap || '0px';

    el.style.setProperty('--gjs-gap', gap);
    el.style.setProperty('--gjs-row-gap', rowGap);
    el.style.setProperty('--gjs-column-gap', colGap);

    Array.from(el.children).forEach((child, idx, arr) => {
      const ch = child as HTMLElement;
      if (idx < arr.length - 1) {
        ch.classList.add('gjs-gap-highlight');
      }
    });
  });

  editor.on('component:unhover', (cmp) => {
    const el = cmp.getEl() as HTMLElement | null;
    if (!el) return;

    el.style.removeProperty('--gjs-gap');
    el.style.removeProperty('--gjs-row-gap');
    el.style.removeProperty('--gjs-column-gap');

    Array.from(el.children).forEach((child) => {
      (child as HTMLElement).classList.remove('gjs-gap-highlight');
    });
  });

  // ✅ НОВОЕ: Регистрируем типы для chart-axis-x, chart-axis-y, chart-layer
  editor.Components.addType('chart-axis-x', {
    isComponent: (el) =>
      el.tagName === 'DIV' && el.classList.contains('chart-axis-x-virtual'),
    model: {
      defaults: {
        type: 'chart-axis-x',
        tagName: 'div',
        draggable: false,
        droppable: false,
        selectable: false,
        layerable: false,
        hoverable: false
      }
    }
  });

  editor.Components.addType('chart-axis-y', {
    isComponent: (el) =>
      el.tagName === 'DIV' && el.classList.contains('chart-axis-y-virtual'),
    model: {
      defaults: {
        type: 'chart-axis-y',
        tagName: 'div',
        draggable: false,
        droppable: false,
        selectable: false,
        layerable: false,
        hoverable: false
      }
    }
  });

  editor.Components.addType('chart-layer', {
    isComponent: (el) =>
      el.tagName === 'DIV' && el.classList.contains('chart-layer-virtual'),
    model: {
      defaults: {
        type: 'chart-layer',
        tagName: 'div',
        draggable: false,
        droppable: false,
        selectable: false,
        layerable: false,
        hoverable: false
      }
    }
  });

  editor.Components.addType('counter-value', {
    isComponent: (el) =>
      el.tagName === 'SPAN' && el.classList.contains('counter-value'),
    model: {
      defaults: {
        type: 'counter-value',
        tagName: 'span',
        attributes: { class: 'counter-value' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-increment', {
    isComponent: (el) =>
      el.tagName === 'BUTTON' && el.classList.contains('counter-increment'),
    model: {
      defaults: {
        type: 'counter-increment',
        tagName: 'button',
        attributes: { class: 'counter-increment', 'data-action': 'increment' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-decrement', {
    isComponent: (el) =>
      el.tagName === 'BUTTON' && el.classList.contains('counter-decrement'),
    model: {
      defaults: {
        type: 'counter-decrement',
        tagName: 'button',
        attributes: { class: 'counter-decrement', 'data-action': 'decrement' },
        draggable: false,
        droppable: false,
        selectable: true
      }
    }
  });

  editor.Components.addType('counter-controls', {
    isComponent: (el) =>
      el.tagName === 'div' && el.classList.contains('counter-controls'),
    model: {
      defaults: {
        type: 'counter-controls',
        tagName: 'div',
        attributes: { class: 'counter-controls flex items-center space-x-2' },
        draggable: false,
        droppable: true,
        selectable: true
      }
    }
  });

  // 1. Обработчик выбора компонента - обновляет список страниц в трейте
  editor.on('component:selected', (model) => {
    if (model.get('type') !== 'mui-link') return;

    const trait = model.getTrait('page-link');
    if (!trait) return;

    const pages = editor.Pages.getAll();
    const currentPage = editor.Pages.getSelected();

    const options = pages.map((page: any) => {
      const name = page.getName() || page.getId();
      const id = page.getId();
      const isCurrent = page === currentPage;
      const displayName = isCurrent ? `📍 ${name} (Current)` : name;
      return { id, name: displayName };
    });

    trait.set('options', options);
  });

  // 2. Обработчик изменения page-link - генерирует правильный URL
  editor.on('component:update:page-link', (model) => {
    if (model.get('type') !== 'mui-link') return;

    const pageLinkTrait = model.getTrait('page-link');
    const hrefTrait = model.getTrait('href');
    const pageId = pageLinkTrait?.getValue();

    if (pageId) {
      const pages = editor.Pages.getAll();
      const page = pages.find((p: any) => p.getId() === pageId);
      const currentPage = editor.Pages.getSelected();

      if (page) {
        const pageName = page.getName() || page.getId();
        const isCurrentPage = page === currentPage;

        let finalUrl: string;
        if (isCurrentPage) {
          finalUrl = 'index.html';
        } else {
          const slug = pageName.toLowerCase().trim().replace(/\s+/g, '-');
          finalUrl = `${slug}.html`;
        }

        if (hrefTrait) {
          hrefTrait.setValue(finalUrl);
        }

        model.addAttributes({
          href: finalUrl,
          'data-href': finalUrl,
          'data-page-id': pageId
        });

        model.components(pageName);
      }
    } else {
      model.addAttributes({ 'data-page-id': '', 'data-href': '' });
      const currentHref = model.getAttributes().href;
      if (!currentHref || currentHref === '#') {
        model.components('Link');
      }
    }
  });

  // 3. КРИТИЧНО: Обработчик переключения страниц в GrapesJS
  editor.on('page:select', (newPage, prevPage) => {
    const allPages = editor.Pages.getAll();

    allPages.forEach((page: any) => {
      const pageComponent = page.getMainComponent();
      const allLinks = pageComponent
        .find('*')
        .filter((comp: any) => comp.get('type') === 'mui-link');

      allLinks.forEach((linkModel: any) => {
        const pageId = linkModel.getAttributes()['data-page-id'];

        if (pageId) {
          const targetPage = editor.Pages.get(pageId);

          if (targetPage) {
            const pageName = targetPage.getName() || targetPage.getId();
            const isCurrentPage = targetPage === newPage;

            let finalUrl: string;
            if (isCurrentPage) {
              finalUrl = 'index.html';
            } else {
              const slug = pageName.toLowerCase().trim().replace(/\s+/g, '-');
              finalUrl = `${slug}.html`;
            }

            const hrefTrait = linkModel.getTrait('href');
            if (hrefTrait) {
              hrefTrait.setValue(finalUrl);
            }

            linkModel.addAttributes({
              href: finalUrl,
              'data-href': finalUrl
            });
          }
        }
      });
    });

    const selectedComponent = editor.getSelected();
    if (selectedComponent && selectedComponent.get('type') === 'mui-link') {
      const trait = selectedComponent.getTrait('page-link');
      if (trait) {
        const pages = editor.Pages.getAll();
        const options = pages.map((page: any) => {
          const name = page.getName() || page.getId();
          const id = page.getId();
          const isCurrent = page === newPage;
          const displayName = isCurrent ? `📍 ${name} (Current)` : name;
          return { id, name: displayName };
        });
        trait.set('options', options);
      }
    }
  });

  // 4. Обработчик добавления новой страницы
  editor.on('page:add', (page) => {
    setTimeout(() => {
      const allPages = editor.Pages.getAll();
      const currentPage = editor.Pages.getSelected();

      allPages.forEach((p: any) => {
        const pageComponent = p.getMainComponent();
        const allLinks = pageComponent
          .find('*')
          .filter((comp: any) => comp.get('type') === 'mui-link');

        allLinks.forEach((linkModel: any) => {
          const trait = linkModel.getTrait('page-link');
          if (trait) {
            const options = allPages.map((pg: any) => {
              const name = pg.getName() || pg.getId();
              const id = pg.getId();
              const isCurrent = pg === currentPage;
              const displayName = isCurrent ? `📍 ${name} (Current)` : name;
              return { id, name: displayName };
            });
            trait.set('options', options);
          }
        });
      });
    }, 100);
  });

  // 5. Обработчик удаления страницы
  editor.on('page:remove', (page) => {
    const removedPageId = page.getId();
    const allPages = editor.Pages.getAll();

    allPages.forEach((p: any) => {
      const pageComponent = p.getMainComponent();
      const allLinks = pageComponent
        .find('*')
        .filter((comp: any) => comp.get('type') === 'mui-link');

      allLinks.forEach((linkModel: any) => {
        const pageId = linkModel.getAttributes()['data-page-id'];

        if (pageId === removedPageId) {
          linkModel.addAttributes({
            href: '#',
            'data-href': '',
            'data-page-id': ''
          });

          const pageLinkTrait = linkModel.getTrait('page-link');
          if (pageLinkTrait) {
            pageLinkTrait.setValue('');
          }

          linkModel.components('Link');
        }
      });
    });
  });

  components.forEach((config) => {
    if (registeredTypes.has(config.type)) {
      console.warn(
        `Component type ${config.type} already registered, skipping.`
      );
      return;
    }

    let traits = config.traits || [];

    editor.Components.addType(config.type, {
      isComponent: (el) => {
        const tagName = isComponentContent(config.content)
          ? config.content.tagName?.toUpperCase()
          : 'DIV';
        const className = isComponentContent(config.content)
          ? config.content.attributes?.class
          : config.type;

        return el.tagName === tagName && el.classList.contains(className);
      },
      model: {
        defaults: {
          type: config.type,
          tagName: isComponentContent(config.content)
            ? config.content.tagName
            : 'div',
          draggable:
            config.content.draggable ||
            '.container-wrapper, div, button, .component-button, th, td, h3',
          droppable: config.content.droppable || false,
          attributes: isComponentContent(config.content)
            ? config.content.attributes || { class: config.type }
            : { class: config.type },
          components: isComponentContent(config.content)
            ? config.content.components
            : undefined,
          stylable: config.styleConfig
            ? config.styleConfig.sectors.flatMap((s) =>
                s.properties.map((p) => p.property)
              )
            : true,
          traits: traits,
          styles: config.styles,
          script: config.script,
          'script-props': traits
            .map((trait) => trait.name || trait.id)
            .filter(Boolean),
          resizable: config.content.resizable,
          icon: config.icon
        },

        init() {
          const sm = editor.StyleManager;
          if (config.styleConfig) {
            applyDefaults(this, config);
          }

          this.on('change:componentId', () => {
            const newId = this.getTrait('componentId')?.getValue();
            if (newId) {
              this.addAttributes({ 'data-component-id': newId });
              console.log('🔄 [WZ] Component ID changed to:', newId);
            }
          });

          this.on('active', () => {
            if (!config.styleConfig || !sm) return;

            const currentId = this.getId();
            sm.getSectors().reset();

            config.styleConfig.sectors.forEach((sector) => {
              sm.addSector(
                sector.id,
                {
                  name: sector.name,
                  open: sector.open,
                  properties: sector.properties.map((prop) => ({
                    ...prop,
                    change: (props: any) => {
                      let val = props.value !== undefined ? props.value : props;
                      if (
                        prop.type === 'number' &&
                        prop.units &&
                        !isNaN(parseFloat(val))
                      ) {
                        val = parseFloat(val) + prop.units[0];
                      }
                      const isVariable = prop.property.startsWith('--');
                      const selector = isVariable ? '' : prop.selector || '';

                      console.log(
                        `✅ Applying: ${prop.property} = ${val} to #${currentId}${selector ? ' ' + selector : ''}`
                      );
                      if (typeof prop.property === 'string') {
                        updateStyleTarget(
                          currentId,
                          selector,
                          prop.property,
                          val,
                          config.styleConfig.target
                        );
                      } else {
                        console.error('❌ BAD PROPERTY:', prop);
                      }
                    }
                  }))
                },
                { at: 0 }
              );
            });
          });

          traits.forEach((trait) => {
            if (trait.changeProp) {
              this.on(`change:${trait.name}`, () => {
                const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
                const traitValue = this.getTrait(trait.name)?.getValue();

                let cleanedValue = traitValue;
                if (typeof traitValue === 'string') {
                  cleanedValue = traitValue
                    .replace(/[\r\n\t\f\v]/g, '')
                    .replace(/\s{2,}/g, ' ')
                    .trim();
                }

                this.addAttributes({ [attrName]: cleanedValue });
                executeScript(this, config.script, editor);
                this.view?.render();
              });
            }
          });

          executeScript(this, config.script, editor);
        }
      },

      view: {
        onRender() {
          executeScript(this.model, config.script, editor);
          this.renderChildren();
        },
        onRemove() {}
      }
    });

    if (config.block !== false) {
      editor.BlockManager.add(config.id, {
        label: config.label,
        content: {
          type: config.type,
          attributes: isComponentContent(config.content)
            ? config.content.attributes
            : { class: config.type }
        },
        category: config.category,
        media: config.icon,
        select: true
      });
    }

    registeredTypes.add(config.type);
  });

  console.log(
    '✅ [WZ] Component registration complete. WZ-mappable types:',
    mappableTypes
  );
  console.log('✅ [Chart] Chart layer support enabled');
}

// import { Editor } from 'grapesjs';

// import { Container } from './components/container';
// import { Section } from './components/section';
// import { Row } from './components/row';
// import { Column } from './components/column';
// import { Grid } from './components/grid';
// import { Button, SingleButtonConfig } from './components/button';
// import { ChoiceChips } from './components/choice-chips';
// import { Select } from './components/select';
// import { Number } from './components/number';
// import { Link } from './components/link';
// import { Download } from './components/download';
// import { Upload } from './components/upload';
// import { ViewDocument } from './components/view-document';
// import { Chart } from './components/chart';
// import { Table } from './components/table';
// import { PieChart } from './components/pie-chart';
// import { BarChart } from './components/bar-chart';
// import { Counter } from './components/counter';
// import { Icon } from './components/icon';
// import { Password } from './components/password';
// import { Email } from './components/email';
// import { Phone } from './components/phone';
// import { Range } from './components/range';
// import { Radio } from './components/radio';
// import { Checkbox } from './components/checkbox';
// import { Switch } from './components/switch';
// import { CircleImage } from './components/circle-image';
// import { ButtonIcon } from './components/button-icon';
// import { Iframe } from './components/iframe';
// import { DragElement } from './components/drag-element';
// import { DragArea } from './components/drag-area';
// import { News } from './components/news';
// import { Form } from './components/form';
// import { Chat } from './components/chat';
// import { List } from './components/list';
// import { Tree } from './components/tree';
// import { Carousel } from './components/carousel';
// import { Drawer } from './components/drawer';
// import { Panel } from './components/panel';
// import { Badge } from './components/badge';
// import { LabelText } from './components/label-text';
// import { TextInput } from './components/text-input';
// import { TextRedactor } from './components/text-redactor';
// import { Grouper } from './components/grouper';
// import { Tabs } from './components/tabs';
// import { Calendar } from './components/calendar';
// import { CheckboxGroup } from './components/checkbox-group';
// import { mappableTypes } from '../editor/utils/codeGenerators';

// interface BaseStyleProperty {
//   id: string;
//   name: string;
//   property: string;
//   selector?: string;
//   media?: {
//     name: string;
//     maxWidth: string | null;
//     default?: number | string;
//   }[];
// }

// interface ColorProperty extends BaseStyleProperty {
//   type: 'color';
//   default?: string;
// }

// interface NumberProperty extends BaseStyleProperty {
//   type: 'number';
//   units?: string[];
//   default?: number | string;
// }

// interface CompositeProperty extends BaseStyleProperty {
//   type: 'composite';
//   properties: StyleProperty[];
//   default?: string;
// }

// interface SelectProperty extends BaseStyleProperty {
//   type: 'select';
//   options: {
//     id: string;
//     name: string;
//     value: string;
//     label?: string;
//     icon?: string;
//   }[];
//   default?: string;
// }

// interface TextProperty extends BaseStyleProperty {
//   type: 'text';
//   default?: string;
// }

// interface RadioStylePropety extends BaseStyleProperty {
//   type: 'radio';
//   options: {
//     id: string;
//     name: string;
//     value: string;
//     label?: string;
//     icon?: string;
//   }[];
//   default?: string;
// }

// export type StyleProperty =
//   | ColorProperty
//   | NumberProperty
//   | CompositeProperty
//   | SelectProperty
//   | TextProperty
//   | RadioStylePropety;

// export interface StyleSector {
//   id: string;
//   name: string;
//   open?: boolean;
//   properties: StyleProperty[];
// }

// interface BaseTrait {
//   id: string;
//   name: string;
//   label: string;
//   changeProp?: boolean;
//   placeholder?: string;
//   default?: string;
// }

// interface Points extends BaseTrait {
//   type: 'custom-points';
// }

// interface TextTrait extends BaseTrait {
//   type: 'text';
//   value?: string;
// }

// interface NumberTrait extends BaseTrait {
//   type: 'number';
//   value?: number;
//   min?: number;
//   step?: number;
//   max?: number;
//   units?: string[];
// }

// interface CheckboxTrait extends BaseTrait {
//   type: 'checkbox';
//   value?: boolean;
// }

// interface SwitchTrait extends BaseTrait {
//   type: 'switch';
//   value?: boolean;
// }

// interface SelectTrait extends BaseTrait {
//   type: 'select';
//   options: {
//     id: string;
//     name: string;
//     value: string;
//     label?: string;
//     icon?: string;
//     item?: any[];
//   }[];
//   value?: string;
// }

// interface FileTrait extends BaseTrait {
//   type: 'file';
//   value?: string;
//   accept?: string;
// }

// interface ListTrait extends BaseTrait {
//   type: 'list';
//   value?: string;
//   options?: {
//     id: string;
//     name: string;
//     value: string;
//     label?: string;
//     item?: Trait[];
//   }[];
//   default?: string;
// }

// interface IconTrait extends BaseTrait {
//   type: 'select-icon';
//   value?: string;
// }

// interface ColorTrait extends BaseTrait {
//   type: 'color';
//   value?: string;
// }

// interface ButtonTrait extends BaseTrait {
//   type: 'button';
//   command: string;
// }

// interface JSONTrait extends BaseTrait {
//   type: 'json';
//   value?: string;
// }

// export type Trait =
//   | TextTrait
//   | NumberTrait
//   | CheckboxTrait
//   | SelectTrait
//   | FileTrait
//   | ColorTrait
//   | ButtonTrait
//   | IconTrait
//   | SwitchTrait
//   | ListTrait
//   | JSONTrait
//   | Points;

// export interface ComponentContent {
//   type?: string;
//   tagName?: string;
//   attributes?: Record<string, string>;
//   content?: string;
//   styles?: string;
//   droppable?: boolean;
//   draggable?: boolean | string;
//   components?: ComponentContent[];
//   editable?: boolean;
//   selectable?: boolean;
//   hidden?: boolean;
//   hoverable?: boolean;
//   resizable?: {
//     tl?: boolean;
//     tc?: boolean;
//     tr?: boolean;
//     cl?: boolean;
//     cr?: boolean;
//     bl?: boolean;
//     bc?: boolean;
//     br?: boolean;
//     minDim?: number;
//     maxDim?: number;
//     updateTarget?: (
//       el: HTMLElement,
//       rect: {
//         w: string;
//         h: string;
//         width: number;
//         height: number;
//       },
//       options: any
//     ) => void;
//   };
// }

// export interface ComponentConfig {
//   id: string;
//   label: string;
//   category: string;
//   type: string;
//   content: ComponentContent;
//   styleConfig: {
//     target?: string;
//     sectors: StyleSector[];
//   };
//   traits: Trait[];
//   styles?: string;
//   tagName?: string;
//   block?: boolean;
//   icon?: string;
//   script?: string;
//   attributes?: Record<string, string>;
// }

// export function isComponentContent(
//   content: unknown
// ): content is ComponentContent {
//   if (!content || typeof content !== 'object') {
//     return false;
//   }

//   const obj = content as Record<string, unknown>;

//   return (
//     (typeof obj.tagName === 'string' && obj.tagName !== '') ||
//     (Array.isArray(obj.components) &&
//       obj.components.every((item) => isComponentContent(item)))
//   );
// }

// export const components: ComponentConfig[] = [
//   SingleButtonConfig,
//   Calendar,
//   Container,
//   Section,
//   Row,
//   Column,
//   Grid,
//   Button,
//   ChoiceChips,
//   Select,
//   Number,
//   Link,
//   Download,
//   Upload,
//   ViewDocument,
//   Chart,
//   Table,
//   PieChart,
//   BarChart,
//   Counter,
//   Icon,
//   Password,
//   Email,
//   Phone,
//   Range,
//   Radio,
//   Checkbox,
//   CheckboxGroup,
//   Switch,
//   CircleImage,
//   ButtonIcon,
//   Iframe,
//   DragElement,
//   DragArea,
//   News,
//   Form,
//   Chat,
//   List,
//   Tree,
//   Carousel,
//   Drawer,
//   Panel,
//   Badge,
//   LabelText,
//   TextInput,
//   TextRedactor,
//   Grouper,
//   Tabs
// ];

// const executeScript = (model: any, script: any, context = model.view.el) => {
//   if (!script) return;
//   try {
//     new Function('model', script).call(context, model);
//   } catch (error) {
//     console.error(`Script error in ${model.get('type')}:`, error);
//     alert(`Failed to execute script for ${model.get('type')}. Check console.`);
//   }
// };

// export function registerComponents(editor: Editor) {
//   const registeredTypes = new Set();

//   const updateStyleTarget = (
//     componentId: string,
//     selector: string,
//     styleProp: string,
//     value: any,
//     defaultTarget?: string
//   ) => {
//     const cssComposer = editor.Css;

//     if (typeof styleProp !== 'string') {
//       console.error(
//         '❌ updateStyleTarget error: styleProp is not a string!',
//         styleProp
//       );
//       return;
//     }

//     const isRoot =
//       !selector ||
//       (defaultTarget && selector === defaultTarget) ||
//       selector === '';

//     const finalSelector = isRoot
//       ? `#${componentId}`
//       : `#${componentId} ${selector}`;

//     let rule = cssComposer.getRule(finalSelector);
//     if (!rule) {
//       rule = cssComposer.setRule(finalSelector, {});
//     }

//     rule.addStyle({ [styleProp]: value });

//     console.log(`🎨 Applied to ${finalSelector}: ${styleProp} = ${value}`);
//     editor.refresh();
//   };

//   const applyDefaults = (model: any, config: any) => {
//     if (!config.styleConfig) return;
//     const id = model.getId();

//     config.styleConfig.sectors.forEach((sector: any) => {
//       sector.properties.forEach((prop: any) => {
//         if (prop.default === undefined) return;

//         if (!prop.property || typeof prop.property !== 'string') {
//           console.error('🚨 НАЙДЕНА ОШИБКА В КОНФИГЕ! Свойство сломано:', prop);
//           console.error('Сектор:', sector.name);
//           return;
//         }

//         let val = prop.default;
//         if (prop.type === 'number' && prop.units && typeof val === 'number') {
//           val = val + prop.units[0];
//         }

//         const selector = prop.selector || config.styleConfig.target;

//         updateStyleTarget(
//           id,
//           selector,
//           prop.property,
//           val,
//           config.styleConfig.target
//         );
//       });
//     });
//   };

//   // ✅ КРИТИЧНО: Генерация data-component-id при добавлении компонента
//   editor.on('component:add', (model) => {
//     const componentType = model.get('type');
//     const attributes = model.getAttributes();

//     // ✅ НОВОЕ: Для chart создаём дочерние X и Y компоненты
//     if (componentType === 'chart') {
//       const chartId = model.getId();

//       // Проверяем что X и Y компоненты ещё не созданы
//       const existingComponents = model.components();
//       const hasXComponent = existingComponents.find(
//         (c: any) => c.get('type') === 'chart'
//       );
//       const hasYComponent = existingComponents.find(
//         (c: any) => c.get('type') === 'chart'
//       );

//       if (!hasXComponent) {
//         // Создаём виртуальный компонент для X оси
//         model.append({
//           type: 'chart-axis-x',
//           tagName: 'div',
//           attributes: {
//             'data-chart-id': chartId,
//             'data-axis': 'X',
//             'data-component-type': 'chart-axis-x',
//             class: 'chart-axis-x-virtual',
//             style: 'display: none;' // Скрываем виртуальный компонент
//           },
//           draggable: false,
//           droppable: false,
//           selectable: false, // Не даём выбирать в редакторе
//           layerable: false, // Не показываем в Layers
//           hoverable: false
//         });

//         console.log('✅ [Chart] Created X axis component for:', chartId);
//       }

//       if (!hasYComponent) {
//         // Создаём виртуальный компонент для Y оси
//         model.append({
//           type: 'chart-axis-y',
//           tagName: 'div',
//           attributes: {
//             'data-chart-id': chartId,
//             'data-axis': 'Y',
//             'data-component-type': 'chart-axis-y',
//             class: 'chart-axis-y-virtual',
//             style: 'display: none;'
//           },
//           draggable: false,
//           droppable: false,
//           selectable: false,
//           layerable: false,
//           hoverable: false
//         });

//         console.log('✅ [Chart] Created Y axis component for:', chartId);
//       }

//       // Добавляем data-component-type для самого chart
//       if (!attributes['data-component-type']) {
//         model.addAttributes({
//           'data-component-type': 'chart'
//         });
//       }
//     }
//     // Проверяем что это компонент для WZ маппинга
//     else if (mappableTypes.includes(componentType)) {
//       // ✅ Добавляем data-component-type вместо data-component-id
//       if (!attributes['data-component-type']) {
//         model.addAttributes({
//           'data-component-type': componentType
//         });

//         console.log('🏷️ [WZ] Added data-component-type:', componentType);
//       }
//     }

//     // Стандартная проверка ID
//     if (!attributes.id) {
//       model.addAttributes({ id: model.getId() });
//     }
//   });

//   editor.on('component:hover', (cmp) => {
//     const el = cmp.getEl() as HTMLElement | null;
//     if (!el) return;

//     const cs = getComputedStyle(el);
//     const gap = cs.gap || cs.rowGap || '0px';
//     const rowGap = cs.rowGap || '0px';
//     const colGap = cs.columnGap || '0px';

//     el.style.setProperty('--gjs-gap', gap);
//     el.style.setProperty('--gjs-row-gap', rowGap);
//     el.style.setProperty('--gjs-column-gap', colGap);

//     Array.from(el.children).forEach((child, idx, arr) => {
//       const ch = child as HTMLElement;
//       if (idx < arr.length - 1) {
//         ch.classList.add('gjs-gap-highlight');
//       }
//     });
//   });

//   editor.on('component:unhover', (cmp) => {
//     const el = cmp.getEl() as HTMLElement | null;
//     if (!el) return;

//     el.style.removeProperty('--gjs-gap');
//     el.style.removeProperty('--gjs-row-gap');
//     el.style.removeProperty('--gjs-column-gap');

//     Array.from(el.children).forEach((child) => {
//       (child as HTMLElement).classList.remove('gjs-gap-highlight');
//     });
//   });

//   editor.Components.addType('counter-value', {
//     isComponent: (el) =>
//       el.tagName === 'SPAN' && el.classList.contains('counter-value'),
//     model: {
//       defaults: {
//         type: 'counter-value',
//         tagName: 'span',
//         attributes: { class: 'counter-value' },
//         draggable: false,
//         droppable: false,
//         selectable: true
//       }
//     }
//   });

//   editor.Components.addType('counter-increment', {
//     isComponent: (el) =>
//       el.tagName === 'BUTTON' && el.classList.contains('counter-increment'),
//     model: {
//       defaults: {
//         type: 'counter-increment',
//         tagName: 'button',
//         attributes: { class: 'counter-increment', 'data-action': 'increment' },
//         draggable: false,
//         droppable: false,
//         selectable: true
//       }
//     }
//   });

//   editor.Components.addType('counter-decrement', {
//     isComponent: (el) =>
//       el.tagName === 'BUTTON' && el.classList.contains('counter-decrement'),
//     model: {
//       defaults: {
//         type: 'counter-decrement',
//         tagName: 'button',
//         attributes: { class: 'counter-decrement', 'data-action': 'decrement' },
//         draggable: false,
//         droppable: false,
//         selectable: true
//       }
//     }
//   });

//   editor.Components.addType('counter-controls', {
//     isComponent: (el) =>
//       el.tagName === 'div' && el.classList.contains('counter-controls'),
//     model: {
//       defaults: {
//         type: 'counter-controls',
//         tagName: 'div',
//         attributes: { class: 'counter-controls flex items-center space-x-2' },
//         draggable: false,
//         droppable: true,
//         selectable: true
//       }
//     }
//   });

//   // 1. Обработчик выбора компонента - обновляет список страниц в трейте
//   editor.on('component:selected', (model) => {
//     if (model.get('type') !== 'mui-link') return;

//     const trait = model.getTrait('page-link');
//     if (!trait) return;

//     const pages = editor.Pages.getAll();
//     const currentPage = editor.Pages.getSelected();

//     const options = pages.map((page: any) => {
//       const name = page.getName() || page.getId();
//       const id = page.getId();
//       const isCurrent = page === currentPage;
//       const displayName = isCurrent ? `📍 ${name} (Current)` : name;
//       return { id, name: displayName };
//     });

//     trait.set('options', options);
//   });

//   // 2. Обработчик изменения page-link - генерирует правильный URL
//   editor.on('component:update:page-link', (model) => {
//     if (model.get('type') !== 'mui-link') return;

//     const pageLinkTrait = model.getTrait('page-link');
//     const hrefTrait = model.getTrait('href');
//     const pageId = pageLinkTrait?.getValue();

//     if (pageId) {
//       const pages = editor.Pages.getAll();
//       const page = pages.find((p: any) => p.getId() === pageId);
//       const currentPage = editor.Pages.getSelected();

//       if (page) {
//         const pageName = page.getName() || page.getId();
//         const isCurrentPage = page === currentPage;

//         let finalUrl: string;
//         if (isCurrentPage) {
//           finalUrl = 'index.html';
//         } else {
//           const slug = pageName.toLowerCase().trim().replace(/\s+/g, '-');
//           finalUrl = `${slug}.html`;
//         }

//         if (hrefTrait) {
//           hrefTrait.setValue(finalUrl);
//         }

//         model.addAttributes({
//           href: finalUrl,
//           'data-href': finalUrl,
//           'data-page-id': pageId
//         });

//         model.components(pageName);
//       }
//     } else {
//       model.addAttributes({ 'data-page-id': '', 'data-href': '' });
//       const currentHref = model.getAttributes().href;
//       if (!currentHref || currentHref === '#') {
//         model.components('Link');
//       }
//     }
//   });

//   // 3. КРИТИЧНО: Обработчик переключения страниц в GrapesJS
//   editor.on('page:select', (newPage, prevPage) => {
//     const allPages = editor.Pages.getAll();

//     allPages.forEach((page: any) => {
//       const pageComponent = page.getMainComponent();
//       const allLinks = pageComponent
//         .find('*')
//         .filter((comp: any) => comp.get('type') === 'mui-link');

//       allLinks.forEach((linkModel: any) => {
//         const pageId = linkModel.getAttributes()['data-page-id'];

//         if (pageId) {
//           const targetPage = editor.Pages.get(pageId);

//           if (targetPage) {
//             const pageName = targetPage.getName() || targetPage.getId();
//             const isCurrentPage = targetPage === newPage;

//             let finalUrl: string;
//             if (isCurrentPage) {
//               finalUrl = 'index.html';
//             } else {
//               const slug = pageName.toLowerCase().trim().replace(/\s+/g, '-');
//               finalUrl = `${slug}.html`;
//             }

//             const hrefTrait = linkModel.getTrait('href');
//             if (hrefTrait) {
//               hrefTrait.setValue(finalUrl);
//             }

//             linkModel.addAttributes({
//               href: finalUrl,
//               'data-href': finalUrl
//             });
//           }
//         }
//       });
//     });

//     const selectedComponent = editor.getSelected();
//     if (selectedComponent && selectedComponent.get('type') === 'mui-link') {
//       const trait = selectedComponent.getTrait('page-link');
//       if (trait) {
//         const pages = editor.Pages.getAll();
//         const options = pages.map((page: any) => {
//           const name = page.getName() || page.getId();
//           const id = page.getId();
//           const isCurrent = page === newPage;
//           const displayName = isCurrent ? `📍 ${name} (Current)` : name;
//           return { id, name: displayName };
//         });
//         trait.set('options', options);
//       }
//     }
//   });

//   // 4. Обработчик добавления новой страницы
//   editor.on('page:add', (page) => {
//     setTimeout(() => {
//       const allPages = editor.Pages.getAll();
//       const currentPage = editor.Pages.getSelected();

//       allPages.forEach((p: any) => {
//         const pageComponent = p.getMainComponent();
//         const allLinks = pageComponent
//           .find('*')
//           .filter((comp: any) => comp.get('type') === 'mui-link');

//         allLinks.forEach((linkModel: any) => {
//           const trait = linkModel.getTrait('page-link');
//           if (trait) {
//             const options = allPages.map((pg: any) => {
//               const name = pg.getName() || pg.getId();
//               const id = pg.getId();
//               const isCurrent = pg === currentPage;
//               const displayName = isCurrent ? `📍 ${name} (Current)` : name;
//               return { id, name: displayName };
//             });
//             trait.set('options', options);
//           }
//         });
//       });
//     }, 100);
//   });

//   // 5. Обработчик удаления страницы
//   editor.on('page:remove', (page) => {
//     const removedPageId = page.getId();
//     const allPages = editor.Pages.getAll();

//     allPages.forEach((p: any) => {
//       const pageComponent = p.getMainComponent();
//       const allLinks = pageComponent
//         .find('*')
//         .filter((comp: any) => comp.get('type') === 'mui-link');

//       allLinks.forEach((linkModel: any) => {
//         const pageId = linkModel.getAttributes()['data-page-id'];

//         if (pageId === removedPageId) {
//           linkModel.addAttributes({
//             href: '#',
//             'data-href': '',
//             'data-page-id': ''
//           });

//           const pageLinkTrait = linkModel.getTrait('page-link');
//           if (pageLinkTrait) {
//             pageLinkTrait.setValue('');
//           }

//           linkModel.components('Link');
//         }
//       });
//     });
//   });

//   components.forEach((config) => {
//     if (registeredTypes.has(config.type)) {
//       console.warn(
//         `Component type ${config.type} already registered, skipping.`
//       );
//       return;
//     }

//     let traits = config.traits || [];

//     editor.Components.addType(config.type, {
//       isComponent: (el) => {
//         const tagName = isComponentContent(config.content)
//           ? config.content.tagName?.toUpperCase()
//           : 'DIV';
//         const className = isComponentContent(config.content)
//           ? config.content.attributes?.class
//           : config.type;

//         return el.tagName === tagName && el.classList.contains(className);
//       },
//       model: {
//         defaults: {
//           type: config.type,
//           tagName: isComponentContent(config.content)
//             ? config.content.tagName
//             : 'div',
//           draggable:
//             config.content.draggable ||
//             '.container-wrapper, div, button, .component-button, th, td, h3',
//           droppable: config.content.droppable || false,
//           attributes: isComponentContent(config.content)
//             ? config.content.attributes || { class: config.type }
//             : { class: config.type },
//           components: isComponentContent(config.content)
//             ? config.content.components
//             : undefined,
//           stylable: config.styleConfig
//             ? config.styleConfig.sectors.flatMap((s) =>
//                 s.properties.map((p) => p.property)
//               )
//             : true,
//           traits: traits,
//           styles: config.styles,
//           script: config.script,
//           'script-props': traits
//             .map((trait) => trait.name || trait.id)
//             .filter(Boolean),
//           resizable: config.content.resizable,
//           icon: config.icon
//         },

//         init() {
//           const sm = editor.StyleManager;
//           if (config.styleConfig) {
//             applyDefaults(this, config);
//           }

//           // ✅ Обработчик изменения componentId trait
//           this.on('change:componentId', () => {
//             const newId = this.getTrait('componentId')?.getValue();
//             if (newId) {
//               this.addAttributes({ 'data-component-id': newId });
//               console.log('🔄 [WZ] Component ID changed to:', newId);
//             }
//           });

//           this.on('active', () => {
//             if (!config.styleConfig || !sm) return;

//             const currentId = this.getId();
//             sm.getSectors().reset();

//             config.styleConfig.sectors.forEach((sector) => {
//               sm.addSector(
//                 sector.id,
//                 {
//                   name: sector.name,
//                   open: sector.open,
//                   properties: sector.properties.map((prop) => ({
//                     ...prop,
//                     change: (props: any) => {
//                       let val = props.value !== undefined ? props.value : props;
//                       if (
//                         prop.type === 'number' &&
//                         prop.units &&
//                         !isNaN(parseFloat(val))
//                       ) {
//                         val = parseFloat(val) + prop.units[0];
//                       }
//                       const isVariable = prop.property.startsWith('--');
//                       const selector = isVariable ? '' : prop.selector || '';

//                       console.log(
//                         `✅ Applying: ${prop.property} = ${val} to #${currentId}${selector ? ' ' + selector : ''}`
//                       );
//                       if (typeof prop.property === 'string') {
//                         updateStyleTarget(
//                           currentId,
//                           selector,
//                           prop.property,
//                           val,
//                           config.styleConfig.target
//                         );
//                       } else {
//                         console.error('❌ BAD PROPERTY:', prop);
//                       }
//                     }
//                   }))
//                 },
//                 { at: 0 }
//               );
//             });
//           });

//           // traits.forEach((trait) => {
//           //   if (trait.changeProp) {
//           //     this.on(`change:${trait.name}`, () => {
//           //       const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
//           //       const traitValue = this.getTrait(trait.name)?.getValue();
//           //       this.addAttributes({ [attrName]: traitValue });
//           //       executeScript(this, config.script, editor);
//           //       this.view?.render();
//           //     });
//           //   }
//           // });

//           traits.forEach((trait) => {
//             if (trait.changeProp) {
//               this.on(`change:${trait.name}`, () => {
//                 const attrName = `data-${trait.name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
//                 const traitValue = this.getTrait(trait.name)?.getValue();

//                 // ✅ КРИТИЧНО: Очищаем строковые значения от переносов строк
//                 let cleanedValue = traitValue;
//                 if (typeof traitValue === 'string') {
//                   cleanedValue = traitValue
//                     .replace(/[\r\n\t\f\v]/g, '')
//                     .replace(/\s{2,}/g, ' ')
//                     .trim();
//                 }

//                 this.addAttributes({ [attrName]: cleanedValue });
//                 executeScript(this, config.script, editor);
//                 this.view?.render();
//               });
//             }
//           });

//           executeScript(this, config.script, editor);
//         }
//       },

//       view: {
//         onRender() {
//           executeScript(this.model, config.script, editor);
//           this.renderChildren();
//         },
//         onRemove() {}
//       }
//     });

//     if (config.block !== false) {
//       editor.BlockManager.add(config.id, {
//         label: config.label,
//         content: {
//           type: config.type,
//           attributes: isComponentContent(config.content)
//             ? config.content.attributes
//             : { class: config.type }
//         },
//         category: config.category,
//         media: config.icon,
//         select: true
//       });
//     }

//     registeredTypes.add(config.type);
//   });

//   console.log(
//     '✅ [WZ] Component registration complete. WZ-mappable types:',
//     mappableTypes
//   );
// }
