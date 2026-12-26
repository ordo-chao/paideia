

// Only use pino-pretty when running in a real terminal (local dev)
const pinoHttpOptions = {
  serializers: {
    req(req) {
      return { method: req.method, url: req.url };
    },
    res(res) {
      return { statusCode: res.statusCode };
    },
    err(err) {
      return  err;
    },
  },
  autoLogging: false,
};

if (process.stdout.isTTY) {
  pinoHttpOptions.transport = {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
      singleLine: true,
    },
  };
}

export default pinoHttpOptions