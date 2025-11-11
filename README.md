# Nestjs模板

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

```bash
$ pnpm build

# 数据库迁移
$ npx sequelize-cli db:migrate

# docker部署
$ pm2-runtime start ecosystem.config.cjs
# 服务器部署
$ pm2 start ecosystem.config.cjs
```

## 环境变量

根据`NODE_ENV`读取`.env.[NODE_ENV]`里的变量

## CLI

- 快速创建增删改查控制器：nest g resource [name]。

## 数据库

- `pnpm sequelize-cli migration:generate --name xxx`：新建表
- `pnpm sequelize-cli db:migrate`：应用变更
