import type { ProductItem, InventoryItem, ItemUnit } from "../../../shared/schemas/Inventory"

type RecipeRowProps  = {
    recipeItem: ProductItem;
    ingredient: InventoryItem;
}

const UNIT_LABEL: Record<ItemUnit, string> = {
    kg: "kg",
    l: "l",
    bottle: "botella",
    unit: "unidad",
};

function RecipeRow(props: RecipeRowProps)
{
    const recipeItem = props.recipeItem;
    const ingredient = props.ingredient;

    return (
        <tr>
            <td>{ingredient.name}</td>
            <td>{recipeItem.quantity}</td>
            <td>{UNIT_LABEL[ingredient.unit]}</td>
            <td>{ingredient.unitCost}</td>
            <td>{(ingredient.unitCost * recipeItem.quantity).toFixed(2)}</td>
        </tr>
    )
}

type RecipeTableProps = {
    recipe: ProductItem[];
    inventory: InventoryItem[];
};

export function RecipeTable(props: RecipeTableProps)
{
    const recipe = props.recipe;
    const inventory = props.inventory;

    let totalCost = 0.0;
    for (const recipeItem of recipe)
    {
        const ingredient = inventory.find((i) => i.id === recipeItem.itemId);
        if (ingredient)
            totalCost += ingredient.unitCost * recipeItem.quantity;
    }

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Ingrediente</th>
                        <th>Cantidad</th>
                        <th>Unidad</th>
                        <th>Costo Unitario</th>
                        <th>Costo Final</th>
                    </tr>
                </thead>
                <tbody>
                    {recipe.map((recipeItem) => {
                        const ingredient = inventory.find((i) => i.id === recipeItem.itemId);
                        if (!ingredient)
                            return null;

                        return (
                            <RecipeRow
                                key = {recipeItem.itemId}
                                recipeItem={recipeItem}
                                ingredient={ingredient}
                            />
                        )
                    })}
                </tbody>
                <tfoot>
                    <tr>
                        <td>Costo por porción</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>{totalCost.toFixed(2)}</td>
                    </tr>
                </tfoot>
            </table>


        </div>
    )
}