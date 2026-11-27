const Sentry = require('@sentry/node');

function sampleRate(raw, fallback) {
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

// 网关是独立进程；没有配置 DSN 时保持完全静默，不影响本地开发和测试。
function initSentry() {
  const dsn = String(process.env.SENTRY_DSN || '').trim();
  if (!dsn) return null;

  Sentry.init({
    dsn,
    environment: process.env.ENVIRONMENT || 'production',
    release: process.env.SENTRY_RELEASE || undefined,
    sendDefaultPii: true,
    tracesSampleRate: sampleRate(process.env.SENTRY_TRACES_SAMPLE_RATE, 0.1),
    initialScope: {
      tags: { service: process.env.SENTRY_SERVICE || 'moelink-gateway' },
    },
  });
  return Sentry;
}

module.exports = { Sentry, initSentry };
