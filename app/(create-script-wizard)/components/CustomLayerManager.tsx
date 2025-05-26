import * as React from 'react';
import { LayersResultProps, useEditor } from '@grapesjs/react';
import type { Component, Editor } from 'grapesjs';
import { useRef, useState, useEffect } from 'react';
import { cx } from './common';
import LayerItem from './LayerItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';

type DragRect = {
  y: number;
  h: number;
  pointerInside: boolean;
};

const wrapGridStyle = {
  touchAction: 'none'
};

const LAYER_PAD = 5;

const getDragTarget = (ev: React.PointerEvent) => {
  const el = document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement;
  const elLayer = el?.closest('[data-layer-item]') as HTMLElement;
  return {
    el: elLayer,
    cmp: (elLayer as any)?.__cmp as Component
  };
};

type CanMoveResult = ReturnType<Editor['Components']['canMove']>;

interface CanMove extends Partial<Omit<CanMoveResult, 'source'>> {
  canMoveInside?: CanMoveResult;
  source?: Component | null;
  index?: number;
}

export default function CustomLayerManager({
  root
}: Omit<LayersResultProps, 'Container'>) {
  const editor = useEditor();
  const [pointerDown, setPointerDown] = useState(false);
  const [canMoveRes, setCanMoveRes] = useState<CanMove>({});
  const [cmpPointerOver, setCmpPointerOver] = useState<Component>();
  const [dragging, setDragging] = useState<Component>();
  const [dragParent, setDragParent] = useState<Component>();
  const [dragRect, setDragRect] = useState<DragRect>();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredComponents, setFilteredComponents] = useState<Component[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const { Components } = editor;

  // Recursive function to collect all components that match the search query
  const collectMatchingComponents = (
    component: Component,
    query: string,
    results: Component[] = []
  ) => {
    if (!component || !query) return results;

    try {
      const name = component.getName?.()?.toLowerCase() || '';
      if (name.includes(query.toLowerCase())) {
        results.push(component);
      }

      const components = component.components?.() || [];
      components.forEach((child) => {
        collectMatchingComponents(child, query, results);
      });
    } catch (error) {
      console.error('Error processing component:', error);
    }

    return results;
  };

  // Effect to filter components when search query changes
  useEffect(() => {
    if (!root) return;

    if (!searchQuery.trim()) {
      setFilteredComponents([]);
      return;
    }

    const matches = collectMatchingComponents(root, searchQuery);
    setFilteredComponents(matches);
  }, [searchQuery, root]);

  const onDragStart = () => {
    setPointerDown(true);
  };

  const onDragMove = (ev: React.PointerEvent) => {
    if (!pointerDown) return;
    const { cmp, el: elLayer } = getDragTarget(ev);
    if (!elLayer || !cmp) return;
    const layerRect = elLayer.getBoundingClientRect();
    const layerH = elLayer.offsetHeight;
    const layerY = elLayer.offsetTop;
    const pointerY = ev.clientY;
    const isBefore = pointerY < layerRect.y + layerH / 2;
    const cmpSource = !dragging ? cmp : dragging;
    const cmpTarget = cmp.parent();
    const cmpIndex = cmp.index() + (isBefore ? 0 : 1);
    !dragging && setDragging(cmp);
    setCmpPointerOver(cmp);
    const canMove = Components.canMove(cmpTarget!, cmpSource, cmpIndex);
    const canMoveInside = Components.canMove(cmp, cmpSource);
    const canMoveRes: CanMove = {
      ...canMove,
      canMoveInside,
      index: cmpIndex
    };
    let pointerInside = false;
    if (
      canMoveInside.result &&
      pointerY > layerRect.y + LAYER_PAD &&
      pointerY < layerRect.y + layerH - LAYER_PAD
    ) {
      pointerInside = true;
      canMoveRes.target = cmp;
      delete canMoveRes.index;
    }
    setDragParent(pointerInside ? cmp : undefined);
    setCanMoveRes(canMoveRes);
    setDragRect({
      pointerInside,
      y: layerY + (isBefore ? 0 : layerH),
      h: layerH
    });
  };

  const onDragEnd = () => {
    canMoveRes?.result &&
      canMoveRes.source?.move(canMoveRes.target!, { at: canMoveRes.index });
    setCanMoveRes({});
    setPointerDown(false);
    setDragging(undefined);
    setCmpPointerOver(undefined);
    setDragParent(undefined);
    setDragRect(undefined);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const dragLevel = (cmpPointerOver ? cmpPointerOver.parents() : []).length;
  const showIndicator = !!(
    dragging &&
    dragRect &&
    canMoveRes?.result &&
    !dragRect.pointerInside
  );
  const indicatorStyle = showIndicator
    ? { top: dragRect.y, left: 0, marginLeft: dragLevel * 10 + 20 }
    : {};

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        marginTop: '4px'
      }}
    >
      <TextField
        fullWidth
        size='small'
        placeholder='Search'
        value={searchQuery}
        onChange={handleSearchChange}
        sx={{
          mb: 1,
          '& .MuiOutlinedInput-root': {
            borderRadius: '4px',
            backgroundColor: ' rgba(255, 255, 255, 0.1)'
          }
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position='start'>
              <SearchIcon fontSize='small' />
            </InputAdornment>
          )
        }}
      />
      <div
        className='gjs-custom-layer-manager flex-1 overflow-y-auto overflow-x-hidden text-sm text-left select-none relative'
        style={wrapGridStyle}
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
      >
        {searchQuery ? (
          filteredComponents.length > 0 ? (
            filteredComponents.map((component) => (
              <LayerItem
                key={component.getId()}
                component={component}
                level={component.parents().length - 1}
                draggingCmp={dragging}
                dragParent={dragParent}
              />
            ))
          ) : (
            <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
              No layers found matching "{searchQuery}"
            </Box>
          )
        ) : (
          root && (
            <LayerItem
              component={root}
              level={-1}
              draggingCmp={dragging}
              dragParent={dragParent}
            />
          )
        )}
        {showIndicator && (
          <div
            ref={indicatorRef}
            className={cx('absolute w-full h-0.5 bg-yellow-400')}
            style={indicatorStyle}
          ></div>
        )}
      </div>
    </Box>
  );
}

// import * as React from 'react';
// import { LayersResultProps, useEditor } from '@grapesjs/react';
// import type { Component, Editor } from 'grapesjs';
// import { useRef, useState } from 'react';
// import { cx } from './common';
// import LayerItem from './LayerItem';

// type DragRect = {
//   y: number;
//   h: number;
//   pointerInside: boolean;
// };

// const wrapGridStyle = {
//   touchAction: 'none'
// };

// const LAYER_PAD = 5;

// const getDragTarget = (ev: React.PointerEvent) => {
//   const el = document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement;
//   const elLayer = el?.closest('[data-layer-item]') as HTMLElement;
//   return {
//     el: elLayer,
//     cmp: (elLayer as any)?.__cmp as Component
//   };
// };

// type CanMoveResult = ReturnType<Editor['Components']['canMove']>;

// interface CanMove extends Partial<Omit<CanMoveResult, 'source'>> {
//   canMoveInside?: CanMoveResult;
//   source?: Component | null;
//   index?: number;
// }

// export default function CustomLayerManager({
//   root
// }: Omit<LayersResultProps, 'Container'>) {
//   const editor = useEditor();
//   const [pointerDown, setPointerDown] = useState(false);
//   const [canMoveRes, setCanMoveRes] = useState<CanMove>({});
//   const [cmpPointerOver, setCmpPointerOver] = useState<Component>();
//   const [dragging, setDragging] = useState<Component>();
//   const [dragParent, setDragParent] = useState<Component>();
//   const [dragRect, setDragRect] = useState<DragRect>();
//   const indicatorRef = useRef<HTMLDivElement>(null);
//   const { Components } = editor;

//   const onDragStart = () => {
//     setPointerDown(true);
//   };

//   const onDragMove = (ev: React.PointerEvent) => {
//     if (!pointerDown) return;
//     const { cmp, el: elLayer } = getDragTarget(ev);
//     if (!elLayer || !cmp) return;
//     const layerRect = elLayer.getBoundingClientRect();
//     const layerH = elLayer.offsetHeight;
//     const layerY = elLayer.offsetTop;
//     const pointerY = ev.clientY;
//     const isBefore = pointerY < layerRect.y + layerH / 2;
//     const cmpSource = !dragging ? cmp : dragging;
//     const cmpTarget = cmp.parent();
//     const cmpIndex = cmp.index() + (isBefore ? 0 : 1);
//     !dragging && setDragging(cmp);
//     setCmpPointerOver(cmp);
//     const canMove = Components.canMove(cmpTarget!, cmpSource, cmpIndex);
//     const canMoveInside = Components.canMove(cmp, cmpSource);
//     const canMoveRes: CanMove = {
//       ...canMove,
//       canMoveInside,
//       index: cmpIndex
//     };
//     let pointerInside = false;
//     if (
//       canMoveInside.result &&
//       pointerY > layerRect.y + LAYER_PAD &&
//       pointerY < layerRect.y + layerH - LAYER_PAD
//     ) {
//       pointerInside = true;
//       canMoveRes.target = cmp;
//       delete canMoveRes.index;
//     }
//     setDragParent(pointerInside ? cmp : undefined);
//     setCanMoveRes(canMoveRes);
//     setDragRect({
//       pointerInside,
//       y: layerY + (isBefore ? 0 : layerH),
//       h: layerH
//     });
//   };
//   const onDragEnd = () => {
//     canMoveRes?.result &&
//       canMoveRes.source?.move(canMoveRes.target!, { at: canMoveRes.index });
//     setCanMoveRes({});
//     setPointerDown(false);
//     setDragging(undefined);
//     setCmpPointerOver(undefined);
//     setDragParent(undefined);
//     setDragRect(undefined);
//   };

//   const dragLevel = (cmpPointerOver ? cmpPointerOver.parents() : []).length;
//   const showIndicator = !!(
//     dragging &&
//     dragRect &&
//     canMoveRes?.result &&
//     !dragRect.pointerInside
//   );
//   const indicatorStyle = showIndicator
//     ? { top: dragRect.y, left: 0, marginLeft: dragLevel * 10 + 20 }
//     : {};

//   return (
//     <div
//       className='gjs-custom-layer-manager h-full overflow-y-auto overflow-x-hidden text-sm text-left select-none relative'
//       style={wrapGridStyle}
//       onPointerDown={onDragStart}
//       onPointerMove={onDragMove}
//       onPointerUp={onDragEnd}
//     >
//       {!!root && (
//         <LayerItem
//           component={root}
//           level={-1}
//           draggingCmp={dragging}
//           dragParent={dragParent}
//         />
//       )}
//       {showIndicator && (
//         <div
//           ref={indicatorRef}
//           className={cx('absolute w-full h-0.5 bg-yellow-400')}
//           style={indicatorStyle}
//         ></div>
//       )}
//     </div>
//   );
// }
