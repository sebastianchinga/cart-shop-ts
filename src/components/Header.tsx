import type { cartItem } from "../types"

type HeaderProps = {
    cartProducto: cartItem[]
    openCart: () => void
}

export default function Header({ cartProducto, openCart }: HeaderProps) {

    return (
        <header className="bg-white shadow-sm sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Tienda Virtual</h1>
                <button
                    onClick={openCart}
                    className="relative bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Carrito
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">{cartProducto.length}</span>
                </button>
            </div>
        </header>
    )
}
