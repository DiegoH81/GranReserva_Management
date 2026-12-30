import type { ItemCategory, ItemUnit } from "../../../shared/schemas/Inventory";

export const CATEGORY_LABEL: Record<ItemCategory, string> = {
    food: "Insumo",
    liquor: "Licor",
    beverage: "Bebida",
};

export const UNIT_LABEL: Record<ItemUnit, string> = {
    kg: "kg",
    l: "l",
    bottle: "botella",
    unit: "unidad",
};

export type Filter = ItemCategory  | "all";

export const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "Todos" },
    { value: "food", label: "Insumos" },
    { value: "liquor", label: "Licores" },
    { value: "beverage", label: "Bebidas" },
];