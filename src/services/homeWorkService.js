import { studentService } from '../environment/Environment';
import api from './axios.config';

export const getHomeWork = async (token, params) => {
  // status: 'INPROGRESS'
  return await api.get(`${studentService}/v1/homeworks`, {
    params,
  });
};
