import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";

import type { Status } from '../../../shared/schemas/Quote'
import { StatusBadge } from '../../components/StatusBadge';

export type RowProps = {
    id: number;
    clientName: string;
    eventType: string;
    date: string;
    startTime: string;
    endTime: string;
    venueName: string;
    guestCount: number;
    total: number;
    due: number;
    status: Status;
};

function QuoteRow(props: RowProps)
{
    return (
        <tr>
            <td>
                <div>{props.clientName}</div>
                <div>{props.eventType}</div>
            </td>
            <td>
                <div>{format(parseISO(props.date), "EEE dd MMM", { locale: es })}</div>
                <div>{props.startTime} – {props.endTime}</div>
            </td>
            <td>{props.venueName}</td>
            <td>{props.guestCount}</td>
            <td>{props.total}</td>
            <td>{props.due}</td>
            <td> <StatusBadge status = {props.status} /> </td>
        </tr>
    )
}

type TableProps = {
    rows : RowProps[];
}

export function QuotesTable(props: TableProps)
{
    const rows = props.rows;

    return (
        <table>
            <thead>
                <tr>
                    <th>Evento</th>
                    <th>Fecha y hora</th>
                    <th>Ambiente</th>
                    <th>Personas</th>
                    <th>Total</th>
                    <th>Saldo</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <QuoteRow key = {row.id} {...row} />
                ))}
            </tbody>
        </table>
    )
}