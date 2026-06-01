import api from '@/services/api';
import { IChangeForm } from '@/validations/LoginSchema';
import { useMutation } from '@tanstack/react-query';

interface Props {
  onSuccess?: () => void;
  onError?: (error: any) => void;
}

export const useResetPassword = ({ onSuccess, onError }: Props) => {
  return useMutation({
    mutationKey: ['reset-password'],
    mutationFn: async (form: IChangeForm) => {
      await api.post('auth/reset-password', {
        code: form?.code,
        password: form?.password,
        passwordConfirmation: form?.confirm_password,
      });
    },
    onSuccess,
    onError,
  });
};
