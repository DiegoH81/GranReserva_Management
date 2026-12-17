import { Stage, Layer } from "react-konva";
import { TableDrawer } from "./features/layout-editor/TableDrawer";
import type { Table } from "../shared/schemas/Table";

const testTable : Table = {
    id: 1,
    geometry: { shape: "round", diameter: 90 },
    x: 300,
    y: 200,
    rotation: 0,
    num_chairs: 6,
    design: { table_cloth_color: "#ffffff", table_runner: "#8b0000" }
};

export default function App()
{
    return (
        <Stage width = {600} height = {400}>
            <Layer>
                <TableDrawer table = {testTable} />
            </Layer>
        </Stage>
    );
}