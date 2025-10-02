import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import PublicPage from "../Layouts/PublicPage";
import SignIn from "../Pages/SignIn";
import DashboardPage from "../Pages/DashboardPage";

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<PublicPage />}>
            <Route index element={<SignIn />} />
            <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
    )
)