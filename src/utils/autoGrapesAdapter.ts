import {
  ComponentType,
  MetadataMap,
  ValueMap,
} from "@/src/components/ScriptWizard/config/componentTypes";
import { typeMap } from "@/src/components/ScriptWizard/config/componentTypes";
import { TabElement } from "@/src/store/counter/scriptBlockDraftSlice";
import {
  ComponentConfig,
  Trait,
} from "@/app/(create-script-wizard)/data/elements";

/**
 * Автоматически определяет, какие трейты GrapesJS относятся к metadata
 * На основе анализа имён трейтов и структуры ваших типов
 */
const METADATA_TRAIT_NAMES: Record<string, string[]> = {
  Number: ["min", "max", "step", "placeholder"],
  "text-input": ["placeholder", "type", "required"],
  "single-checkbox": ["text", "color"],
  switch: ["text", "color"],
  range: ["min", "max", "step", "text"],
  "custom-select": ["items", "multiple"],
  "custom-button": ["items"],
  // Добавляем по мере необходимости
};

/**
 * Автоматически определяет, какие трейты GrapesJS относятся к value
 */
const VALUE_TRAIT_NAMES: Record<string, string[]> = {
  Number: ["value"],
  "text-input": ["value"],
  "single-checkbox": ["value"],
  switch: ["value"],
  range: ["value"],
  "custom-select": ["values"],
  "custom-button": ["values"],
  // Добавляем по мере необходимости
};

/**
 * Автоматически конвертирует GrapesJS компонент в TabElement
 */
export const grapesToTabElement = (
  grapesComponent: any,
  draftId: string,
  scriptBlockDraftId: string,
): TabElement => {
  const grapesType = grapesComponent.get("type");
  const yourType = typeMap[grapesType as keyof typeof typeMap] || "TEXT";

  // Автоматически извлекаем позицию из стилей
  const style = grapesComponent.getStyle();
  const position = parsePositionFromStyle(style);

  // Автоматически извлекаем metadata и value
  const { metadata, value } = extractFromGrapesComponent(
    grapesComponent,
    grapesType,
  );

  return {
    draftId: scriptBlockDraftId,
    sourceId: grapesComponent.getId(),
    type: yourType as ComponentType,
    metadata,
    value,
    name: grapesComponent.get("label") || yourType,
    x: position.x,
    y: position.y,
    width: position.width,
    height: position.height,
  };
};

/**
 * Парсит позицию и размер из стилей GrapesJS
 */
const parsePositionFromStyle = (style: any) => {
  const left = parseInt(style.left || "0");
  const top = parseInt(style.top || "0");
  const width = parseInt(style.width || "0");
  const height = parseInt(style.height || "0");

  // Конвертируем пиксели в вашу систему (1 единица = 50px)
  return {
    x: left,
    y: top,
    width: Math.ceil(width / 50),
    height: Math.ceil(height / 50),
  };
};

/**
 * Автоматически извлекает metadata и value из GrapesJS компонента
 */
const extractFromGrapesComponent = (
  component: any,
  grapesType: string,
): { metadata: any; value: any } => {
  const metadata: any = {};
  const value: any = {};

  const traits = component.getTraits();

  traits.forEach((trait: any) => {
    const traitName = trait.getName();
    const traitValue = trait.getValue();

    // Автоматически определяем куда отнести
    if (METADATA_TRAIT_NAMES[grapesType]?.includes(traitName)) {
      metadata[traitName] = traitValue;
    } else if (VALUE_TRAIT_NAMES[grapesType]?.includes(traitName)) {
      // Если трейт называется 'values' (массив), а ваше поле 'value' (одиночное)
      if (
        traitName === "values" &&
        Array.isArray(traitValue) &&
        traitValue.length === 1
      ) {
        value["value"] = traitValue[0];
      } else {
        value[traitName] = traitValue;
      }
    }
    // Если не нашли в списках, пробуем угадать по типу значения
    else {
      if (typeof traitValue === "boolean" || typeof traitValue === "number") {
        value[traitName] = traitValue;
      } else {
        metadata[traitName] = traitValue;
      }
    }
  });

  return { metadata, value };
};

/**
 * Конвертирует TabElement в GrapesJS компонентную конфигурацию
 */
export const tabElementToGrapesConfig = (
  tabElement: TabElement,
  componentConfig: ComponentConfig,
): any => {
  const grapesType = Object.keys(typeMap).find(
    (key) => typeMap[key as keyof typeof typeMap] === tabElement.type,
  );

  if (!grapesType) {
    console.warn(`No GrapesJS type found for ${tabElement.type}`);
    return null;
  }

  // Автоматически мапим metadata/value на трейты
  const traits = autoMapTraits(tabElement, componentConfig.traits, grapesType);

  return {
    type: componentConfig.type,
    attributes: {
      ...componentConfig.content.attributes,
      "data-tab-element-id": tabElement.draftId,
      "data-source-type": "TAB_ELEMENT",
    },
    traits,
    style: {
      position: "absolute",
      left: `${tabElement.x}px`,
      top: `${tabElement.y}px`,
      width: `${tabElement.width * 50}px`,
      height: `${tabElement.height * 50}px`,
    },
    // Сохраняем оригинальные данные для отладки
    "data-original": JSON.stringify({
      metadata: tabElement.metadata,
      value: tabElement.value,
    }),
  };
};

/**
 * Автоматически мапит ваши данные на GrapesJS трейты
 */
const autoMapTraits = (
  tabElement: TabElement,
  grapesTraits: Trait[],
  grapesType: string,
): Trait[] => {
  return grapesTraits.map((trait) => {
    const traitName = trait.name || trait.id;
    let value = trait.value; // Значение по умолчанию

    // Пробуем найти в metadata
    if (traitName in tabElement.metadata) {
      value = (tabElement.metadata as Record<string, any>)[traitName];
    }
    // Пробуем найти в value
    else if (traitName in tabElement.value) {
      value = (tabElement.value as Record<string, any>)[traitName];
    }
    // Специальные случаи
    else if (traitName === "values" && "value" in tabElement.value) {
      // Если у вас value одиночное, а GrapesJS ожидает values (массив)
      value = [tabElement.value.value];
    } else if (traitName === "value" && "values" in tabElement.value) {
      // Если у вас values (массив), а GrapesJS ожидает value
      const values = (tabElement.value as Record<string, any>).values;
      value = Array.isArray(values) ? values[0] : "";
    }

    return {
      ...trait,
      value: value,
    };
  });
};

/**
 * Вспомогательная функция: добавляет стили компонента в редактор
 */
export const addComponentStyles = (
  editor: any,
  componentConfig: ComponentConfig,
) => {
  if (componentConfig.styles) {
    editor.addStyle(componentConfig.styles);
  }
};
