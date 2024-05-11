/* eslint-disable prettier/prettier */
import api from './axios.config';
import { masterDataService } from '../environment/Environment';
export const getChapterDetails = async (token, subjectId) => {
  return await api.get(`${masterDataService}/v1/subjects/${subjectId}/chapters`, {
    params: { query: 'assignedClasses' },
  });
};
