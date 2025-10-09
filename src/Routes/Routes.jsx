import { createBrowserRouter, Navigate } from "react-router";
import App from "../App";
import MainLayouts from "../MainLayouts/MainLayouts";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";
import AppDetails from "../Pages/AppDetails/AppDetails";

const appsDataLoader = async () => {
    const response = await fetch("/appInfo.json")
    if (!response.ok) {
        throw new Response("Failed to fetch app data", { status: response.status });
    }
    return response.json()
}


export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayouts></MainLayouts>,
        hydrateFallbackElement: <p>Loading..</p>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: appsDataLoader,
                element: <Home></Home>
            },
            {
                path: "/home",
                element: <Navigate to="/" replace />
            },
            {
                path: "/apps",
                element: <Apps></Apps>
            },
            {
                path: "/app-details/:id",
                element: <AppDetails></AppDetails>
            },
            {
                path: "/installation",
                element: <Installation></Installation>
            }
        ]

    },
]);