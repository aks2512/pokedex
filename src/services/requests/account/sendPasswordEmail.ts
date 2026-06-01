import api from '@/services/api';
import { IRecoveryForm } from '@/validations/LoginSchema';
import { useMutation } from '@tanstack/react-query';

interface Props {
  onSuccess?: () => void;
  onError?: (error: any) => void;
}

export const useSendPasswordEmail = ({ onSuccess, onError }: Props) => {
  return useMutation({
    mutationKey: ['send-password-email'],
    mutationFn: async (form: IRecoveryForm) => {
      await api.post('sendPasswordEmail', {
        userEmail: form?.email,
      });
    },
    onSuccess,
    onError,
  });
};
