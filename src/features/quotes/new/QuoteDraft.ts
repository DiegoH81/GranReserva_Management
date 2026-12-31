import { FileTextSparkles } from "lucide-react";
import type { Quote } from "../../../../shared/schemas/Quote";

export type DraftDish = {
    productId: number | null;
    quantity: number | null;
};

export type QuoteDraft = Omit<Quote, "id" | "clientId" | "status" | "total" | "items"> & {
    clientName: string;
    clientPhone: string;
    presetId: number | null;
    pricePerPerson: number;
    dishes: DraftDish[];
    aLaCarte: boolean;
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
    dishes: [],
    aLaCarte: false
};

