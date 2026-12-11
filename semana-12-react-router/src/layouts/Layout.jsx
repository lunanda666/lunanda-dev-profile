
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function Layout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <main className="mx-auto max-w-6xl px-6 pb-10 pt-32">
                <Outlet />
            </main>

            <footer className="bg-gray-900 p-5 text-center text-sm text-gray-300">
                Lunanda Explorer © 2026
            </footer>
        </div>
    );
}

export default Layout;