import { Group, Circle, Rect, Line } from "react-konva";
import type { Venue } from "../../../shared/schemas/Venue"

type VenueDrawerProps = {
    venue : Venue;
};

const FIXTURE_COLOR = "#555";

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

        if (geometry.shape === "round")
        {
            body = <Circle radius = {geometry.diameter / 2}
                           fill = {FIXTURE_COLOR}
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
                    fill = {FIXTURE_COLOR}
                />
            );
        }

        fixtures.push(
            <Group key = {f.id} x = {f.x} y = {f.y} rotation = {f.rotation}>
                {body}
            </Group>
        );
    }

    return (
        <Group>
            <Line
                name = "floor"
                points = {points}
                closed fill = "#fafafa"
                stroke = "#333"
                strokeWidth = {2} />
            {fixtures}
        </Group>
    )
}