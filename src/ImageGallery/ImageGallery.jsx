// src/ImageGallery/ImageGallery.jsx
import ImageCard from "./ImageCard";

const ImageGallery = ({ images, onImageClick }) => {
  if (!images || images.length === 0) {
    return null; // don't render anything if no images
  }

  return (
    <ul style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
      gap: "16px", 
      listStyle: "none", 
      padding: 0 
    }}>
      {images.map((image) => (
        <li key={image.id}>
          <ImageCard image={image} onClick={onImageClick} />
        </li>
      ))}
    </ul>
  );
};

export default ImageGallery;
