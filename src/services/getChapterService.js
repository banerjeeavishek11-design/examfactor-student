/* eslint-disable prettier/prettier */
import axios from 'axios';
import { host, masterDataService } from '../environment/Environment';
export const getChapterDetails = async (token, subjectId) => {
  return await axios.get(`${masterDataService}/v1/subjects/${subjectId}/chapters`, {
    params: { query: 'assignedClasses' },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
