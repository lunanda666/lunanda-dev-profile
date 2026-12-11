
import { useState, useEffect } from "react";

import Formulario from "./components/Formulario";
import Lista from "./components/Lista";

function App() {
    const [tarefas, setTarefas] = useState([]);
    const [tempo, setTempo] = useState(0);

    // Adiciona uma nova tarefa
    function adicionarTarefa(titulo) {
        const novaTarefa = {
            id: Date.now(),
            titulo: titulo,
            concluida: false
        };

        setTarefas((tarefasAtuais) => [
            ...tarefasAtuais,
            novaTarefa
        ]);
    }

    // Altera o status da tarefa
    function alternarTarefa(id) {
        setTarefas((tarefasAtuais) =>
            tarefasAtuais.map((tarefa) =>
                tarefa.id === id
                    ? { ...tarefa, concluida: !tarefa.concluida }
                    : tarefa
            )
        );
    }

    // Remove uma tarefa
    function removerTarefa(id) {
        setTarefas((tarefasAtuais) =>
            tarefasAtuais.filter((tarefa) => tarefa.id !== id)
        );
    }

    // Calcula tarefas pendentes e concluídas
    const pendentes = tarefas.filter(
        (tarefa) => !tarefa.concluida
    ).length;

    const concluidas = tarefas.filter(
        (tarefa) => tarefa.concluida
    ).length;

    // Atualiza o título da aba
    useEffect(() => {
        document.title = `${pendentes} tarefas pendentes`;
    }, [pendentes]);

    // Contador de tempo com limpeza do intervalo
    useEffect(() => {
        const intervalo = setInterval(() => {
            setTempo((tempoAtual) => tempoAtual + 1);
        }, 1000);

        return () => {
            clearInterval(intervalo);
        };
    }, []);

    const minutos = Math.floor(tempo / 60);
    const segundos = tempo % 60;

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <main className="max-w-3xl mx-auto">

                <header className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-gray-800">
                        TaskFlow
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Organize suas tarefas e acompanhe seu progresso.
                    </p>
                </header>

                <section className="grid grid-cols-3 gap-3 mb-8">
                    <div className="bg-white p-4 rounded-xl shadow text-center">
                        <p className="text-gray-500 text-sm">Total</p>
                        <p className="text-2xl font-bold">{tarefas.length}</p>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow text-center">
                        <p className="text-gray-500 text-sm">Pendentes</p>
                        <p className="text-2xl font-bold text-blue-600">
                            {pendentes}
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow text-center">
                        <p className="text-gray-500 text-sm">Concluídas</p>
                        <p className="text-2xl font-bold text-green-600">
                            {concluidas}
                        </p>
                    </div>
                </section>

                <section className="bg-white rounded-xl shadow-md p-6 mb-6">
                    <h2 className="text-xl font-bold mb-4">
                        Nova tarefa
                    </h2>

                    <Formulario aoAdicionar={adicionarTarefa} />
                </section>

                <section className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold mb-5">
                        Minha lista
                    </h2>

                    <Lista
                        tarefas={tarefas}
                        aoAlternar={alternarTarefa}
                        aoRemover={removerTarefa}
                    />
                </section>

                <footer className="text-center mt-8 text-gray-500">
                    <p>
                        Tempo nesta página: {minutos}m {String(segundos).padStart(2, "0")}s
                    </p>

                    <p className="mt-2 text-sm">
                        Desenvolvido por Lunanda © 2026
                    </p>
                </footer>

            </main>
        </div>
    );
}

export default App;
