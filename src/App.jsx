// src/App.jsx
import { useState, useEffect } from "react";
import SearchBar from "./SearchBar/SearchBar";
import ImageGallery from "./ImageGallery/ImageGallery";
import Loader from "./Loader/Loader";
import ErrorMessage from "./ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./ImageModal/ImageModal";
import { fetchImages } from "./services/Api";

const App = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    if (!query) return;

    const loadImages = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchImages(query, page);

        if (page === 1) {
          setImages(data.results);
        } else {
          setImages((prev) => [...prev, ...data.results]);
        }

        setHasMore(data.total_pages > page);
      } catch (err) {
        if (err.response) {
          // Server responded with an error
          setError(
            `Error ${err.response.status}: ${err.response.data.errors?.[0] || "Failed to fetch images"}`
          );
        } else if (err.request) {
          // No response from server
          setError("No response from server. Check your internet connection.");
        } else {
          // Other errors
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, [query, page]);

  const handleSearch = (newQuery) => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
    setImages([]);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <SearchBar onSubmit={handleSearch} />

      {error && <ErrorMessage message={error} />}

      <ImageGallery images={images} onImageClick={handleImageClick} />

      {loading && <Loader />}

      {!loading && hasMore && images.length > 0 && (
        <LoadMoreBtn onClick={handleLoadMore} />
      )}

      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onClose={handleCloseModal}
          image={selectedImage}
        />
      )}
    </div>
  );
};

export default App;
