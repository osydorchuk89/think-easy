import { Link } from "react-router";

export const Footer = () => {
    return (
        <footer className="bg-sky-800 flex flex-col md:flex-row items-center gap-6 md:justify-between py-6 md:py-auto px-6 md:px-32 text-white">
            <span>&copy; Think Easy 2025</span>
            <ul className="flex flex-col items-center sm:flex-row sm:gap-8">
                <Link to="#" className="hover:underline">
                    About Us
                </Link>
                <Link to="#" className="hover:underline">
                    Contacts
                </Link>
                <Link to="#" className="hover:underline">
                    Privacy Policy
                </Link>
            </ul>
        </footer>
    );
};
