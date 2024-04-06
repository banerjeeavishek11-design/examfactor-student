import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getOtpVerification = async (requiredBody) => {
  console.log(requiredBody);
  return await api.post(
    `${studentService}/v1/auth/login`,
    {
      ...requiredBody,
    },

    {
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const loginByUsername = async (requiredBody) => {
  return await api.post(
    `${studentService}/v1/auth/login`,
    {
      ...requiredBody,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Host: host,
      },
    }
  );
};

export const getOtpFromPhonenumber = async (params) => {
  return await api.get(`${studentService}/v1/auth/sms/verification-code`, {
    params: {
      ...params,
    },
  });
};

export const refreShToken = async (refreshToken) => {
  return await api.put(`${studentService}/v1/auth/refresh_token`, {
    refreshToken,
  });
};

export const userLogOut = async (token, refreshToken) => {
  return await api.post(
    `${studentService}/v1/auth/logout`,
    { refreshToken },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const refreshToken = async (refreshToken, token) => {
  return await api.put(
    `${studentService}/v1/auth/refresh_token`,
    {
      refreshToken: refreshToken,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const userlogOut = async (refreshToken, token) => {
  return await api.post(
    `${studentService}/v1/auth/logout`,
    {
      refreshToken: refreshToken,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};
