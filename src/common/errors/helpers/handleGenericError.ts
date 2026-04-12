import { TGenericErrorResponse } from '../interfaces/error.interface';

const handleGenericError = (error: any): TGenericErrorResponse => {
  return {
    statusCode: 500,
    message: 'Something went wrong',
    errorType: 'Unknown Error',
    errorSources: [
      {
        path: '',
        message: error?.message || 'Internal server error',
      },
    ],
  };
};

export default handleGenericError;
