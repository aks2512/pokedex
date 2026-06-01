import axios, { AxiosError } from 'axios';

const isBackEndError = (err: any): err is AxiosError<{ message: string }> => {
  if (err.response.data) {
    return true;
  }
  return false;
};

const isStrapiError = (
  err: any,
): err is AxiosError<{
  error: {
    message: string;
  };
}> => {
  if (err.response.data.error) {
    return true;
  }
  return false;
};

const errorTranslations: Record<string, string> = {
  'Invalid identifier or password': 'E-mail ou senha inválidos',
  'Too many requests, please try again later.':
    'Muitas requisições, por favor tente novamente mais tarde',
  'The provided current password is invalid': 'Senha atual incorreta',
  'Username already taken': 'E-mail já esta sendo utilizado',
  'Your new password must be different than your current password':
    'A sua nova senha precisa ser diferente da sua senha atual',
};

export const getErrorMessage = (err: any): string => {
  if (axios.isAxiosError(err)) {
    if (isStrapiError(err)) {
      return errorTranslations[
        err.response?.data.error.message || ''
      ] as string;
    }

    if (isBackEndError(err)) {
      return err.response?.data.message as string;
    }
  }

  if (err instanceof Error) {
    return err.message;
  }

  if (typeof err === 'string') {
    return err;
  }

  return err?.message || '';
};
