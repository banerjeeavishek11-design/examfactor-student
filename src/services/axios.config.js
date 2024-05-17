/* eslint-disable prettier/prettier */
import axios from 'axios';
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../utils/error-toast-API';
import { host } from '../environment/Environment';
import { refreshToken } from './loginService';
import { CommonActions } from '@react-navigation/native';

const storage = new MMKV();
const api = axios.create();

const getAccessToken = () => {
  const accessToken = storage.getString('access_token');
  const refresh = storage.getString('refresh_token');

  /* console.log('accessToken',accessToken);
  console.log('refresh', refresh); */
  return { accessToken, refresh };
};

let navigationRef;

export const setNavigationReference = (ref) => {
  navigationRef = ref;
};

export const resetToLogin = () => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  }
};

api.interceptors.request.use(
  (config) => {
    const { accessToken } = getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      config.headers['Content-Type'] = 'application/json';
      config.headers.Host = host;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    /* console.log('response :::: ', response.config.url);
    console.log(JSON.stringify(response?.data,1,1)); */
    return response;
  },
  async (error) => {
    console.log('error :::: ', error?.response);
    if (error?.response && error.response?.status === 401) {
      const { refresh } = getAccessToken();
      try {
        console.log('refresh token will be utilized :::: ', refresh);
        const rfData = await refreshToken({ refreshToken: refresh });
        console.log('rfData :::: ', rfData);
        if (rfData && rfData?.status === 200 && rfData?.data) {
          console.log('rfData :::: ', rfData.data);
          storage.set('access_token', rfData.data.access_token);
          storage.set('refresh_token', rfData.data.refresh_token);

          error.config.headers.Authorization = `Bearer ${rfData.data.access_token}`;
          const res = await axios.request(error.config);
          return res;
        }

        throw new Error('Refresh token error');
      } catch (ex) {
        console.log('ex :::: ', ex);
        storage.clearAll();
        notifyMessage('Token Expired, Login required');
        setTimeout(() => {
          resetToLogin();
        }, 100);
        return Promise.reject(error);
      }
    } else {
      return Promise.reject(error);
    }
  }
);

export default api;
