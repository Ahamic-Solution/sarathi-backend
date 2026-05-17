import { Prisma } from '@prisma/client';
import { TGenericErrorResponse } from '../interfaces/error.interface';

const handlePrismaNullConstraintError = (
  err: Prisma.PrismaClientKnownRequestError,
): TGenericErrorResponse => {
  return {
    statusCode: 400,
    message: 'Required field missing',
    errorType: 'Null Constraint Error',
    errorSources: [
      {
        path: '',
        message: 'A required database field is missing',
      },
    ],
  };
};

export default handlePrismaNullConstraintError;
