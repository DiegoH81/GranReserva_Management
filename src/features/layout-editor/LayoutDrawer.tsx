import type { Venue } from "../../../shared/schemas/Venue"
import type { Table } from "../../../shared/schemas/Table"

import { VenueDrawer } from "./VenueDrawer";
import { TableDrawer } from "./TableDrawer";

import { Group } from "react-konva";

type LayoutDrawerProps = {
    venue : Venue;
    tables : Table[];
    selectedId : number | null;
    onSelectTable : (id : number) => void;
    onMoveTable : (id : number, x : number, y : number) => void;
};

export function LayoutDrawer(props : LayoutDrawerProps)
{
    const tables = props.tables;

    return (
        <Group>
            <VenueDrawer venue = { props.venue }/>

            { tables.map((table) => <TableDrawer
                            key = {table.id}
                            table = {table}
                            selected = {table.id === props.selectedId}
                            onSelect = {() => props.onSelectTable(table.id)}
                            onMove = {(x, y) => props.onMoveTable(table.id, x, y)} />) }

        </Group>
    )
}