import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

async function fetchUsers() {
  const { data } = await api.get('/users');
  return data;
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 60000,
    retry: 2,
  });
}