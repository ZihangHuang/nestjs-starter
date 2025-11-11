import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Inject,
} from '@nestjs/common';
import { Response } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

// 错误过滤器
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response: Response = ctx.getResponse();
    const status = exception.getStatus();

    // 格式化报错时的返回数据
    const message = exception.message
      ? exception.message
      : status >= 500
        ? 'Internal server error'
        : 'Bad request';
    const errorResponse = {
      code: status,
      message,
      data: {},
    };

    response.status(status);
    response.header('Content-Type', 'application/json; charset=utf-8');
    response.send(errorResponse);

    const {
      method,
      originalUrl: url,
      body,
      query,
      params,
      ip,
    } = ctx.getRequest();
    this.logger.error(message, {
      status,
      req: { method, originalUrl: url, body, query, params, ip },
    });
  }
}
