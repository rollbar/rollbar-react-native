module.exports = {
  presets: [
    // Inline Babel helpers so lib/ has no runtime dependency on @babel/runtime.
    ['module:@react-native/babel-preset', { enableBabelRuntime: false }],
  ],
};
