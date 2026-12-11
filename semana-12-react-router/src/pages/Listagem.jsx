
import { Link } from "react-router-dom";

const personagens = [
    {
        id: 1,
        nome: "Miki",
        descricao: "Uma velha sábia que acumulou conhecimentos e experiências ao longo de muitos anos.",
        categoria: "A Anciã"
    },
    {
        id: 2,
        nome: "Valentina",
        descricao: "Uma vampira ambiciosa que deseja poder e não mede esforços para alcançar seus objetivos.",
        categoria: "A Vampira"
    },
    {
        id: 3,
        nome: "Andy",
        descricao: "Uma ocultista extremamente sábia, conhecedora dos mistérios e segredos do oculto.",
        categoria: "A Ocultista"
    }
];

function Listagem() {
    return (
        <section>
            <h1 className="mb-3 text-3xl font-bold text-gray-800">
                Nossa coleção
            </h1>

            <p className="mb-8 text-gray-500">
                Conheça personagens extraordinários e suas histórias.
            </p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {personagens.map((personagem) => (
                    <article
                        key={personagem.id}
                        className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        <span className="text-sm font-semibold text-blue-600">
                            {personagem.categoria}
                        </span>

                        <h2 className="mb-2 mt-3 text-2xl font-bold text-gray-800">
                            {personagem.nome}
                        </h2>

                        <p className="mb-5 text-gray-500">
                            {personagem.descricao}
                        </p>

                        <Link
                            to={`/item/${personagem.id}`}
                            className="inline-block rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
                        >
                            Ver detalhes
                        </Link>
                    </article>
                ))}

            </div>
        </section>
    );
}

export default Listagem;
