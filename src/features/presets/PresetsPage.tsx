import { useState } from "react";

import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/Button";
import { PresetSidebar } from "./PresetSidebar";
import { PresetEditor } from "./PresetEditor";

import type { Product, InventoryItem, ProductItem } from "../../../shared/schemas/Inventory";
import type { Preset } from "../../../shared/schemas/Preset"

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

const initialId: number = 1;

export function PresetsPage()
{
    const [presets, setPresets] = useState<Preset[]>(SAMPLE_PRESETS);
    const [selectedId, setSelectedId] = useState<number | null>(initialId);
    const [draft, setDraft] = useState<Preset>(SAMPLE_PRESETS.find((p) => p.id === initialId) ?? EMPTY_PRESET);

    // Save draft
    function handleSave()
    {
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
                <PresetSidebar
                    presets={presets}
                    selectedId={selectedId}
                    onSelect={changeDraft}
                />

                <PresetEditor
                    draft = {draft}
                    products = {SAMPLE_PRODUCTS}
                    recipes = {SAMPLE_RECIPES}
                    inventory = {SAMPLE_INVENTORY}
                    isNew = {selectedId === null}
                    onChange = {updatePreset}
                    onAddProducts = {addProducts}
                    onRemoveProduct = {removeProduct}
                    onSave = {handleSave}
                />
            </div>
        </div>
    )
}