import { debounce } from "../utils";

const DEBOUNCED_DELAY = 500;

const SearchBar = ({ onChange }) => {
  const debouncedSearch = debounce(onChange, DEBOUNCED_DELAY);
  return (
    <input
      placeholder="Search Products"
      onChange={(e) => {
        debouncedSearch(e.target.value);
      }}
    />
  );
};

export { SearchBar };
