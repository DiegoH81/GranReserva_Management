import { Group, Circle, Rect } from "react-konva";
import type { Table, TableGeometry } from "../../../shared/schemas/Table"

const CHAIR_RADIUS = 12;
const CHAIR_GAP = 20;

type TableDrawerProps = {
    table : Table;
};

export function TableDrawer(props : TableDrawerProps)
{
    const table = props.table;
    const geometry : TableGeometry = table.geometry;
    let body;

    if (geometry.shape === "round")
    {
        body = (
            <Circle
                radius = {geometry.diameter / 2}
                fill = {table.design.table_cloth_color}
                stroke = "#333"
            />
        );
    }
    else
    {
        body = (
            <Rect
                x = {-geometry.width / 2}
                y = {-geometry.height / 2}
                width = {geometry.width}
                height = {geometry.height}
                fill = {table.design.table_cloth_color}
                stroke = "#333"
            />
        );
    }


    return (
        <Group x = {table.x} y = {table.y} rotation = {table.rotation}>
            {body}
        </Group>

    )
}