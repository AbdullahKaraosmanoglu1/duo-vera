import { AppErrorCodes } from '../../../_shared/errors/app-error-codes';

export interface AppError {
  code: AppErrorCodes | string;
  message?: string;
  details?: unknown;
}

export const UserErrors = {
  notFound(id: string): AppError {
    return {
      code: AppErrorCodes.USER_NOT_FOUND,
      message: `User not found: ${id}`,
    };
  },

  emailExists(email: string): AppError {
    return {
      code: AppErrorCodes.ERR_EMAIL_EXISTS,
      message: `Email already exists: ${email}`,
    };
  },

  creationFailed(reason?: unknown): AppError {
    return {
      code: AppErrorCodes.USER_CREATION_FAILED,
      message: 'User creation failed',
      details: reason,
    };
  },
};
