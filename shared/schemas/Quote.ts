export type Status = "draft" | "confirmed" | "completed" | "cancelled" ;

export type Course = "cocktail" | "beverage" | "appetizer" | "starter" | "main" | "dessert";

export type QuoteItem = {
    id: number;
    course: Course;
    productId?: number;
    quantity: number;
    aLaCarte: boolean;
    unitCost: number | null;
    unitPrice: number | null;
};

export type Quote = {
    id: number;
    venueId: number;
    layoutId?: number;
    clientId: number;
    date: string;
    startTime: string;
    endTime: string;
    eventType: string;
    status: Status;
    items: QuoteItem[];
    guestCount: number;
    pricePerPerson?: number;
    total: number;
    notes?: string;
};

export type PaymentMethod = "cash" | "card" | "transfer" | "yape";

export type Payment = {
    id: number;
    quoteId: number;
    method: PaymentMethod;
    amount: number;
    date: string;
    createdAt: string;
    createdBy: number;
    voidedAt?: string;
    voidedBy?: number;
    voidReason?: string;
};

export type QuoteAction =
    | "created"
    | "updated"
    | "confirmed"
    | "completed"
    | "cancelled"
    | "payment_added"
    | "payment_voided"
    | "layout_changed";

export type QuoteEvent = {
    id: number;
    quoteId: number;
    userId: number;
    action: QuoteAction;
    details?: string;
    createdAt: string;
}