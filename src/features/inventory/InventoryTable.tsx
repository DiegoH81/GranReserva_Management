import { CATEGORY_LABEL, UNIT_LABEL } from "./label";
import { Button } from "../../components/Button";

import type { InventoryItem, ItemCategory, ItemUnit } from "../../../shared/schemas/Inventory"

export type InventoryRowProps = {
    item: InventoryItem;
    onMove: () => void;
    onEdit: () => void;
};

function InventoryRow(props: InventoryRowProps)
{
    const item = props.item;
    const onMove = props.onMove;
    const onEdit = props.onEdit;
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
            <td>
                <div className = "flex gap-2">
                    <Button onClick = {onMove}>Movimiento</Button>
                    <Button onClick = {onEdit}>Editar</Button>
                </div>
            </td>
        </tr>
    )
}

type InventoryTableProps = {
    items: InventoryItem[];
    onMove: (item: InventoryItem) => void;
    onEdit: (item: InventoryItem) => void;
};

export function InventoryTable(props: InventoryTableProps)
{
    const items = props.items;
    const onMove = props.onMove;
    const onEdit = props.onEdit;
    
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
                        <InventoryRow
                            key = {row.id}
                            item = {row}
                            onMove={() => onMove(row)}
                            onEdit={() => onEdit(row)}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}