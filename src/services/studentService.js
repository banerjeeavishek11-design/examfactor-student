import api from './axios.config';
import { studentService } from '../environment/Environment';

export const getMyPurchasedProducts = async (token, summary) => {
  return await api.get(`${studentService}/v1/my-products`, {
    params: {
      summary,
    },
  });
};

export const assessmentSubmit = async (token, idFromInstruction, submitBody) => {
  return await api.put(`${studentService}/v1/my-classWork/${idFromInstruction}`, submitBody, {});
};

export const getViewReportByAssessmentSubmitId = async (token, sumbmitId) => {
  return await api.get(`${studentService}/v1/my-assessments/${sumbmitId}`, {});
};

export const getSocialProofText = async () => {
  return await api.get(`${studentService}/v1/social-proof-text`, {});
};

export const getUserActivity = async (token, activityInfo) => {
  return await api.post(`${studentService}/v1/activity`, activityInfo, {});
};

export const getReferralDetails = async () => {
  return await api.get(`${studentService}/v1/referral/referral-details`, {});
};

export const getLeaderBoardDetails = async (
  accessToken,
  studentId,
  score,
  topLimit,
  assessmentIdForLeaderBoard
) => {
  return await api.get(
    `${studentService}/v1/my-classWork/leaderboard/${studentId}/${score}/${topLimit}/${assessmentIdForLeaderBoard}`,
    {}
  );
};

export const getScholarShipTestInstructionDetails = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-available-scholarship-test`, {
    params: queryParams,
  });
};

export const getScholarShipTestResult = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-available-scholarship-test`, {
    params: queryParams,
  });
};

export const getDiagnosticsDetails = async (token, queryParams) => {
  return await api.get(`${studentService}/v1/my-diagnostics`, {
    params: queryParams,
  });
};

export const getDiagnosticsAttemptCount = async () => {
  return await api.get(`${studentService}/v1/my-diagnostics-attempt-count`, {});
};
