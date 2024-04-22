/* eslint-disable prettier/prettier */
import axios from 'axios';
import { host, studentService } from '../environment/Environment';

export const getStudentDetailsById = async (token, userName) => {
  return await axios.get(`${studentService}/v1/b2b/student/${userName}`, {
    params: { query: 'assignedClasses' },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
