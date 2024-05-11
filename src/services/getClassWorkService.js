import { studentService } from '../environment/Environment';
import api from './axios.config';

export const getClassWork = async (params) => {
  return await api.get(`${studentService}/v1/classworks`, {
    params: params,
  });
};
