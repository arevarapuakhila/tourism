// Prevent Chromium net::ERR_CACHE_OPERATION_NOT_SUPPORTED on large local MP4
// byte-range (206 Partial Content) streams served by webpack-dev-server.
// Wrapping res.writeHead ensures downstream express.static/serve-static cannot
// overwrite Cache-Control back to "public, max-age=0".
const MEDIA_EXT_RE = /\.(mp4|webm|ogg)(\?|$)/i;

module.exports = function setupProxy(app) {
  app.use((req, res, next) => {
    if (!MEDIA_EXT_RE.test(req.url || '')) {
      next();
      return;
    }

    // Avoid conditional 304 / If-Range cache validation against partial streams
    delete req.headers['if-none-match'];
    delete req.headers['if-modified-since'];
    delete req.headers['if-range'];

    const applyStreamingHeaders = () => {
      res.setHeader('Cache-Control', 'no-store, no-transform');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Accept-Ranges', 'bytes');
      if (typeof res.removeHeader === 'function') {
        res.removeHeader('ETag');
        res.removeHeader('Last-Modified');
      }
    };

    const originalWriteHead = res.writeHead;
    res.writeHead = function patchedWriteHead(...args) {
      applyStreamingHeaders();
      return originalWriteHead.apply(this, args);
    };

    applyStreamingHeaders();
    next();
  });
};
