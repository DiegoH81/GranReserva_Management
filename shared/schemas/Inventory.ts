import type { Course } from "./Quote"

export type ItemCategory = "food" | "liquor" | "beverage";
export type ItemUnit = "kg" | "l" | "bottle" | "unit";

export type InventoryItem = {
    id: number;
    name: string;
    category: ItemCategory;
    unit: ItemUnit;
    unitCost: number;
    minStock: number;
    currentStock: number;
    active: boolean;
};

export type ProductItem = {
    productId: number;
    itemId: number;
    quantity: number;
};


export type ProductKind = "dish" | "drink";
export type Product = {
    id: number;
    name: string;
    kind: ProductKind;
    course?: Course;
    price: number;
    active: boolean;
};

export type MovementType = "purchase" | "consumption" | "waste" | "adjustment";

export type StockMovement = {
    id: number;
    itemId: number;
    type: MovementType;
    quantity: number;
    date: string;
    quoteId?: number;
    notes?: string;
    createdAt: string;
    createdBy: number;
};