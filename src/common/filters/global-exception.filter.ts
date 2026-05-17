import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';
import { ZodError } from 'zod';

import { AppError } from '../errors/app-error';
import handleDuplicateError from '../errors/helpers/handleDuplicateError';
import handleGenericError from '../errors/helpers/handleGenericError';
import handlePrismaForeignKeyError from '../errors/helpers/handlePrismaForeignKeyError';
import handlePrismaInvalidInputError from '../errors/helpers/handlePrismaInvalidInputError';
import handlePrismaNotFoundError from '../errors/helpers/handlePrismaNotFoundError';
import handleZodError from '../errors/helpers/handleZodError';

import handlePrismaNullConstraintError from '../errors/helpers/handlePrismaNullConstraintError';
import { TGenericErrorResponse } from '../errors/interfaces/error.interface';
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    let error: TGenericErrorResponse = {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Something went wrong',
      errorType: 'Unknown Error',
      errorSources: [],
    };

    /* ---------------- ZOD ---------------- */
    if (exception instanceof ZodError) {
      error = handleZodError(exception);
    } else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      /* ---------------- PRISMA ---------------- */
      switch (exception.code) {
        case 'P2002':
          error = handleDuplicateError(exception);
          break;

        case 'P2023':
          error = handlePrismaInvalidInputError(exception);
          break;

        case 'P2025':
          error = handlePrismaNotFoundError();
          break;

        case 'P2011':
          error = handlePrismaNullConstraintError(exception);
          break;

        case 'P2003':
          error = handlePrismaForeignKeyError();
          break;

        default:
          error = handleGenericError(exception);
      }
    } else if (exception instanceof AppError) {
      /* ---------------- APP ERROR ---------------- */
      error = {
        statusCode: exception.statusCode,
        message: exception.message,
        errorType: 'App Error',
        errorSources: [],
      };
    }

    // else if (exception instanceof HttpException) {

    // /* ---------------- HTTP ERROR ---------------- */
    //   const status = exception.getStatus();
    //   const response = exception.getResponse();

    //   const message =
    //     typeof response === 'object' &&
    //     response !== null &&
    //     (response as any).message
    //       ? (response as any).message
    //       : exception.message;

    //   error = {
    //     statusCode: status,
    //     message: Array.isArray(message) ? message.join(', ') : message,
    //     errorType: 'HTTP Error',
    //     errorSources: Array.isArray(message)
    //       ? message.map((m: string) => ({
    //           path: '',
    //           message: m,
    //         }))
    //       : [{ path: '', message }],
    //   };
    // }
    else if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse() as any;

      let messages: string[] = [];

      if (Array.isArray(response.message)) {
        messages = response.message;
      } else if (typeof response.message === 'string') {
        messages = [response.message];
      }

      // prioritize required errors
      const priorityMessage =
        messages.find((m) => m.toLowerCase().includes('required')) ||
        messages[0];

      error = {
        statusCode: status,
        message: priorityMessage,
        errorType: 'HTTP Error',
        errorSources: messages.map((m) => ({
          path: '',
          message: m,
        })),
      };
    }
    /* ---------------- RESPONSE ---------------- */
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      errorType: error.errorType,
      errorDetails: error.errorSources,
      path: req.originalUrl,
      timestamp: new Date().toISOString(),
      //TODO: need to change the condition
      stack:
        process.env.NODE_ENV !== 'development'
          ? (exception as any)?.stack
          : undefined,
    });
  }
}
