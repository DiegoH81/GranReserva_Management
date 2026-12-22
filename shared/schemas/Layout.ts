import type { Table } from "./Table"

export type Quote = {
    id: number;
    venueId: number;
    name: string;
    tables: Table[];
    isPreset: boolean;
};
