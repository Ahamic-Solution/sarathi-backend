import { Prisma } from '@prisma/client';
import { TGenericErrorResponse } from '../interfaces/error.interface';

const handlePrismaInvalidInputError = (
  err: Prisma.PrismaClientKnownRequestError,
): TGenericErrorResponse => {
  return {
    statusCode: 400,
    message: 'Invalid input format',
    errorType: 'Invalid Input',
    errorSources: [
      {
        path: '',
        message: 'Invalid ID or malformed value',
      },
    ],
  };
};

export default handlePrismaInvalidInputError;
