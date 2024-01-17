import { ScriptList, ScriptListWithFolder } from "@/app/script_editor/page";


interface Directory {
 
    type: string;
    name: string | undefined;
    breadСrumbs: string
    children: NestedStructure;

}

export type NestedStructure = (ScriptListWithFolder | Directory)[];

export function convertToNestedStructure(arr: ScriptListWithFolder[]): ScriptList[] {
    const result: ScriptList[] = [];
    let index = 0
   //  оптимизировать
    function addToNestedObject(obj: NestedStructure, path: string, item: ScriptListWithFolder, globalPath: string[]) {
      const pathParts = path.split('/').filter(Boolean);
      index++
      const cache= ''
      if (pathParts.length === 0) {
        if (!item.isFolder) {
                obj.push(item);
        }
      } else {
        const currentPart = pathParts.shift();
        let breadСrumbs:string[] = globalPath.slice(pathParts, index)
        const existingItem = obj.find(entry => entry.name === currentPart);
        if (!existingItem?.name && item.isFolder) {
          const newItem = {
           type: 'folder',
           name: currentPart ,
           breadСrumbs: `/${breadСrumbs.join('/')}/`,
            children: [],
          };
          obj.push(newItem);
          addToNestedObject(newItem.children, pathParts.join('/'), item, globalPath);
        } else {
          if (!existingItem?.name) {
            const newItem = {
             type: 'folder',
             name: currentPart ,
             breadСrumbs: `/${breadСrumbs.join('/')}/`,
              children: [],
            };
            obj.push(newItem);
            addToNestedObject(newItem.children, pathParts.join('/'), item, globalPath);
          } else {
            addToNestedObject(existingItem.children, pathParts.join('/'), item, globalPath);
          }
        }
      }
    }
  
    arr.forEach(item => { 
     
      const paths = item.path.split('/').filter(Boolean);
      addToNestedObject(result, item.path, item, paths);
    });
  
    return result;
  }