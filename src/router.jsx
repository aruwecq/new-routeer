import { createBrowserRouter } from "react-router-dom"
import React from 'react'
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Info from "./pages/Info"
import Layout from "./Components/Layout/Layout"
import NotFound from "./pages/NotFound"
import Info2 from "./pages/Info2"
import Service from "./pages/Service"
const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },{
                path: "about",
                element: <About />
            }, {
                path: "contact",
                element: <Contact />
            }, {
                path: "info/:id",
                element: <Info />
            },{
                path: "info2/:id",
                element: <Info2 />
            },
            {
                path: "*",
                element: <NotFound />
            }, {
                path: "service",
                element: <Service />
            },

        ]
    },

])
export default myRouter