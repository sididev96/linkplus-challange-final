export default function Pagination({ page, totalPages, onPage, rangeText }) {
  if (totalPages <= 1) return null;
  return (
    <div className="pagination">
      <button
        className="btn"
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
      >
        Prev
      </button>
      <span className="badge">
        Page {page} / {totalPages}
      </span>
      <button
        className="btn"
        onClick={() => onPage(page + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
      {rangeText && <span className="range-indicator">{rangeText}</span>}
    </div>
  );
}
