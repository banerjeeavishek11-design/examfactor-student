import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const getMyPurchasedProducts = async (token, summary) => {
  return await api.get(`${studentService}/v1/my-products`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      summary,
    },
  });
};

export const assessmentSubmit = async (token, idFromInstruction, submitBody) => {
  return await api.put(`${studentService}/v1/my-assessments/${idFromInstruction}`, submitBody, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getViewReportByAssessmentSubmitId = async (token, sumbmitId) => {
  return await api.get(`${studentService}/v1/my-assessments/${sumbmitId}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getSocialProofText = async (token) => {
  return await api.get(`${studentService}/v1/social-proof-text`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getUserActivity = async (token, activityInfo) => {
  return await api.post(`${studentService}/v1/activity`, activityInfo, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getReferralDetails = async (token) => {
  return await api.get(`${studentService}/v1/referral/referral-details`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getLeaderBoardDetails = async (
  token,
  studentId,
  studentScrore,
  topLimit,
  assessmentId
) => {
  return await api.get(
    `${studentService}/v1/my-assessments/leaderboard/${studentId}/${studentScrore}/${topLimit}/${assessmentId}`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const getScholarShipTestInstructionDetails = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-available-scholarship-test`, {
    params: queryParams,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getScholarShipTestResult = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-available-scholarship-test`, {
    params: queryParams,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getDiagnosticsDetails = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-diagnostics`, {
    params: queryParams,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getDiagnosticsAttemptCount = async (token) => {
  return await api.get(`${studentService}/v1/my-diagnostics-attempt-count`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
