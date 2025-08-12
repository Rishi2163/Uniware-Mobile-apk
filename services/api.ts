// src/services/api.ts
import axios from "axios";

const apiUrl = "https://gist.githubusercontent.com/Rishi2163/a0f88df1f6b44a2faddb124b9556ef8a/raw/8385f2c5e7b186e381611b918a93601733366b4d/gistfile1.txt"; // your mock data URL

export const fetchAllPicklists = async () => {
  const response = await axios.get(apiUrl, {
    headers: {
      Accept: "application/json",
    },
  });
  return response.data.picklistItems;
};

// Get picklist by ID
export const fetchPicklistById = async (picklistId: string) => {
  const picklists = await fetchAllPicklists();
  return picklists.find((item:any) => item.id === picklistId);
};

// Get shelf by ID within a picklist

export const fetchShelvesInPicklist = async (picklistCode: string) => {
  const picklists = await fetchAllPicklists();
  const found = picklists.find((item: any) => item.picklistCode === picklistCode);
  return found?.shelfItems || []; // ⬅ return shelfItems directly
};

// export const fetchSKUItemsFromShelf = async (picklistId: string, shelfId: string) => {
//   const picklist = await fetchPicklistById(picklistId);
//   const shelf = picklist?.shelfItems.find((shelf:any) => shelf.id === shelfId);
//   return shelf?.skuInputProducts || [];
// };
export const fetchSKUItemsFromShelf = async (picklistId: any, shelfId: string) => {
  const shelfItems = await fetchShelvesInPicklist(picklistId);
  const matchingShelf = shelfItems.find((item: any) => item.shelfCode === shelfId);
  return matchingShelf?.skuInputProducts ?? [];
};