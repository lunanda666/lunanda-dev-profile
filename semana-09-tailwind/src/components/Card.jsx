function Card({ titulo, descricao }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-3">
                {titulo}
            </h2>

            <p className="text-gray-600 leading-relaxed">
                {descricao}
            </p>
        </div>
    );
}

export default Card;