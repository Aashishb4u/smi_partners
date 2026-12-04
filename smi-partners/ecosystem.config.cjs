// PM2 process definition. Run `npm run build` first, then `npm run pm2`.
module.exports = {
  apps: [
    {
      name: "smi-partners",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      // 127.0.0.1: reachable through Nginx only. Ports below 1024 need permission on Linux.
      args: "start -p 1010 -H 127.0.0.1",
      env: { NODE_ENV: "production" },
      max_memory_restart: "500M",
    },
  ],
};
