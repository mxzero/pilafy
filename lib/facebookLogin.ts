import * as WebBrowser from 'expo-web-browser';

import { FACEBOOK_APP_ID, FACEBOOK_CONFIG_ID, FACEBOOK_SCOPES, getFacebookRedirectUri } from '@/lib/facebookAuth';

function parseTokenFromUrl(url: string): string | null {
  const hash = url.includes('#') ? url.split('#')[1] : url.split('?')[1];
  if (!hash) return null;
  return new URLSearchParams(hash).get('access_token');
}

export async function loginWithFacebook(): Promise<string> {
  const redirectUri = getFacebookRedirectUri();
  const state = Math.random().toString(36).slice(2, 12);
  const params = new URLSearchParams({
    client_id: FACEBOOK_APP_ID,
    redirect_uri: redirectUri,
    response_type: 'token',
    state,
    display: 'touch',
  });

  if (FACEBOOK_CONFIG_ID) {
    params.set('config_id', FACEBOOK_CONFIG_ID);
  } else {
    params.set('scope', FACEBOOK_SCOPES.join(','));
  }

  const authUrl = `https://www.facebook.com/v21.0/dialog/oauth?${params.toString()}`;
  const result = await WebBrowser.openAuthSessionAsync(authUrl, redirectUri);

  if (result.type !== 'success') {
    throw new Error('Facebook sign-in was cancelled.');
  }

  const token = parseTokenFromUrl(result.url);
  if (!token) {
    throw new Error('Facebook did not return an access token.');
  }
  return token;
}
