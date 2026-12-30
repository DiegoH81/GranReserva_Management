import type { Product } from "../../../shared/schemas/Inventory";

export function getPresetCost(products: Product[]): number
{
    let total = 0;
    for (const productItem of products)
        total += productItem.price;

    return total;
}