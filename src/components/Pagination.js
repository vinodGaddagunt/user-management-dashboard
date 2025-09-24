import React from "react";

const Pagination = ({
  totalUsers,
  usersPerPage,
  setUsersPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalUsers / usersPerPage) || 1;
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  return (
    <div className="pagination">
      {/* Users per page */}
      <div className="users-per-page">
        <label>Users per page:</label>
        <select
          value={usersPerPage}
          onChange={(e) => setUsersPerPage(Number(e.target.value))}
        >
          {[10, 25, 50, 100].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      {/* Pagination buttons */}
      <div className="page-buttons">
        <button
          onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {pageNumbers.map((num) => (
          <button
            key={num}
            className={currentPage === num ? "active" : ""}
            onClick={() => setCurrentPage(num)}
          >
            {num}
          </button>
        ))}

        <button
          onClick={() =>
            currentPage < totalPages && setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
