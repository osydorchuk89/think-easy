import { useEffect } from "react";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";

import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { ScrollToTop } from "./ScrollToTop";
import { useAuthStore } from "../store";

export const MainLayout = () => {
    useEffect(() => {
        useAuthStore.getState().hydrate();
    }, []);

    return (
        <>
            <ScrollToTop />
            <ToastContainer />
            <Header />
            <main className="flex flex-col py-10 px-20 min-h-screen">
                <Outlet />
            </main>
            <Footer />
        </>
    );
};
