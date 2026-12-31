import { useState } from "react";
import { addMonths, endOfMonth, format, parseISO, startOfMonth } from "date-fns";
import { es } from "date-fns/locale";

import { Panel } from "../../components/Panel";
import { Button } from "../../components/Button";
import { PageHeader } from "../../components/layout/PageHeader";
import { QuotesTable } from "./QuotesTable";
import { useNavigate } from "react-router";

import type { RowProps } from "./QuotesTable"
import type { Status } from "../../../shared/schemas/Quote";

const SAMPLE_ROWS: RowProps[] = [
    { id: 1, clientName: "Familia Quispe Mamani", eventType: "Cumpleaños", date: "2027-02-13", startTime: "19:00", endTime: "02:00", venueName: "1er piso · Salón grande", guestCount: 80, total: 5070, due: 3549, status: "confirmed" },
];


type Filter = Status | "all";

type DateRange = {
    from: string;
    to: string;
};

const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "Todos" },
    { value: "draft", label: "Borradores" },
    { value: "confirmed", label: "Confirmadas" },
    { value: "completed", label: "Completadas" },
    { value: "cancelled", label: "Anuladas" },
];

function monthRange(day: Date): DateRange
{
    return {
        from: format(startOfMonth(day), "yyyy-MM-dd"),
        to: format(endOfMonth(day), "yyyy-MM-dd"),
    };
}

export function QuotesPage()
{
    const navigate = useNavigate();

    const [searchField, setSearch] = useState<string>("");
    const [filterField, setFilter] = useState<Filter>("all");
    const [range, setRange] = useState<DateRange>(monthRange(new Date(2027, 1, 1)));

    function changeMonth(amount: number)
    {
        const day = addMonths(parseISO(range.from), amount);
        setRange(monthRange(day));
    }

    const filteredRows: RowProps[] = [];
    for (const row of SAMPLE_ROWS)
    {
        if (filterField !== "all" && row.status !== filterField)
            continue;
        if (!row.clientName.toLowerCase().includes(searchField.toLowerCase()))
            continue;
        if (row.date < range.from || row.date > range.to)
            continue;

        filteredRows.push(row);
    }
    
    return (
        <div className = "flex flex-col gap-4">
            <PageHeader 
                eyebrow="GESTIÓN DE EVENTOS"
                title="Proformas"
                subtitle="Organiza tus próximos eventos aqui y manten las cuentas bajo control"
                action={<Button onClick={() => navigate("/quotes/new")} variant="primary">+ Nueva Proforma</Button>}
            />

            <div className = "flex items-center gap-3">
                <input
                    value = {searchField}
                    onChange={(e)=>setSearch(e.target.value)}
                    placeholder="Buscar por cliente"
                    className = "flex-1 rounded-lg border border-line bg-paper px-4 py-2.5 text-sm"
                />

                <div className = "flex gap-2">
                    {FILTERS.map((item) => (
                        <button
                            key = {item.value}
                            onClick = {() => setFilter(item.value)}
                            className = {item.value === filterField
                                ? "rounded-full bg-wine-dark px-3 py-1.5 text-xs text-white"
                                : "rounded-full border border-line bg-paper px-3 py-1.5 text-xs"}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            
                <div className = "flex items-center gap-2">
                    <button onClick = {() => changeMonth(-1)}>‹</button>
                    <span className = "w-32 text-center text-sm capitalize">
                        {format(parseISO(range.from), "MMMM yyyy", { locale: es })}
                    </span>
                    <button onClick = {() => changeMonth(1)}>›</button>
                </div>
            </div>

            <Panel>
                <QuotesTable rows = { filteredRows } />
            </Panel>
        </div>
    )
}