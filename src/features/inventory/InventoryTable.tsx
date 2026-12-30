import type { InventoryItem, ItemCategory, ItemUnit } from "../../../shared/schemas/Inventory"

export type InventoryRowProps = {
    item: InventoryItem;
};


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

function InventoryRow(props: InventoryRowProps)
{
    const item = props.item;
    const itemIsLow = item.currentStock < item.minStock;

    return (
        <tr>
            <td>{item.name}</td>
            <td>{CATEGORY_LABEL[item.category]}</td>
            <td>{UNIT_LABEL[item.unit]}</td>
            <td>{item.unitCost}</td>
            <td>{item.currentStock}</td>
            <td>{item.minStock}</td>
            <td>{itemIsLow ? "Stock Bajo" : "Stock Normal" }</td>
        </tr>
    )
}

type InventoryTableProps = {
    items: InventoryItem[];
};

export function InventoryTable(props: InventoryTableProps)
{
    const items = props.items;
    
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Ingrediente</th>
                        <th>Categoría</th>
                        <th>Unidad</th>
                        <th>Costo Unitario</th>
                        <th>Stock Actual</th>
                        <th>Stock Mínimo</th>
                        <th>Estado</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((row) => (
                        <InventoryRow key = {row.id} item = {row} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}