import { ENodeType, INode } from "@/src/components";

export interface ITreeNode {
  id: string;
  name: string;
  type: ENodeType;
  isOpen: boolean;
  children: ITreeNode[];
}

interface hasName {
  name: string;
}

const sortNodesByName = (nodes: hasName[]) => {
  nodes.sort((a, b) => {
    if (a.name > b.name) {
      return 1;
    }
    if (a.name < b.name) {
      return -1;
    }
    return 0;
  });
};

// export function buildTree(list: INode[]): ITreeNode {
//   const clonedList = [...list];
//   sortNodesByName(clonedList);
//   const folders = clonedList.filter((node) => node.type === "FOLDER");
//   const items = clonedList.filter((node) => node.type !== "FOLDER");

//   const nodes = [...folders, ...items];

//   const root: ITreeNode = {
//     id: "root",
//     name: "",
//     type: ENodeType.FOLDER,
//     isOpen: true,
//     children: [],
//   };

//   let i = 0;

//   while (nodes.length) {
//     if (i >= nodes.length) {
//       i = 0;
//     }

//     const node = nodes[i];

//     if (node.path === "/") {
//       root.children.push({
//         type: node.type,
//         id: node.id,
//         name: node.name,
//         isOpen: false,
//         children: [],
//       });
//       sortChildren(root);

//       removeFromList(nodes, node);
//     } else {
//       for (let parent of getAllNodesOf(root)) {
//         const parentPath = getPathTo(root, parent.id) + parent.name + "/";

//         if (node.path === parentPath) {
//           parent.children.push({
//             type: node.type,
//             id: node.id,
//             name: node.name,
//             isOpen: false,
//             children: [],
//           });

//           sortChildren(parent);

//           removeFromList(nodes, node);

//           break;
//         }
//       }
//     }

//     i++;
//   }

//   return root;
// }

export function buildTree(list: INode[]): ITreeNode {
  const clonedList = [...list];
  sortNodesByName(clonedList);

  const root: ITreeNode = {
    id: "root",
    name: "",
    type: ENodeType.FOLDER,
    isOpen: true,
    children: [],
  };

  const nodesMap = new Map<string, ITreeNode>();
  nodesMap.set(root.id, root);

  for (const node of clonedList) {
    nodesMap.set(node.id, {
      id: node.id,
      name: node.name,
      type: node.type,
      isOpen: false,
      children: [],
    });
  }

  for (const node of clonedList) {
    const treeNode = nodesMap.get(node.id)!;

    if (node.path === "/") {
      root.children.push(treeNode);
    } else {
      const parentPathParts = node.path.split("/").filter(Boolean);
      const parentName = parentPathParts.pop()!;
      const parentNode =
        Array.from(nodesMap.values()).find(
          (n) => n.name === parentName && n.type === ENodeType.FOLDER,
        ) || root;

      parentNode.children.push(treeNode);
    }
  }

  const sortRecursively = (node: ITreeNode) => {
    sortChildren(node);
    node.children.forEach(sortRecursively);
  };
  sortRecursively(root);

  return root;
}

export function removeFromList<T>(list: T[], item: T) {
  list.splice(list.indexOf(item), 1);
}

export const pathToNode = (
  root: ITreeNode,
  target: ITreeNode,
  path: ITreeNode[] = [],
): ITreeNode[] => {
  if (root.id === target.id) {
    return [...path, root];
  }
  if (!root.children) {
    return [];
  }

  for (let child of root.children) {
    const childResult = pathToNode(child, target, [...path, root]);

    if (childResult.length) {
      return childResult;
    }
  }

  return [];
};

export const sortChildren = (node: ITreeNode) => {
  const folders = node.children.filter((c) => c.type === ENodeType.FOLDER);
  const files = node.children.filter((c) => c.type === ENodeType.FILE);
  sortNodesByName(folders);
  sortNodesByName(files);
  node.children = [...folders, ...files];
};

export const getAllNodesOf = (node: ITreeNode): ITreeNode[] => {
  return [node, ...node.children.flatMap((c) => getAllNodesOf(c))];
};

export const findNodeById = (
  root: ITreeNode,
  id: string,
): ITreeNode | undefined => {
  if (root.id === id) {
    return root;
  }

  for (let child of root.children) {
    const result = findNodeById(child, id);

    if (result) {
      return result;
    }
  }

  return undefined;
};
export const findParent = (tree: ITreeNode, id: string): ITreeNode => {
  const target = findNodeById(tree, id)!;
  const path = pathToNode(tree, target);

  return path.at(-2)!;
};

export const removeFromTree = (oldTree: ITreeNode, id: string) => {
  const tree = structuredClone(oldTree);
  const target = findNodeById(tree, id)!;
  const targetFolder = findParent(tree, id);

  targetFolder.children.splice(targetFolder.children.indexOf(target), 1);

  return tree;
};

export const replaceNode = (
  tree: ITreeNode,
  id: string,
  replacement: ITreeNode,
): ITreeNode => {
  const newTree = structuredClone(tree);
  const parent = findParent(newTree, id);
  const nodeToReplace = findNodeById(newTree, id)!;

  parent.children[parent.children.indexOf(nodeToReplace)] = replacement;

  return newTree;
};

export const getPathTo = (root: ITreeNode, id: string): string => {
  const withoutSelf = pathToNode(root, findNodeById(root, id)!).slice(0, -1);
  return [...withoutSelf.map((n) => n.name), ""].join("/");
};

export const synchronizeTrees = (oldTree: ITreeNode, newTree: ITreeNode) => {
  const newTreeNodes = getAllNodesOf(newTree);
  const oldTreeNodes = getAllNodesOf(oldTree);

  for (const newTreeNode of newTreeNodes) {
    const oldNode = oldTreeNodes.find((node) => node.id === newTreeNode.id);
    if (oldNode) {
      newTreeNode.isOpen = oldNode?.isOpen || false;
    }
  }

  return newTree;
};
