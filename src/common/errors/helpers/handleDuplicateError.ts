import { Prisma } from '@prisma/client';
import { TGenericErrorResponse } from '../interfaces/error.interface';

const handleDuplicateError = (
  err: Prisma.PrismaClientKnownRequestError,
): TGenericErrorResponse => {
  const target = err.meta?.target as string[] | string | undefined;

  const field = Array.isArray(target) ? target[0] : target || '';

  return {
    statusCode: 400,
    message: `${field} already exists`,
    errorType: 'Duplicate Entry',
    errorSources: [
      {
        path: field,
        message: `${field} already exists`,
      },
    ],
  };
};

export default handleDuplicateError;
