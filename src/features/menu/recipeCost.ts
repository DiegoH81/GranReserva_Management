import type { ProductItem, InventoryItem } from "../../../shared/schemas/Inventory";

export function getRecipeCost(recipe: ProductItem[], inventory: InventoryItem[]): number
{
    let total = 0;
    for (const recipeItem of recipe)
    {
        const ingredient = inventory.find((i) => i.id === recipeItem.itemId);
        if (ingredient)
            total += ingredient.unitCost * recipeItem.quantity;
    }
    return total;
}