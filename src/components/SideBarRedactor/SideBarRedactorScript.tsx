'use client';

import { library, otherList } from '@/app/widget_editor/const';
import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import {
  buildTree,
  ButtonList,
  ENodeType,
  findNodeById,
  findParent,
  getAllNodesOf,
  INode,
  removeFromTree,
  sortChildren
} from '@/src/components';
import { addScriptFile } from '@/src/requests/addScriptFile';
import { addScriptFolder } from '@/src/requests/addScriptFolder';
import { removeAsset } from '@/src/requests/removeAsset';
import { updateAsset } from '@/src/requests/updateAsset';
import {
  addScript,
  removeScripts,
  setList
} from '@/src/store/counter/scriptListSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Grid } from '@mui/material';
import { Stack } from '@mui/system';
import { Resizable } from 're-resizable';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  getPathTo,
  ITreeNode,
  removeFromList,
  synchronizeTrees
} from '../ButtonList/treeUtils';
import { LibraryList } from '../LibraryList/LibraryList';

interface SideBarRedactorProps {
  handleFileInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  setCurrentId: (value: string) => void;
  currentId: string;
}

export const SideBarRedactorScript = ({
  handleFileInputChange,
  setCurrentId,
  currentId
}: SideBarRedactorProps) => {
  const [sidebarMode, setSidebarMode] = useState<string>('Current Script');
  const [width, setWidth] = useState(502);
  const [height, setHeight] = useState(0);
  const scriptList = useSelector((state: State) => state.scriptList) as INode[];
  const [___tree, setTree] = useState(() => buildTree(scriptList));
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const treeRef = useRef(___tree);
  const scriptListRef = useRef(scriptList);
  treeRef.current = ___tree;
  scriptListRef.current = scriptList;

  const getTree = () => {
    return treeRef.current;
  };

  const getScriptList = () => {
    return scriptListRef.current;
  };

  const resetTreeFromRaw = () => {
    setTree((oldTree) => synchronizeTrees(oldTree, buildTree(getScriptList())));
  };

  useEffect(() => {
    resetTreeFromRaw();
  }, [scriptListRef.current]);

  const toggleFolder = (treeItem: ITreeNode) => {
    setTree((tree) => {
      const newTree = structuredClone(tree);
      const treeItemCopy = findNodeById(newTree, treeItem.id)!;

      if (!treeItemCopy.isOpen) {
        treeItemCopy.isOpen = true;
      } else {
        for (let treeNode of getAllNodesOf(treeItemCopy)) {
          treeNode.isOpen = false;
        }
      }

      return newTree;
    });
  };

  const addItemToNode = (node: ITreeNode, newItemType: ENodeType) => {
    setTree((tree) => {
      const newTree = structuredClone(tree);
      const treeItemCopy = findNodeById(newTree, node.id)!;
      treeItemCopy.isOpen = true;
      treeItemCopy.children.push({
        id: 'draft',
        type: newItemType,
        name: '',
        isOpen: false,
        children: []
      });

      return newTree;
    });
  };

  const moveItem = async (nodeId: string, targetId: string) => {
    const oldTree = getTree();
    const newTree = structuredClone(oldTree);
    const nodeToMove = findNodeById(newTree, nodeId)!;
    const oldParentFolder = findParent(newTree, nodeId)!;
    const newParentFolder = findNodeById(newTree, targetId)!;

    removeFromList(oldParentFolder.children, nodeToMove);
    newParentFolder.children.push(nodeToMove);

    sortChildren(newParentFolder);
    setTree(newTree);

    try {
      const response = await updateAsset(
        nodeToMove.id,
        getPathTo(newTree, nodeToMove.id),
        nodeToMove.name
      );

      store.dispatch(setList(response));
    } catch (e) {
      resetTreeFromRaw();
    }
  };

  const changeItemName = async (oldNode: ITreeNode, newName: string) => {
    if (oldNode.id === 'draft') {
      if (newName) {
        const newTree = structuredClone(getTree());
        const updatedNode = findNodeById(newTree, oldNode.id)!;
        updatedNode.name = newName;
        setTree(newTree);
        await createFileRequest(newTree, updatedNode);
      } else {
        setTree(removeFromTree(getTree(), oldNode.id));
      }

      return;
    }

    const newTree = structuredClone(getTree());
    const updatedNode = findNodeById(newTree, oldNode.id)!;
    updatedNode.name = newName;
    setTree(newTree);

    const updated = await updateAsset(
      updatedNode.id,
      getPathTo(newTree, updatedNode.id),
      updatedNode.name
    );

    store.dispatch(setList(updated));
  };

  const createFileRequest = async (root: ITreeNode, node: ITreeNode) => {
    try {
      if (node.type === ENodeType.FILE) {
        const emptyFile = new File([], node.name, { type: 'text/javascript' });

        const response = await addScriptFile(
          emptyFile,
          scriptDraft.sourceId || scriptDraft.draftId,
          getPathTo(root, node.id),
          scriptDraft.draftId
        );

        store.dispatch(addScript(response.content[0]));
      } else {
        const response = await addScriptFolder(
          scriptDraft.sourceId || scriptDraft.draftId,
          node.name,
          getPathTo(root, node.id),
          scriptDraft.draftId
        );
        store.dispatch(addScript(response.content[0]));
      }
    } catch (e) {
      resetTreeFromRaw();
    }
  };

  const removeItemRequest = async (nodeId: string) => {
    const nodeToRemove = findNodeById(getTree(), nodeId)!;
    const allNodes = getAllNodesOf(nodeToRemove);
    const tree = getTree();

    console.log(nodeToRemove);

    setTree(removeFromTree(tree, nodeId));

    try {
      await removeAsset({
        ids: allNodes.map((node) => node.id),
        draftId: scriptDraft.draftId,
        resourceId: scriptDraft.sourceId || scriptDraft.draftId,
        assetType: 'SCRIPT'
      });
      store.dispatch(removeScripts(allNodes.map((node) => node.id)));
    } catch (e) {
      resetTreeFromRaw();
    }
  };

  useEffect(() => {
    setHeight(window.innerWidth);
  }, []);

  return (
    <Grid
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateRows: '52px 1fr'
      }}
    >
      <Stack
        sx={{
          padding: '14px 0 4px 0',
          position: 'absolute'
        }}
        flexDirection={'row'}
        gap={'4px'}
      >
        <TabMUIButton
          selected={sidebarMode === 'Current Script'}
          onClick={() => setSidebarMode('Current Script')}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Current Script
          </TypographyMontserrat500>
        </TabMUIButton>
      </Stack>
      <Resizable
        style={{
          border: '1px solid transparent',
          width: width + 'px',
          height: height,
          zIndex: 5,
          backgroundColor: 'transparent',
          marginTop: '50px'
        }}
        size={{
          width,
          height
        }}
        onResize={(event, direction, ref, d) => {
          setWidth(width + d.width);
        }}
        minWidth={342}
        minHeight={height}
        maxWidth={502}
        maxHeight={height}
        enable={{
          top: false,
          topRight: false
        }}
      >
        <Stack
          sx={{
            width: '100%',
            height: '100%',
            flexDirection: 'column',
            gap: '12px',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            borderRight: '1px solid rgba(255, 255, 255, 0.15)',
            marginBottom: '-10px',
            padding: '14px 22px',
            boxSizing: 'border-box'
          }}
        >
          {sidebarMode === 'Current Script' && (
            <Stack
              sx={{
                flexDirection: 'column',
                gap: '12px',
                height: '100%'
              }}
            >
              <Stack
                flexDirection={'row'}
                sx={{
                  justifyContent: 'start',
                  alignItems: 'center',
                  gap: '14px'
                }}
              >
                <IconButtonWithoutBackground
                  onClick={() => {
                    addItemToNode(getTree(), ENodeType.FILE);
                  }}
                >
                  <FileIcon />
                </IconButtonWithoutBackground>

                <IconButtonWithoutBackground
                  onClick={() => {
                    addItemToNode(getTree(), ENodeType.FOLDER);
                  }}
                >
                  <FolderIcon />
                </IconButtonWithoutBackground>

                <label
                  htmlFor='jsFile'
                  style={{ cursor: 'pointer' }}
                >
                  <PlusIcon />
                </label>

                <input
                  style={{ display: 'none' }}
                  onChange={handleFileInputChange}
                  type='file'
                  id='jsFile'
                  name='jsFile'
                  accept='image/*, text/*'
                />
              </Stack>
              <div
                style={{
                  height: '100%'
                }}
              >
                <ButtonList
                  tree={getTree()}
                  setTree={setTree}
                  toggleFolder={toggleFolder}
                  addItemToNode={addItemToNode}
                  changeItemName={changeItemName}
                  moveItem={moveItem}
                  removeItem={removeItemRequest}
                  setCurrentId={setCurrentId}
                  currentId={currentId}
                />
              </div>
            </Stack>
          )}

          {sidebarMode === 'Library' && <LibraryList libraryList={library} />}
          {sidebarMode === 'Other' && <LibraryList libraryList={otherList} />}
        </Stack>
      </Resizable>
    </Grid>
  );
};
