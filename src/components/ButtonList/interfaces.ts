// import { DetailedHTMLProps, HTMLAttributes } from 'react';
import { ScriptList } from '@/src/store/counter/scriptListSlice';

type T = any;
export interface ButtonListProps extends T {
  scriptList: ScriptList[];
  setCurrentId: (value: string) => void;
  setCurrentPath: (value: string) => void;
  currentPath: string;
  createFile: (name: string) => void;
}
export interface ButtonListNestedProps extends T {
  transformed: any;
  setCurrentId: (value: string) => void;
  arr: ScriptList[];
  currentPath: string;
  setCurrentPath: (value: string) => void;
  createFile: (name: string) => void;
}
