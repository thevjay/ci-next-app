module.exports = {
  apps: [
    {
      name: "web",
      cwd: "./apps/web",
      script: "npm",
      args: "run start"
    },
    {
      name: "http-server",
      cwd: "./apps/http-server",
      script: "dist/index.js"
    },
    {
      name: "ws-server",
      cwd: "./apps/ws-server",
      script: "dist/index.js"
    }
  ]
}