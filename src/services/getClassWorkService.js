/* eslint-disable prettier/prettier */
import axios from 'axios';
import { host, studentService } from '../environment/Environment';

export const getClassWork = async (token, params) => {
  return await axios.get(`${studentService}/v1/classworks`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};
