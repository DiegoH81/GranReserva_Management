import { useState } from "react";
import { LayoutEditor } from "./features/layout-editor/LayoutEditor";
import { VENUES } from "../shared/data/venues";

export default function App()
{
    const [venueId, setVenueId] = useState<number>(VENUES[0].id);

    let venue = VENUES[0];
    for (const v of VENUES)
    {
        if (v.id === venueId)
            venue = v;
    }

    return (
        <div>
            <select
                value = {venueId}
                onChange = {(e) => setVenueId(Number(e.target.value))}
            >
                {VENUES.map((v) =>
                    <option key = {v.id} value = {v.id}>{v.name}</option>
                )}
            </select>

            <LayoutEditor key = {venue.id} venue = {venue} />
        </div>
    );
}