import type { Table } from "./Table"

export type Layout = {
    id: number;
    venueId: number;
    name: string;
    tables: Table[];
    isPreset: boolean;
};
