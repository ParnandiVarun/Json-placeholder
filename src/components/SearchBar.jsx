export const SearchBar = ({ search, setSearch }) => (
  <input
    placeholder="Search..."
    value={search}
    style={{ margin: "0 5px 12px 0", padding: "8px 12px", width: "200px" }}
    onChange={(e) => setSearch(e.target.value)}
  />
);
