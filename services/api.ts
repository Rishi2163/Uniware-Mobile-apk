// src/services/api.ts
import { apiClient } from "../src/lib/queryClient";
import type { Picklist } from "../shared/schema";

// Expect a REST endpoint returning either { picklistItems: Picklist[] } or Picklist[] directly
const PICKLISTS_ENDPOINT = "/picklists"; // update if your server path differs
const PICKLISTS_ABSOLUTE_URL = "https://gist.githubusercontent.com/Rishi2163/a0f88df1f6b44a2faddb124b9556ef8a/raw/8385f2c5e7b186e381611b918a93601733366b4d/gistfile1.txt"; // hardcoded JSON URL

export const fetchAllPicklists = async (): Promise<Picklist[]> => {
  const url = PICKLISTS_ABSOLUTE_URL && PICKLISTS_ABSOLUTE_URL.trim().length > 0
    ? PICKLISTS_ABSOLUTE_URL
    : PICKLISTS_ENDPOINT;
  const response = await apiClient.get(url, { headers: { Accept: "application/json" } });
  const data = response.data;
  if (Array.isArray(data)) return data as Picklist[];
  if (data && Array.isArray(data.picklistItems)) return data.picklistItems as Picklist[];
  return [];
};

// Get picklist by ID
export const fetchPicklistById = async (picklistId: string) => {
  const picklists = await fetchAllPicklists();
  return picklists.find((item: Picklist) => item.id === picklistId);
};

// Get shelf by ID within a picklist

export const fetchShelvesInPicklist = async (picklistCode: string) => {
  const picklists = await fetchAllPicklists();
  const found = picklists.find((item: Picklist) => item.picklistCode === picklistCode);
  return found?.shelfItems || [];
};

// export const fetchSKUItemsFromShelf = async (picklistId: string, shelfId: string) => {
//   const picklist = await fetchPicklistById(picklistId);
//   const shelf = picklist?.shelfItems.find((shelf:any) => shelf.id === shelfId);
//   return shelf?.skuInputProducts || [];
// };
export const fetchSKUItemsFromShelf = async (picklistCode: string, shelfId: string) => {
  const shelfItems = await fetchShelvesInPicklist(picklistCode);
  const skuItems = shelfItems.filter((item: any) => item.shelfCode === shelfId);
  return skuItems;
};