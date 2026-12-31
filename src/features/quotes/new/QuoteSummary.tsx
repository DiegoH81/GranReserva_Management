import { Panel } from "../../../components/Panel";
import { Button } from "../../../components/Button";

import type { Status } from "../../../../shared/schemas/Quote";

type QuoteSummaryProps = {
    guestCount: number;
    pricePerPerson: number;
    subtotal: number;
    extrasTotal: number;
    total: number;
    onSave: (status: Status) => void;
};

function money(value: number): string
{
    return `S/ ${value.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function QuoteSummary(props: QuoteSummaryProps)
{
    const guestCount = props.guestCount;
    const pricePerPerson = props.pricePerPerson;
    const subtotal = props.subtotal;
    const extrasTotal = props.extrasTotal;
    const total = props.total;
    const onSave = props.onSave;

    const deposit = total * 0.3;
    const balance = total - deposit;

    return (
        <Panel className = "sticky top-24 flex flex-col gap-4 p-5">
            <h2 className = "text-xl font-semibold">Resumen</h2>

            <div className = "flex flex-col gap-2 text-sm">
                <div className = "flex justify-between">
                    <span className = "text-muted">{guestCount} personas × {money(pricePerPerson)}</span>
                    <span className = "font-semibold">{money(subtotal)}</span>
                </div>
                <div className = "flex justify-between">
                    <span className = "text-muted">Extras</span>
                    <span className = "font-semibold">{money(extrasTotal)}</span>
                </div>
                <div className = "mt-2 flex justify-between border-t border-line pt-3 text-base font-semibold">
                    <span>Total de la proforma</span>
                    <span>{money(total)}</span>
                </div>
            </div>

            <div className = "flex flex-col gap-2 text-sm">
                <div className = "flex justify-between">
                    <span className = "text-muted">Adelanto sugerido · 30 %</span>
                    <span className = "font-semibold">{money(deposit)}</span>
                </div>
                <div className = "flex justify-between">
                    <span className = "text-muted">Saldo pendiente</span>
                    <span className = "font-semibold">{money(balance)}</span>
                </div>
            </div>

            <div className = "flex flex-col gap-2">
                <Button variant = "primary" onClick = {() => onSave("confirmed")}>Confirmar proforma</Button>
                <Button onClick = {() => onSave("draft")}>Guardar borrador</Button>
            </div>
        </Panel>
    );
}