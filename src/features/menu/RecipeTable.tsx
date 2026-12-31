import { Button } from "../../components/Button";
import { Input } from "../../components/form/Input";

import type { ProductItem, InventoryItem, ItemUnit } from "../../../shared/schemas/Inventory"

type RecipeRowProps  = {
    recipeItem: ProductItem;
    ingredient: InventoryItem;
    onDelete?: () =>void;
    onChangeQuantity: (quantity: number) => void;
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
    const onDelete = props.onDelete;
    const onChangeQuantity = props.onChangeQuantity;

    return (
        <tr>
            <td>{ingredient.name}</td>
            <td> <Input value={recipeItem.quantity}
                        placeholder="Ingrese la cantidad"
                        onChange={(e) => onChangeQuantity(Number(e.target.value))}/></td>
            <td>{UNIT_LABEL[ingredient.unit]}</td>
            <td>{ingredient.unitCost}</td>
            <td>{(ingredient.unitCost * recipeItem.quantity).toFixed(2)}</td>
            <td><Button onClick={onDelete}>Eliminar</Button></td>
        </tr>
    )
}

type RecipeTableProps = {
    recipe: ProductItem[];
    inventory: InventoryItem[];
    onRemove: (itemId: number) => void;
    onChangeQuantity: (itemId: number, quantity: number) => void;
};

export function RecipeTable(props: RecipeTableProps)
{
    const recipe = props.recipe;
    const inventory = props.inventory;
    const onRemove = props.onRemove;
    const onChangeQuantity = props.onChangeQuantity;
    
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
                        <th>Accion</th>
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
                                onDelete={() => onRemove(recipeItem.itemId)}
                                onChangeQuantity={(quantity) => onChangeQuantity(recipeItem.itemId, quantity)}
                            />
                        )
                    })}
                </tbody>
            </table>


        </div>
    )
}