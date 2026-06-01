import { useQuery } from '@tanstack/react-query';
import { fakeRows, headers } from './fakedata';

export function useGetCustomers(params?: any) {
  return useQuery({
    queryKey: ['get-customers', params],
    queryFn: async () => {
      // mock data substituir pela integração
      return { headers, rows: fakeRows };
    },
    initialData: { headers, rows: fakeRows },
  });
}
