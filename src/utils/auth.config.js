import { issuer } from '../environment/Environment';

export const config = {
  // issuer: "https://identity.dev.examfactor.co/realms/exam-factor",
  issuer,
  clientId: 'lms-client',
  redirectUrl: 'examfactor://home',
  scopes: ['openid', 'profile'],
  // dangerouslyAllowInsecureHttpRequests: true,
};
