import api from '@/services/api';
import { IChange2Form } from '@/validations/LoginSchema';
import { useMutation } from '@tanstack/react-query';

interface Props {
  onSuccess?: () => void;
  onError?: (error: any) => void;
}

export const useChangePassword = ({ onSuccess, onError }: Props) => {
  return useMutation({
    mutationKey: ['change-password'],
    mutationFn: async (form: IChange2Form) => {
      await api.post('auth/change-password', {
        currentPassword: form?.password,
        password: form?.new_password,
        passwordConfirmation: form?.confirm_password,
      });
    },
    onSuccess,
    onError,
  });
};
