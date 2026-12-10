import { useState } from "react";

function Counter() {
    const [contador, setContador] = useState(0);

    function aumentar() {
        setContador(contador + 1);
    }

    function diminuir() {
        setContador(contador - 1);
    }

    function zerar() {
        setContador(0);
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h2 className="text-xl font-bold mb-4">
                Contador
            </h2>

            <p className="text-4xl font-bold text-blue-600 mb-5">
                {contador}
            </p>

            <div className="flex justify-center gap-3">
                <button
                    onClick={diminuir}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                    -1
                </button>

                <button
                    onClick={aumentar}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    +1
                </button>

                <button
                    onClick={zerar}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                >
                    Zerar
                </button>
            </div>
        </div>
    );
}

export default Counter;