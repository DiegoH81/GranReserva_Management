import type { Preset } from "../../../shared/schemas/Preset"

type PresetListProps = {
    presets: Preset[];
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export function PresetList(props: PresetListProps)
{
    const presets = props.presets;
    const selectedId = props.selectedId;
    const onSelect = props.onSelect;

    return (
        <div className="flex flex-col gap-1">
            {presets.map((preset) => (
                <button
                    key = {preset.id}
                    type="button"
                    onClick = {() => onSelect(preset.id)}
                    className = {preset.id === selectedId
                        ? "rounded-lg border border-wine/30 bg-wine-soft p-4 text-left"
                        : "rounded-lg border border-transparent p-4 text-left hover:bg-cream"}
                >
                    <div className = "font-semibold">{preset.name}</div>
                    <div>S/{preset.pricePerPerson} por persona - {preset.productIds.length} platos</div>
                </button>
            ))}
        </div>
    )
}