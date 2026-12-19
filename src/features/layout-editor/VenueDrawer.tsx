import { Group, Circle, Rect, Line } from "react-konva";
import type { Venue } from "../../../shared/schemas/Venue"

type VenueDrawerProps = {
    venue : Venue;
};

const FLOOR_FILL = "#f3e3c8";
const FLOOR_STROKE = "#b8864b";
const COLUMN_COLOR = "#3b342e";
const DOOR_COLOR = "#c2410c";
const OPENING_COLOR = "#16a34a";

export function VenueDrawer(props : VenueDrawerProps)
{
    const venue = props.venue;

    const points : number[] = [];
    for (const p of venue.outline)
    {
        points.push(p.x);
        points.push(p.y);
    }

    const fixtures = [];
    for (const f of venue.fixtures)
    {
        const geometry = f.geometry;
        let body;

         let color = COLUMN_COLOR;
        if (f.kind === "door")
            color = DOOR_COLOR;
        else if (f.kind === "opening")
            color = OPENING_COLOR;

        if (geometry.shape === "round")
        {
            body = <Circle radius = {geometry.diameter / 2}
                           fill = {color}
                    />;
        }
        else
        {
            body = (
                <Rect
                    x = {-geometry.width / 2}
                    y = {-geometry.height / 2}
                    width = {geometry.width}
                    height = {geometry.height}
                    fill = {color}
                />
            );
        }

        fixtures.push(
            <Group key = {f.id} x = {f.x} y = {f.y} rotation = {f.rotation} listening = {false}>
                {body}
            </Group>
        );
    }

    return (
        <Group>
            <Line
                name = "floor"
                points = {points}
                closed
                fill = "FLOOR_FILL"
                stroke = "FLOOR_STROKE"
                strokeWidth = {2}
                strokeScaleEnabled = {false} />
            {fixtures}
        </Group>
    )
}