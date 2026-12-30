import { getRecipeCost } from "../menu/recipeCost";

import type { Product, ProductItem, InventoryItem } from "../../../shared/schemas/Inventory";

export function getPresetCost(products: Product[], recipes: ProductItem[], inventory: InventoryItem[]): number
{
    let total = 0;
    for (const product of products)
    {
        const recipe = recipes.filter((line) => line.productId === product.id);
        total += getRecipeCost(recipe, inventory);
    }
    return total;
}