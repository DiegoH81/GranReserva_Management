export type Status = "draft" | "confirmed" | "cancelled";

export type Course = "cocktail" | "appetizer" | "starter" | "main" | "dessert";

export type QuoteItem = {
    course : Course;
    name : string;
    quantity : number;
    aLaCarte : boolean;
};

export type Quote = {
    id: number;
    createdBy: number;
    createdAt: string;
    layoutId: number;
    clientId: number;
    date: string;
    startTime: string;
    endTime: string;
    eventType: string;
    status: Status;
    items: QuoteItem[];
    guestCount: number;
    cost: number;
    notes?: string;
};

export type PaymentMethod = "cash" | "card" | "transfer" | "yape";
export type Payment = {
    id: number;
    quoteId: number;
    method: PaymentMethod;
    amount: number;
    date: string;
};