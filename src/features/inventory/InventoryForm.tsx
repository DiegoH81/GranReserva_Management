import { useState } from "react";

import { CATEGORY_LABEL, UNIT_LABEL } from "./label";
import { Field } from "../../components/form/Field"
import { Input } from "../../components/form/Input"
import { Select } from "../../components/form/Select"
import { Button } from "../../components/Button";

import type { InventoryItem, ItemCategory, ItemUnit } from "../../../shared/schemas/Inventory";

type IngredientFormProps = {
    initial?: InventoryItem;
    onSave: (item: Omit<InventoryItem, "id">) => void;
    onCancel: () => void;
};

type IngredientDraft = Omit<InventoryItem, "id" | "active">;

const EMPTY_DRAFT: IngredientDraft = {
    name: "",
    category: "food",
    unit: "kg",
    unitCost: 0,
    minStock: 0,
    currentStock: 0,
};

export function InventoryForm(props: IngredientFormProps)
{
    const initial = props.initial;
    const onSave = props.onSave;
    const onCancel = props.onCancel;

    const [draft, setDraft] = useState<IngredientDraft>(initial ?? EMPTY_DRAFT);

    function handleSubmit(e: React.FormEvent)
    {
        e.preventDefault();
        if (draft.name.trim() === "")
            return;
        onSave({ ...draft, active: initial ? initial.active : true });
    }

    function update(changes: Partial<IngredientDraft>)
    {
        setDraft({ ...draft, ...changes });
    }

    return (
        <form onSubmit = {handleSubmit} className = "grid grid-cols-2 gap-4">
            <Field label = "Nombre" wide>
                <Input value = {draft.name} onChange = {(e) => update({ name: e.target.value })} />
            </Field>

            <Field label = "Categoría">
                <Select value = {draft.category} onChange = {(e) => update({ category: e.target.value as ItemCategory })}>
                    {Object.entries(CATEGORY_LABEL).map(([value, label]) => (
                        <option key = {value} value = {value}>{label}</option>
                    ))}
                </Select>
            </Field>
            <Field label = "Unidad">
                <Select value = {draft.unit} onChange = {(e) => update({ unit: e.target.value as ItemUnit })}>
                    {Object.entries(UNIT_LABEL).map(([value, label]) => (
                        <option key = {value} value = {value}>{label}</option>
                    ))}
                </Select>
            </Field>

            <Field label = "Costo unitario (S/)">
                <Input
                    type = "number" step = "0.01"
                    value = {draft.unitCost} onChange = {(e) => update({ unitCost: Number(e.target.value) })} />
            </Field>

            <Field label = "Stock mínimo">
                <Input type = "number" step = "0.01" value = {draft.minStock} onChange = {(e) => update({ minStock: Number(e.target.value) })} />
            </Field>

            {!initial && (
                <Field label = "Stock inicial">
                    <Input type = "number" step = "0.01" value = {draft.currentStock} onChange = {(e) => update({ currentStock: Number(e.target.value) })} />
                </Field>
            )}

            <div className = "col-span-2 flex justify-end gap-2">
                <Button type = "button" onClick = {onCancel}>Cancelar</Button>
                <Button type = "submit" variant = "primary">Guardar</Button>
            </div>
        </form>
    )
}