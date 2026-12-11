
import { Link, useParams } from "react-router-dom";

function Detalhes() {
    const { id } = useParams();

    const personagens = {
        1: {
            nome: "Miki",
            titulo: "A Anciã",
            personalidade: "Experiente, observadora e extremamente inteligente.",
            descricao: "Miki é uma senhora que carrega consigo uma quantidade impressionante de conhecimento. Ao longo de sua longa vida, estudou diferentes assuntos, acumulou experiências e aprendeu com os próprios erros. Sua sabedoria faz dela alguém procurada por aqueles que precisam de respostas.",
            habilidades: [
                "Conhecimento vasto sobre diversos assuntos",
                "Grande capacidade de observação",
                "Experiência adquirida ao longo dos anos",
                "Conselhos e estratégias inteligentes"
            ]
        },

        2: {
            nome: "Valentina",
            titulo: "A Vampira",
            personalidade: "Ambiciosa, elegante, estratégica e determinada.",
            descricao: "Valentina é uma vampira movida por sua ambição. Ela deseja conquistar poder, influência e alcançar posições que poucos ousariam imaginar. Inteligente e calculista, sabe usar sua presença e capacidade de persuasão para conseguir o que deseja. Para ela, a fraqueza é um obstáculo que precisa ser superado.",
            habilidades: [
                "Grande capacidade de persuasão",
                "Inteligência estratégica",
                "Instintos sobrenaturais",
                "Determinação para alcançar seus objetivos"
            ]
        },

        3: {
            nome: "Andy",
            titulo: "A Ocultista",
            personalidade: "Sábia, estudiosa, misteriosa e perspicaz.",
            descricao: "Andy é uma ocultista extremamente sábia, dedicada ao estudo dos mistérios que existem além da compreensão humana. Seu conhecimento sobre o oculto permite que compreenda fenômenos inexplicáveis, símbolos e rituais. Sempre busca aprender mais, acreditando que todo segredo possui uma resposta, mesmo que ela esteja escondida nas profundezas do desconhecido.",
            habilidades: [
                "Conhecimento profundo sobre o ocultismo",
                "Estudo de símbolos e rituais",
                "Capacidade de interpretar fenômenos sobrenaturais",
                "Grande inteligência e raciocínio"
            ]
        }
    };

    const personagem = personagens[id];

    if (!personagem) {
        return (
            <section className="py-16 text-center">
                <h1 className="mb-4 text-3xl font-bold text-gray-800">
                    Personagem não encontrado
                </h1>

                <Link to="/listagem" className="text-blue-600 underline">
                    Voltar para a listagem
                </Link>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-md">

            <span className="font-semibold uppercase tracking-wider text-blue-600">
                {personagem.titulo}
            </span>

            <h1 className="mb-3 mt-3 text-4xl font-bold text-gray-800">
                {personagem.nome}
            </h1>

            <div className="mb-6 rounded-lg bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-700">
                    Personalidade
                </p>

                <p className="mt-1 text-gray-700">
                    {personagem.personalidade}
                </p>
            </div>

            <h2 className="mb-3 text-xl font-bold text-gray-800">
                História e características
            </h2>

            <p className="mb-8 leading-relaxed text-gray-600">
                {personagem.descricao}
            </p>

            <h2 className="mb-3 text-xl font-bold text-gray-800">
                Conhecimentos e habilidades
            </h2>

            <ul className="mb-8 space-y-3">
                {personagem.habilidades.map((habilidade, index) => (
                    <li
                        key={index}
                        className="rounded-lg bg-gray-100 p-3 text-gray-700"
                    >
                        {habilidade}
                    </li>
                ))}
            </ul>

            <div className="mb-6 rounded-lg border border-gray-200 p-4 text-gray-600">
                Identificador do personagem: <strong>{id}</strong>
            </div>

            <Link
                to="/listagem"
                className="inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
                Voltar para a listagem
            </Link>

        </section>
    );
}

export default Detalhes;
