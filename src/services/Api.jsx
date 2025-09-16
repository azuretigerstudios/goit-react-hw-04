// src/services/Api.jsx
import axios from "axios";

const ACCESS_KEY = "L6-16I-nIhqKUPAyNNOYT7b81FDezE05SPEcyGN_hj8"; // replace with your real key
const BASE_URL = "https://api.unsplash.com/search/photos";

export async function fetchImages(query, page = 1, perPage = 12) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        query,
        page,
        per_page: perPage,
        client_id: ACCESS_KEY,
      },
    });

    return response.data; // axios puts JSON in .data
  } catch (error) {
    console.error("Fetching images failed:", error);
    throw error;
  }
}
