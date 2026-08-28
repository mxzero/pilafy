const facebookAppId = process.env.EXPO_PUBLIC_FACEBOOK_APP_ID || '2282472585897819';

export default {
  expo: {
    name: 'pilafy',
    slug: 'pilafy',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'pilafy',
    userInterfaceStyle: 'light',
    extra: {
      facebookAppId,
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.pilafy.app',
      infoPlist: {
        NSLocationWhenInUseUsageDescription: 'pilafy uses your location to show nearby PUV terminals.',
        FacebookAppID: facebookAppId,
        FacebookDisplayName: 'pilafy',
        CFBundleURLTypes: [
          {
            CFBundleURLSchemes: [`fb${facebookAppId}`, 'pilafy'],
          },
        ],
      },
    },
    android: {
      package: 'com.pilafy.app',
      adaptiveIcon: {
        backgroundColor: '#2B2B2B',
        foregroundImage: './assets/images/android-icon-foreground.png',
      },
      predictiveBackGestureEnabled: false,
      permissions: ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION'],
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
        },
      },
    },
    web: {
      bundler: 'metro',
      output: 'static',
      favicon: './assets/images/favicon.png',
    },
    plugins: [
      'expo-router',
      [
        'expo-splash-screen',
        {
          image: './assets/images/splash-icon.png',
          resizeMode: 'contain',
          backgroundColor: '#2B2B2B',
        },
      ],
      'expo-secure-store',
      [
        'expo-location',
        {
          locationWhenInUsePermission: 'pilafy uses your location to show nearby PUV terminals.',
        },
      ],
      [
        'react-native-maps',
        {
          androidGoogleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
  },
};
