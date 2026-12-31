import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "./components/layout/AppLayout";
import { LayoutPage } from "./features/layout-editor/LayoutPage";
import { QuotesPage } from "./features/quotes/QuotesPage";
import { CalendarPage } from "./features/calendar/CalendarPage";
import { PresetsPage } from "./features/presets/PresetsPage";
import { MenuPage } from "./features/menu/MenuPage";
import { InventoryPage } from "./features/inventory/InventoryPage";
import { QuoteFormPage } from "./features/quotes/new/QuoteFormPage";

export default function App()
{
    return (
        <Routes>
            <Route element = { <AppLayout/>}>
                <Route index element = {<Navigate to = "/quotes" replace />} />
                <Route path = "/layouts" element = {<LayoutPage />} />
                <Route path = "/quotes" element = {<QuotesPage />} />
                <Route path = "/calendar" element = {<CalendarPage />} />
                <Route path = "/presets" element = {<PresetsPage />} />
                <Route path = "/menu" element = {<MenuPage />} />
                <Route path = "/inventory" element = {<InventoryPage />} />
                <Route path = "/quotes/new" element = {<QuoteFormPage />} />

                <Route path = "*" element = {<p>Próximamente</p>} />
            </Route>
        </Routes>
    );
}