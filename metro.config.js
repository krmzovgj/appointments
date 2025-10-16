const { getDefaultConfig } = require("expo/metro-config");
const { wrapWithReanimatedMetroConfig } = require("react-native-reanimated/metro-config");

// Get the default Expo Metro configuration
const expoConfig = getDefaultConfig(__dirname);

// Wrap the Expo configuration with Reanimated's Metro configuration
const config = wrapWithReanimatedMetroConfig(expoConfig);

module.exports = config;