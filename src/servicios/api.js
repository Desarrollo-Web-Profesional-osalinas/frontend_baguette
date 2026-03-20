import axios from "axios";

const API = axios.create({
  baseURL: "https://backend-baguette-yrod.vercel.app/api/v1"
});

export default API;
