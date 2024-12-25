import { FileIcon } from "@/assets/icons";
import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import PythonFileIcon from "@/public/icons/scriptsLibrary/PythonFile.icon";
import CssIcon from "@/public/icons/widgetEditor/Css.icon";
import HtmlIcon from "@/public/icons/widgetEditor/Html.icon";
import JavascriptIcon from "@/public/icons/widgetEditor/Javascript.icon";
import { TxtIcon } from "@/public/icons/widgetEditor/Txt.icon";
import { YellowFolderIcon } from "@/public/icons/YellowFolder.ion";
import { ENodeType, INode } from "@/src/components";
import { mimeTypes } from "@/src/helpers/mimeTypes";
import { useBackdropClick } from "@/src/hooks/useBackdropClick";
import { combine } from "@atlaskit/pragmatic-drag-and-drop/combine";
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { pointerOutsideOfPreview } from "@atlaskit/pragmatic-drag-and-drop/element/pointer-outside-of-preview";
import { setCustomNativeDragPreview } from "@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview";
import { Menu, MenuItem } from "@mui/material";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ITreeNode } from "../../treeUtils";
import styles from "./ButtonListItem.module.css";

export interface ButtonListItemProps {
  transformed: ITreeNode;
  depth: number;
  rootNode: ITreeNode;
  toggleFolder: (folder: ITreeNode) => void;
  addItemToNode: (node: ITreeNode, newItemType: ENodeType) => void;
  changeItemName: (node: ITreeNode, newName: string) => void;
  removeItem: (nodeId: string) => void;
  setCurrentId: (value: string) => void;
  currentId: string;
  getItemById: (id: string) => INode;
}

const ItemPreview = ({ type, name }: ITreeNode) => {
  return (
    <div className={styles.item_preview}>
      {type === ENodeType.FOLDER ? <YellowFolderIcon /> : <PythonFileIcon />}

      {name}
    </div>
  );
};

export const ButtonListItem = ({
  transformed,
  depth,
  rootNode,
  toggleFolder,
  addItemToNode,
  changeItemName,
  removeItem,
  setCurrentId,
  currentId,
  getItemById,
}: ButtonListItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const dragHandleRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [iAmHovered, setIamHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNameEditing, setIsNameEditing] = useState(
    transformed.id === "draft",
  );
  const [iAmDragging, setIAmDragging] = useState(false);
  const [editedItemName, setEditedItemName] = useState(transformed.name);

  useEffect(() => {
    if (transformed.type === ENodeType.FOLDER && iAmHovered) {
      const timoutId = setTimeout(() => {
        if (!transformed.isOpen) {
          toggleFolder(transformed);
        }
      }, 500);

      return () => {
        clearTimeout(timoutId);
      };
    }

    return () => {};
  }, [transformed.id, iAmHovered]);

  const toggleItemMenu = () => {
    setIsMenuOpen((isOpen) => !isOpen);
  };

  const addScript = () => {
    addItemToNode(transformed, ENodeType.FILE);
  };
  const addFolder = () => {
    addItemToNode(transformed, ENodeType.FOLDER);
  };

  const renameItem = () => {
    setIsNameEditing(true);
  };

  useBackdropClick(
    nameInputRef,
    () => {
      setIsNameEditing(false);
      changeItemName(transformed, editedItemName);
    },
    isNameEditing,
  );

  useEffect(() => {
    setEditedItemName(transformed.name);
  }, [transformed.name]);

  useEffect(() => {
    if (!itemRef.current || !dragHandleRef.current) {
      return;
    }

    return combine(
      dropTargetForElements({
        element: itemRef.current,
        getData: () => {
          return {
            id: transformed.id,
            targetName: transformed.name,
            type: transformed.type,
          };
        },
        onDragLeave: () => {
          setIamHovered(false);
        },
        onDrop: () => {
          // cancelExpand();
        },
        onDragEnter: ({ source }) => {
          if (source.data.id !== transformed.id) {
            setIamHovered(true);
          }
        },
      }),
      draggable({
        element: itemRef.current,
        dragHandle: dragHandleRef.current,
        canDrag: () => transformed.id !== "draft",
        getInitialData: () => ({
          id: transformed.id,
          type: transformed.type,
        }),
        onDragStart: () => {
          setIAmDragging(true);
        },
        onDrop: () => {
          setIAmDragging(false);
        },
        onGenerateDragPreview: ({ nativeSetDragImage }) => {
          setCustomNativeDragPreview({
            getOffset: pointerOutsideOfPreview({
              x: "10px",
              y: "0px",
            }),
            render: ({ container }) => {
              const component = createRoot(container);
              component.render(<ItemPreview {...transformed} />);
              return () => component.unmount();
            },
            nativeSetDragImage,
          });
        },
      }),
      monitorForElements({
        canMonitor: () => transformed.type === ENodeType.FOLDER,
      }),
    );
  }, [itemRef, dragHandleRef]);

  const getFileIcon = (file: INode) => {
    const extension = mimeTypes.getExtension(file?.contentType || "");
    switch (extension) {
      case "js":
        return <JavascriptIcon />;
      case "css":
        return <CssIcon />;
      case "html":
        return <HtmlIcon />;
      case "py":
        return <PythonFileIcon />;
      case "txt":
        return <TxtIcon />;
      default:
        return <FileIcon />;
    }
  };

  return (
    <div className={styles.folder} ref={itemRef}>
      {transformed.id !== "root" && (
        <div
          className={styles.item}
          ref={dragHandleRef}
          onContextMenu={(e) => {
            e.preventDefault();
            setIsMenuOpen((isOpen) => !isOpen);
          }}
          onClick={() => {
            if (transformed.type === ENodeType.FOLDER) {
              toggleFolder(transformed);
            } else {
              setCurrentId(transformed.id);
            }
          }}
          style={{
            paddingLeft: depth * 20 + "px",
            backgroundColor: currentId == transformed.id ? "#3D3AB8" : "",
          }}
        >
          <div
            style={{
              width: "20px",
            }}
          >
            {!!transformed.children.length &&
              transformed.type === ENodeType.FOLDER &&
              (transformed.isOpen ? <ArrowUpIcon /> : <ArrowRightIcon />)}
          </div>

          {transformed.type === ENodeType.FOLDER ? (
            <YellowFolderIcon />
          ) : (
            getFileIcon(getItemById(transformed.id))
          )}
          {isNameEditing ? (
            <input
              autoFocus
              className={styles.name_input}
              ref={nameInputRef}
              value={editedItemName}
              onChange={(e) => {
                setEditedItemName(e.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setIsNameEditing(false);
                  changeItemName(transformed, editedItemName);
                }
              }}
            />
          ) : (
            <span> {transformed.name}</span>
          )}
        </div>
      )}

      <Menu
        onClose={() => {
          setIsMenuOpen(false);
        }}
        open={isMenuOpen}
        aria-hidden={false}
        anchorEl={dragHandleRef.current}
        style={{ backgroundColor: "transparent" }}
        classes={{
          list: styles.menu_list,
          paper: styles.menu_list__paper,
        }}
        transformOrigin={{
          horizontal: "left",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "left",
          vertical: "bottom",
        }}
      >
        {transformed.type === ENodeType.FOLDER && (
          <MenuItem
            className={styles.menu_item}
            onClick={() => {
              toggleItemMenu();
              addScript();
            }}
          >
            Add script
          </MenuItem>
        )}

        {transformed.type === ENodeType.FOLDER && (
          <MenuItem
            className={styles.menu_item}
            onClick={() => {
              toggleItemMenu();
              addFolder();
            }}
          >
            Add folder
          </MenuItem>
        )}

        <MenuItem
          className={styles.menu_item}
          onClick={() => {
            toggleItemMenu();
            renameItem();
          }}
        >
          Rename
        </MenuItem>

        <MenuItem
          className={styles.menu_item}
          onClick={() => {
            toggleItemMenu();
            removeItem(transformed.id);
          }}
        >
          Remove
        </MenuItem>
      </Menu>

      {transformed.type === ENodeType.FOLDER && (
        <Collapse
          in={transformed.isOpen && !iAmDragging}
          timeout="auto"
          sx={{
            pt: 0,
            pb: 0,
            "& nav": {
              p: 0,
            },
          }}
        >
          <List
            disablePadding
            sx={{
              pt: 0,
              pb: 0,
            }}
          >
            {transformed.children?.map((item, newIndex) => {
              return (
                <div className={classNames(styles.folder)} key={item.id}>
                  <ButtonListItem
                    key={transformed.id}
                    transformed={item}
                    depth={depth + 1}
                    toggleFolder={toggleFolder}
                    rootNode={rootNode}
                    addItemToNode={addItemToNode}
                    changeItemName={changeItemName}
                    removeItem={removeItem}
                    currentId={currentId}
                    setCurrentId={setCurrentId}
                    getItemById={getItemById}
                  />
                </div>
              );
            })}
          </List>
        </Collapse>
      )}
    </div>
  );
};
