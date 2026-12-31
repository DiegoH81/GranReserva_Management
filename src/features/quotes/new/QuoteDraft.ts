import type { Quote } from "../../../../shared/schemas/Quote";

export type QuoteDraft = Omit<Quote, "id" | "clientId" | "status" | "total" | "items"> & {
    clientName: string;
    clientPhone: string;
    presetId: number | null;
    pricePerPerson: number;
    productIds: number[];
};

export const EMPTY_QUOTE: QuoteDraft = {
    clientName: "",
    clientPhone: "",
    eventType: "",
    venueId: 0,
    date: "",
    startTime: "",
    endTime: "",
    guestCount: 0,
    notes: "",
    presetId: null,
    pricePerPerson: 0,
    productIds: [],
};

