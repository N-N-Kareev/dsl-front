import { ScriptList } from "@/app/script_editor/page";

interface Directory {
 
    type: string;
    name: string | undefined;
    children: NestedStructure;

}

export type NestedStructure = (ScriptList | Directory)[];

export function convertToNestedStructure(arr: ScriptList[]): ScriptList[] {
    const result: ScriptList[] = [];

    function addToNestedObject(obj: NestedStructure, path: string, item: ScriptList) {
      const pathParts = path.split('/').filter(Boolean);
  
      if (pathParts.length === 0) {
        obj.push(item);
      } else {
        const currentPart = pathParts.shift();
        const existingItem = obj.find(entry => entry.name === currentPart);
  
        if (!existingItem) {
          const newItem = {
           type: 'folder',
           name: currentPart ,
            children: [],
          };
          obj.push(newItem);
          addToNestedObject(newItem.children, pathParts.join('/'), item);
        } else {
          addToNestedObject(existingItem.children, pathParts.join('/'), item);
        }
      }
    }
  
    arr.forEach(item => {
      addToNestedObject(result, item.path, item);
    });
  
    return result;
  }