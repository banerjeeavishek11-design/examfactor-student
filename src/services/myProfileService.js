import api from './axios.config';
import { studentService } from '../environment/Environment';

export const getMyProfile = async (studentId) => {
  return await api.get(`${studentService}/v1/b2b/student/${studentId}`, {});
};

export const editMyProfile = async (studentId, values) => {
  return await api.put(`${studentService}/v1/b2b/student/${studentId}`, values, {});
};

export const uploadProfilePic = async (formData) => {
  return await api.patch(`${studentService}/v1/b2b/student/pic`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
