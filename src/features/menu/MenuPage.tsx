import { useState } from "react";

import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/Button";
import { DishSidebar } from "./DishSidebar";
import { DishEditor } from "./DishEditor";

import type { Product, InventoryItem, ProductItem } from "../../../shared/schemas/Inventory";

const EMPTY_PRODUCT: Product = {
    id: 0,
    name: "",
    kind: "dish",
    course: "main",
    price: 0,
    active: true,
};

export const SAMPLE_INVENTORY: InventoryItem[] = [
    { id: 1, name: "Pierna de cerdo", category: "food", unit: "kg", unitCost: 22, minStock: 20, currentStock: 38, active: true },
    { id: 2, name: "Papa amarilla", category: "food", unit: "kg", unitCost: 3.6, minStock: 25, currentStock: 45, active: true },
    { id: 3, name: "Cebolla roja", category: "food", unit: "kg", unitCost: 3.2, minStock: 10, currentStock: 6, active: true },
    { id: 4, name: "Queso fresco", category: "food", unit: "kg", unitCost: 16, minStock: 5, currentStock: 12, active: true },
    { id: 5, name: "Pisco quebranta", category: "liquor", unit: "bottle", unitCost: 35, minStock: 12, currentStock: 24, active: true },
    { id: 6, name: "Espumante", category: "liquor", unit: "bottle", unitCost: 28, minStock: 12, currentStock: 8, active: true },
    { id: 7, name: "Cerveza (caja 12)", category: "beverage", unit: "unit", unitCost: 60, minStock: 6, currentStock: 15, active: true },
    { id: 8, name: "Gaseosa 3 L", category: "beverage", unit: "unit", unitCost: 9.5, minStock: 10, currentStock: 30, active: true },
];

export const SAMPLE_PRODUCTS: Product[] = [
    { id: 1, name: "Lechón al horno", kind: "dish", course: "main", price: 25, active: true },
    { id: 2, name: "Pisco sour", kind: "drink", course: "cocktail", price: 8, active: true },
    { id: 3, name: "Lechón a la parrilla", kind: "dish", course: "main", price: 27, active: true },
    { id: 4, name: "Ocopa arequipeña", kind: "dish", course: "starter", price: 12, active: true },
    { id: 5, name: "Rocoto relleno", kind: "dish", course: "starter", price: 14, active: true },
];

export const SAMPLE_RECIPES: ProductItem[] = [
    { productId: 1, itemId: 1, quantity: 0.40 },
    { productId: 1, itemId: 2, quantity: 0.25 },
    { productId: 1, itemId: 3, quantity: 0.10 },

    { productId: 2, itemId: 5, quantity: 0.12 },

    { productId: 3, itemId: 1, quantity: 0.45 },
    { productId: 3, itemId: 2, quantity: 0.20 },

    { productId: 4, itemId: 2, quantity: 0.30 },
    { productId: 4, itemId: 4, quantity: 0.08 },
];

const initialId: number = 1;

export function MenuPage()
{
    const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
    const [recipes, setRecipes] = useState<ProductItem[]>(SAMPLE_RECIPES);
    const [selectedId, setSelectedId] = useState<number | null>(initialId);

    const [draft, setDraft] = useState<Product>(SAMPLE_PRODUCTS.find((p) => p.id === initialId) ?? EMPTY_PRODUCT);
    const [draftRecipe, setDraftRecipe] = useState<ProductItem[]>(
        recipes.filter((line) => line.productId === initialId)
    );

    // Change products
    function handleSave()
    {
        if (draft.name.trim() === "")
            return;

        let id = selectedId;
        if (id === null)
        {
            id = 1;
            for (const p of products)
            {
                if (p.id >= id)
                    id = p.id + 1;
            }
            setProducts([...products, { ...draft, id: id }]);
        }
        else
        {
            const updated: Product[] = [];
            for (const p of products)
            {
                if (p.id === id)
                    updated.push(draft);
                else
                    updated.push(p);
            }
            setProducts(updated);
        }

        const otherRecipes = recipes.filter((line) => line.productId !== id);
        const newLines: ProductItem[] = [];
        for (const line of draftRecipe)
            newLines.push({ ...line, productId: id });
        setRecipes([...otherRecipes, ...newLines]);

        setSelectedId(id);
        setDraft({ ...draft, id: id });
    }

    // Change current draft
    function changeDraft(id: number | null)
    {
        const selectedProduct = products.find((p) => p.id === id);
        if (!selectedProduct)
        {
            setSelectedId(null);
            setDraft(EMPTY_PRODUCT);
            setDraftRecipe([]);

            return;
        }

        setSelectedId(id);
        setDraft(selectedProduct);
        const selectedRecipe: ProductItem[] = recipes.filter((line) => line.productId === id);
        setDraftRecipe(selectedRecipe);
    }

    // Update dish
    function updateDish(changes: Partial<Product>)
    {
        setDraft({ ...draft, ...changes });
    }

    function eraseItemRecipe(itemId: number)
    {
        const updated: ProductItem[] = [];

        for (const p of draftRecipe)
        {
            if (p.itemId !== itemId)
                updated.push(p);
        }
        setDraftRecipe(updated);
    }

    function changeQuantity(itemId: number, quantity: number)
    {
        const updated: ProductItem[] = [];
        for (const line of draftRecipe)
        {
            if (line.itemId === itemId)
                updated.push({ ...line, quantity: quantity });
            else
                updated.push(line);
        }
        setDraftRecipe(updated);
    }

    function addIngredients(itemIds: number[])
    {
        const newLines: ProductItem[] = [];
        for (const itemId of itemIds)
            newLines.push({ productId: selectedId ?? 0, itemId: itemId, quantity: 0 });

        setDraftRecipe([...draftRecipe, ...newLines]);
    }

    return (
        <div className="flex flex-col gap-4">
            <PageHeader 
                eyebrow="Catálogo del restaurante"
                title="Carta y recetas"
                subtitle="Controla tus platos, ingredientes y rentabilidad por porción"
                action={<Button 
                            variant="primary"
                            onClick={() => changeDraft(null)}
                        >
                            + Nuevo plato</Button>}
            />
        
            <div className="grid grid-cols-2 gap-4">
                <DishSidebar
                    products={products}
                    selectedId={selectedId}
                    onSelect={changeDraft}
                />

                <DishEditor
                    draft = {draft}
                    recipe = {draftRecipe}
                    inventory = {SAMPLE_INVENTORY}
                    isNew = {selectedId === null}
                    onChange = {updateDish}
                    onAddIngredients = {addIngredients}
                    onRemoveIngredient = {eraseItemRecipe}
                    onChangeQuantity = {changeQuantity}
                    onSave = {handleSave}
                />
            </div>
        </div>
    )
}