module.exports = {
  apps: [
    {
      name: 'nestjs-starter',
      script: './dist/src/main.js',
      instances: '1', // or max
      exec_mode: 'fork', // or cluster
      autorestart: true, // 自动重启
      watch: false, // 禁用监听文件变化
      max_memory_restart: '1G', // 内存超过 1G 自动重启
      error_file: './logs/pm2-jushen-err.log', // 错误日志路径
      out_file: './logs/pm2-jushen-out.log', // 输出日志路径
      time: true, // 日志中增加时间戳
      env: {},
    },
  ],
};
