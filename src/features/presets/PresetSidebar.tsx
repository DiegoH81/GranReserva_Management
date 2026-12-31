import { useState } from "react";

import { Panel } from "../../components/Panel";
import { Input } from "../../components/form/Input";
import { PresetList } from "./PresetList";

import type { Preset } from "../../../shared/schemas/Preset";

type PresetSidebarProps = {
    presets: Preset[];
    selectedId: number | null;
    onSelect: (id: number) => void;
};

export function PresetSidebar(props: PresetSidebarProps)
{
    const presets = props.presets;
    const selectedId = props.selectedId;
    const onSelect = props.onSelect;

    const [searchField, setSearch] = useState<string>("");

    const filteredPresets: Preset[] = [];
    for (const row of presets)
    {
        if (!row.name.toLowerCase().includes(searchField.toLowerCase()))
            continue;
        filteredPresets.push(row);
    }

    return (
        <Panel className = "p-5">
            <div className = "flex flex-col gap-3">
                <Input
                    value = {searchField}
                    placeholder = "Buscar preset"
                    onChange = {(e) => setSearch(e.target.value)}
                />
                <PresetList
                    presets = {filteredPresets}
                    selectedId = {selectedId}
                    onSelect = {onSelect}
                />
            </div>
        </Panel>
    );
}