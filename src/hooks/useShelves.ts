import { useQuery } from '@tanstack/react-query';
import { fetchShelvesInPicklist } from '../../services/api';
import { Shelf } from '../../shared/schema';

export const useShelves = (picklistCode: string) => {
  return useQuery<Shelf[]>({
    queryKey: ['Shelves', picklistCode], // unique query per code
    queryFn: () => fetchShelvesInPicklist(picklistCode),
    enabled: !!picklistCode, // only run when code is provided
  });
};
