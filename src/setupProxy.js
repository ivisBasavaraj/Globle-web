const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      headers: {
        'Connection': 'keep-alive',
      },
      onProxyReq: (proxyReq, req, res) => {
        // Limit header size
        if (req.headers['content-length'] > 1000000) {
          res.status(413).send('Request too large');
          return;
        }
      }
    })
  );
};