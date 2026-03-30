import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001",
});

export const getCats = (tags = "", skip = 0, limit = 10) => {
  return API.get("/cats", {
    params: { tags, skip, limit },
  });
};

export const getCatImage = (id) => {
  return `http://localhost:3001/cat/${id}`;
};

export const addFavorite = (id) => {
  return API.post(`/favorites/${id}`);
};

export const getFavorites = () => {
  return API.get("/favorites");
};