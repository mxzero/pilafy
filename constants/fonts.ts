import { Platform } from 'react-native';

export const fontFamily = Platform.select({
  web: 'Calibri, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  default: 'Calibri',
}) as string;
