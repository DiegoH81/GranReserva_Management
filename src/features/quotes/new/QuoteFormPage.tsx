import { useState } from "react";
import { useNavigate } from "react-router";

import { PageHeader } from "../../../components/layout/PageHeader";
import { EMPTY_QUOTE } from "./QuoteDraft";
import { VENUES } from "../../../../shared/data/venues";
import { EventDetailsForm } from "./EventDetailsForm";
import { PresetSelector } from "./PresetSelector";
import { QuoteDishes } from "./QuoteDishes";
import { QuoteSummary } from "./QuoteSummary";

import type { QuoteDraft, DraftDish } from "./QuoteDraft";
import type { Preset } from "../../../../shared/schemas/Preset";
import type { Product, ProductItem, InventoryItem } from "../../../../shared/schemas/Inventory";
import type { Status } from "../../../../shared/schemas/Quote";

const SAMPLE_PRODUCTS: Product[] = [
    { id: 1, name: "Lechón al horno", kind: "dish", course: "main", price: 25, active: true },
    { id: 2, name: "Pisco sour", kind: "drink", course: "cocktail", price: 8, active: true },
    { id: 3, name: "Lechón a la parrilla", kind: "dish", course: "main", price: 27, active: true },
    { id: 4, name: "Ocopa arequipeña", kind: "dish", course: "starter", price: 12, active: true },
    { id: 5, name: "Rocoto relleno", kind: "dish", course: "starter", price: 14, active: true },
    { id: 6, name: "Cerveza (caja 12)", kind: "drink", course: "beverage", price: 90, active: true },
    { id: 7, name: "Gaseosa 3 L", kind: "drink", course: "beverage", price: 15, active: true },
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
    { id: 6, name: "Cerveza (caja 12)", category: "beverage", unit: "unit", unitCost: 60, minStock: 6, currentStock: 15, active: true },
    { id: 7, name: "Gaseosa 3 L", category: "beverage", unit: "unit", unitCost: 9.5, minStock: 10, currentStock: 30, active: true },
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

    { productId: 5, itemId: 4, quantity: 0.05 },

    { productId: 6, itemId: 6, quantity: 1 },

    { productId: 7, itemId: 7, quantity: 1 },
];


export function QuoteFormPage()
{
    const navigate = useNavigate();

    const [draft, setDraft] = useState<QuoteDraft>(EMPTY_QUOTE);

    function updateQuote(changes: Partial<QuoteDraft>)
    {
        setDraft({ ...draft, ...changes });
    }

    function applyPreset(preset: Preset)
    {
        const dishes: DraftDish[] = [];
        for (const id of preset.productIds)
            dishes.push({ productId: id, quantity: null });

        updateQuote({ presetId: preset.id, pricePerPerson: preset.pricePerPerson, dishes: dishes });
    }

    function clearPreset()
    {
        updateQuote({ presetId: null, pricePerPerson: 0, dishes: [] });
    }

    function addProducts(ids: number[])
    {
        const newDishes: DraftDish[] = [];
        for (const id of ids)
            newDishes.push({ productId: id, quantity: null });

        updateQuote({ dishes: [...draft.dishes, ...newDishes] });
    }

    function removeProduct(productId: number | null)
    {
        updateQuote({ dishes: draft.dishes.filter((d) => d.productId !== productId) });
    }

    function changeDishQuantity(productId: number | null, quantity: number)
    {
        const updated: DraftDish[] = [];
        for (const dish of draft.dishes)
        {
            if (dish.productId === productId)
                updated.push({ ...dish, quantity: quantity });
            else
                updated.push(dish);
        }
        updateQuote({ dishes: updated });
    }

    function addALaCarte()
    {
        if (draft.dishes.some((d) => d.productId === null))
            return;
        updateQuote({ dishes: [...draft.dishes, { productId: null, quantity: 0 }] });
    }

    function handleSave(status: Status)
    {
        console.log({ ...draft, status: status, total: total });
        navigate("/quotes");
    }

    const subtotal = draft.guestCount * draft.pricePerPerson;
    const extrasTotal = 0;
    const total = subtotal + extrasTotal;

    return (
        <div className = "flex flex-col gap-4">
            <PageHeader
                eyebrow = "Proformas / Nueva"
                title = "Nueva proforma"
                subtitle = "Define el evento, elige el paquete y revisa el margen antes de guardar."
            />


            <div className = "grid grid-cols-[1fr_320px] items-start gap-5">
                <div className = "flex flex-col gap-4">
                    <EventDetailsForm draft = {draft} venues = {VENUES} onChange = {updateQuote} />

                    <PresetSelector
                        presets = {SAMPLE_PRESETS}
                        products = {SAMPLE_PRODUCTS}
                        selectedId = {draft.presetId}
                        pricePerPerson = {draft.pricePerPerson}
                        onSelect = {applyPreset}
                        onClear = {clearPreset}
                        onChangePrice = {(price) => updateQuote({ pricePerPerson: price })}
                    />

                    <QuoteDishes
                        dishes = {draft.dishes}
                        products = {SAMPLE_PRODUCTS}
                        recipes = {SAMPLE_RECIPES}
                        inventory = {SAMPLE_INVENTORY}
                        guestCount = {draft.guestCount}
                        onAdd = {addProducts}
                        onRemove = {removeProduct}
                        onChangeQuantity = {changeDishQuantity}
                        onAddALaCarte = {addALaCarte}
                    />
                </div>

                <QuoteSummary
                    guestCount = {draft.guestCount}
                    pricePerPerson = {draft.pricePerPerson}
                    subtotal = {subtotal}
                    extrasTotal = {extrasTotal}
                    total = {total}
                    onSave = {handleSave}
                />
            </div>
        </div>
    );
}