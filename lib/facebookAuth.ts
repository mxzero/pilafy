import * as AuthSession from 'expo-auth-session';
import type { DiscoveryDocument } from 'expo-auth-session';

export const FACEBOOK_APP_ID = process.env.EXPO_PUBLIC_FACEBOOK_APP_ID ?? '2282472585897819';

/** Required if your Meta app only has "Facebook Login for Business". */
export const FACEBOOK_CONFIG_ID = process.env.EXPO_PUBLIC_FACEBOOK_CONFIG_ID?.trim() ?? '';

export const FACEBOOK_SCOPES = ['public_profile'] as const;

export const FACEBOOK_DISCOVERY: DiscoveryDocument = {
  authorizationEndpoint: 'https://www.facebook.com/v21.0/dialog/oauth',
  tokenEndpoint: 'https://graph.facebook.com/v21.0/oauth/access_token',
};

export function getFacebookRedirectUri() {
  return AuthSession.makeRedirectUri({
    scheme: 'pilafy',
    path: 'auth/facebook',
    native: `fb${FACEBOOK_APP_ID}://authorize`,
    preferLocalhost: true,
  });
}

export function buildFacebookOAuthUrl(redirectUri: string, state: string) {
  const params = new URLSearchParams({
    client_id: FACEBOOK_APP_ID,
    redirect_uri: redirectUri,
    response_type: 'token',
    state,
    display: 'popup',
  });
  if (FACEBOOK_CONFIG_ID) {
    params.set('config_id', FACEBOOK_CONFIG_ID);
  } else {
    params.set('scope', FACEBOOK_SCOPES.join(','));
  }
  return `https://www.facebook.com/v21.0/dialog/oauth?${params.toString()}`;
}
