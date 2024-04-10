import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getMyProfile = async (token) => {
  return await api.get(`${studentService}/v1/my-profile`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const editMyProfile = async (token, values) => {
  console.log('token', token);
  return await api.post(`${studentService}/v1/my-profile`, values, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const uploadProfilePic = async (token, formData) => {
  return await api.patch(`${studentService}/v1/my-profile/pic`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  });
};
