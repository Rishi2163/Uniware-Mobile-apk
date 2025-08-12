// Shared types and schemas for the React Native app
// This mirrors the web app's schema but uses only Zod validation (no Drizzle for mobile)
import { z } from "zod";

// User schema matching the web app
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password: z.string(),
});

export const insertUserSchema = userSchema.pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = z.infer<typeof userSchema>;

// Picklist data structure from the web app
export interface Picklist {
  id: string;
  picklistCode: string;
  pendingQuantity: number;
  pendingSection: number;
  channel: string;
  customer: string;
  sku: string;
  fulfillmentTAT: string;
  order: string;
  paymentMethod: string;
  shelfItems: Shelf[];
}

export interface Shelf {
  status: string;
  code: any;
  id: string;
  shelfCode: string;
  skuCount: number;
  pendingQty: number;
  skuInputProducts: SKUItem[];
}

export interface SKUItem {
  isPicking: { backgroundColor: string; borderColor: string; };
  id: string;
  name: string;
  sku: string;
  quantity: number;
  pickedQuantity: number;
  vendor: string;
  status: string;
  mrp: number;
  mfgDate: string;
  color: string;
}


// Barcode mode context type
export interface BarcodeModeContextType {
  barcodeMode: boolean;
  setBarcodeMode: (mode: boolean) => void;
}