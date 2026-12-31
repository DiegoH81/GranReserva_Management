import { useState } from "react";

import { Field } from "../../components/form/Field";
import { Input } from "../../components/form/Input";
import { Select } from "../../components/form/Select";
import { Button } from "../../components/Button";
import { MOVEMENT_LABEL, MOVEMENT_SIGN, UNIT_LABEL } from "./label";

import type React from "react";
import type { InventoryItem, MovementType } from "../../../shared/schemas/Inventory";

type MovementFormProps = {
    item: InventoryItem;
    onSave: (type: MovementType, delta: number, notes: string) => void;
    onCancel: () => void;
};

export function MovementForm(props: MovementFormProps)
{
    const item = props.item;
    const onSave = props.onSave;
    const onCancel = props.onCancel;

    const [type, setType] = useState<MovementType>("purchase");
    const [quantity, setQuantity] = useState<number>(0);
    const [notes, setNotes] = useState<string>("");

    // Adjustment is done to the current stock
    let delta = MOVEMENT_SIGN[type] * quantity;
    if (type === "adjustment")
        delta = quantity - item.currentStock;

    const result = item.currentStock + delta;

    let error = "";
    if (result < 0)
        error = "El stock no puede quedar negativo";
    else if (type !== "adjustment" && quantity <= 0)
        error = "Ingresa una cantidad mayor a 0";
    else if (type === "adjustment" && delta === 0)
        error = "El stock contado es igual al actual";

    function handleSubmit(e: React.FormEvent)
    {
        e.preventDefault();
        if (error !== "")
            return;
        onSave(type, delta, notes);
    }

    const unit = UNIT_LABEL[item.unit];

    return (
        <form onSubmit = {handleSubmit} className = "grid grid-cols-2 gap-4">
            <div className = "col-span-2">
                <div className = "font-semibold">{item.name}</div>
                <div className = "text-sm text-muted">Stock actual: {item.currentStock} {unit}</div>
            </div>

            <Field label = "Tipo">
                <Select value = {type} onChange = {(e) => setType(e.target.value as MovementType)}>
                    {Object.entries(MOVEMENT_LABEL).map(([value, label]) => (
                        <option key = {value} value = {value}>{label}</option>
                    ))}
                </Select>
            </Field>

            <Field label = {type === "adjustment" ? `Stock contado (${unit})` : `Cantidad (${unit})`}>
                <Input
                    type = "number"
                    step = "0.01"
                    min = "0"
                    value = {quantity}
                    onChange = {(e) => setQuantity(Number(e.target.value))}
                />
            </Field>

            <Field label = "Notas" wide>
                <Input
                    value = {notes}
                    placeholder = "Opcional"
                    onChange = {(e) => setNotes(e.target.value)}
                />
            </Field>

            <div className = "col-span-2 text-sm">
                Stock resultante: <span className = "font-semibold">{result.toFixed(2)} {unit}</span>
                {error !== "" && <div className = "text-red">{error}</div>}
            </div>

            <div className = "col-span-2 flex justify-end gap-2">
                <Button onClick = {onCancel}>Cancelar</Button>
                <Button type = "submit" variant = "primary">Guardar</Button>
            </div>
        </form>
    );
}