import type { Course } from "../../../shared/schemas/Quote"
import type { Product } from "../../../shared/schemas/Inventory";

export const COURSE_LABEL: Record<Course, string> = {
    cocktail: "Cóctel",
    beverage: "Bebida",
    appetizer: "Bocadito",
    starter: "Entrada",
    main: "Fondo",
    dessert: "Postre",
};

export const COURSE_KIND: Record<Course, Product["kind"]> = {
    cocktail: "drink",
    beverage: "drink",
    appetizer: "dish",
    starter: "dish",
    main: "dish",
    dessert: "dish",
};