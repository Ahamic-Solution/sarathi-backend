import { Prisma } from '@prisma/client';
import {
  TErrorSources,
  TGenericErrorResponse,
} from '../interfaces/error.interface';
const handleValidationError = (
  error: Prisma.PrismaClientValidationError,
): TGenericErrorResponse => {
  const errorSources: TErrorSources = [
    {
      path: '',
      message: error.message,
    },
  ];

  return {
    statusCode: 400,
    message: 'Validation Error',
    errorSources,
  };
};

export default handleValidationError;
