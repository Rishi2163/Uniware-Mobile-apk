import { useQuery } from '@tanstack/react-query';
import { fetchSKUItemsFromShelf } from '../../services/api';
import { SKUItem } from '../../shared/schema';

export const useSkus = (picklistCode: string,shelfId:string) => {
  return useQuery<SKUItem[]>({
    queryKey: ['Skus', picklistCode,shelfId], // unique query per code
    queryFn: () => fetchSKUItemsFromShelf(picklistCode,shelfId),
    enabled: !!picklistCode&&!!shelfId, // only run when code is provided
  });
};
