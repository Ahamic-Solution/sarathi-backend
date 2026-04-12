import { TGenericErrorResponse } from '../interfaces/error.interface';

const handlePrismaForeignKeyError = (): TGenericErrorResponse => {
  return {
    statusCode: 400,
    message: 'Foreign key constraint failed',
    errorType: 'Relation Error',
    errorSources: [
      {
        path: '',
        message: 'Related record does not exist or is in use',
      },
    ],
  };
};

export default handlePrismaForeignKeyError;
