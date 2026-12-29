import { Panel } from "../../components/Panel";
import { QuotesTable } from "./QuotesTable";
import type { RowProps } from "./QuotesTable"

const SAMPLE_ROWS: RowProps[] = [
    { id: 1, clientName: "Familia Quispe Mamani", eventType: "Cumpleaños", date: "Sáb 13 feb", startTime: "19:00", endTime: "02:00", venueName: "1er piso · Salón grande", guestCount: 80, total: 5070, due: 3549, status: "confirmed" },
];


export function QuotesPage()
{
    return (
        <Panel>
            <QuotesTable rows = { SAMPLE_ROWS } />
        </Panel>
    )
}