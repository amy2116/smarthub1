import axios from "axios";

const API = axios.create({
  baseURL: "https://smarthub-backend-gykc.onrender.com/api",
});

export default API;