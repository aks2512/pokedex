/* eslint-disable import/no-cycle */
import { IUser } from '@/hooks/useAuth';
import api from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export function useGetFullUser(enabled?: boolean) {
  return useQuery({
    queryKey: ['get-full-user'],
    queryFn: async () => {
      const { data } = await api.get<IUser>('users/me');
      return data;
    },
    enabled,
  });
}
