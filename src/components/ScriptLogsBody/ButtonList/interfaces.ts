import { ScriptList } from '@/src/store/counter/scriptListSlice';

export interface ButtonListProps {
  scriptList: ScriptList[];
  setCurrentId: (value: string) => void;
  setCurrentPath: (value: string) => void;
  currentPath: string;
  createFile: (name: string) => void;
}
export interface ButtonListNestedProps {
  transformed: any;
  setCurrentId: (value: string) => void;
  arr: ScriptList[];
  currentPath: string;
  setCurrentPath: (value: string) => void;
  createFile: (name: string) => void;
}
