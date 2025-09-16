// src/ImageGallery/ImageCard.jsx
const ImageCard = ({ image, onClick }) => {
  return (
    <div onClick={() => onClick(image)} style={{ cursor: "pointer" }}>
      <img
        src={image.urls.small}
        alt={image.alt_description || "Unsplash Image"}
        width="300"
        height="200"
        style={{ borderRadius: "8px" }}
      />
    </div>
  );
};

export default ImageCard;
