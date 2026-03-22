export const Pagination = ({ page, setPage, total }) => (
  <div>
    <button onClick={() => setPage(page - 1)} disabled={page === 1}>
      Prev
    </button>
    <button onClick={() => setPage(page + 1)} disabled={page * 6 >= total}>
      Next
    </button>
  </div>
);
