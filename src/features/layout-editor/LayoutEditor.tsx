import { useState } from "react";
import { Stage, Layer, Image } from "react-konva";
import useImage from "use-image";
import type { Venue } from "../../../shared/schemas/Venue";
import type { Table, TableGeometry } from "../../../shared/schemas/Table";
import { FLOORS } from "../../../shared/data/floors";
import { LayoutDrawer } from "./LayoutDrawer";

type LayoutEditorProps = {
    venue : Venue;
};

const STAGE_W = 900;
const STAGE_H = 620;
const PAD = 5;

const ROUND : TableGeometry = { shape: "round", diameter: 1 };
const RECT : TableGeometry = { shape: "rect", width: 0.75, height: 0.75 };

function cameraFor(venue : Venue)
{
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const p of venue.outline)
    {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        maxY = Math.max(maxY, p.y);
    }

    const scale = Math.min(STAGE_W / (maxX - minX + 2 * PAD), STAGE_H / (maxY - minY + 2 * PAD));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    return { scale: scale, x: STAGE_W / 2 - cx * scale, y: STAGE_H / 2 - cy * scale, cx: cx, cy: cy };
}

export function LayoutEditor(props : LayoutEditorProps)
{
    const [tables, setTables] = useState<Table[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    let floor = FLOORS[0];
    for (const f of FLOORS)
    {
        if (f.id === props.venue.floorId)
            floor = f;
    }

    const [background] = useImage(floor.background);
    const camera = cameraFor(props.venue);

    function addTable(geometry : TableGeometry)
    {
        const table : Table = {
            id: Date.now(),
            geometry: geometry,
            x: camera.cx,
            y: camera.cy,
            rotation: 0,
            num_chairs: 4,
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
                width = {STAGE_W}
                height = {STAGE_H}
                style = {{ background: "#f4f1ec" }}
                onPointerDown = {(e) =>
                {
                    if (e.target.name() === "floor" || e.target === e.target.getStage())
                        setSelectedId(null);
                }}
            >
                <Layer scale = {{ x: camera.scale, y: camera.scale }}
                       x = {camera.x}
                       y = {camera.y}
                >
                    <Image image = {background} width = {floor.width} height = {floor.height} listening = {false} />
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