import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => {
    return accessToken;
};

// export const setAccessToken = (token) => {
//   if (token) {
//     localStorage.setItem("accessToken", token);
//     axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//   } else {
//     localStorage.removeItem("accessToken");
//     delete axiosInstance.defaults.headers.common["Authorization"];
//   }
// };

// export const getAccessToken = () => {
//   return localStorage.getItem("accessToken");
// };


// const existingToken = getAccessToken();
// if (existingToken) {
//   axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${existingToken}`;
// }

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } 
    // else {
    //   console.log("📤 Sending request WITHOUT token:", config.url);
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired access tokens
// axiosInstance.interceptors.response.use(
//     (response) => response,
//     async (error) => {
//         const originalRequest = error.config;
        
//         // CRITICAL: Don't retry /auth/refresh or /auth/login or /auth/register
//         const isAuthEndpoint = originalRequest.url?.includes('/auth/refresh') || 
//                                originalRequest.url?.includes('/auth/login') ||
//                                originalRequest.url?.includes('/auth/register');
        
//         // If access token expired and we haven't retried yet and it's not an auth endpoint
//         if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
//             originalRequest._retry = true;
            
//             try {
//                 // Get new access token using refresh token
//                 const res = await axios.post(
//                     `${axiosInstance.defaults.baseURL}/auth/refresh`,
//                     {},
//                     { withCredentials: true }
//                 );
                
//                 const newAccessToken = res.data.accessToken;
//                 setAccessToken(newAccessToken);
                
//                 // Retry original request with new token
//                 originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
//                 return axiosInstance(originalRequest);
//             } catch (refreshError) {
//                 // Refresh token expired or invalid - clear token and DON'T redirect on public pages
//                 setAccessToken(null);
                
//                 // Only redirect if user was on a protected page
//                 const currentPath = window.location.pathname;
//                 const publicPaths = ['/login', '/register', '/'];
                
//                 if (!publicPaths.includes(currentPath)) {
//                     window.location.href = "/login";
//                 }
                
//                 return Promise.reject(refreshError);
//             }
//         }
        
//         return Promise.reject(error);
//     }
// );