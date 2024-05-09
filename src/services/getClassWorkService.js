/* eslint-disable prettier/prettier */
import { studentService } from '../environment/Environment';
import api from '../utils/axios.config';

export const getClassWork = async (params) => {
  return await api.get(`${studentService}/v1/classworks`, {
    // headers: {
    //   'Content-Type': 'application/json',
    //   Authorization: `Bearer ${token}`,
    //   Host: host,
    // },
    params: params,
  });
};
