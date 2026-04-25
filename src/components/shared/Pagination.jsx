const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex gap-2 justify-center items-center mt-8 text-base">
      <button
        className={`px-6 py-2 mx-1 rounded-full ${
          currentPage === 1
            ? "bg-footerBackground text-neutral3"
            : "border border-primary text-primary"
        }`}
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          className={`px-4 py-2 mx-1 rounded-full ${
            currentPage === index + 1
              ? "bg-accent1 text-white"
              : "bg-gray-700 text-gray-400"
          }`}
          onClick={() => onPageChange(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button
        className={`px-6 py-2 mx-1 rounded-full ${
          currentPage === totalPages
            ? "bg-footerBackground text-neutral3"
            : "border border-primary text-primary"
        }`}
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
