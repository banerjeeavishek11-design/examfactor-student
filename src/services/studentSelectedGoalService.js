import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getStudentSelectedGoalByToken = async (token) => {
  return await api.get(`${studentService}/v1/my-goals`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const saveGoalsByStudent = async (token, selectedGoals) => {
  return await api.post(`${studentService}/v1/my-goals`, selectedGoals, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
