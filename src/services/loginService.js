/* eslint-disable prettier/prettier */
/* eslint-disable no-irregular-whitespace */
import axios from 'axios';
import { host, loginService } from '../environment/Environment';

export const loginByUsername = async (requiredBody) => {
  return axios.post(`${loginService}/v1/auth/login`, requiredBody, {
    headers: {
      'Content-Type': 'application/json',
      Host: host,
    },
  });
};

export const resetPassword = async (token, requiredBody) => {
  console.log('requiredBody', requiredBody, token);
  return await axios.put(`${loginService}/v1/auth/reset-password`, requiredBody, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
