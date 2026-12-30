import { useState } from "react";

import { RecipeTable } from "./RecipeTable";
import { Panel } from "../../components/Panel";

import type { InventoryItem, ProductItem } from "../../../shared/schemas/Inventory";
import type { Course } from "../../../shared/schemas/Quote";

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

export const SAMPLE_RECIPES: ProductItem[] = [
    { productId: 1, itemId: 1, quantity: 0.40 },
    { productId: 1, itemId: 2, quantity: 0.25 },
    { productId: 1, itemId: 3, quantity: 0.10 },

    { productId: 2, itemId: 5, quantity: 0.12 },
];

const COURSE_LABEL: Record<Course, string> = {
    cocktail: "Cóctel",
    beverage: "Bebida",
    appetizer: "Bocadito",
    starter: "Entrada",
    main: "Fondo",
    dessert: "Postre",
};

export function MenuPage()
{
    const [dishName, setName] = useState<string>("");
    const [course, setCourse] = useState<Course>("main");

    const recipe = SAMPLE_RECIPES.filter((line) => line.productId === 1);
    return (
        <Panel>
            <div className = "grid grid-cols-2 gap-4">
                <label className = "flex flex-col gap-1.5 text-sm font-semibold">
                    Nombre del plato
                    <input
                        value={dishName}
                        placeholder="Introduzca el nombre del plato"
                        onChange={(e)=>setName(e.target.value)}
                        className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                    />
                </label>

                <label className = "flex flex-col gap-1.5 text-sm font-semibold">
                    Tiempo
                    <select
                        value = {course}
                        onChange = {(e) => setCourse(e.target.value as Course)}
                        className = "rounded-lg border border-line bg-paper px-4 py-2.5 text-sm font-normal"
                    >
                        {Object.entries(COURSE_LABEL).map(([value, label]) => (
                            <option key = {value} value = {value}>{label}</option>
                        ))}
                    </select>
                </label>
            </div>

            <RecipeTable recipe = {recipe} inventory = {SAMPLE_INVENTORY} />
        </Panel>
    )
}