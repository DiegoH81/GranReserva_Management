import { useState } from "react";

import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/Button";
import { ProductsTable } from "./ProductTable";
import { Panel } from "../../components/Panel";
import { PresetList } from "./PresetList";
import { getPresetCost } from "./presetCost";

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

export function PresetsPage()
{
    const [presets, setPreset] = useState<Preset[]>(SAMPLE_PRESETS);
    const [selectedId, setSelectedId] = useState<number>(1);

    const [searchField, setSearch] = useState<string>("");

    const selectedPreset = presets.find((p) => p.id === selectedId);
    if (!selectedPreset)
        return null;

    const selectedProducts: Product[] = [];
    for (const id of selectedPreset.productIds)
    {
        const product = SAMPLE_PRODUCTS.find((p) => p.id === id);
        if (product)
            selectedProducts.push(product);
    }
    
    // Money
    const singleCost = getPresetCost(selectedProducts, SAMPLE_RECIPES, SAMPLE_INVENTORY);

    const margin = selectedPreset.pricePerPerson - singleCost;
    const marginPercent = selectedPreset.pricePerPerson > 0 ? (margin / selectedPreset.pricePerPerson) * 100 : 0;


    function updatePreset(changes: Partial<Preset>)
    {
        const updated: Preset[] = [];

        for (const p of presets)
        {
            if (p.id === selectedId)
                updated.push({ ...p, ...changes });
            else
                updated.push(p);
        }
        setPreset(updated);
    }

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
                action={<Button variant="primary">+ Nuevo Preset</Button>}
            />
        
            <div className="grid grid-cols-2 gap-4">
                <Panel>
                    <div className = "flex flex-col gap-3">
                        <input
                            value={searchField}
                            placeholder="Introduzca el nombre del preset a buscar"
                            onChange={(e)=>setSearch(e.target.value)}
                            className = "w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm"
                        />
                        <PresetList presets={filteredPresets} selectedId={selectedPreset.id} onSelect={setSelectedId}/>
                    </div>
                </Panel>

                <Panel>
                    <div className = "grid grid-cols-2 gap-4">
                        <label className = "flex flex-col gap-1.5 text-sm font-semibold">
                            Nombre del preset
                            <input
                                value={selectedPreset.name}
                                placeholder="Introduzca el nombre del preset"
                                onChange={(e)=>updatePreset({name: e.target.value})}
                                className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                            />
                        </label>

                        <label className = "flex flex-col gap-1.5 text-sm font-semibold">
                            Precio por persona
                        <input
                                value={selectedPreset.pricePerPerson}
                                placeholder="Introduzca el precio del preset"
                                onChange={(e)=>updatePreset({pricePerPerson: Number(e.target.value)})}
                                className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                            />
                        </label>
                    </div>

                    <div className="flex flex-col gap-3">
                        <ProductsTable products={selectedProducts}/>
                        <div className="grid grid-cols-3">
                            <div>
                                Costo por persona - {singleCost.toFixed(2)}
                            </div>
                            <div>
                                Precio de venta - {selectedPreset.pricePerPerson}
                            </div>
                            <div>
                                Margen de ganancia - {marginPercent.toFixed(0)} %
                            </div>
                        </div>
                    </div>
                </Panel>
            </div>
        </div>
    )
}