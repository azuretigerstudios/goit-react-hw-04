// src/ImageModal/ImageModal.jsx
import Modal from "react-modal";
import { useEffect } from "react";

// Bind modal to #root (the Vite React root element)
Modal.setAppElement("#root");

const ImageModal = ({ isOpen, onClose, image }) => {
  // Close modal on ESC key (react-modal already handles this, but we add safety)
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!image) return null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose} // closes when clicking outside or pressing ESC
      contentLabel="Image Modal"
      style={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        },
        content: {
          position: "relative",
          inset: "auto",
          border: "none",
          background: "transparent",
          padding: 0,
          overflow: "hidden",
          maxWidth: "90vw",
          maxHeight: "90vh",
        },
      }}
    >
      <img
        src={image.urls.regular}
        alt={image.alt_description || "Unsplash Image"}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      />
    </Modal>
  );
};

export default ImageModal;
