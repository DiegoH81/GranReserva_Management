import { useState } from "react";
import { Stage, Layer } from "react-konva";
import type { Venue } from "../../../shared/schemas/Venue";
import type { Table, TableGeometry } from "../../../shared/schemas/Table";
import { LayoutDrawer } from "./LayoutDrawer";

type LayoutEditorProps = {
    venue : Venue;
};

const ROUND : TableGeometry = { shape: "round", diameter: 90 };
const RECT : TableGeometry = { shape: "rect", width: 120, height: 60 };

export function LayoutEditor(props : LayoutEditorProps)
{
    const [tables, setTables] = useState<Table[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    function addTable(geometry : TableGeometry)
    {
        const table : Table = {
            id: Date.now(),
            geometry: geometry,
            x: 300,
            y: 200,
            rotation: 0,
            num_chairs: 6,
            design: { table_cloth_color: "#ffffff", table_runner: "#8b0000" }
        };
        setTables([...tables, table]);
        setSelectedId(table.id);
    }

    function moveTable(id : number, x : number, y : number)
    {
        const updated : Table[] = [];
        for (const t of tables)
        {
            if (t.id === id)
                updated.push({ ...t, x: x, y: y });
            else
                updated.push(t);
        }
        setTables(updated);
    }

    return (
        <div>
            <div>
                <button onClick = {() => addTable(ROUND)}>+ Redonda</button>
                <button onClick = {() => addTable(RECT)}>+ Rectangular</button>
                <span> Mesas: {tables.length}</span>
            </div>

            <Stage
                width = {600}
                height = {400}
                onPointerDown = {(e) =>
                {
                    if (e.target.name() === "floor" || e.target === e.target.getStage())
                        setSelectedId(null);
                }}
            >
                <Layer>
                    <LayoutDrawer
                        venue = {props.venue}
                        tables = {tables}
                        selectedId = {selectedId}
                        onSelectTable = {(id) => setSelectedId(id)}
                        onMoveTable = {moveTable}
                    />
                </Layer>
            </Stage>
        </div>
    );
}