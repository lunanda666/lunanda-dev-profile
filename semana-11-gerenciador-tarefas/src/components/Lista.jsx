
function Lista({ tarefas, aoAlternar, aoRemover }) {
    if (tarefas.length === 0) {
        return (
            <p className="text-center text-gray-400 py-10">
                Nenhuma tarefa cadastrada ainda.
            </p>
        );
    }

    return (
        <div className="space-y-3">
            {tarefas.map((tarefa) => (
                <div
                    key={tarefa.id}
                    className="flex items-center justify-between gap-3 bg-gray-50 p-4 rounded-lg border"
                >
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={tarefa.concluida}
                            onChange={() => aoAlternar(tarefa.id)}
                            className="w-5 h-5 accent-blue-600"
                        />

                        <span
                            className={
                                tarefa.concluida
                                    ? "line-through text-gray-400"
                                    : "text-gray-800"
                            }
                        >
                            {tarefa.titulo}
                        </span>
                    </div>

                    <button
                        onClick={() => aoRemover(tarefa.id)}
                        className="text-red-500 hover:text-red-700 font-semibold"
                    >
                        Excluir
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Lista;
