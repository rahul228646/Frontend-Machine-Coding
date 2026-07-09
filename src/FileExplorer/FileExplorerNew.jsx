import React, {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { fileData } from "./Data";

const updateTree = (nodes, id, updater) => {
  let changed = false;

  const result = nodes.map((node) => {
    if (node.id === id) {
      changed = true;
      return updater(node);
    }

    if (node.children?.length) {
      const updatedChildren = updateTree(node.children, id, updater);

      if (updatedChildren !== node.children) {
        changed = true;
        return {
          ...node,
          children: updatedChildren,
        };
      }
    }

    return node;
  });

  return changed ? result : nodes;
};

const deleteFromTree = (nodes, id) => {
  let changed = false;

  const result = [];

  for (const node of nodes) {
    if (node.id === id) {
      changed = true;
      continue;
    }

    let newNode = node;

    if (node.children?.length) {
      const children = deleteFromTree(node.children, id);

      if (children !== node.children) {
        changed = true;
        newNode = {
          ...node,
          children,
        };
      }
    }

    result.push(newNode);
  }

  return changed ? result : nodes;
};

const FileComponent = memo(
  ({
    file,
    expanded,
    toggleExpand,
    addFile,
    deleteFile,
  }) => {
    const [showInput, setShowInput] = useState(false);
    const [fileName, setFileName] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
      if (showInput) {
        inputRef.current?.focus();
      }
    }, [showInput]);

    const handleClick = (e) => {
      const action = e.target.dataset.action;

      switch (action) {
        case "expand":
          toggleExpand(file.id);
          break;

        case "add":
          toggleExpand(file.id, true);
          setShowInput(true);
          break;

        case "delete":
          deleteFile(file.id);
          break;

        default:
          break;
      }
    };

    const handleSubmit = (e) => {
      if (e.key !== "Enter") return;

      if (!fileName.trim()) return;

      addFile(file.id, fileName.trim());

      setFileName("");
      setShowInput(false);
    };

    return (
      <>
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={handleClick}
        >
          {file.isFolder && (
            <span data-action="expand">
              {expanded ? "📂" : "📁"}
            </span>
          )}

          <span>{file.name}</span>

          {file.isFolder && (
            <button data-action="add">+</button>
          )}

          {!file.disableDelete && (
            <button data-action="delete">-</button>
          )}
        </div>

        {showInput && (
          <input
            ref={inputRef}
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            onKeyDown={handleSubmit}
          />
        )}
      </>
    );
  }
);

const List = memo(
  ({
    list,
    expanded,
    toggleExpand,
    addFile,
    deleteFile,
  }) => {
    return (
      <>
        {list.map((item) => (
          <div
            key={item.id}
            style={{ paddingLeft: 20 }}
          >
            <FileComponent
              file={item}
              expanded={!!expanded[item.id]}
              toggleExpand={toggleExpand}
              addFile={addFile}
              deleteFile={deleteFile}
            />

            {expanded[item.id] && item.children?.length > 0 && (
              <List
                list={item.children}
                expanded={expanded}
                toggleExpand={toggleExpand}
                addFile={addFile}
                deleteFile={deleteFile}
              />
            )}
          </div>
        ))}
      </>
    );
  }
);

export default function FileExplorer() {
  const [tree, setTree] = useState(fileData);

  const [expanded, setExpanded] = useState({});

  const toggleExpand = useCallback((id, value) => {
    setExpanded((prev) => ({
      ...prev,
      [id]:
        value === undefined
          ? !prev[id]
          : value,
    }));
  }, []);

  const addFile = useCallback((id, name) => {
    setTree((prev) =>
      updateTree(prev, id, (node) => ({
        ...node,
        children: [
          ...(node.children || []),
          {
            id: crypto.randomUUID(),
            name,
            isFolder: true,
            children: [],
          },
        ],
      }))
    );
  }, []);

  const deleteFile = useCallback((id) => {
    setTree((prev) => deleteFromTree(prev, id));
  }, []);

  return (
    <List
      list={tree}
      expanded={expanded}
      toggleExpand={toggleExpand}
      addFile={addFile}
      deleteFile={deleteFile}
    />
  );
}