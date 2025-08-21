import { useEffect } from "react";
import { useLocation, useNavigation } from "react-router";

export const ScrollToTop = () => {
    const { pathname, search } = useLocation();
    const navigation = useNavigation();

    useEffect(() => {
        if (navigation.state === "idle") {
            window.scrollTo({ top: 0 });
        }
    }, [pathname, search, navigation.state]);

    return null;
};
