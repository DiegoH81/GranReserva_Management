import { useState } from "react";

import { Panel } from "../../../components/Panel";
import { Input } from "../../../components/form/Input";
import { Button } from "../../../components/Button";
import { Modal } from "../../../components/Modal";
import { ProductPicker } from "../../presets/ProductPicker";
import { getRecipeCost } from "../../menu/recipeCost";
import { COURSE_LABEL } from "../../menu/labels";

import type { Product, ProductItem, InventoryItem } from "../../../../shared/schemas/Inventory";
import type { Course } from "../../../../shared/schemas/Quote";
import type { DraftDish } from "./QuoteDraft";

const COURSE_ORDER = Object.keys(COURSE_LABEL) as Course[];

type QuoteDishesProps = {
    dishes: DraftDish[]
    products: Product[];
    recipes: ProductItem[];
    inventory: InventoryItem[];
    guestCount: number;
    readOnly?: boolean;
    onAdd: (productIds: number[]) => void;
    onRemove: (productId: number) => void;
    onChangeQuantity: (productId: number, quantity: number) => void;
};

type Row = {
    product: Product;
    quantity: number;
};

export function QuoteDishes(props: QuoteDishesProps)
{
    const dishes = props.dishes;
    const products = props.products;
    const recipes = props.recipes;
    const inventory = props.inventory;
    const guestCount = props.guestCount;
    const readOnly = props.readOnly ?? false;
    const onAdd = props.onAdd;
    const onRemove = props.onRemove;
    const onChangeQuantity = props.onChangeQuantity;

    const [showPicker, setShowPicker] = useState<boolean>(false);

    // Selected products, sorted by course
    const rows: Row[] = [];
    for (const dish of dishes)
    {
        const product = products.find((p) => p.id === dish.productId);
        if (product)
            rows.push({ product: product, quantity: dish.quantity ?? guestCount });
    }

    rows.sort((a, b) =>
        COURSE_ORDER.indexOf(a.product.course ?? "main") - COURSE_ORDER.indexOf(b.product.course ?? "main"));

    function handleAdd(ids: number[])
    {
        onAdd(ids);
        setShowPicker(false);
    }

    return (
        <Panel className = "p-5">
            <div className = "mb-4 flex items-center justify-between">
                <h2 className = "text-base font-semibold">3. Platos incluidos</h2>
                {!readOnly && (
                    <Button onClick = {() => setShowPicker(true)}>+ Agregar plato</Button>
                )}
            </div>

            <table className = "w-full text-sm">
                <thead>
                    <tr className = "text-left text-muted">
                        <th>Tiempo</th>
                        <th>Plato</th>
                        <th className = "text-right">Cantidad</th>
                        <th className = "text-right">Costo u.</th>
                        <th className = "text-right">Costo total</th>
                        {!readOnly && <th></th>}
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row) => {
                        const product = row.product;

                        return (
                            <tr key = {product.id}>
                                <td>{product.course ? COURSE_LABEL[product.course] : ""}</td>
                                <td>{product.name}</td>
                                <td className = "text-right">
                                    {readOnly
                                        ? row.quantity
                                        : <Input
                                              type = "number"
                                              min = "0"
                                              value = {row.quantity}
                                              onChange = {(e) => onChangeQuantity(product.id, Number(e.target.value))}
                                          />}
                                </td>
                                <td className = "text-right">{product.price.toFixed(2)}</td>
                                <td className = "text-right">{(product.price * row.quantity).toFixed(2)}</td>
                                {!readOnly && (
                                    <td className = "text-right">
                                        <Button onClick = {() => onRemove(product.id)}>Quitar</Button>
                                    </td>
                                )}
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {rows.length === 0 && (
                <p className = "mt-3 text-sm text-muted">Elige un paquete o agrega platos.</p>
            )}

            {showPicker && (
                <Modal title = "Agregar platos" onClose = {() => setShowPicker(false)}>
                    <ProductPicker
                        products = {products}
                        usedIds = {dishes.map((d) => d.productId)}
                        onAdd = {handleAdd}
                        onCancel = {() => setShowPicker(false)}
                    />
                </Modal>
            )}
        </Panel>
    );
}