import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Общая базовая структура для всех компонентов
export interface BaseGrapeComponent {
  id: string;
  type: string;
  label: string;
  category: string;
  script?: string;
}

// Календарь (сложный компонент)
export interface UIComponent extends BaseGrapeComponent {
  content: {
    tagName: string;
    attributes: Record<string, string>;
    components: Array<{
      tagName: string;
      attributes?: Record<string, string>;
      content?: string;
    }>;
    droppable: boolean;
    editable: boolean;
    selectable: boolean;
  };
  block: boolean;
  icon: string;
  traits: Array<{
    id: string;
    name: string;
    label: string;
    type: string;
    changeProp: boolean;
    options?: Array<{
      id: string;
      name: string;
      value: string;
    }>;
    value?: string;
  }>;
  styles: string;
  styleConfig: {
    sectors: Array<{
      id: string;
      name: string;
      open: boolean;
      properties: Array<{
        id: string;
        name: string;
        property: string;
        type: string;
        default: string | number;
        units?: string[];
      }>;
    }>;
  };
  script: string;
}

// Простой компонент (например, текстовый блок)
export type SimpleGrapeComponent = BaseGrapeComponent;

// Универсальный тип для всех компонентов
export type AnyGrapeComponent = UIComponent | SimpleGrapeComponent;

// Состояние
interface GrapeComponentsState {
  components: AnyGrapeComponent[];
}

const initialState: GrapeComponentsState = {
  components: [
    {
      id: "text-component",
      type: "text",
      label: "Text Block",
      category: "Basic",
    },
  ],
};

export const grapeComponentsSlice = createSlice({
  name: "grapeComponents",
  initialState,
  reducers: {
    addGrapeComponent: (state, action: PayloadAction<AnyGrapeComponent>) => {
      state.components.push(action.payload);
    },
    setGrapeComponents: (state, action: PayloadAction<AnyGrapeComponent[]>) => {
      state.components = action.payload;
    },
  },
});

export const { addGrapeComponent, setGrapeComponents } =
  grapeComponentsSlice.actions;

export default grapeComponentsSlice.reducer;
