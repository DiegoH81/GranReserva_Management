import { useState } from "react";

import { Panel } from "../../components/Panel";
import { Input } from "../../components/form/Input";
import { ProductList } from "./ProductList";

import type { Product } from "../../../shared/schemas/Inventory";

type DishSidebarProps = {
    products: Product[];
    selectedId: number | null;
    onSelect: (id: number) => void;
};

export function DishSidebar(props: DishSidebarProps)
{
    const products = props.products;
    const selectedId = props.selectedId;
    const onSelect = props.onSelect;

    const [searchField, setSearch] = useState<string>("");

    const filteredProducts: Product[] = [];
    for (const row of products)
    {
        if (!row.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;
        filteredProducts.push(row);
    }

    return (
        <Panel className = "p-5">
            <div className = "flex flex-col gap-3">
                <Input
                    value = {searchField}
                    placeholder = "Buscar plato"
                    onChange = {(e) => setSearch(e.target.value)}
                />
                <ProductList
                    products = {filteredProducts}
                    selectedId = {selectedId}
                    onSelect = {onSelect}
                />
            </div>
        </Panel>
    );
}