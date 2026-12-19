export const initialNodes = {
  root: {
    id: "root",
    name: "Explorer",
    isFolder: true,
    parent: null,
    children: ["public", "src", "package"],
    disableDelete: true,
  },

  public: {
    id: "public",
    name: "public",
    isFolder: true,
    parent: "root",
    children: ["hello", "hi"],
  },

  hello: {
    id: "hello",
    name: "hello.js",
    isFolder: false,
    parent: "public",
    children: [],
  },

  hi: {
    id: "hi",
    name: "hi.js",
    isFolder: false,
    parent: "public",
    children: [],
  },

  src: {
    id: "src",
    name: "src",
    isFolder: true,
    parent: "root",
    children: [],
  },

  package: {
    id: "package",
    name: "package.json",
    isFolder: false,
    parent: "root",
    children: [],
  },
};