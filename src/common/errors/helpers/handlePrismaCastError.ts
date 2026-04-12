import { Prisma } from '@prisma/client';
import {
  TErrorSources,
  TGenericErrorResponse,
} from '../interfaces/error.interface';
const handlePrismaCastError = (
  err: Prisma.PrismaClientKnownRequestError,
): TGenericErrorResponse => {
  let errorSources: TErrorSources = [];

  if (err.code === 'P2023') {
    errorSources = [
      {
        path: '',
        message: 'Invalid ID or malformed input value',
      },
    ];
  }

  const statusCode = 400;

  return {
    statusCode,
    message: 'Invalid request',
    errorSources,
  };
};

export default handlePrismaCastError;
