export default function Hero() {
    return (
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-5xl font-bold mb-4">Bienvenido a TiendaVirtual</h2>
                <p className="text-xl mb-8">Encuentra los mejores productos al mejor precio</p>
                <button
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Ver Productos
                </button>
            </div>
        </section>
    )
}
