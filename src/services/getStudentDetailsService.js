import api from './axios.config';
import { studentService } from '../environment/Environment';

export const getStudentDetailsById = async (token, userName) => {
  return await api.get(`${studentService}/v1/b2b/student/${userName}`, {
    params: { query: 'assignedClasses' },
  });
};
