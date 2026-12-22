import { Group, Circle, Rect } from "react-konva";
import type { Table, TableGeometry } from "../../../shared/schemas/Table"

const CHAIR_RADIUS = 12;
const CHAIR_GAP = 20;

type TableDrawerProps = {
    table : Table;
    selected : boolean;
    onSelect : () => void;
    onMove : (x : number, y : number) => void;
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
                shadowColor = "#2563eb"
                shadowBlur = {props.selected ? 15 : 0}
                shadowOpacity = {0.6}
                strokeScaleEnabled = {false}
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
                shadowColor = "#2563eb"
                shadowBlur = {props.selected ? 15 : 0}
                shadowOpacity = {0.6}
                strokeScaleEnabled = {false}
            />
        );
    }


    return (
        <Group
            x = {table.x}
            y = {table.y}
            rotation = {table.rotation}
            draggable
            onPointerDown = {props.onSelect}
            onDragEnd = {(e) => { 
                props.onMove(e.target.x(), e.target.y())}}
        >
            {body}
        </Group>

    )
}