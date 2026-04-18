import { Injectable, LoggerService } from '@nestjs/common';
import { logger } from './logger';

@Injectable()
export class AppLogger implements LoggerService {
  log(message: string, meta?: Record<string, any>) {
    logger.info(message, meta);
  }
  error(message: string, trace?: string, meta?: Record<string, any>) {
    logger.error(message, { trace, ...meta });
  }

  warn(message: string, meta?: Record<string, any>) {
    logger.warn(message, meta);
  }

  debug(message: string, meta?: Record<string, any>) {
    logger.debug(message, meta);
  }

  verbose(message: string, meta?: Record<string, any>) {
    logger.verbose(message, meta);
  }
}
