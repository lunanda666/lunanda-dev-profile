
import { useState } from "react";

function Checkout() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState(false);

    function finalizarCompra(event) {
        event.preventDefault();

        if (nome.trim() === "") {
            setErro("O nome é obrigatório.");
            setSucesso(false);
            return;
        }

        if (email.trim() === "") {
            setErro("O e-mail é obrigatório.");
            setSucesso(false);
            return;
        }

        setErro("");
        setSucesso(true);
    }

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mt-8">
            <h2 className="text-2xl font-bold mb-5">
                Finalizar compra
            </h2>

            <form onSubmit={finalizarCompra} className="space-y-4">
                <div>
                    <label className="block font-semibold mb-2">
                        Nome completo
                    </label>

                    <input
                        type="text"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="Digite seu nome"
                        className={`w-full p-3 rounded-lg border outline-none ${
                            erro === "O nome é obrigatório."
                                ? "border-red-500"
                                : "border-gray-300"
                        }`}
                    />

                    {erro === "O nome é obrigatório." && (
                        <p className="text-red-500 text-sm mt-1">{erro}</p>
                    )}
                </div>

                <div>
                    <label className="block font-semibold mb-2">
                        E-mail
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Digite seu e-mail"
                        className="w-full p-3 rounded-lg border border-gray-300 outline-none"
                    />

                    {erro === "O e-mail é obrigatório." && (
                        <p className="text-red-500 text-sm mt-1">{erro}</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg"
                >
                    Confirmar pedido
                </button>

                {sucesso && (
                    <p className="text-green-600 font-semibold">
                        Compra finalizada com sucesso!
                    </p>
                )}
            </form>
        </div>
    );
}

export default Checkout;