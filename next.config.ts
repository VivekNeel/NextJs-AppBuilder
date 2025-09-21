const { withExpo } = require('@expo/next-adapter');

/** @type {import('next').NextConfig} */
const nextConfig = withExpo({
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: [
    'react-native',
    'react-native-web',
    'expo',
    "@expo/vector-icons",
    "react-native-vector-icons",  
    'expo-font',
    'expo-modules-core',
    "react-device-frameset", 
    // Add more React Native/Expo packages here...
  ],
  webpack: (config) => {
    // Load fonts used by vector-icons
    config.module.rules.push({
      test: /\.(ttf|otf|eot|woff|woff2)$/i,
      type: 'asset/resource',
      generator: { filename: 'static/fonts/[name]-[hash][ext]' },
    });
    return config;
  },
  experimental: {
    forceSwcTransforms: true,
  },
});

module.exports = nextConfig;
