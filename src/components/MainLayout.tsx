import { useEffect } from "react";
import { Outlet, useNavigation } from "react-router";
import { ToastContainer } from "react-toastify";

import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { ScrollToTop } from "./ScrollToTop";
import { useAuthStore } from "../store";
import { LoadingSpinner } from "./ui/LoadingSpinner";

export const MainLayout = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";

    useEffect(() => {
        useAuthStore.getState().hydrate();
    }, []);

    return (
        <>
            <ScrollToTop />
            <ToastContainer />
            <Header />
            <main className="flex flex-col py-10 px-6 md:px-32 min-h-screen">
                {isLoading ? <LoadingSpinner /> : <Outlet />}
            </main>
            <Footer />
        </>
    );
};
