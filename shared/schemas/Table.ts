export type RoundGeometry = {
    shape: "round";
    diameter: number;
};

export type RectGeometry = {
    shape: "rect";
    width: number;
    height: number;
};

export type TableGeometry = RoundGeometry | RectGeometry;

export type Design = {
    table_cloth_color: string;
    table_runner: string;
};

export type Table = {
    id: number;
    geometry: TableGeometry;
    x: number;
    y: number;
    rotation: number;
    num_chairs: number;
    design: Design;
};