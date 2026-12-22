import type { TableGeometry } from "./Table";

export type Point = {
    x: number;
    y: number;
};

export type FixtureKind = "column" | "door" | "opening" | "bar" | "stage";

export type Fixture = {
    id: number;
    kind: FixtureKind;
    label?: string;
    geometry: TableGeometry;
    x: number;
    y: number;
    rotation: number;
};

export type Floor = {
    id: number;
    name: string;
    width: number;
    height: number;
    background: string;
};

export type Venue = {
    id: number;
    floorId: number;
    capacity: number;
    active: boolean;
    name: string;
    outline: Point[];
    fixtures: Fixture[];
};