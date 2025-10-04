import { formatearNumeros } from "../helpers"
import type { cartItem } from "../types"

type CartProps = {
    productos: cartItem[]
    closeCart: () => void
    incrementarCantidad: (item: cartItem) => void
    decrementarCantidad: (item: cartItem) => void
    eliminarProducto: (item: cartItem) => void
    vaciarCarrito: () => void
    totalAmount: () => number
}

export default function Cart({ closeCart, productos, incrementarCantidad, decrementarCantidad, eliminarProducto, vaciarCarrito, totalAmount }: CartProps) {
    return (
        <div className="absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl flex flex-col">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Carrito de Compras</h3>
                <button onClick={closeCart} className="text-gray-500 hover:text-gray-700">
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        ></path>
                    </svg>
                </button>
            </div>
            <div id="cartItems" className="flex-1 overflow-y-auto p-6">

                {productos.map(producto => (
                    <div key={producto.id} className="flex gap-4 mb-4 pb-4 border-b">
                        <img src={producto.imagen} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{producto.nombre}</h4>
                            <p className="text-blue-600 font-bold">{formatearNumeros(producto.precio)}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <button onClick={() => decrementarCantidad(producto)} className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">-</button>
                                <span className="font-semibold">{producto.cantidad}</span>
                                <button onClick={() => incrementarCantidad(producto)} className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">+</button>
                            </div>
                        </div>
                        <button onClick={() => eliminarProducto(producto)} className="text-red-500 hover:text-red-700">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                ))}

            </div>
            <div className="border-t border-gray-200 p-6 space-y-4">
                <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total:</span>
                    <span id="cartTotal">{formatearNumeros(totalAmount())}</span>
                </div>
                <button
                    onClick={vaciarCarrito}
                    id="clearCart"
                    className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                    Vaciar Carrito
                </button>
                <button
                    id="checkout"
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                    Finalizar Compra
                </button>
            </div>
        </div>
    )
}
