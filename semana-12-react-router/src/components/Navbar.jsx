
import { NavLink } from "react-router-dom";

function Navbar() {
    const estiloLink = ({ isActive }) =>
        `rounded-lg px-4 py-2 font-medium transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
        }`;

    return (
        <nav className="fixed top-0 left-0 z-50 w-full bg-white shadow-md">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">

                <NavLink to="/" className="text-2xl font-bold text-blue-600">
                    Lunanda Explorer
                </NavLink>

                <div className="flex flex-wrap justify-center gap-2">
                    <NavLink to="/" end className={estiloLink}>
                        Home
                    </NavLink>

                    <NavLink to="/listagem" className={estiloLink}>
                        Listagem
                    </NavLink>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;