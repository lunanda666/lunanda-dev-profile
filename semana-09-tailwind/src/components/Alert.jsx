function Alert({ children, variant = "success" }) {
    const variants = {
        success: "bg-green-100 text-green-800 border-green-300",
        error: "bg-red-100 text-red-800 border-red-300",
        warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
    };

    return (
        <div
            className={`border rounded-lg p-4 w-full max-w-md ${variants[variant]}`}
            role="alert"
        >
            {children}
        </div>
    );
}

export default Alert;