import { COURSE_LABEL } from "../../utils/labels";

import type { Product } from "../../../shared/schemas/Inventory"

type ProductListProps = {
    products: Product[];
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export function ProductList(props: ProductListProps)
{
    const products = props.products;
    const selectedId = props.selectedId;
    const onSelect = props.onSelect;

    return (
        <div className="flex flex-col gap-1">
            {products.map((product) => (
                <button
                    key = {product.id}
                    onClick = {() => onSelect(product.id)}
                    className = {product.id === selectedId
                        ? "rounded-lg border border-wine/30 bg-wine-soft p-4 text-left"
                        : "rounded-lg border border-transparent p-4 text-left hover:bg-cream"}
                >
                    <div className = "font-semibold">{product.name}</div>
                    <div className = "text-sm text-muted">
                        {product.course ? COURSE_LABEL[product.course] : "Sin tiempo"} - S/ {product.price.toFixed(2)}
                    </div>
                </button>
            ))}
        </div>
    )
}