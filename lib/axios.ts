import axios from "axios";

const api = axios.create({
  baseURL: "http://helpsite.test:3002/",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
  withCredentials: false, // Enable if your API requires cookies for authentication
});

export default api;
