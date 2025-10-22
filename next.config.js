// next.config.js
const withLess = require('next-with-less');

module.exports = withLess({
  lessLoaderOptions: {
    lessOptions: {
      modifyVars: {
        '@primary-color': '#722ed1',
        '@border-radius-base': '8px',
        '@font-size-base': '16px',
      },
      javascriptEnabled: true,
    },
  },
});
