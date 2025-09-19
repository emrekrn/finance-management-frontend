import { LogLevel, PassedInitialConfig } from 'angular-auth-oidc-client';

export const authConfig: PassedInitialConfig = {
  config: {
    authority: 'https://cognito-idp.eu-central-1.amazonaws.com/eu-central-1_M06aaCldH',
    redirectUrl: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    clientId: 'lnd9hoaafpivq2breu170mc2e',
    scope: 'openid email phone',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
    ignoreNonceAfterRefresh: true, // this is required if the id_token is not returned
    triggerRefreshWhenIdTokenExpired: false, // required when refreshing the browser if id_token is not updated after the first authentication
    // allowUnsafeReuseRefreshToken: true, // this is required if the refresh token is not rotated
    autoUserInfo: false, // if the user endpoint is not supported
    logLevel: LogLevel.Debug,
  },
};
