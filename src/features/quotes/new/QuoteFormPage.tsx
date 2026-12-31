import { useState } from "react";

import { PageHeader } from "../../../components/layout/PageHeader";
import { EventDetailsForm } from "./EventDetailsForm";
import { EMPTY_QUOTE } from "./quoteDraft";
import { VENUES } from "../../../../shared/data/venues";

import type { QuoteDraft } from "./quoteDraft";

export function QuoteFormPage()
{
    const [draft, setDraft] = useState<QuoteDraft>(EMPTY_QUOTE);

    function updateQuote(changes: Partial<QuoteDraft>)
    {
        setDraft({ ...draft, ...changes });
    }


    return (
        <div className = "flex flex-col gap-4">
            <PageHeader
                eyebrow = "Proformas / Nueva"
                title = "Nueva proforma"
                subtitle = "Define el evento, elige el paquete y revisa el margen antes de guardar."
            />

            <EventDetailsForm draft = {draft} venues = {VENUES} onChange = {updateQuote} />
        </div>
    );
}