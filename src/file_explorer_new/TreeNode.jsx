import React, { memo, useState } from "react";

const TreeNode = memo(function TreeNode({
  id,
  nodes,
  expanded,
  toggle,
  addFolder,
  rename,
  remove,
}) {
  const node = nodes[id];

  const [showInput, setShowInput] = useState(false);
  const [showRename, setShowRename] = useState(false);
  const [value, setValue] = useState(node.name);

  const isExpanded = expanded[id];

  const handleAdd = () => {
    toggle(id, true);
    setShowInput(true);
    setValue("");
  };

  const handleRename = () => {
    setShowRename(true);
    setValue(node.name);
  };

  const submit = (e) => {
    if (e.key !== "Enter") return;

    const text = value.trim();

    if (!text) return;

    if (showInput) {
      addFolder(id, text);
      setShowInput(false);
      setValue("");
    }

    if (showRename) {
      rename(id, text);
      setShowRename(false);
    }
  };

  return (
    <div style={{ paddingLeft: 20 }}>
      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {node.isFolder && (
          <span onClick={() => toggle(id)}>{isExpanded ? "📂" : "📁"}</span>
        )}

        {!node.isFolder && <span>📄</span>}

        {!showRename ? (
          <span>{node.name}</span>
        ) : (
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={submit}
            onBlur={() => setShowRename(false)}
          />
        )}

        {node.isFolder && <button onClick={handleAdd}>+</button>}

        <button onClick={handleRename}>Rename</button>

        {!node.disableDelete && (
          <button onClick={() => remove(id)}>Delete</button>
        )}
      </div>

      {showInput && (
        <div style={{ paddingLeft: 20 }}>
          <input
            autoFocus
            placeholder="Folder name..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={submit}
            onBlur={() => setShowInput(false)}
          />
        </div>
      )}

      {node.isFolder &&
        isExpanded &&
        node.children.map((childId) => (
          <TreeNode
            key={childId}
            id={childId}
            nodes={nodes}
            expanded={expanded}
            toggle={toggle}
            addFolder={addFolder}
            rename={rename}
            remove={remove}
          />
        ))}
    </div>
  );
});

export default TreeNode ;
