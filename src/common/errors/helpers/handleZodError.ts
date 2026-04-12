import { ZodError } from 'zod';
import {
  TErrorSources,
  TGenericErrorResponse,
} from '../interfaces/error.interface';

const handleZodError = (err: ZodError): TGenericErrorResponse => {
  const errorSources: TErrorSources = err.issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join('.') : 'unknown',
    message: issue.message,
  }));

  return {
    statusCode: 400,
    message: 'Zod Validation Error',
    errorType: 'Validation Error',
    errorSources,
  };
};

export default handleZodError;
