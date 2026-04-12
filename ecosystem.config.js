module.exports = {
  apps: [
    {
      name: "find-luigi",
      script: "pnpm",
      args: "start",
      node_args: "--max-old-space-size=512",
      max_memory_restart: "600M",
      env: {
        NODE_ENV: "production",
        PORT: 3005
      }
    }
  ]
}
