import type { ItemCategory, ItemUnit, MovementType } from "../../../shared/schemas/Inventory";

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

export const MOVEMENT_LABEL: Record<MovementType, string> = {
    purchase: "Compra",
    consumption: "Consumo",
    waste: "Merma",
    adjustment: "Ajuste",
};

export const MOVEMENT_SIGN: Record<MovementType, number> = {
    purchase: 1,
    consumption: -1,
    waste: -1,
    adjustment: 1,
};