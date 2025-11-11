import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  Inject,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

// 格式化成功时的返回数据
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const req = context.switchToHttp().getRequest();
        const { method, originalUrl: url, body, query, params, ip } = req;
        this.logger.info('response', {
          responseData: data,
          req: {
            method,
            url,
            body,
            query,
            params,
            ip,
          },
        });
        return {
          code: 0,
          message: 'success',
          data,
        };
      }),
    );
  }
}
