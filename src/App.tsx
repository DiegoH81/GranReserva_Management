import { Stage, Layer } from "react-konva";
import { TableDrawer } from "./features/layout-editor/TableDrawer";
import { VenueDrawer } from "./features/layout-editor/VenueDrawer";
import type { Table } from "../shared/schemas/Table";
import type { Venue } from "../shared/schemas/Venue";

const testVenue : Venue = {
    id: 1,
    name: "Salón de prueba",
    outline: [
        { x: 20, y: 20 },
        { x: 580, y: 20 },
        { x: 580, y: 280 },
        { x: 480, y: 380 },
        { x: 20, y: 380 }
    ],
    fixtures: [
        {
            id: 1,
            kind: "column",
            geometry: { shape: "round", diameter: 30 },
            x: 150,
            y: 150,
            rotation: 0
        },
        {
            id: 2,
            kind: "bar",
            geometry: { shape: "rect", width: 160, height: 40 },
            x: 300,
            y: 50,
            rotation: 0
        }
    ]
};

const testTable : Table = {
    id: 1,
    geometry: { shape: "round", diameter: 90 },
    x: 350,
    y: 220,
    rotation: 0,
    num_chairs: 6,
    design: { table_cloth_color: "#f5deb3", table_runner: "#8b0000" }
};

export default function App()
{
    return (
        <Stage width = {600} height = {400}>
            <Layer>
                <VenueDrawer venue = {testVenue} />
                <TableDrawer table = {testTable} />
            </Layer>
        </Stage>
    );
}