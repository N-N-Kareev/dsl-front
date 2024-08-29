import { ScriptList } from '@/src/store/counter/scriptListSlice';

export interface ButtonListItemProps {
  transformed: any;
  setCurrentId: (value: string) => void;
  arr: ScriptList[];
  currentPath: string;
  setCurrentPath: (value: string) => void;
  createFile: (name: string) => void;
}
