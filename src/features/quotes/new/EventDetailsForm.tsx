import { Panel } from "../../../components/Panel";
import { Field } from "../../../components/form/Field";
import { Input } from "../../../components/form/Input";
import { Select } from "../../../components/form/Select";

import type { QuoteDraft } from "./QuoteDraft";
import type { Venue } from "../../../../shared/schemas/Venue";

type EventDetailsFormProps = {
    draft: QuoteDraft;
    venues: Venue[];
    onChange: (changes: Partial<QuoteDraft>) => void;
};

export function EventDetailsForm(props: EventDetailsFormProps)
{
    const draft = props.draft;
    const venues = props.venues;
    const onChange = props.onChange;

    return (
        <Panel className = "p-5">
            <h2 className = "mb-4 text-base font-semibold">1. Datos del evento</h2>

            <div className = "grid grid-cols-4 gap-4">
                <Field label = "Cliente" wide>
                    <Input
                        value = {draft.clientName}
                        placeholder = "Nombre o empresa"
                        onChange = {(e) => onChange({ clientName: e.target.value })}
                    />
                </Field>

                <Field label = "Teléfono" wide>
                    <Input
                        type = "tel"
                        value = {draft.clientPhone}
                        placeholder = "959 123 456"
                        onChange = {(e) => onChange({ clientPhone: e.target.value })}
                    />
                </Field>

                <Field label = "Motivo" wide>
                    <Input
                        value = {draft.eventType}
                        placeholder = "Cumpleaños, matrimonio, bautizo..."
                        onChange = {(e) => onChange({ eventType: e.target.value })}
                    />
                </Field>

                <Field label = "Personas">
                    <Input
                        type = "number"
                        min = "1"
                        value = {draft.guestCount}
                        onChange = {(e) => onChange({ guestCount: Number(e.target.value) })}
                    />
                </Field>

                <Field label = "Fecha">
                    <Input
                        type = "date"
                        value = {draft.date}
                        onChange = {(e) => onChange({ date: e.target.value })}
                    />
                </Field>

                <Field label = "Hora de inicio">
                    <Input
                        type = "time"
                        value = {draft.startTime}
                        onChange = {(e) => onChange({ startTime: e.target.value })}
                    />
                </Field>

                <Field label = "Hora de fin">
                    <Input
                        type = "time"
                        value = {draft.endTime}
                        onChange = {(e) => onChange({ endTime: e.target.value })}
                    />
                </Field>

                <Field label = "Ambiente" wide>
                    <Select
                        value = {draft.venueId}
                        onChange = {(e) => onChange({ venueId: Number(e.target.value) })}
                    >
                        <option value = {0} disabled>Elige un ambiente</option>
                        {venues.map((v) => (
                            <option key = {v.id} value = {v.id}>
                                {v.name} ({v.capacity} pers.)
                            </option>
                        ))}
                    </Select>
                </Field>
            </div>
        </Panel>
    )
}