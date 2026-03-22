import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import { CardGrid } from "../components/CardGrid";
import { SearchBar } from "../components/SearchBar";
import { SortFilter } from "../components/SortFilter";
import { Pagination } from "../components/Pagination";

export const Albums = () => {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/albums",
  );

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const debounced = useDebounce(search);

  const filtered = data.filter((u) =>
    u.title.toLowerCase().includes(debounced.toLowerCase()),
  );

  const sorted = [...filtered].sort((a, b) =>
    sortOrder === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title),
  );

  const paginated = sorted.slice((page - 1) * 6, page * 6);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <SortFilter sortOrder={sortOrder} setSortOrder={setSortOrder} />
      <CardGrid data={paginated} />
      <Pagination page={page} setPage={setPage} total={sorted.length} />
    </div>
  );
};
