import { LayoutEditor } from "./features/layout-editor/LayoutEditor";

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

export default function App()
{
    return <LayoutEditor venue = {testVenue} />;
}