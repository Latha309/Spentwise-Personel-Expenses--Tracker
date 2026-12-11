
import axios from "axios";

const API = axios.create({
  baseURL: "https://spentwise-personel-expenses-tracker.onrender.com/api"
});

export default API;
