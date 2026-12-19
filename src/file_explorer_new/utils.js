export function addNode(nodes, parentId, name, isFolder = true) {
  const id = crypto.randomUUID();

  return {
    ...nodes,

    [id]: {
      id,
      name,
      isFolder,
      parent: parentId,
      children: [],
    },

    [parentId]: {
      ...nodes[parentId],
      children: [...nodes[parentId].children, id],
    },
  };
}

export function renameNode(nodes, id, name) {
  return {
    ...nodes,
    [id]: {
      ...nodes[id],
      name,
    },
  };
}

function collectChildren(nodes, id, result = []) {
  result.push(id);

  nodes[id].children.forEach((child) =>
    collectChildren(nodes, child, result)
  );

  return result;
}

export function deleteNode(nodes, id) {
  const parent = nodes[id].parent;

  const ids = collectChildren(nodes, id);

  const copy = { ...nodes };

  ids.forEach((item) => delete copy[item]);

  copy[parent] = {
    ...copy[parent],
    children: copy[parent].children.filter((child) => child !== id),
  };

  return copy;
}

export function moveNode(nodes, id, newParentId) {
  const oldParent = nodes[id].parent;

  return {
    ...nodes,

    [id]: {
      ...nodes[id],
      parent: newParentId,
    },

    [oldParent]: {
      ...nodes[oldParent],
      children: nodes[oldParent].children.filter(
        (child) => child !== id
      ),
    },

    [newParentId]: {
      ...nodes[newParentId],
      children: [...nodes[newParentId].children, id],
    },
  };
}