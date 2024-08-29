import { ScriptList } from '@/src/store/counter/scriptListSlice';

interface Directory {
  type: string;
  name: string | undefined;
  breadСrumbs: string;
  children: NestedStructure;
}

export type NestedStructure = (ScriptList | Directory)[];

export function convertToNestedStructure(arr: ScriptList[]) {
  const result: ScriptList[] = [];
  let index = 0;
  //  оптимизировать
  function addToNestedObject(
    obj: NestedStructure,
    path: string,
    item: ScriptList,
    globalPath: string[]
  ) {
    const pathParts = path.split('/').filter(Boolean);
    index++;
    const cache = '';
    if (pathParts.length === 0) {
      if (!item.isFolder) {
        obj.push(item);
      }
    } else {
      const currentPart = pathParts.shift();
      let breadСrumbs = globalPath.slice(0, index);
      const existingItem = obj.find((entry) => {
        if ('type' in entry){
           return entry.name === currentPart && entry.type === 'folder';
        }
      });
      if (!existingItem?.name && item.isFolder) {
        const newItem = {
          type: 'folder',
          name: currentPart,
          breadСrumbs: `/${breadСrumbs.join('/')}/`,
          children: []
        };
        obj.push(newItem);
        addToNestedObject(
          newItem.children,
          pathParts.join('/'),
          item,
          globalPath
        );
      } else {
        if (!existingItem?.name) {
          const newItem = {
            type: 'folder',
            name: currentPart,
            breadСrumbs: `/${breadСrumbs.join('/')}/`,
            children: []
          };
          obj.push(newItem);
          addToNestedObject(
            newItem.children,
            pathParts.join('/'),
            item,
            globalPath
          );
        } else {
          if ('children' in existingItem) {
            addToNestedObject(
            existingItem.children,
            pathParts.join('/'),
            item,
            globalPath
          );
          }
          
        }
      }
    }
  }

  arr.forEach((item) => {
    const paths = item.path.split('/').filter(Boolean);
    addToNestedObject(result, item.path, item, paths);
  });

  return result;
}
