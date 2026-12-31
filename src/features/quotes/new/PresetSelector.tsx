import { Panel } from "../../../components/Panel";
import { Button } from "../../../components/Button";
import { COURSE_LABEL } from "../../../utils/labels";

import type { Preset } from "../../../../shared/schemas/Preset";
import type { Product } from "../../../../shared/schemas/Inventory";
import { Input } from "../../../components/form/Input";

type PresetSelectorProps = {
    presets: Preset[];
    products: Product[];
    selectedId: number | null;
    pricePerPerson: number;
    onSelect: (preset: Preset) => void;
    onClear: () => void;
    onChangePrice: (price: number) => void;
};

export function PresetSelector(props: PresetSelectorProps)
{
    const presets = props.presets;
    const products = props.products;
    const selectedId = props.selectedId;
    const pricePerPerson = props.pricePerPerson;
    const onSelect = props.onSelect;
    const onClear = props.onClear;
    const onChangePrice = props.onChangePrice;

    const selected = presets.find((p) => p.id === selectedId);

    return (
        <Panel className = "p-5">
            <div className = "mb-4 flex items-center justify-between">
                <h2 className = "text-base font-semibold">2. Paquete del evento</h2>
                <Button onClick = {onClear}>Empezar en blanco</Button>
            </div>

            <div className = "grid grid-cols-4 gap-3">
                {presets.map((preset) => {
                    const isSelected = preset.id === selectedId;

                    return (
                        <button
                            key = {preset.id}
                            type = "button"
                            onClick = {() => onSelect(preset)}
                            className = {isSelected
                                ? "flex flex-col gap-1 rounded-xl border-2 border-wine bg-wine-soft p-3 text-left"
                                : "flex flex-col gap-1 rounded-xl border border-line bg-paper p-3 text-left hover:bg-cream"}
                        >
                            <span className = "font-semibold">{preset.name}</span>

                            {preset.productIds.map((id) => {
                                const product = products.find((p) => p.id === id);
                                if (!product)
                                    return null;

                                return (
                                    <span key = {id} className = "text-xs text-muted">
                                        {product.course ? COURSE_LABEL[product.course] : ""} - {product.name}
                                    </span>
                                );
                            })}

                            <span className = "mt-auto pt-2 font-semibold text-wine-dark">
                                S/ {preset.pricePerPerson} por persona
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className = "mt-4 flex items-center gap-3 border-t border-line pt-4 text-sm">
                <label className = "flex items-center gap-2 font-semibold">
                    Precio por persona (S/)
                    <Input
                        type = "number"
                        step = "0.01"
                        value = {pricePerPerson}
                        onChange = {(e) => onChangePrice(Number(e.target.value))}
                        className = "w-28 rounded-lg border border-line bg-paper px-3 py-2 font-normal"
                    />
                </label>
                <span className = "ml-auto text-muted">
                    {selected ? `Basada en ${selected.name}` : "Sin paquete base"}
                </span>
            </div>
        </Panel>
    );
}