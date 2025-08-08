import { useQuery } from '@tanstack/react-query';
import { fetchAllPicklists } from '../../services/api';
import { Picklist } from '../../shared/schema';

export const usePicklists = () => {
  return useQuery<Picklist[]>({
    queryKey: ['picklists'],
    queryFn: fetchAllPicklists,
  });
};