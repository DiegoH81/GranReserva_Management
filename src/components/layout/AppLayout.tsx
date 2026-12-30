import { Outlet } from "react-router";
import { NavBar } from "./NavBar";

export function AppLayout()
{
    return (
        <>
            <NavBar />
            <main className="mx-auto max-w-[1440px] px-9 pt-8 pb-16">
                <Outlet />
            </main>
        </>
    );
}