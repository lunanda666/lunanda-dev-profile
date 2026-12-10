function Input({ label, placeholder, type = "text", ...props }) {
    return (
        <div className="flex flex-col gap-2 w-full">
            <label className="text-sm font-semibold text-gray-700">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                {...props}
            />
        </div>
    );
}

export default Input;