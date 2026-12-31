import { useState } from "react";

import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/Button";
import { ProductsTable } from "./ProductTable";
import { ProductPicker } from "./ProductPicker";
import { Panel } from "../../components/Panel";
import { Input } from "../../components/form/Input";
import { Field } from "../../components/form/Field";
import { PresetList } from "./PresetList";
import { getPresetCost } from "./presetCost";
import { Modal } from "../../components/Modal";
import { COURSE_LABEL } from "../../utils/labels";

import type { Product, InventoryItem, ProductItem } from "../../../shared/schemas/Inventory";
import type { Preset } from "../../../shared/schemas/Preset"
import type { Course } from "../../../shared/schemas/Quote";

const SAMPLE_PRODUCTS: Product[] = [
    { id: 1, name: "Lechón al horno", kind: "dish", course: "main", price: 25, active: true },
    { id: 2, name: "Pisco sour", kind: "drink", course: "cocktail", price: 8, active: true },
    { id: 3, name: "Lechón a la parrilla", kind: "dish", course: "main", price: 27, active: true },
    { id: 4, name: "Ocopa arequipeña", kind: "dish", course: "starter", price: 12, active: true },
    { id: 5, name: "Rocoto relleno", kind: "dish", course: "starter", price: 14, active: true },
];

const SAMPLE_PRESETS: Preset[] = [
    { id: 1, name: "Primera opción", pricePerPerson: 60, productIds: [2, 4, 1], active: true },
    { id: 2, name: "Segunda opción", pricePerPerson: 70, productIds: [2, 5, 3], active: true },
    { id: 3, name: "Solo fondo", pricePerPerson: 35, productIds: [1], active: true },
];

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

const SAMPLE_RECIPES: ProductItem[] = [
    { productId: 1, itemId: 1, quantity: 0.40 },
    { productId: 1, itemId: 2, quantity: 0.25 },
    { productId: 1, itemId: 3, quantity: 0.10 },

    { productId: 2, itemId: 5, quantity: 0.12 },

    { productId: 3, itemId: 1, quantity: 0.45 },
    { productId: 3, itemId: 2, quantity: 0.20 },

    { productId: 4, itemId: 2, quantity: 0.30 },
    { productId: 4, itemId: 4, quantity: 0.08 },
];

const EMPTY_PRESET: Preset = {
    id: 0,
    name: "",
    pricePerPerson: 0,
    productIds: [],
    active: true,
};

const COURSE_ORDER = Object.keys(COURSE_LABEL) as Course[];

const initialId: number = 1;


export function PresetsPage()
{
    const [showPicker, setShowPicker] = useState<boolean>(false);

    const [presets, setPresets] = useState<Preset[]>(SAMPLE_PRESETS);
    const [selectedId, setSelectedId] = useState<number | null>(initialId);
    const [draft, setDraft] = useState<Preset>(SAMPLE_PRESETS.find((p) => p.id === initialId) ?? EMPTY_PRESET);

    const [searchField, setSearch] = useState<string>("");

    const selectedProducts: Product[] = [];
    for (const id of draft.productIds)
    {
        const product = SAMPLE_PRODUCTS.find((p) => p.id === id);
        if (product)
            selectedProducts.push(product);
    }
    selectedProducts.sort((a, b) =>
        COURSE_ORDER.indexOf(a.course ?? "main") - COURSE_ORDER.indexOf(b.course ?? "main"));

    // Money
    const singleCost = getPresetCost(selectedProducts, SAMPLE_RECIPES, SAMPLE_INVENTORY);

    const margin = draft.pricePerPerson - singleCost;
    const marginPercent = draft.pricePerPerson > 0 ? (margin / draft.pricePerPerson) * 100 : 0;

    // Save draft
    function handleSave(e: React.FormEvent)
    {
        e.preventDefault();
        if (draft.name.trim() === "")
            return;

        let id = selectedId;
        if (id === null)
        {
            id = 1;
            for (const p of presets)
            {
                if (p.id >= id)
                    id = p.id + 1;
            }
            setPresets([...presets, { ...draft, id: id }]);
        }
        else
        {
            const updated: Preset[] = [];
            for (const p of presets)
            {
                if (p.id === id)
                    updated.push(draft);
                else
                    updated.push(p);
            }
            setPresets(updated);
        }

        setSelectedId(id);
        setDraft({ ...draft, id: id });
    }

    // Change current draft
    function changeDraft(id: number | null)
    {
        const selectedPreset = presets.find((p) => p.id === id);
        if (!selectedPreset)
        {
            setSelectedId(null);
            setDraft(EMPTY_PRESET);
            return;
        }

        setSelectedId(selectedPreset.id);
        setDraft(selectedPreset);
    }

    function updatePreset(changes: Partial<Preset>)
    {
        setDraft({ ...draft, ...changes });
    }

    function removeProduct(productId: number)
    {
        updatePreset({ productIds: draft.productIds.filter((id) => id !== productId) });
    }

    function addProducts(productIds: number[])
    {
        updatePreset({ productIds: [...draft.productIds, ...productIds] });
        setShowPicker(false);
    }

    // Filter side list
    const filteredPresets: Preset[] = [];

    for (const row of presets)
    {
        if (!row.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;

        filteredPresets.push(row);
    }

    return (
        <div className="flex flex-col gap-4">
            <PageHeader 
                eyebrow="Configuración comercial"
                title="Paquetes y presets"
                subtitle="Administra las propuestas que reutilizas al cotizar eventos."
                action = {<Button variant = "primary" onClick = {() => changeDraft(null)}>+ Nuevo preset</Button>}
            />
        
            <div className="grid grid-cols-2 gap-4">
                <Panel>
                    <div className = "flex flex-col gap-3">
                        <Input
                            value={searchField}
                            placeholder="Introduzca el nombre del preset a buscar"
                            onChange={(e)=>setSearch(e.target.value)}
                            className = "w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm"
                        />
                        <PresetList
                            presets = {filteredPresets}
                            selectedId = {selectedId}
                            onSelect = {changeDraft}
                        />
                    </div>
                </Panel>

                <Panel>
                    <form onSubmit = {handleSave} className = "flex flex-col gap-4">
                    <div className = "grid grid-cols-2 gap-4">
                        <Field label="Nombre del preset">
                            <Input
                                value = {draft.name}
                                placeholder = "Introduzca el nombre del preset"
                                onChange = {(e) => updatePreset({ name: e.target.value })}
                                className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                            />
                        </Field>

                        <label className = "flex flex-col gap-1.5 text-sm font-semibold">
                            Precio por persona
                        <Input
                            type = "number"
                            step = "0.01"
                            value = {draft.pricePerPerson}
                            onChange = {(e) => updatePreset({ pricePerPerson: Number(e.target.value) })}
                            className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                        />
                        </label>
                    </div>

                    <Button onClick = {() => setShowPicker(true)}>+ Agregar plato</Button>

                    <div className="flex flex-col gap-3">
                        <ProductsTable products={selectedProducts} onRemove={removeProduct}/>
                        <div className="grid grid-cols-3">
                            <div>
                                Costo por persona - {singleCost.toFixed(2)}
                            </div>
                            <div>
                                Precio de venta - {draft.pricePerPerson}
                            </div>
                            <div>
                                Margen de ganancia - {marginPercent.toFixed(0)} %
                            </div>
                        </div>

                        <Button type = "submit" variant = "primary">
                            {selectedId === null ? "Crear preset" : "Guardar cambios"}
                        </Button>
                    </div>

                    </form>
                </Panel>
            </div>

            {showPicker && (
                <Modal title = "Agregar platos" onClose = {() => setShowPicker(false)}>
                    <ProductPicker
                        products = {SAMPLE_PRODUCTS}
                        usedIds = {draft.productIds}
                        onAdd = {addProducts}
                        onCancel = {() => setShowPicker(false)}
                    />
                </Modal>
            )}
        </div>
    )
}