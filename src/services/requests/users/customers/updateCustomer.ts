import { useMutation } from '@tanstack/react-query';

interface Props {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

export function useToggleCustomer({ onSuccess, onError }: Props) {
  return useMutation({
    mutationKey: ['toggle-costumer'],
    mutationFn: async (request: { documentId: string; bool: boolean }) => {
      return request.bool;
    },
    onSuccess,
    onError,
  });
}
