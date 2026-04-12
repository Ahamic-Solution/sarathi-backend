import { TGenericErrorResponse } from '../interfaces/error.interface';

const handlePrismaNotFoundError = (): TGenericErrorResponse => {
  return {
    statusCode: 404,
    message: 'Record not found',
    errorType: 'Not Found',
    errorSources: [
      {
        path: '',
        message: 'The requested resource does not exist',
      },
    ],
  };
};

export default handlePrismaNotFoundError;
