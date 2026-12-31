import { useState } from "react";

import { Panel } from "../../components/Panel";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { Field } from "../../components/form/Field";
import { Input } from "../../components/form/Input";
import { ProductsTable } from "./ProductTable";
import { ProductPicker } from "./ProductPicker";
import { getPresetCost } from "./presetCost";
import { COURSE_LABEL } from "../../utils/labels";
import { money } from "../../utils/money";

import type React from "react";
import type { Product, ProductItem, InventoryItem } from "../../../shared/schemas/Inventory";
import type { Preset } from "../../../shared/schemas/Preset";
import type { Course } from "../../../shared/schemas/Quote";

const COURSE_ORDER = Object.keys(COURSE_LABEL) as Course[];

type PresetEditorProps = {
    draft: Preset;
    products: Product[];
    recipes: ProductItem[];
    inventory: InventoryItem[];
    isNew: boolean;
    onChange: (changes: Partial<Preset>) => void;
    onAddProducts: (productIds: number[]) => void;
    onRemoveProduct: (productId: number) => void;
    onSave: () => void;
};

export function PresetEditor(props: PresetEditorProps)
{
    const draft = props.draft;
    const products = props.products;
    const recipes = props.recipes;
    const inventory = props.inventory;
    const isNew = props.isNew;
    const onChange = props.onChange;
    const onAddProducts = props.onAddProducts;
    const onRemoveProduct = props.onRemoveProduct;
    const onSave = props.onSave;

    const [showPicker, setShowPicker] = useState<boolean>(false);

    // Products of the draft, sorted by course
    const selectedProducts: Product[] = [];
    for (const id of draft.productIds)
    {
        const product = products.find((p) => p.id === id);
        if (product)
            selectedProducts.push(product);
    }
    selectedProducts.sort((a, b) =>
        COURSE_ORDER.indexOf(a.course ?? "main") - COURSE_ORDER.indexOf(b.course ?? "main"));

    // Money
    const cost = getPresetCost(selectedProducts, recipes, inventory);
    const margin = draft.pricePerPerson - cost;
    const marginPercent = draft.pricePerPerson > 0 ? (margin / draft.pricePerPerson) * 100 : 0;

    function handleSubmit(e: React.FormEvent)
    {
        e.preventDefault();
        onSave();
    }

    function handleAdd(ids: number[])
    {
        onAddProducts(ids);
        setShowPicker(false);
    }

    return (
        <Panel className = "p-5">
            <form onSubmit = {handleSubmit} className = "flex flex-col gap-4">
                <div className = "grid grid-cols-2 gap-4">
                    <Field label = "Nombre del preset">
                        <Input
                            value = {draft.name}
                            placeholder = "Introduzca el nombre del preset"
                            onChange = {(e) => onChange({ name: e.target.value })}
                        />
                    </Field>

                    <Field label = "Precio por persona (S/)">
                        <Input
                            type = "number"
                            step = "0.01"
                            value = {draft.pricePerPerson}
                            onChange = {(e) => onChange({ pricePerPerson: Number(e.target.value) })}
                        />
                    </Field>
                </div>

                <Button onClick = {() => setShowPicker(true)}>+ Agregar plato</Button>

                <ProductsTable products = {selectedProducts} onRemove = {onRemoveProduct} />

                <div className = "grid grid-cols-3 gap-4 text-sm">
                    <div>Costo por persona: {money(cost)}</div>
                    <div>Precio de venta: {money(draft.pricePerPerson)}</div>
                    <div>Margen: {marginPercent.toFixed(0)} %</div>
                </div>

                <Button type = "submit" variant = "primary">
                    {isNew ? "Crear preset" : "Guardar cambios"}
                </Button>
            </form>

            {showPicker && (
                <Modal title = "Agregar platos" onClose = {() => setShowPicker(false)}>
                    <ProductPicker
                        products = {products}
                        usedIds = {draft.productIds}
                        onAdd = {handleAdd}
                        onCancel = {() => setShowPicker(false)}
                    />
                </Modal>
            )}
        </Panel>
    );
}