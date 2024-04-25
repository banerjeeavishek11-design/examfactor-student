import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { refresh } from 'react-native-app-auth';
import { config } from '../utils/auth.config';
import { refreshToken } from './loginService';
// Create an instance of Axios with custom configuration (optional)
//
const api = axios.create({
  timeout: 200000, // Request timeout in milliseconds
});

// Add a request interceptor
// api.interceptors.request.use(
//   (config) => {
//     // You can modify the request config here, such as adding headers
//     // For example, adding an authentication token if you have one:
//     const accessToken = AsyncStorage.getItem("accessToken");
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }
//     config.headers["Content-Type"] = "application/json";
//     return config;
//   },
//   (error) => {
//     // Handle request errors here
//     return Promise.reject(error);
//   }
// );

// Add a response interceptor
let isRefreshing = false;
let refreshPromise = null;

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    // console.log("original req: ",originalRequest);
    // console.log('token error', error);
    if (error?.response?.status === 401 && !originalRequest.retry) {
      originalRequest.retry = true;
      // Check if there's already a refreshPromise ongoing
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const rt = await AsyncStorage.getItem('refreshToken');
          const accessToken = await AsyncStorage.getItem('accessToken');

          const result = await refreshToken(rt, accessToken);
          console.log('refresh: ', result);
          await AsyncStorage.setItem('accessToken', result.data.access_token);
          await AsyncStorage.setItem('refreshToken', result.data.refresh_token);

          // Set the new token in the originalRequest header
          originalRequest.headers.Authorization = `Bearer ${result.data.access_token}`;
          // Retry the original request with the new token
          return axios(originalRequest);
        } catch (err) {
          // Handle refresh token error or redirect to login
          // console.log('refresh token error', err);
          return Promise.reject(err);
        } finally {
          // Reset the refreshing state and resolve the promise
          isRefreshing = false;
          refreshPromise = null;
        }
      } else {
        // If there's an ongoing refresh, wait for it to finish
        if (!refreshPromise) {
          refreshPromise = new Promise((resolve) => {
            const interval = setInterval(() => {
              if (!isRefreshing) {
                clearInterval(interval);
                resolve();
              }
            }, 100);
          });
        }

        await refreshPromise;

        // Set the new token in the originalRequest header
        originalRequest.headers.Authorization = `Bearer ${await AsyncStorage.getItem(
          'accessToken'
        )}`;

        // Retry the original request with the new token after waiting
        return axios(originalRequest);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
