import { useState } from "react";

import { Chip } from "../../components/Chip";

import { Input } from "../../components/form/Input";
import { Panel } from "../../components/Panel";
import { Field } from "../../components/form/Field";
import { Select } from "../../components/form/Select";
import { Button } from "../../components/Button";
import { FILTERS, UNIT_LABEL } from "../inventory/label";

import type { InventoryItem } from "../../../shared/schemas/Inventory";
import type { Filter } from "../inventory/label";

type IngredientPickerProps = {
    inventory: InventoryItem[];
    usedIds: number[];
    onAdd: (itemIds: number[]) => void;
    onCancel: () => void;
};

export function IngredientPicker(props: IngredientPickerProps)
{
    const [searchField, setSearch] = useState<string>("");
    const [filterField, setFilter] = useState<string>("all");
    const [selected, setSelected] = useState<number[]>([]);

    const inventory = props.inventory;
    const usedIds = props.usedIds;
    const onAdd = props.onAdd;
    const onCancel = props.onCancel;

    function toggle(id: number)
    {
        if (selected.includes(id))
            setSelected(selected.filter((s) => s !== id));
        else
            setSelected([...selected, id]);
    }

    const filteredItems: InventoryItem[] = [];
    for (const item of inventory)
    {
        if (filterField !== "all" && item.category !== filterField)
            continue;
        if (!item.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;
        filteredItems.push(item);
    }

    return (
        <Panel className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-4">
                <h1>Agregar ingrediente</h1>
                <Button type="button" onClick={onCancel}>Cancelar</Button>
            </div>
            <form className = "flex flex-col gap-3">
                <Field label = "Buscar ingrediente">
                    <Input
                        placeholder="Ingresar nombre de ingrediente"
                        value = {searchField}
                        onChange = {(e) => setSearch(e.target.value)}
                    />
                </Field>

                <div className = "flex flex-wrap gap-2">
                    {FILTERS.map((item) => (
                        <Chip
                            key = {item.value}
                            active = {item.value === filterField}
                            onClick = {() => setFilter(item.value)}
                        >
                            {item.label}
                        </Chip>
                    ))}
                </div>
                
                <div className = "flex max-h-80 flex-col gap-1 overflow-y-auto">
                    {filteredItems.map((item) => {
                        const used = usedIds.includes(item.id);
                        const marked = selected.includes(item.id);

                        return (
                            <button
                                key = {item.id}
                                type = "button"
                                disabled = {used}
                                onClick = {() => toggle(item.id)}
                                className = {marked
                                    ? "flex justify-between rounded-lg border border-wine/30 bg-wine-soft p-3 text-left"
                                    : "flex justify-between rounded-lg border border-transparent p-3 text-left hover:bg-cream disabled:opacity-50"}
                            >
                                <span>{marked ? ":D " : ""}{item.name}</span>
                                <span className = "text-sm text-muted">
                                    {used ? "agregado" : `${UNIT_LABEL[item.unit]} · S/ ${item.unitCost.toFixed(2)}`}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <Button type = "button" variant = "primary" onClick = {() => onAdd(selected)}>
                    Agregar ({selected.length})
                </Button>
            </form>
        </Panel>
    )
}