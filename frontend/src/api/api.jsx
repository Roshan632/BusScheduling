// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:3000", // your backend
// });

// // Add JWT token to headers if exists
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = token;
//   }
//   return config;
// });

// export default api;


import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

// ✅ FIX: add Bearer prefix
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
