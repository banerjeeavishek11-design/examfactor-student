/* eslint-disable no-console */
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
      config.headers['Content-Type'] = config.headers['Content-Type'] || 'application/json';
      config.headers.Host = host;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function generateCurlCommand(request) {
  try {
    const { url, method, headers, data: _bodyInit } = request;
    const body = JSON.parse(_bodyInit);

    // console.log({ url, method, headers, body });

    let curlCommand = `curl -X ${method} \\\n`;
    for (const [headerName, headerValue] of Object.entries(headers.map)) {
      curlCommand += `  -H "${headerName}: ${headerValue}" \\\n`;
    }
    if (method === 'post' || (method === 'put' && body && Object.keys(body).length > 0)) {
      const jsonBody = JSON.stringify(body);
      curlCommand += `  -d '${jsonBody}' \\\n`;
    }
    curlCommand += `  ${url}`;
    return curlCommand;
  } catch (err) {
    // console.log(err);
    return '';
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function prepareCurlRequestFromAxiosError(errorResponse) {
  const { method, url, headers, data, params } = errorResponse.config;

  // Initialize cURL command
  let curlCommand = `curl -X ${method.toUpperCase()} '${url}'`;

  // Append headers
  for (const header in headers) {
    curlCommand += ` -H '${header}: ${headers[header]}'`;
  }

  // Append data (only for POST, PUT, PATCH methods)
  if (['post', 'put', 'patch'].includes(method.toLowerCase())) {
    curlCommand += ` -d '${data}'`;
  }

  // Append query parameters to the URL (if any)
  if (params) {
    const queryParams = new URLSearchParams(params).toString();
    curlCommand = curlCommand.replace(url, `${url}?${queryParams}`);
  }

  return curlCommand;
}

api.interceptors.response.use(
  (response) => {
    // console.log('response :::: ', response.config.url);
    // console.log(JSON.stringify(response?.config, 1, 2));
    // console.log('-----------------------------------------');
    // console.log(JSON.stringify(response?.data, 1, 2));
    return response;
  },
  async (error) => {
    // console.log('error :::: ', error?.response);
    if (error?.response && error.response?.status === 401) {
      const { refresh } = getAccessToken();
      try {
        // console.log('refresh token will be utilized :::: ', refresh);
        const rfData = await refreshToken({ refreshToken: refresh });
        // console.log('rfData :::: ', rfData);
        if (rfData && rfData?.status === 200 && rfData?.data) {
          // console.log('rfData :::: ', rfData.data);
          storage.set('access_token', rfData.data.access_token);
          storage.set('refresh_token', rfData.data.refresh_token);

          error.config.headers.Authorization = `Bearer ${rfData.data.access_token}`;
          const res = await axios.request(error.config);
          return res;
        }

        throw new Error('Refresh token error');
      } catch (ex) {
        // console.log('Refresh token ex :::: ', ex);
        storage.clearAll();
        notifyMessage('Token Expired, Login required');
        setTimeout(() => {
          resetToLogin();
        }, 100);
        return Promise.reject(error);
      }
    } else {
      const _error = error.response;
      // console.log('---------------- DEBUG INFO -----------------------');
      // console.log(`API FAILED for ${_error.config.url}`);
      // console.log(JSON.stringify(_error.config, 1, 2));
      // console.log('CURL: ---------------------------------------------');
      // console.log(generateCurlCommand({ ..._error.config, headers: _error.request._headers }));
      // console.log('OUTPUT: ---------------------------------------------');
      // console.log(_error.data);
      // console.log('---------------- END DEBUG INFO -----------------------');

      return Promise.reject(error);
    }
  }
);

export default api;
