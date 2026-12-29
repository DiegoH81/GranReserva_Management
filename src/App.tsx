import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "./components/layout/AppLayout";
import { LayoutPage } from "./features/layout-editor/LayoutPage";
import { QuotesPage } from "./features/quotes/QuotesPage";

export default function App()
{
    return (
        <Routes>
            <Route element = { <AppLayout/>}>
                <Route index element = {<Navigate to = "/quotes" replace />} />
                <Route path = "/layouts" element = {<LayoutPage />} />
                <Route path = "/quotes" element = {<QuotesPage />} />
                <Route path = "*" element = {<p>Próximamente</p>} />
            </Route>
        </Routes>
    );
}