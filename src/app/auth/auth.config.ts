import { PassedInitialConfig } from 'angular-auth-oidc-client';

export const authConfig: PassedInitialConfig = {
  config: {
    authority:
      'https://cognito-idp.eu-central-1.amazonaws.com/eu-central-1_M06aaCldH',
    redirectUrl: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    clientId: 'lnd9hoaafpivq2breu170mc2e',
    scope: 'openid email phone',
    responseType: 'code',
    useRefreshToken: true,
  },
};
