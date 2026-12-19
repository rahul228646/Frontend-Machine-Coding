import React, { useCallback, useState } from "react";
import TreeNode from "./TreeNode";
import { initialNodes } from "./data";
import { addNode, deleteNode, renameNode, moveNode } from "./utils";

export default function FileExplorerNormalized() {
  const [nodes, setNodes] = useState(initialNodes);

  const [expanded, setExpanded] = useState({
    root: true,
  });

  const toggle = useCallback((id, value) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: value ?? !prev[id],
    }));
  }, []);

  const addFolder = useCallback((parentId, name) => {
    setNodes((prev) => addNode(prev, parentId, name, true));
  }, []);

  const rename = useCallback((id, name) => {
    setNodes((prev) => renameNode(prev, id, name));
  }, []);

  const remove = useCallback((id) => {
    setNodes((prev) => deleteNode(prev, id));
  }, []);

  // Example:
  // move("public", "src")
  const move = useCallback((id, newParent) => {
    setNodes((prev) => moveNode(prev, id, newParent));
  }, []);

  return (
    <div
      style={{
        width: 500,
        margin: "40px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>File Explorer</h2>

      <TreeNode
        id="root"
        nodes={nodes}
        expanded={expanded}
        toggle={toggle}
        addFolder={addFolder}
        rename={rename}
        remove={remove}
      />
    </div>
  );
}
