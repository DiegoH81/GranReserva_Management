import { useState } from "react";

import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { InventoryForm } from "./InventoryForm";
import { Panel } from "../../components/Panel";
import { InventoryTable } from "./InventoryTable";
import { FILTERS } from "./label";
import { MovementForm } from "./MovementForm";

import type { InventoryItem, StockMovement, MovementType } from "../../../shared/schemas/Inventory"
import type { Filter } from "./label";


const SAMPLE_INVENTORY: InventoryItem[] = [
    { id: 1, name: "Pierna de cerdo", category: "food", unit: "kg", unitCost: 22, minStock: 20, currentStock: 38, active: true },
    { id: 2, name: "Papa amarilla", category: "food", unit: "kg", unitCost: 3.6, minStock: 25, currentStock: 45, active: true },
    { id: 3, name: "Cebolla roja", category: "food", unit: "kg", unitCost: 3.2, minStock: 10, currentStock: 6, active: true },
    { id: 4, name: "Queso fresco", category: "food", unit: "kg", unitCost: 16, minStock: 5, currentStock: 12, active: true },
    { id: 5, name: "Pisco quebranta", category: "liquor", unit: "bottle", unitCost: 35, minStock: 12, currentStock: 24, active: true },
    { id: 6, name: "Espumante", category: "liquor", unit: "bottle", unitCost: 28, minStock: 12, currentStock: 8, active: true },
    { id: 7, name: "Cerveza (caja 12)", category: "beverage", unit: "unit", unitCost: 60, minStock: 6, currentStock: 15, active: true },
    { id: 8, name: "Gaseosa 3 L", category: "beverage", unit: "unit", unitCost: 9.5, minStock: 10, currentStock: 30, active: true },
];

export function InventoryPage()
{
    const [items, setItems] = useState<InventoryItem[]>(SAMPLE_INVENTORY);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [searchField, setSearch] = useState<string>("");
    const [filterField, setFilter] = useState<Filter>("all");
    const [editing, setEditing] = useState<InventoryItem | null>(null);

    const [movements, setMovements] = useState<StockMovement[]>([]);
    const [movingItem, setMovingItem] = useState<InventoryItem | null>(null);

    function registerMovement(type: MovementType, delta: number, notes: string)
    {
        if (movingItem === null)
            return;

        let maxId = 0;
        for (const m of movements)
        {
            if (m.id > maxId)
                maxId = m.id;
        }

        const now = new Date().toISOString();
        setMovements([...movements, {
            id: maxId + 1,
            itemId: movingItem.id,
            type: type,
            quantity: delta,
            date: now,
            notes: notes,
            createdAt: now,
            createdBy: 1,
        }]);

        const updated: InventoryItem[] = [];
        for (const item of items)
        {
            if (item.id === movingItem.id)
                updated.push({ ...item, currentStock: item.currentStock + delta });
            else
                updated.push(item);
        }

        setItems(updated);
        setMovingItem(null);
    }

    function openNew()
    {
        setEditing(null);
        setShowForm(true);
    }

    function openEdit(item: InventoryItem)
    {
        setEditing(item);
        setShowForm(true);
    }

    function saveIngredient(data: Omit<InventoryItem, "id">)
    {
        if (editing === null)
        {
            let maxId = 0;
            for (const item of items)
            {
                if (item.id > maxId)
                    maxId = item.id;
            }
            setItems([...items, { ...data, id: maxId + 1 }]);
        }
        else
        {
            const updated: InventoryItem[] = [];
            for (const item of items)
            {
                if (item.id === editing.id)
                    updated.push({ ...data, id: editing.id });
                else
                    updated.push(item);
            }
            setItems(updated);
        }

        setShowForm(false);
    }
    
    const filteredRows: InventoryItem[] = [];
    for (const row of items)
    {
        if (filterField !== "all" && row.category !== filterField)
            continue;
        if (!row.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;

        filteredRows.push(row);
    }
    
    return (
        <div className = "flex flex-col gap-4">
            <PageHeader 
                eyebrow="Control de almacén"
                title="Inventario"
                subtitle="Consulta existencias, costos y productos que necesitan reposición"
                action={<Button variant = "primary" onClick = {openNew}>+ Nuevo ingrediente</Button>}
            />

            <div className="flex items-center gap-3" >
                <input
                    value={searchField}
                    onChange={(e)=> setSearch(e.target.value)}
                    placeholder="Buscar item"
                    className = "flex-1 rounded-lg border border-line bg-paper px-4 py-2.5 text-sm"
                />

                <div className = "flex gap-2">
                    {FILTERS.map((item) => (
                        <button
                            key = {item.value}
                            onClick = {() => setFilter(item.value)}
                            className = {item.value === filterField
                                ? "rounded-full bg-wine-dark px-3 py-1.5 text-xs text-white"
                                : "rounded-full border border-line bg-paper px-3 py-1.5 text-xs"}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <Panel>
                <InventoryTable items = {filteredRows} onMove = {setMovingItem} onEdit = {openEdit} />
            </Panel>
            
            {showForm && (
                <Modal title = {editing ? "Editar ingrediente" : "Nuevo ingrediente"} onClose = {() => setShowForm(false)}>
                    <InventoryForm
                        initial = {editing ?? undefined}
                        onSave = {saveIngredient}
                        onCancel = {() => setShowForm(false)}
                    />
                </Modal>
            )}

            {movingItem && (
                <Modal title = "Registrar movimiento" onClose = {() => setMovingItem(null)}>
                    <MovementForm
                        item = {movingItem}
                        onSave = {registerMovement}
                        onCancel = {() => setMovingItem(null)}
                    />
                </Modal>
            )}
        </div>
    )
}