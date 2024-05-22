import api from './axios.config';
import { studentService } from '../environment/Environment';

export const getDayStreak = async () => {
  return await api.get(`${studentService}/v1/streak`, {});
};
