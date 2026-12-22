import type { Venue } from "../schemas/Venue";

export const VENUES : Venue[] = [
    {
        id: 1,
        floorId: 1,
        name: "1er piso - Comedor nuevo",
        outline: [
            { x: 34.32, y: 29.11 },
            { x: 16.3, y: 29.11 },
            { x: 16.3, y: 36.77 },
            { x: 34.32, y: 36.77 }
        ],
        fixtures: [
            { id: 1, kind: "opening", label: "Abierto a la pérgola", geometry: { shape: "rect", width: 10.81, height: 0.15 }, x: 21.7, y: 29.11, rotation: 180 }
        ],
        capacity: 90, active: true,
    },
    {
        id: 2,
        floorId: 1,
        name: "1er piso - Pérgola",
        outline: [
            { x: 27.11, y: 21.57 },
            { x: 15.58, y: 21.57 },
            { x: 15.58, y: 29.04 },
            { x: 27.11, y: 29.04 }
        ],
        fixtures: [
            { id: 1, kind: "opening", label: "Abierto al comedor nuevo", geometry: { shape: "rect", width: 10.81, height: 0.15 }, x: 21.7, y: 29.04, rotation: 180 },
            { id: 2, kind: "opening", label: "Abierto al patio", geometry: { shape: "rect", width: 8.5, height: 0.15 }, x: 19.83, y: 21.57, rotation: 180 },
            { id: 3, kind: "opening", label: "Abierto al pasillo de cocina", geometry: { shape: "rect", width: 7.47, height: 0.15 }, x: 15.58, y: 25.31, rotation: 90 }
        ],
        capacity: 60, active: true,
    },
    {
        id: 3,
        floorId: 1,
        name: "1er piso - Salón grande",
        outline: [
            { x: 27.11, y: 4.14 },
            { x: 22.46, y: 4.14 },
            { x: 22.46, y: 5.14 },
            { x: 18.11, y: 5.14 },
            { x: 18.11, y: 4.14 },
            { x: 13.46, y: 4.14 },
            { x: 13.46, y: 5.14 },
            { x: 12.46, y: 5.14 },
            { x: 12.46, y: 9.87 },
            { x: 11.93, y: 9.87 },
            { x: 11.93, y: 10.3 },
            { x: 12.07, y: 10.86 },
            { x: 12.25, y: 11.41 },
            { x: 12.47, y: 11.94 },
            { x: 12.72, y: 12.46 },
            { x: 13.02, y: 12.95 },
            { x: 13.35, y: 13.43 },
            { x: 13.71, y: 13.87 },
            { x: 14.11, y: 14.29 },
            { x: 14.54, y: 14.68 },
            { x: 15, y: 15.03 },
            { x: 15.48, y: 15.35 },
            { x: 15.98, y: 15.63 },
            { x: 16.5, y: 15.87 },
            { x: 17.04, y: 16.08 },
            { x: 22.5, y: 16.07 },
            { x: 22.5, y: 15.42 },
            { x: 24.08, y: 15.42 },
            { x: 24.08, y: 14.84 },
            { x: 27.11, y: 14.84 }
        ],
        fixtures: [
            { id: 1, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 22.44, y: 9.99, rotation: 0 },
            { id: 2, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 17.52, y: 9.99, rotation: 0 },
            { id: 3, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 22.44, y: 15.38, rotation: 0 },
            { id: 4, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 17.52, y: 15.38, rotation: 0 },
            { id: 5, kind: "door", label: "Ingreso principal", geometry: { shape: "rect", width: 2.05, height: 0.15 }, x: 20.28, y: 5.14, rotation: 180 },
            { id: 6, kind: "door", label: "Puerta al patio", geometry: { shape: "rect", width: 2.13, height: 0.15 }, x: 20.02, y: 16.07, rotation: 180 },
            { id: 7, kind: "door", label: "Puerta a cochera", geometry: { shape: "rect", width: 2.12, height: 0.15 }, x: 12.46, y: 7.52, rotation: 90 },
            { id: 8, kind: "opening", label: "Pasillo a baños", geometry: { shape: "rect", width: 1.44, height: 0.15 }, x: 23.36, y: 15.42, rotation: 180 }
        ],
        capacity: 100, active: true,
    },
    {
        id: 4,
        floorId: 2,
        name: "2do piso - Salón chico",
        outline: [
            { x: 13.57, y: 17.81 },
            { x: 7.48, y: 17.81 },
            { x: 7.48, y: 28.91 },
            { x: 13.57, y: 28.91 }
        ],
        fixtures: [
            { id: 1, kind: "door", label: "Puerta a escalera", geometry: { shape: "rect", width: 1.2, height: 0.15 }, x: 11.28, y: 17.81, rotation: 180 }
        ],
        capacity: 45, active: true,
    },
    {
        id: 5,
        floorId: 2,
        name: "2do piso - Salón grande",
        outline: [
            { x: 27.11, y: 4.15 },
            { x: 22.46, y: 4.15 },
            { x: 22.46, y: 5.15 },
            { x: 18.11, y: 5.15 },
            { x: 18.11, y: 4.15 },
            { x: 13.46, y: 4.15 },
            { x: 13.46, y: 5.15 },
            { x: 12.46, y: 5.15 },
            { x: 12.46, y: 9.88 },
            { x: 11.93, y: 9.88 },
            { x: 11.93, y: 10.31 },
            { x: 12.14, y: 11.09 },
            { x: 12.42, y: 11.85 },
            { x: 12.76, y: 12.59 },
            { x: 13.16, y: 13.3 },
            { x: 13.61, y: 13.97 },
            { x: 13.88, y: 14.27 },
            { x: 15.11, y: 15.3 },
            { x: 15.72, y: 15.63 },
            { x: 16.35, y: 15.91 },
            { x: 17, y: 16.15 },
            { x: 17.58, y: 16.15 },
            { x: 17.58, y: 15.98 },
            { x: 22.69, y: 15.98 },
            { x: 22.69, y: 15.31 },
            { x: 23.25, y: 14.14 },
            { x: 25.02, y: 14.14 },
            { x: 25.02, y: 14.85 },
            { x: 27.11, y: 14.85 }
        ],
        fixtures: [
            { id: 1, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 22.44, y: 10, rotation: 0 },
            { id: 2, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 17.51, y: 10, rotation: 0 },
            { id: 3, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 22.44, y: 15.4, rotation: 0 },
            { id: 4, kind: "column", geometry: { shape: "round", diameter: 0.4 }, x: 17.51, y: 15.4, rotation: 0 },
            { id: 5, kind: "door", label: "Puerta a escalera principal", geometry: { shape: "rect", width: 1.6, height: 0.15 }, x: 14.49, y: 14.79, rotation: -140.06 },
            { id: 6, kind: "opening", label: "Escalera a baños", geometry: { shape: "rect", width: 1.3, height: 0.15 }, x: 22.97, y: 14.73, rotation: 115.58 }
        ],
        capacity: 100, active: true,
    }
];