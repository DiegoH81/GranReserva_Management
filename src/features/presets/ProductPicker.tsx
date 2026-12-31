import { useState } from "react";

import { Chip } from "../../components/Chip";
import { Input } from "../../components/form/Input";
import { Field } from "../../components/form/Field";
import { Button } from "../../components/Button";
import { COURSE_LABEL } from "../../utils/labels";

import type { Product } from "../../../shared/schemas/Inventory";
import type { Course } from "../../../shared/schemas/Quote";

type CourseFilter = Course | "all";

type ProductPickerProps = {
    products: Product[];
    usedIds: number[];
    onAdd: (productIds: number[]) => void;
    onCancel: () => void;
};

export function ProductPicker(props: ProductPickerProps)
{
    const [searchField, setSearch] = useState<string>("");
    const [filterField, setFilter] = useState<CourseFilter>("all");
    const [selected, setSelected] = useState<number[]>([]);

    const products = props.products;
    const usedIds = props.usedIds;
    const onAdd = props.onAdd;
    const onCancel = props.onCancel;

    function toggle(id: number)
    {
        if (selected.includes(id))
            setSelected(selected.filter((s) => s !== id));
        else
            setSelected([...selected, id]);
    }

    const filteredProducts: Product[] = [];
    for (const product of products)
    {
        if (filterField !== "all" && product.course !== filterField)
            continue;
        if (!product.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;
        filteredProducts.push(product);
    }

    return (
        <div className = "flex flex-col gap-3">
            <Field label = "Buscar plato">
                <Input
                    placeholder = "Ingresar nombre del plato"
                    value = {searchField}
                    onChange = {(e) => setSearch(e.target.value)}
                />
            </Field>

            <div className = "flex flex-wrap gap-2">
                <Chip active = {filterField === "all"} onClick = {() => setFilter("all")}>
                    Todos
                </Chip>
                {Object.entries(COURSE_LABEL).map(([value, label]) => (
                    <Chip
                        key = {value}
                        active = {filterField === value}
                        onClick = {() => setFilter(value as Course)}
                    >
                        {label}
                    </Chip>
                ))}
            </div>

            <div className = "flex max-h-80 flex-col gap-1 overflow-y-auto">
                {filteredProducts.map((product) => {
                    const used = usedIds.includes(product.id);
                    const marked = selected.includes(product.id);

                    return (
                        <button
                            key = {product.id}
                            type = "button"
                            disabled = {used}
                            onClick = {() => toggle(product.id)}
                            className = {marked
                                ? "flex justify-between rounded-lg border border-wine/30 bg-wine-soft p-3 text-left"
                                : "flex justify-between rounded-lg border border-transparent p-3 text-left hover:bg-cream disabled:opacity-50"}
                        >
                            <span>{product.name}</span>
                            <span className = "text-sm text-muted">
                                {used ? "agregado" : product.course ? COURSE_LABEL[product.course] : ""}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className = "flex justify-end gap-2">
                <Button onClick = {onCancel}>Cancelar</Button>
                <Button variant = "primary" onClick = {() => onAdd(selected)}>
                    Agregar ({selected.length})
                </Button>
            </div>
        </div>
    );
}