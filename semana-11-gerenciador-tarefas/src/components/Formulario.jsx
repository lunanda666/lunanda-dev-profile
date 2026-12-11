
import { useState } from "react";

function Formulario({ aoAdicionar }) {
    const [titulo, setTitulo] = useState("");

    function enviarFormulario(event) {
        event.preventDefault();

        if (titulo.trim() === "") {
            return;
        }

        aoAdicionar(titulo.trim());
        setTitulo("");
    }

    return (
        <form
            onSubmit={enviarFormulario}
            className="flex flex-col sm:flex-row gap-3"
        >
            <input
                type="text"
                value={titulo}
                onChange={(event) => setTitulo(event.target.value)}
                placeholder="Digite uma nova tarefa..."
                className="flex-1 border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
            >
                Adicionar tarefa
            </button>
        </form>
    );
}

export default Formulario;
