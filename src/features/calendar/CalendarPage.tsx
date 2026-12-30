import { useState } from "react";
import { addMonths, format } from "date-fns";
import { es } from "date-fns/locale";

import { PageHeader } from "../../components/layout/PageHeader";
import { Panel } from "../../components/Panel";
import { Button } from "../../components/Button";
import { CalendarGrid } from "./CalendarGrid";

import type { RowProps } from "../quotes/QuotesTable"

export const SAMPLE_ROWS: RowProps[] = [
    { id: 1, clientName: "Empresa Andes S.A.C.", eventType: "Aniversario", date: "2027-02-06", startTime: "13:00", endTime: "18:00", venueName: "2do piso · Salón grande", guestCount: 95, total: 6650, due: 0, status: "completed" },
    { id: 2, clientName: "Familia Quispe Mamani", eventType: "Cumpleaños", date: "2027-02-13", startTime: "19:00", endTime: "02:00", venueName: "1er piso · Salón grande", guestCount: 80, total: 5070, due: 3549, status: "confirmed" },
    { id: 3, clientName: "Grupo Sur", eventType: "Cena de empresa", date: "2027-02-13", startTime: "20:00", endTime: "00:00", venueName: "2do piso · Salón chico", guestCount: 40, total: 2400, due: 2400, status: "draft" },
    { id: 4, clientName: "Luis y Andrea", eventType: "Matrimonio", date: "2027-02-14", startTime: "20:00", endTime: "03:00", venueName: "1er piso · Comedor nuevo", guestCount: 140, total: 16800, due: 8400, status: "confirmed" },
    { id: 5, clientName: "Colegio San José", eventType: "Promoción", date: "2027-02-19", startTime: "13:30", endTime: "18:00", venueName: "2do piso · Salón chico", guestCount: 45, total: 2700, due: 2700, status: "draft" },
    { id: 6, clientName: "Familia Huamán", eventType: "Bautizo", date: "2027-02-20", startTime: "19:00", endTime: "01:00", venueName: "1er piso · Pérgola", guestCount: 60, total: 4200, due: 4200, status: "draft" },
    { id: 7, clientName: "Rosa Condori", eventType: "Quince años", date: "2027-02-27", startTime: "18:00", endTime: "00:00", venueName: "2do piso · Salón grande", guestCount: 100, total: 7000, due: 0, status: "cancelled" },

    { id: 8, clientName: "Familia Mendoza", eventType: "Almuerzo familiar", date: "2027-02-21", startTime: "12:00", endTime: "16:00", venueName: "1er piso · Pérgola", guestCount: 30, total: 1800, due: 900, status: "confirmed" },
    { id: 9, clientName: "Banco Arequipa", eventType: "Desayuno de trabajo", date: "2027-02-21", startTime: "08:00", endTime: "10:00", venueName: "2do piso · Salón chico", guestCount: 25, total: 1250, due: 1250, status: "draft" },
    { id: 10, clientName: "Familia Ccama", eventType: "Bautizo", date: "2027-02-21", startTime: "13:00", endTime: "17:00", venueName: "1er piso · Salón grande", guestCount: 70, total: 4200, due: 2100, status: "confirmed" },
    { id: 11, clientName: "Promoción UNSA 2017", eventType: "Reencuentro", date: "2027-02-21", startTime: "19:00", endTime: "01:00", venueName: "2do piso · Salón grande", guestCount: 90, total: 6300, due: 6300, status: "draft" },
    { id: 12, clientName: "Carlos Paredes", eventType: "Cumpleaños", date: "2027-02-21", startTime: "20:00", endTime: "00:00", venueName: "1er piso · Comedor nuevo", guestCount: 50, total: 3000, due: 1500, status: "confirmed" },

    { id: 13, clientName: "Familia Torres", eventType: "Cumpleaños", date: "2027-03-06", startTime: "19:00", endTime: "01:00", venueName: "1er piso · Salón grande", guestCount: 75, total: 4500, due: 4500, status: "draft" },
];

export function CalendarPage()
{
    const [currentMonth, setMonth] = useState<Date>(new Date(2027, 1, 1));

    function changeMonth(amount: number)
    {
        setMonth(addMonths(currentMonth, amount));
    }

    return (
        <div className="flex flex-col gap-3">
            <PageHeader 
                eyebrow="PLANIFICACIÓN"
                title="Calendario de eventos"
                subtitle="Visualiza la ocupación de los ambientes y anticipa los días con mayor actividad"
                action={<Button variant="primary">+ Nueva Proforma</Button>}
            />

            <Panel className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <Button onClick={() => changeMonth(-1)}> - </Button>
                    <span className="w-40 text-center font-serif text-xl capitalize">
                        { format(currentMonth, "MMMM yyyy", { locale: es }) }
                    </span>
                    <Button onClick={() => changeMonth(1)}> + </Button>
                </div>

                <CalendarGrid month = {currentMonth} rows = {SAMPLE_ROWS} />
            </Panel>
        </div>
    )
}