import { useState } from "react";

import { Panel } from "../../components/Panel";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { Field } from "../../components/form/Field";
import { Input } from "../../components/form/Input";
import { Select } from "../../components/form/Select";
import { RecipeTable } from "./RecipeTable";
import { IngredientPicker } from "./IngredientPicker";
import { getRecipeCost } from "./recipeCost";
import { COURSE_LABEL, COURSE_KIND } from "../../utils/labels";
import { money } from "../../utils/money";

import type React from "react";
import type { Product, ProductItem, InventoryItem } from "../../../shared/schemas/Inventory";
import type { Course } from "../../../shared/schemas/Quote";

type DishEditorProps = {
    draft: Product;
    recipe: ProductItem[];
    inventory: InventoryItem[];
    isNew: boolean;
    onChange: (changes: Partial<Product>) => void;
    onAddIngredients: (itemIds: number[]) => void;
    onRemoveIngredient: (itemId: number) => void;
    onChangeQuantity: (itemId: number, quantity: number) => void;
    onSave: () => void;
};

export function DishEditor(props: DishEditorProps)
{
    const draft = props.draft;
    const recipe = props.recipe;
    const inventory = props.inventory;
    const isNew = props.isNew;
    const onChange = props.onChange;
    const onAddIngredients = props.onAddIngredients;
    const onRemoveIngredient = props.onRemoveIngredient;
    const onChangeQuantity = props.onChangeQuantity;
    const onSave = props.onSave;

    const [showPicker, setShowPicker] = useState<boolean>(false);

    // Money
    const portionCost = getRecipeCost(recipe, inventory);
    const margin = draft.price - portionCost;
    const marginPercent = draft.price > 0 ? (margin / draft.price) * 100 : 0;

    function handleSubmit(e: React.FormEvent)
    {
        e.preventDefault();
        onSave();
    }

    function handleAdd(itemIds: number[])
    {
        onAddIngredients(itemIds);
        setShowPicker(false);
    }

    return (
        <Panel className = "p-5">
            <form onSubmit = {handleSubmit} className = "flex flex-col gap-4">
                <div className = "grid grid-cols-2 gap-4">
                    <Field label = "Nombre del plato">
                        <Input
                            value = {draft.name}
                            placeholder = "Introduzca el nombre del plato"
                            onChange = {(e) => onChange({ name: e.target.value })}
                        />
                    </Field>

                    <Field label = "Tiempo">
                        <Select
                            value = {draft.course}
                            onChange = {(e) =>
                            {
                                const course = e.target.value as Course;
                                onChange({ course: course, kind: COURSE_KIND[course] });
                            }}
                        >
                            {Object.entries(COURSE_LABEL).map(([value, label]) => (
                                <option key = {value} value = {value}>{label}</option>
                            ))}
                        </Select>
                    </Field>
                </div>

                <Button onClick = {() => setShowPicker(true)}>+ Agregar ingrediente</Button>

                <RecipeTable
                    recipe = {recipe}
                    inventory = {inventory}
                    onRemove = {onRemoveIngredient}
                    onChangeQuantity = {onChangeQuantity}
                />

                <div className = "grid grid-cols-3 items-end gap-4 text-sm">
                    <div>Costo por porción: {money(portionCost)}</div>
                    <Field label = "Precio de venta (S/)">
                        <Input
                            type = "number"
                            step = "0.01"
                            value = {draft.price}
                            onChange = {(e) => onChange({ price: Number(e.target.value) })}
                        />
                    </Field>
                    <div>Margen: {marginPercent.toFixed(0)} %</div>
                </div>

                <Button type = "submit" variant = "primary">
                    {isNew ? "Crear plato" : "Guardar cambios"}
                </Button>
            </form>

            {showPicker && (
                <Modal title = "Agregar ingredientes" onClose = {() => setShowPicker(false)}>
                    <IngredientPicker
                        inventory = {inventory}
                        usedIds = {recipe.map((line) => line.itemId)}
                        onAdd = {handleAdd}
                        onCancel = {() => setShowPicker(false)}
                    />
                </Modal>
            )}
        </Panel>
    );
}