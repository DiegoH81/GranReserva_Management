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
    aLaCarte: boolean;
    onAdd: (productIds: number[]) => void;
    onRemove: (productId: number | null) => void;
    onChangeQuantity: (productId: number | null, quantity: number) => void;
    onAddALaCarte: () => void;
};

type Row = {
    product: Product | null;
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
    const aLaCarte = props.aLaCarte;
    const onAdd = props.onAdd;
    const onRemove = props.onRemove;
    const onChangeQuantity = props.onChangeQuantity;
    const onAddALaCarte = props.onAddALaCarte;

    const [showPicker, setShowPicker] = useState<boolean>(false);

    // Selected products, sorted by course
    const rows: Row[] = [];
    for (const dish of dishes)
    {
        if (dish.productId === null)
        {
            rows.push({ product: null, quantity: dish.quantity ?? 0 });
            continue;
        }

        const product = products.find((p) => p.id === dish.productId);
        if (product)
            rows.push({ product: product, quantity: dish.quantity ?? guestCount });
    }
    rows.sort((a, b) =>
        COURSE_ORDER.indexOf(a.product?.course ?? "main") - COURSE_ORDER.indexOf(b.product?.course ?? "main"));

    const hasALaCarte = dishes.some((d) => d.productId === null);

    function handleAdd(ids: number[])
    {
        onAdd(ids);
        setShowPicker(false);
    }

    return (
        <Panel className = "p-5">
            {!readOnly && (
                <div className = "flex gap-2">
                    {!hasALaCarte && <Button onClick = {onAddALaCarte}>+ A la carta</Button>}
                    <Button onClick = {() => setShowPicker(true)}>+ Agregar plato</Button>
                </div>
            )}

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
                        const productId = product ? product.id : null;

                        return (
                            <tr key = {productId ?? "alc"}>
                                <td>{product ? (product.course ? COURSE_LABEL[product.course] : "") : "Fondo"}</td>
                                <td>
                                    {product
                                        ? product.name
                                        : <>A la carta </>}
                                </td>
                                <td className = "text-right">
                                    {readOnly
                                        ? row.quantity
                                        : <Input
                                            type = "number"
                                            min = "0"
                                            value = {row.quantity}
                                            onChange = {(e) => onChangeQuantity(productId, Number(e.target.value))}
                                        />}
                                </td>
                                <td className = "text-right">{product ? product.price.toFixed(2) : "—"}</td>
                                <td className = "text-right">{product ? (product.price * row.quantity).toFixed(2) : "—"}</td>
                                {!readOnly && (
                                    <td className = "text-right">
                                        <Button onClick = {() => onRemove(productId)}>Quitar</Button>
                                    </td>
                                )}
                            </tr>
                        );
                    })}

                    {aLaCarte && (
                        <tr>
                            <td>Fondo</td>
                            <td>A la carta <span className = "text-xs text-muted">· se cobra el día</span></td>
                            <td className = "text-right">—</td>
                            <td className = "text-right">—</td>
                            <td className = "text-right">—</td>
                            {!readOnly && <td></td>}
                        </tr>
                    )}
                </tbody>
            </table>

            {rows.length === 0 && (
                <p className = "mt-3 text-sm text-muted">Elige un paquete o agrega platos.</p>
            )}

            {showPicker && (
                <Modal title = "Agregar platos" onClose = {() => setShowPicker(false)}>
                    <ProductPicker
                        products = {products}
                        usedIds = {dishes.filter((d) => d.productId !== null).map((d) => d.productId as number)}
                        onAdd = {handleAdd}
                        onCancel = {() => setShowPicker(false)}
                    />
                </Modal>
            )}
        </Panel>
    );
}