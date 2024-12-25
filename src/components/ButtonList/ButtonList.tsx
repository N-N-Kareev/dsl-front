import { ButtonListItem } from "@/src/components/ButtonList/components";
import {
  findNodeById,
  ITreeNode,
  pathToNode,
} from "@/src/components/ButtonList/treeUtils";
import { combine } from "@atlaskit/pragmatic-drag-and-drop/combine";
import {
  dropTargetForElements,
  monitorForElements,
} from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import React, { useEffect, useRef } from "react";

export enum ENodeType {
  FOLDER = "FOLDER",
  FILE = "FILE",
}

export interface INode {
  id: string;
  name: string;
  path: string;
  type: ENodeType;
  contentType?: string;
  contentLength?: number;
}

interface ButtonListProps {
  tree: ITreeNode;
  setTree: (tree: ITreeNode) => void;
  toggleFolder: (folder: ITreeNode) => void;
  addItemToNode: (node: ITreeNode, newItemType: ENodeType) => void;
  changeItemName: (node: ITreeNode, newName: string) => void;
  moveItem: (nodeId: string, targetId: string) => void;
  removeItem: (nodeId: string) => void;
  setCurrentId: (value: string) => void;
  currentId: string;
  getItemById: (id: string) => INode;
}

export function ButtonList({
  tree: ___tree,
  toggleFolder,
  addItemToNode,
  changeItemName,
  moveItem,
  removeItem,
  setCurrentId,
  currentId,
  getItemById,
}: ButtonListProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const treeRef = useRef(___tree);
  treeRef.current = ___tree;

  const getTree = () => {
    return treeRef.current;
  };

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    return combine(
      monitorForElements({
        onDrop: ({ source, location }) => {
          const tree = treeRef.current;

          if (!location.current.dropTargets.length) {
            console.log("not drop target");
            return;
          }
          const sourceId = source.data.id as string;
          const dropTarget = location.current.dropTargets.find(
            (target) => target.data.type === ENodeType.FOLDER,
          )!.data;

          const sourceNode = findNodeById(tree, sourceId)!;
          const targetNode = findNodeById(tree, dropTarget.id as string)!;

          if (pathToNode(sourceNode, targetNode).length) {
            return;
          }

          moveItem(sourceId, dropTarget.id as string);
        },
      }),
      dropTargetForElements({
        element: rootRef.current,
        getData: () => {
          return {
            id: getTree().id,
            targetName: getTree().name,
            type: getTree().type,
          };
        },
      }),
    );
  }, [rootRef, treeRef]);

  return (
    <div
      ref={rootRef}
      style={{ height: "100%" }}
      onContextMenu={(e) => {
        e.preventDefault();
      }}
    >
      <ButtonListItem
        toggleFolder={toggleFolder}
        rootNode={getTree()}
        transformed={getTree()}
        depth={-1}
        addItemToNode={addItemToNode}
        changeItemName={changeItemName}
        removeItem={removeItem}
        setCurrentId={setCurrentId}
        currentId={currentId}
        getItemById={getItemById}
      />
    </div>
  );
}
