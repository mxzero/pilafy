import { FACEBOOK_APP_ID, FACEBOOK_CONFIG_ID, FACEBOOK_SCOPES } from '@/lib/facebookAuth';

type FbAuthResponse = {
  accessToken?: string;
  code?: string;
};

type FbLoginResponse = {
  status: 'connected' | 'not_authorized' | 'unknown';
  authResponse?: FbAuthResponse;
};

type FacebookSdk = {
  init: (params: { appId: string; cookie: boolean; xfbml: boolean; version: string }) => void;
  login: (callback: (response: FbLoginResponse) => void, options?: { scope?: string; config_id?: string }) => void;
};

declare global {
  interface Window {
    FB?: FacebookSdk;
    fbAsyncInit?: () => void;
  }
}

let sdkPromise: Promise<void> | null = null;

function loadFacebookSdk(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Facebook login is only available in the browser.'));
  }
  if (window.FB) return Promise.resolve();
  if (sdkPromise) return sdkPromise;

  sdkPromise = new Promise((resolve, reject) => {
    window.fbAsyncInit = () => {
      window.FB?.init({
        appId: FACEBOOK_APP_ID,
        cookie: true,
        xfbml: false,
        version: 'v21.0',
      });
      resolve();
    };

    if (document.getElementById('facebook-jssdk')) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.id = 'facebook-jssdk';
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.async = true;
    script.defer = true;
    script.crossOrigin = 'anonymous';
    script.onerror = () => reject(new Error('Could not load the Facebook SDK.'));
    document.body.appendChild(script);
  });

  return sdkPromise;
}

export async function loginWithFacebook(): Promise<string> {
  await loadFacebookSdk();
  if (!window.FB) throw new Error('Facebook SDK did not initialize.');

  const options: { scope?: string; config_id?: string } = FACEBOOK_CONFIG_ID
    ? { config_id: FACEBOOK_CONFIG_ID }
    : { scope: FACEBOOK_SCOPES.join(',') };

  return new Promise((resolve, reject) => {
    window.FB!.login((response) => {
      if (response.authResponse?.accessToken) {
        resolve(response.authResponse.accessToken);
        return;
      }
      if (response.authResponse?.code) {
        reject(
          new Error(
            'This Meta configuration uses authorization code flow. Recreate the configuration with User access token type.',
          ),
        );
        return;
      }
      if (response.status === 'not_authorized') {
        reject(new Error('Facebook login was not authorized. Add your account as a Tester in the Meta app, or switch the app to Live.'));
        return;
      }
      reject(new Error('Facebook sign-in was cancelled.'));
    }, options);
  });
}
