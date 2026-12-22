export type Role = "user" | "admin" | "superAdmin";

export type User = {
    id: number;
    firstName: string;
    lastName: string;
    username: string;
    phone: string;
    role: Role;
};