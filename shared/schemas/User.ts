export type Role = "user" | "admin" | "superAdmin";

export type User = {
    id: number;
    firstName: string;
    lastName?: string;
    username: string;
    email?: string;
    phone?: string;
    role: Role;
    active: boolean;
};