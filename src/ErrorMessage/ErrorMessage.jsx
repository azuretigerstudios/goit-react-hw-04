// src/assets/ErrorMessage/ErrorMessage.jsx
const ErrorMessage = ({ message }) => {
  return (
    <div style={{ color: "red", textAlign: "center", marginTop: "20px" }}>
      <p>{message || "Something went wrong. Please try again."}</p>
    </div>
  );
};

export default ErrorMessage;
