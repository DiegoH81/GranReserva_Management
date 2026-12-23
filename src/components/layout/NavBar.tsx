import { NavLink } from "react-router";

type NavItem = {
    to: string;
    label: string;
};

const NAV_ITEMS: NavItem[] = [
    { to: "/quotes", label: "Proformas" },
    { to: "/calendar", label: "Calendario" },
    { to: "/presets", label: "Presets" },
    { to: "/menu", label: "Carta" },
    { to: "/inventory", label: "Inventario" },
    { to: "/layouts", label: "Montajes" }
];

function linkClass({ isActive }: { isActive: boolean })
{
    if (isActive)
        return "rounded-lg bg-white/10 px-4 py-2 text-white";

    return "rounded-lg px-4 py-2 text-[#e7d9d4] hover:bg-white/10 hover:text-white";
}

export function NavBar()
{
    return (
        <header className="sticky top-0 z-10 flex h-[68px] items-center gap-8 bg-wine-dark px-8 text-white shadow-md">
            <div className="flex items-center gap-3 whitespace-nowrap font-serif text-xl font-semibold">
                <img src="/logo.webp" alt="" className="size-9 rounded-full bg-white p-0.5" />
                La Gran Reserva
            </div>

            <nav className="flex items-center gap-1 text-sm">
                {NAV_ITEMS.map((item) => (
                    <NavLink key = {item.to} to = {item.to} className = {linkClass}>
                        { item.label }
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}