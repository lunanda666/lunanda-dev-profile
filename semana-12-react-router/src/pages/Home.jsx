
import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="flex min-h-[60vh] flex-col items-center justify-center text-center">

            <span className="mb-4 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                Bem-vindo ao Explorer
            </span>

            <h1 className="mb-5 text-4xl font-bold text-gray-800 sm:text-6xl">
                Explore um novo mundo.
            </h1>

            <p className="mb-8 max-w-xl text-lg text-gray-500">
                Descubra personagens, conheça suas histórias
                e explore cada detalhe da nossa coleção.
            </p>

            <Link
                to="/listagem"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
                Explorar personagens
            </Link>

        </section>
    );
}

export default Home;