import type { TableGeometry } from "./Table";

export type Point = {
    x: number;
    y: number;
};

export type FixtureKind = "column" | "door" | "bar" | "stage";

export type Fixture = {
    id: number;
    kind: FixtureKind;
    geometry: TableGeometry;
    x: number;
    y: number;
    rotation: number;
};

export type Venue = {
    id: number;
    name: string;
    outline: Point[];
    fixtures: Fixture[];
};