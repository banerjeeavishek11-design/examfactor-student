import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getCoin = async (token) => {
  return await api.get(`${studentService}/v1/coin`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const coinGetLevelByUsername = async (token, userName) => {
  return await api.get(`${studentService}/v1/coin/get-level/${userName}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const coinReceivedHistoryDetails = async (token) => {
  return await api.get(`${studentService}/v1/coin/logs`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      page: 0,
      size: 10,
      sort: 'rowCreatedDate dsc',
    },
  });
};

export const coinExpenditureHistoryDetails = async (token) => {
  return await api.get(`${studentService}/v1/coin/subtract/logs`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      page: 0,
      size: 10,
      sort: 'rowCreatedDate dsc',
    },
  });
};

export const getCoinDetails = async (token, userName) => {
  return await api.get(`${studentService}/v1/coin/msg/${userName}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getCoinDetailsMsgUpdate = async (token, fetchDetailsId, userName) => {
  console.log('fetchDetailsId', fetchDetailsId);
  return await api.patch(`${studentService}/v1/coin/msg-update/${fetchDetailsId}/${userName}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
