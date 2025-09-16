// src/LoadMoreBtn/LoadMoreBtn.jsx
const LoadMoreBtn = ({ onClick }) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      <button
        onClick={onClick}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Load More
      </button>
    </div>
  );
};

export default LoadMoreBtn;
